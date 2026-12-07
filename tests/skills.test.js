import {test, assertEquals, assertDeepEquals} from './runner.js';
import {createSkillGroup, renderSkills} from '../js/skills.js';

/**
 * Erzeugt eine kleine Test-Gruppe, unabhängig von den echten Daten.
 *
 * @param {string} id - Kennung der Test-Gruppe.
 * @param {string[]} skills - Skills der Test-Gruppe.
 * @returns {import('../js/data/skills.js').SkillGroup} Eine Test-Gruppe.
 */
function makeGroup(id, skills) {
    return {
        id,
        title: `Gruppe ${id}`,
        skills
    };
}

/* createSkillGroup */

test('createSkillGroup: Titel steht im h3', () => {
    const block = createSkillGroup(makeGroup('a', ['X']), 'de');
    assertEquals(block.querySelector('h3').textContent, 'Gruppe a');
});

test('createSkillGroup: ein Tag pro Skill, in der gegebenen Reihenfolge', () => {
    const block = createSkillGroup(makeGroup('a', ['Docker', 'Git', 'SQL']), 'de');
    const tags = [...block.querySelectorAll('.tag')].map((tag) => tag.textContent);
    assertDeepEquals(tags, ['Docker', 'Git', 'SQL']);
});

test('createSkillGroup: Titel erscheint in der gewählten Sprache', () => {
    const group = makeGroup('a', ['X']);
    group.title = {de: 'Werkzeuge', en: 'Tools'};
    const block = createSkillGroup(group, 'en');
    assertEquals(block.querySelector('h3').textContent, 'Tools');
});

test('createSkillGroup: HTML im Skill wird als Text angezeigt (XSS-Schutz)', () => {
    const htmlSkill = '<img src="x">';
    const block = createSkillGroup(makeGroup('a', [htmlSkill]), 'de');
    assertEquals(block.querySelector('img'), null);
    assertEquals(block.querySelector('.tag').textContent, htmlSkill);
});

/* renderSkills */

test('renderSkills: ein Block pro Gruppe, alter Inhalt wird ersetzt', () => {
    const container = document.createElement('div');
    container.textContent = 'alt';
    renderSkills(container, [makeGroup('a', ['X']), makeGroup('b', ['Y'])], 'de');
    assertEquals(container.querySelectorAll('.skill-group').length, 2);
    assertEquals(container.textContent.includes('alt'), false);
});
