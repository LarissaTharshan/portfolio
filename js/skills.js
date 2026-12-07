import {localize} from './i18n.js';

/**
 * @typedef {import('./data/skills.js').SkillGroup} SkillGroup
 */

/**
 * Erstellt den Block für eine Skill-Gruppe: Überschrift und Liste der Skills als Tags.
 * Alle Texte werden über textContent gesetzt, nie über innerHTML.
 *
 * @param {SkillGroup} group - Die Gruppe, die dargestellt wird.
 * @param {string} language - Aktuelle Sprache für mehrsprachige Titel.
 * @returns {HTMLDivElement} Ein div-Element mit der Klasse "skill-group".
 */
export function createSkillGroup(group, language) {
    const block = document.createElement('div');
    block.className = 'skill-group';

    const title = document.createElement('h3');
    title.textContent = localize(group.title, language);
    block.append(title);

    const list = document.createElement('ul');
    list.className = 'tag-list';

    for (const skill of group.skills) {
        const item = document.createElement('li');
        item.className = 'tag';
        item.textContent = skill;
        list.append(item);
    }

    block.append(list);

    return block;
}

/**
 * Ersetzt den Inhalt eines Containers durch Blöcke für alle Skill-Gruppen.
 *
 * @param {HTMLElement} container - Das Element, in das die Blöcke kommen.
 * @param {SkillGroup[]} groups - Die Gruppen in der gewünschten Reihenfolge.
 * @param {string} language - Aktuelle Sprache für mehrsprachige Titel.
 * @returns {void}
 */
export function renderSkills(container, groups, language) {
    const fragment = document.createDocumentFragment();

    for (const group of groups) {
        fragment.append(createSkillGroup(group, language));
    }

    container.replaceChildren(fragment);
}
