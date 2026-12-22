// Landing page copy. It follows the README of emberterm/emberterm: change both together.
export const forYou = [
  ['🔁', 'tired of a terminal that forgets your tabs, or fails to start after an update'],
  ['🐚', 'using Git Bash, WSL, PowerShell and cmd side by side'],
  ['🤖', 'running AI coding tools, and want to know when one is waiting for you'],
  ['🪟', 'keeping a server, its logs and a shell in view in one tab'],
  ['📖', 'reading Markdown files without leaving the terminal'],
  ['🔒', 'careful about what your terminal sends, saves and lets programs do'],
];

export interface Feature { title: string; body: string; href?: string }

export const tabs: Feature[] = [
  { title: 'Session restore', body: 'Every tab, title and folder comes back, with its panes and their last 10 commands. Press Up.', href: '/docs/session-restore/' },
  { title: 'A shell per tab', body: 'Git Bash, WSL, PowerShell or cmd on Windows, your login shell on macOS.', href: '/docs/settings/#profiles' },
  { title: 'Split panes', body: 'As many per tab as fit, with the same shell and folder or another one.', href: '/docs/tabs-and-panes/' },
  { title: 'Workspaces', body: 'Save a set of tabs under a name and open it again later.', href: '/docs/workspaces/' },
  { title: 'SSH hosts', body: 'Your ~/.ssh/config hosts are in the menu. EmberTerm runs your own ssh and never handles a password or key.', href: '/docs/ssh/' },
  { title: 'Tidy tabs', body: 'Drag, duplicate and rename. Closing one with a program running asks first.', href: '/docs/tabs-and-panes/#tabs' },
];

export const output: Feature[] = [
  { title: 'Tells you when it needs you', body: 'A badge on the tab, a ring around the pane, and a desktop notification while the window is in the background.', href: '/docs/notifications/' },
  { title: 'Finds your commands again', body: 'Jump from prompt to prompt. A red bar marks each command that failed (not in cmd).', href: '/docs/output/' },
  { title: 'Markdown preview', body: 'Ctrl+click a .md name to read the file beside the terminal. It reloads when the file changes.', href: '/docs/markdown-preview/' },
  { title: 'Copy for an AI assistant', body: 'The last command and its output as text, with secrets masked.', href: '/docs/output/#copy-the-last-command' },
];

export const safe: Feature[] = [
  { title: 'Fast under load', body: 'WebGL rendering, and heavy output is batched so a flood does not freeze the window.' },
  { title: 'Safe defaults', body: 'Programs cannot set your clipboard unless you allow it. No account, no telemetry.', href: '/docs/privacy-and-security/' },
  { title: 'Updates that ask first', body: 'See what changed in every release since yours. Nothing installs until you click Install.', href: '/docs/install/#updates' },
  { title: 'Hard to break', body: 'A broken config, profile or session file is moved aside with a message and never blocks startup.', href: '/docs/troubleshooting/' },
];

export const shortcuts: [string[], string][] = [
  [['Ctrl+Shift+P'], 'Command palette'],
  [['Ctrl+Shift+T'], 'New tab'],
  [['Ctrl+Shift+\\', 'Ctrl+Shift+-'], 'Split side by side, or stacked'],
  [['Ctrl+Alt+arrows'], 'Move between panes'],
  [['Ctrl+Shift+W'], 'Close the pane, or the tab with its last pane'],
  [['Ctrl+Shift+Up', 'Ctrl+Shift+Down'], 'Previous or next command'],
  [['Ctrl+Shift+A'], 'Go to the pane that needs you'],
  [['Ctrl+Shift+E'], 'Copy the last command and its output'],
];

export interface Theme {
  name: string;
  bg: string; fg: string;
  red: string; green: string; yellow: string; blue: string; magenta: string; cyan: string;
}

// Values come from packages/app/src/theme/themes in the emberterm repo.
export const themes: Theme[] = [
  { name: 'Ember Dark', bg: '#16120f', fg: '#efe6dd', red: '#ff7a6b', green: '#9ccf7a', yellow: '#f0b24a', blue: '#7fb4ea', magenta: '#d79be0', cyan: '#72c7bd' },
  { name: 'Ember Light', bg: '#ffffff', fg: '#24292f', red: '#cf222e', green: '#116329', yellow: '#4d2d00', blue: '#0969da', magenta: '#8250df', cyan: '#1b7c83' },
  { name: 'Tokyo Night', bg: '#1a1b26', fg: '#a9b1d6', red: '#f7768e', green: '#9ece6a', yellow: '#e0af68', blue: '#7aa2f7', magenta: '#ad8ee6', cyan: '#449dab' },
  { name: 'Catppuccin Mocha', bg: '#1e1e2e', fg: '#cdd6f4', red: '#f38ba8', green: '#a6e3a1', yellow: '#f9e2af', blue: '#89b4fa', magenta: '#f5c2e7', cyan: '#94e2d5' },
  { name: 'Dracula', bg: '#282a36', fg: '#f8f8f2', red: '#ff5555', green: '#50fa7b', yellow: '#f1fa8c', blue: '#bd93f9', magenta: '#ff79c6', cyan: '#8be9fd' },
  { name: 'GitHub Dark', bg: '#0d1117', fg: '#e6edf3', red: '#ff7b72', green: '#3fb950', yellow: '#d29922', blue: '#58a6ff', magenta: '#bc8cff', cyan: '#39c5cf' },
  { name: 'Solarized Dark', bg: '#002b36', fg: '#839496', red: '#dc322f', green: '#859900', yellow: '#b58900', blue: '#268bd2', magenta: '#d33682', cyan: '#2aa198' },
  { name: 'Blueprint', bg: '#0c2d57', fg: '#eaf2ff', red: '#ff9b8f', green: '#9be8b0', yellow: '#ffd166', blue: '#8cc4ff', magenta: '#e0b3ff', cyan: '#7fe3f0' },
  { name: 'Amber CRT', bg: '#170d02', fg: '#ffb648', red: '#ff7a45', green: '#d9b526', yellow: '#ffcf4d', blue: '#e0a066', magenta: '#ff9b7a', cyan: '#e8c48a' },
  { name: 'Moss', bg: '#141c14', fg: '#dbe5cf', red: '#e58a6a', green: '#9ccc65', yellow: '#d9c25a', blue: '#83b5b0', magenta: '#cba0b8', cyan: '#7fcfa4' },
  { name: 'Aubergine', bg: '#23122b', fg: '#f3e6f5', red: '#ff8096', green: '#b8f04a', yellow: '#ffc66b', blue: '#9db4ff', magenta: '#f08be0', cyan: '#6fe0d0' },
  { name: 'Newsprint', bg: '#eceae4', fg: '#1f1e1b', red: '#b3261e', green: '#2f6130', yellow: '#775100', blue: '#1f4e8c', magenta: '#7a3480', cyan: '#14605f' },
  { name: 'High Contrast', bg: '#000000', fg: '#ffffff', red: '#ff8080', green: '#5cff5c', yellow: '#ffd400', blue: '#8abaff', magenta: '#ff9cff', cyan: '#4dffff' },
];
