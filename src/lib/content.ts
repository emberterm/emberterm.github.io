// Copy is final (see design/Main.dc.html); edit text here, not in components.
export const features = [
  { n: '01', title: 'Session restore', body: "Closing and reopening brings back every tab, split, title and folder, plus each tab's last 10 commands. Press Up to recall them. Window size and position come back too." },
  { n: '02', title: 'Splits', body: 'Side by side or stacked, with any shell in each pane.' },
  { n: '03', title: 'Markdown preview', body: 'Ctrl+click a .md name in the output, or press Ctrl+Shift+M, to read the file rendered beside the terminal. It reloads when the file changes.' },
  { n: '04', title: 'Tabs you can manage', body: 'Drag to reorder and Duplicate from the right-click menu. A dot marks a tab that is running a command or has new output, and closing a busy tab asks first.' },
  { n: '05', title: 'Copy, paste, find', body: 'Ctrl+C with a selection, Ctrl+V, a right-click menu, and Ctrl+Shift+F to search the scrollback.' },
  { n: '06', title: 'Command palette', body: 'Ctrl+Shift+P for tabs, profiles, splits, themes and the Markdown preview.' },
  { n: '07', title: 'Status bar', body: 'Shell, folder, git branch and changes, size and clock at a glance.' },
  { n: '08', title: 'Updates that ask first', body: 'Check for updates shows what changed in every release since yours, and installs only when you click Install. Downloads are verified against the project signing key.' },
];

export const hood = [
  { title: 'Clipboard is opt-in', body: 'Programs cannot set your clipboard unless you turn it on, so text from a hostile file or host cannot silently replace what you copied.' },
  { title: 'Hardened git calls', body: 'The status bar runs git without repository locks or fsmonitor, and never in a network path or missing folder.' },
  { title: 'Content Security Policy', body: 'The app window ships with a CSP. Markdown from a file is sanitized and remote images are not loaded, and profile ids are restricted so they cannot reach outside the profiles folder.' },
  { title: 'Pinned release pipeline', body: 'Workflow actions are pinned to commit SHAs and kept current by Dependabot.' },
];

const words = ['Git Bash', 'WSL', 'PowerShell', 'cmd', 'session restore', 'split panes', 'command palette', 'Markdown preview', 'VS Code themes', 'no telemetry', 'MIT licensed'];
// Doubled so the -50% translate loops without a visible jump.
export const ticker = [...words, ...words];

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

// Deterministic so server and client agree and there is no layout shift.
export const sparks = Array.from({ length: 16 }, (_, i) => ({
  left: `${((i * 37 + 11) % 96) + 2}%`,
  size: `${3 + ((i * 5) % 5)}px`,
  dur: `${7 + ((i * 3) % 7)}s`,
  delay: `-${((i * 1.7) % 9).toFixed(1)}s`,
}));
