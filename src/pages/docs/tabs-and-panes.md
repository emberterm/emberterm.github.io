---
layout: ../../layouts/Docs.astro
description: "Open, move, rename and close tabs, and split them into panes."
---
Each tab has its own shell, and each tab can hold several panes.

## Tabs

| To | Do this |
|---|---|
| Open a tab | `Ctrl+Shift+T`, or the `+` button |
| Open a tab with another shell | The arrow beside `+` |
| Go to the next or previous tab | `Ctrl+Tab` or `Ctrl+Shift+Tab` |
| Move a tab | Drag it, or `Ctrl+Shift+PageUp` and `Ctrl+Shift+PageDown` |
| Rename a tab | Double-click its title |
| Duplicate a tab | Right-click it and choose **Duplicate** |

A dot on a tab in the background means that a command is running there or that it has new output. A **needs you** badge means that a program is [waiting for you](/docs/notifications/).

## Split a pane

- `Ctrl+Shift+\` splits the pane you are in side by side.
- `Ctrl+Shift+-` splits it into one above the other.

The new pane has the same shell and folder. For another shell, open the command palette with `Ctrl+Shift+P` and type "split": it lists both directions for every profile and SSH host.

You can split as often as you like, as long as both halves keep at least 20 columns and 5 rows. Drag the divider between two panes to resize them. EmberTerm remembers where you put it.

## Move between panes

`Ctrl+Alt+arrows` go to the pane on that side. A line in the accent color marks the pane you are in, and the tab title and status bar follow it. In a tab with one pane, these keys go to the program instead.

## Close a pane or a tab

`Ctrl+Shift+W` closes the pane you are in. With the last pane, the tab closes too, and with the last tab, the window. A shell that exits closes only its own pane.

If a program is still running, EmberTerm asks first. You can turn that off in **Settings → Terminal**.
