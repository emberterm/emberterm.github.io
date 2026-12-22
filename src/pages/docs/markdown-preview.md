---
layout: ../../layouts/Docs.astro
description: "Read a Markdown file beside the terminal, with live reload."
---
Read a `.md` file next to your shell, formatted, without leaving the terminal.

## Open a file

- **From the output:** Ctrl+click a name that ends in `.md` or `.markdown`, for example after `ls` or `git status`. On macOS, Cmd+click. File names with spaces are not recognized.
- **From a dialog:** press `Ctrl+Shift+M` and pick a file.
- **After `cat`:** turn on **Settings → Terminal → Open Markdown after cat**. Then `cat README.md` prints the file and opens it too. It also works with `bat`, `less`, `more`, `type`, `glow`, `mdcat` and `Get-Content`. This is off by default, and does not work in cmd.

## Read it

The file opens in a column beside the terminal. Drag the divider to make it wider, and use the arrows at the top to go back after you follow a link to another file.

The preview reloads when the file changes, so you can edit in one place and read in the other. Press `Ctrl+Shift+M` again to close it.

## Limits

- Files up to 1 MB, and images up to 5 MB.
- Images from the web are not loaded. You see a note in their place.
- Files on a network share or an [SSH host](/docs/ssh/) are not opened. Files inside WSL are.
- The preview is not part of the saved session.
