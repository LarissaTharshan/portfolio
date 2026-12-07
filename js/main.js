import {projects} from './data/projects.js';
import {timeline} from './data/timeline.js';
import {skillGroups} from './data/skills.js';
import {translations} from './data/translations.js';
import {createTranslator, detectLanguage, SUPPORTED_LANGUAGES} from './i18n.js';
import {applyStaticTranslations, updateLanguageButtons} from './i18n-dom.js';
import {getStorage, LANGUAGE_KEY, readStored, store, THEME_KEY} from './storage.js';
import {applyTheme, resolveTheme, THEMES, toggleTheme, updateThemeButton} from './theme.js';
import {renderProjects, sortProjectsByYear} from './projects.js';
import {renderTimeline, sortTimeline} from './timeline.js';
import {renderSkills} from './skills.js';
import {
    filterProjectsByTag,
    formatResultCount,
    getAllTags,
    renderFilterButtons,
    tagFromButton,
    updatePressedState
} from './filter.js';

/** Lokaler Speicher des Browsers oder null, falls blockiert. */
const storage = getStorage();

/* ---------- Sprache ---------- */

/**
 * Aktuelle Sprache der Seite.
 * Reihenfolge: gespeicherte Wahl, dann Browsersprache, dann Deutsch.
 *
 * @type {string}
 */
let language = detectLanguage(
    readStored(storage, LANGUAGE_KEY),
    navigator.languages ?? [],
    SUPPORTED_LANGUAGES
);

/**
 * Übersetzungsfunktion für die aktuelle Sprache.
 *
 * @type {import('./i18n.js').Translator}
 */
let t = createTranslator(translations, language);

/* ---------- Theme ---------- */

/** Abfrage, ob das System ein dunkles Farbschema bevorzugt. */
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

/** Gespeichertes Theme oder null. */
const storedTheme = readStored(storage, THEME_KEY);

/**
 * Ob das Theme aktiv gewählt wurde (gespeichert oder per Klick).
 * Solange nicht, folgt die Seite der Systemeinstellung.
 *
 * @type {boolean}
 */
let themeChosen = THEMES.includes(storedTheme);

/**
 * Aktuelles Theme der Seite.
 *
 * @type {string}
 */
let theme = resolveTheme(storedTheme, darkQuery.matches);

/* ---------- Elemente ---------- */

const projectContainer = document.getElementById('project-list');
const filterContainer = document.getElementById('project-filter');
const statusElement = document.getElementById('project-status');
const timelineContainer = document.getElementById('timeline-list');
const skillContainer = document.getElementById('skill-list');
const languageContainer = document.getElementById('language-switcher');
const themeButton = document.getElementById('theme-toggle');

/**
 * Der aktuell aktive Filter. null bedeutet "Alle".
 * Bleibt beim Sprachwechsel erhalten.
 *
 * @type {string|null}
 */
let activeTag = null;

/**
 * Filtert, sortiert und rendert die Projekte passend zum aktiven Tag.
 *
 * @returns {number} Die Anzahl der angezeigten Projekte.
 */
function showProjects() {
    const visibleProjects = sortProjectsByYear(filterProjectsByTag(projects, activeTag));
    renderProjects(projectContainer, visibleProjects, t, language);

    return visibleProjects.length;
}

/**
 * Zeigt die Anzahl der gefundenen Projekte in der aria-live-Region an,
 * damit Screenreader die Änderung ansagen.
 *
 * @param {number} count - Anzahl der angezeigten Projekte.
 * @returns {void}
 */
function announceResults(count) {
    if (statusElement) {
        statusElement.textContent = formatResultCount(t, language, count);
    }
}

/**
 * Wendet eine Sprache auf die ganze Seite an.
 * Der aktive Filter bleibt dabei erhalten, eine sichtbare Ansage wird mitübersetzt.
 *
 * @param {string} newLanguage - Die neue Sprache, z. B. "en".
 * @returns {void}
 */
function applyLanguage(newLanguage) {
    language = newLanguage;
    t = createTranslator(translations, language);

    document.documentElement.lang = language;
    document.title = t('page.title');
    applyStaticTranslations(document.body, t);

    if (projectContainer) {
        const count = showProjects();

        // Eine bereits sichtbare Ansage in die neue Sprache übersetzen.
        if (statusElement && statusElement.textContent !== '') {
            announceResults(count);
        }
    }

    if (projectContainer && filterContainer) {
        renderFilterButtons(filterContainer, getAllTags(projects), activeTag, t);
    }

    if (timelineContainer) {
        renderTimeline(timelineContainer, sortTimeline(timeline), t, language);
    }

    if (skillContainer) {
        renderSkills(skillContainer, skillGroups, language);
    }

    if (languageContainer) {
        updateLanguageButtons(languageContainer, language);
    }
}

/* ---------- Einrichtung ---------- */

/**
 * Richtet den Technologie-Filter ein: Ein Klick auf einen Filter-Button
 * setzt den aktiven Tag, zeigt die passenden Projekte und sagt die Anzahl an.
 *
 * @returns {void}
 */
function setupFilter() {
    if (!projectContainer || !filterContainer) {
        return;
    }

    filterContainer.addEventListener('click', (event) => {
        const button = event.target.closest('[data-tag]');

        if (!button) {
            return;
        }

        activeTag = tagFromButton(button);
        const count = showProjects();
        updatePressedState(filterContainer, activeTag);
        announceResults(count);
    });
}

/**
 * Richtet den Sprachumschalter ein: Ein Klick auf DE oder EN
 * wendet die Sprache an und merkt sie sich.
 *
 * @returns {void}
 */
function setupLanguageSwitcher() {
    if (!languageContainer) {
        return;
    }

    languageContainer.addEventListener('click', (event) => {
        const button = event.target.closest('[data-lang]');

        if (!button || button.dataset.lang === language) {
            return;
        }

        applyLanguage(button.dataset.lang);
        store(storage, LANGUAGE_KEY, language);
    });
}

/**
 * Richtet den Theme-Button ein: Ein Klick wechselt zwischen hell und dunkel
 * und merkt sich die Wahl. Ohne eigene Wahl folgt der Button-Zustand
 * der Systemeinstellung.
 *
 * @returns {void}
 */
function setupThemeToggle() {
    if (!themeButton) {
        return;
    }

    updateThemeButton(themeButton, theme);

    themeButton.addEventListener('click', () => {
        theme = toggleTheme(theme);
        themeChosen = true;
        applyTheme(document.documentElement, theme);
        updateThemeButton(themeButton, theme);
        store(storage, THEME_KEY, theme);
    });

    // Kein applyTheme nötig: Ohne eigene Wahl erledigt das CSS den Wechsel selbst.
    darkQuery.addEventListener('change', (event) => {
        if (themeChosen) {
            return;
        }

        theme = event.matches ? 'dark' : 'light';
        updateThemeButton(themeButton, theme);
    });
}

/* ---------- Start ---------- */

setupFilter();
setupLanguageSwitcher();
setupThemeToggle();
applyLanguage(language);
