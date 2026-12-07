/*
 * Tests für die ECHTEN Daten der Seite.
 *
 * Ausnahme zur sonstigen Regel: Die übrigen Tests verwenden eigene,
 * kleine Testdaten, damit sie unabhängig von den Inhalten sind.
 * Hier sollen aber genau die echten Daten geprüft werden, weil sie beim
 * Bearbeiten leicht kaputtgehen (vergessene Übersetzung, doppelte id, Tippfehler).
 *
 * Die Tests sammeln alle Probleme in einer Liste und erwarten eine leere Liste.
 * So nennt die Fehlermeldung direkt die betroffenen Schlüssel oder ids.
 */

import {test, assertDeepEquals} from './runner.js';
import {translations} from '../js/data/translations.js';
import {projects} from '../js/data/projects.js';
import {timeline} from '../js/data/timeline.js';
import {skillGroups} from '../js/data/skills.js';
import {SUPPORTED_LANGUAGES} from '../js/i18n.js';

/* ---------- Hilfsfunktionen ---------- */

/**
 * Gibt alle Werte zurück, die mehr als einmal vorkommen.
 *
 * @param {string[]} values - Die zu prüfenden Werte.
 * @returns {string[]} Die doppelten Werte, jeder nur einmal.
 */
function findDuplicates(values) {
    const seen = new Set();
    const duplicates = new Set();

    for (const value of values) {
        if (seen.has(value)) {
            duplicates.add(value);
        }

        seen.add(value);
    }

    return [...duplicates];
}

/**
 * Gibt alle Schlüssel aus `source` zurück, die in `target` fehlen.
 *
 * @param {Object.<string, string>} source - Wörterbuch, dessen Schlüssel geprüft werden.
 * @param {Object.<string, string>} target - Wörterbuch, in dem sie vorkommen müssen.
 * @returns {string[]} Die fehlenden Schlüssel.
 */
function findMissingKeys(source, target) {
    return Object.keys(source).filter((key) => !Object.hasOwn(target, key));
}

/**
 * Liest alle Platzhalter wie "{title}" aus einem Text, sortiert.
 *
 * @param {string} text - Ein Text aus dem Wörterbuch.
 * @returns {string[]} Die Namen der Platzhalter, z. B. ["title"].
 */
function findPlaceholders(text) {
    return [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort();
}

/**
 * Prüft einen mehrsprachigen Text.
 * Ein einfacher String gilt für alle Sprachen und ist gültig, wenn er nicht leer ist.
 * Ein Objekt braucht für jede unterstützte Sprache einen nicht leeren Text.
 *
 * @param {import('../js/i18n.js').LocalizedText} text - Der zu prüfende Text.
 * @returns {boolean} true, wenn der Text vollständig ist.
 */
function isCompleteLocalizedText(text) {
    if (typeof text === 'string') {
        return text.trim() !== '';
    }

    return SUPPORTED_LANGUAGES.every((language) =>
        typeof text[language] === 'string' && text[language].trim() !== ''
    );
}

/* ---------- Wörterbuch ---------- */

test('Daten: Wörterbuch hat Texte für alle unterstützten Sprachen', () => {
    const missingLanguages = SUPPORTED_LANGUAGES.filter((language) => !Object.hasOwn(translations, language));
    assertDeepEquals(missingLanguages, []);
});

test('Daten: Englisches Wörterbuch enthält alle deutschen Schlüssel', () => {
    assertDeepEquals(findMissingKeys(translations.de, translations.en), []);
});

test('Daten: Deutsches Wörterbuch enthält alle englischen Schlüssel', () => {
    assertDeepEquals(findMissingKeys(translations.en, translations.de), []);
});

test('Daten: Kein Text im Wörterbuch ist leer', () => {
    const emptyKeys = [];

    for (const [language, dictionary] of Object.entries(translations)) {
        for (const [key, text] of Object.entries(dictionary)) {
            if (typeof text !== 'string' || text.trim() === '') {
                emptyKeys.push(`${language}: ${key}`);
            }
        }
    }

    assertDeepEquals(emptyKeys, []);
});

test('Daten: Deutsch und Englisch verwenden dieselben Platzhalter', () => {
    const mismatches = Object.keys(translations.de)
        .filter((key) => Object.hasOwn(translations.en, key))
        .filter((key) => {
            const german = findPlaceholders(translations.de[key]).join(',');
            const english = findPlaceholders(translations.en[key]).join(',');
            return german !== english;
        });

    assertDeepEquals(mismatches, []);
});

/* ---------- Projekte ---------- */

test('Daten: Jede Projekt-id kommt nur einmal vor', () => {
    assertDeepEquals(findDuplicates(projects.map((project) => project.id)), []);
});

test('Daten: Jedes Projekt hat vollständigen Titel und Beschreibung', () => {
    const incomplete = projects
        .filter((project) =>
            !isCompleteLocalizedText(project.title) || !isCompleteLocalizedText(project.description)
        )
        .map((project) => project.id);

    assertDeepEquals(incomplete, []);
});

test('Daten: Jedes Projekt hat ein ganzzahliges Jahr und mindestens einen Tag', () => {
    const invalid = projects
        .filter((project) => !Number.isInteger(project.year) || project.tags.length === 0)
        .map((project) => project.id);

    assertDeepEquals(invalid, []);
});

test('Daten: Jeder Repository-Link beginnt mit https://', () => {
    const invalid = projects
        .filter((project) => project.repoUrl !== undefined && !project.repoUrl.startsWith('https://'))
        .map((project) => project.id);

    assertDeepEquals(invalid, []);
});

/* ---------- Werdegang ---------- */

test('Daten: Jede Werdegang-id kommt nur einmal vor', () => {
    assertDeepEquals(findDuplicates(timeline.map((entry) => entry.id)), []);
});

test('Daten: Jede Werdegang-Station hat vollständigen Titel und Beschreibung', () => {
    const incomplete = timeline
        .filter((entry) =>
            !isCompleteLocalizedText(entry.title) || !isCompleteLocalizedText(entry.description)
        )
        .map((entry) => entry.id);

    assertDeepEquals(incomplete, []);
});

test('Daten: Werdegang-Jahre sind ganze Zahlen, Ende nicht vor Beginn', () => {
    const invalid = timeline
        .filter((entry) => {
            if (!Number.isInteger(entry.startYear)) {
                return true;
            }

            if (entry.endYear === undefined) {
                return false;
            }

            return !Number.isInteger(entry.endYear) || entry.endYear < entry.startYear;
        })
        .map((entry) => entry.id);

    assertDeepEquals(invalid, []);
});

/* ---------- Skills ---------- */

test('Daten: Jede Skill-Gruppen-id kommt nur einmal vor', () => {
    assertDeepEquals(findDuplicates(skillGroups.map((group) => group.id)), []);
});

test('Daten: Jede Skill-Gruppe hat einen vollständigen Titel und mindestens einen Skill', () => {
    const invalid = skillGroups
        .filter((group) => !isCompleteLocalizedText(group.title) || group.skills.length === 0)
        .map((group) => group.id);

    assertDeepEquals(invalid, []);
});
