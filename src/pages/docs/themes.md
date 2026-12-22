---
layout: ../../layouts/Docs.astro
description: "Choose one of 13 color schemes, import a VS Code theme, or write your own."
---
EmberTerm has 13 color schemes, and it reads VS Code themes.

## Switch themes

Open **Settings → Appearance** and click a card, or type the name of a theme in the command palette (`Ctrl+Shift+P`).

![Settings, Appearance: a preview card for each color scheme](../../assets/themes.png)

| Theme | Kind |
|---|---|
| Ember Dark | Dark, the default |
| Ember Light | Light |
| Tokyo Night | Dark |
| Catppuccin Mocha | Dark |
| Dracula | Dark |
| GitHub Dark | Dark |
| Solarized Dark | Dark |
| Blueprint | Dark |
| Amber CRT | Dark |
| Moss | Dark |
| Aubergine | Dark |
| Newsprint | Light |
| High Contrast | Dark, with every color at 7:1 or more except normal black |

Ember Dark was close to GitHub Dark before version 2.0. Pick **GitHub Dark** to get that look back.

## Import a VS Code theme

1. Find a theme on the [VS Code Marketplace](https://marketplace.visualstudio.com/search?target=VSCode&category=Themes).
2. Get its `.json` file from the source of the extension, usually in a `themes` folder.
3. In **Settings → Appearance**, click **Import VS Code theme…**
4. Paste the JSON and click **Import**.

The theme is stored in your `config.toml`, so it is still there after a restart.

## Write your own

A theme is a JSON file with VS Code color names. You need only the colors you want to change; the others use safe dark defaults.

```json
{
  "name": "My Theme",
  "type": "dark",
  "colors": {
    "terminal.background": "#101418",
    "terminal.foreground": "#e6edf3",
    "terminal.ansiRed": "#ff7b72",
    "terminal.ansiGreen": "#7ee787",
    "editor.background": "#101418",
    "sideBar.background": "#0a0d10",
    "focusBorder": "#ff6b35"
  }
}
```

- The `terminal.*` colors are for the text in the terminal.
- `editor`, `sideBar`, `tab` and `statusBar` colors are for the window around it.
- `focusBorder` is the accent color: the active tab, buttons and links.
- `tokenColors` and other parts of a VS Code theme are ignored.

The [theming guide](https://github.com/emberterm/emberterm/blob/main/docs/theming.md) lists the keys that EmberTerm reads.
