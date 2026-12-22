// The docs in reading order: the sidebar and the previous / next links come from this list.
// Each page is src/pages/docs/<slug>.md; the empty slug is /docs/.
const list: [group: string, pages: [slug: string, title: string][]][] = [
  ['Getting started', [['', 'Introduction'], ['install', 'Install'], ['first-steps', 'First steps']]],
  ['Using EmberTerm', [
    ['tabs-and-panes', 'Tabs and panes'],
    ['session-restore', 'Session restore'],
    ['workspaces', 'Workspaces'],
    ['ssh', 'SSH hosts'],
    ['notifications', 'Notifications'],
    ['output', 'Working in the output'],
    ['markdown-preview', 'Markdown preview'],
  ]],
  ['Make it yours', [
    ['themes', 'Themes'],
    ['settings', 'Settings and profiles'],
    ['keyboard-shortcuts', 'Keyboard shortcuts'],
  ]],
  ['Help', [
    ['privacy-and-security', 'Privacy and security'],
    ['troubleshooting', 'FAQ and troubleshooting'],
  ]],
];

export const groups = list.map(([name, pages]) => ({
  name,
  pages: pages.map(([slug, title]) => ({ title, href: slug ? `/docs/${slug}/` : '/docs/' })),
}));

export const pages = groups.flatMap((g) => g.pages);
