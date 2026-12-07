/**
 * Texte einer Sprache: Schlüssel → Text.
 * Platzhalter stehen in geschweiften Klammern, z. B. "{title}".
 *
 * @typedef {Object.<string, string>} Dictionary
 */

/**
 * Alle Sprachen: Sprachcode → Texte.
 *
 * @typedef {Object.<string, Dictionary>} Translations
 */

/** @type {Translations} */
export const translations = {
    de: {
        'page.title': 'Larissa Tharshan – Portfolio',
        'skip.link': 'Zum Inhalt springen',
        'nav.label': 'Hauptnavigation',
        'nav.about': 'Über mich',
        'nav.path': 'Werdegang',
        'nav.projects': 'Projekte',
        'nav.skills': 'Skills',
        'nav.contact': 'Kontakt',
        'language.label': 'Sprache',
        'theme.label': 'Dunkler Modus',
        'about.text': 'Vom KV bei der UBS über die Passerelle ins Informatikstudium: Ich habe mir meinen Weg in die Technik bewusst erarbeitet und schliesse im Sommer 2027 an der FHNW ab (iCompetence). Am meisten begeistert mich, wenn Systeme automatisch und zuverlässig laufen, ob Container auf Kubernetes, ein GitOps-Deployment oder eine getestete Web-App wie diese Seite. Ab September 2027 suche ich meine erste Stelle in DevOps oder Platform Engineering und bringe aus der Bankenwelt Sorgfalt und Verantwortungsbewusstsein mit.',
        'path.heading': 'Werdegang',
        'projects.heading': 'Projekte',
        'skills.heading': 'Skills',
        'contact.heading': 'Kontakt',
        'contact.email': 'E-Mail:',
        'filter.label': 'Projekte nach Technologie filtern',
        'filter.all': 'Alle',
        'project.repoLink': 'Zum Repository',
        'project.repoLabel': 'Zum Repository von {title}',
        'project.tags': 'Technologien',
        'period.since': 'seit {year}',
        'results.one': '{count} Projekt angezeigt',
        'results.other': '{count} Projekte angezeigt'
    },
    en: {
        'page.title': 'Larissa Tharshan – Portfolio',
        'skip.link': 'Skip to content',
        'nav.label': 'Main navigation',
        'nav.about': 'About me',
        'nav.path': 'Career',
        'nav.projects': 'Projects',
        'nav.skills': 'Skills',
        'nav.contact': 'Contact',
        'language.label': 'Language',
        'theme.label': 'Dark mode',
        'about.text': 'From a commercial apprenticeship at UBS, via the Passerelle bridging programme, to computer science: I deliberately worked my way into tech and will graduate from FHNW (iCompetence) in summer 2027. What excites me most is systems that run automatically and reliably, whether containers on Kubernetes, a GitOps deployment or a tested web app like this site. From September 2027, I am looking for my first role in DevOps or platform engineering, bringing the diligence and sense of responsibility I learned in banking.',
        'path.heading': 'Career',
        'projects.heading': 'Projects',
        'skills.heading': 'Skills',
        'contact.heading': 'Contact',
        'contact.email': 'Email:',
        'filter.label': 'Filter projects by technology',
        'filter.all': 'All',
        'project.repoLink': 'View repository',
        'project.repoLabel': 'View repository for {title}',
        'project.tags': 'Technologies',
        'period.since': 'since {year}',
        'results.one': '{count} project shown',
        'results.other': '{count} projects shown'
    }
};
