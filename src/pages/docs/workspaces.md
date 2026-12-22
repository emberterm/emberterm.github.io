---
layout: ../../layouts/Docs.astro
description: "Save a set of tabs under a name and open it again later."
---
A workspace is a set of tabs with a name. Save one for each project, and open it when you need it.

## Save a workspace

1. Open the command palette with `Ctrl+Shift+P`.
2. Choose **Save tabs as workspace…**
3. Type a name, clear the tabs you do not want, and click **Save workspace**.

It keeps the tabs with their panes, titles, shells and folders. If the name is taken, EmberTerm asks before it replaces the old one.

## Open a workspace

Open the command palette and type the name of the workspace. Its tabs open next to the ones you have; nothing is closed.

If a profile of the workspace no longer exists, your default profile is used. SSH panes wait for Enter before they connect.

## Delete a workspace

Choose **Delete workspace…** in the command palette, then pick one.

## Share a workspace

Each workspace is one JSON file in the `workspaces` folder of your [settings folder](/docs/settings/#where-the-files-are). It never contains your command history, and it cannot hold a command to run. It does contain your folder paths, tab titles and the names of SSH hosts, so read it before you share it.
