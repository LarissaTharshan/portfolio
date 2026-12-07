/**
 * @typedef {import('../i18n.js').LocalizedText} LocalizedText
 */

/**
 * Eine Gruppe von Skills, die im Portfolio als Block mit Tags angezeigt wird.
 *
 * @typedef {Object} SkillGroup
 * @property {LocalizedText} title - Name der Gruppe, gleich in allen Sprachen oder pro Sprache.
 * @property {string[]} skills - Die Skills dieser Gruppe in der gewünschten Reihenfolge.
 */

/** @type {SkillGroup[]} */
export const skillGroups = [
    {
        id: 'cloud-devops',
        title: 'Cloud & DevOps',
        skills: ['Docker', 'Kubernetes', 'Git']
    },
    {
        id: 'backend',
        title: 'Backend',
        skills: ['Java', 'SQL']
    },
    {
        id: 'frontend',
        title: 'Frontend',
        skills: ['HTML', 'CSS', 'JavaScript']
    },
    {
        id: 'mobile',
        title: 'Mobile',
        skills: ['Kotlin', 'Swift']
    }
];
