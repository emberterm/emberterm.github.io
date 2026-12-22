---
layout: ../../layouts/Docs.astro
description: "Answers to common questions and fixes for common problems."
---
Short answers first. If yours is not here, [open an issue](https://github.com/emberterm/emberterm/issues).

## My system will not open EmberTerm

The builds are not signed for Windows or notarized for macOS yet, so the first launch needs your OK. [Install](/docs/install/) shows the steps for each system.

## Is there a Linux version?

Not yet. [Issue 40](https://github.com/emberterm/emberterm/issues/40) tracks it.

## My folder or last commands do not come back

- **In cmd**, they cannot: EmberTerm has no hook for it.
- **In Git Bash or WSL**, your `~/.bashrc` may replace the hook. See [the fix](/docs/session-restore/#my-folder-does-not-come-back).
- **On a network share**, the folder is not restored, on purpose.
- **Commands** that start with a space or look like they hold a secret are not saved.

## Claude Code does not notify me

It sends nothing in a terminal that it does not recognize. [Turn on its bell](/docs/notifications/#claude-code).

## tmux or vim over SSH cannot reach my clipboard

Turn on **Settings → Terminal → Let programs set the clipboard**. Read [why it is off](/docs/privacy-and-security/#the-clipboard) first.

## A shell is missing from the menu

Add it in **Settings → Profiles**. Shells that EmberTerm finds are under **Found on this computer**. For any other, make a new profile and enter its program.

## My SSH hosts are not listed

EmberTerm needs an `ssh` program on your `PATH` and named hosts in `~/.ssh/config`. Patterns with `*` or `?` are not listed. See [SSH hosts](/docs/ssh/#which-hosts-are-listed).

## This pane is too small to split

Each half needs at least 20 columns and 5 rows. Make the window bigger or the font smaller.

## Ember Dark looks different since 2.0

It is a warm charcoal now. Pick **GitHub Dark** in **Settings → Appearance** to get the old look back.

## Ctrl+Shift+W does not close my tab anymore

Since 2.0 it closes the pane you are in, and the tab with its last pane.

## My settings are gone and there is a ".broken" file

The file had an error, so EmberTerm set it aside and started with the defaults. [Fix it and rename it](/docs/settings/#if-a-file-is-broken).

## How do I start over?

Close EmberTerm and rename the [settings folder](/docs/settings/#where-the-files-are). The next launch begins with the welcome screen. Rename it back to undo that.
