---
layout: ../../layouts/Docs.astro
description: "Pick a shell, split a tab, meet the command palette, and see your session come back."
---
A short tour of EmberTerm. On macOS, press Cmd where these pages say Ctrl.

## Pick a theme and a shell

The first launch asks for two things: a theme and your default shell. EmberTerm lists the shells it finds on your computer. Choose one of each and click **Get Started**. You can change both later in [Settings](/docs/settings/).

## Open a tab with another shell

`Ctrl+Shift+T` or the `+` button opens a tab with your default shell. The arrow beside `+` lists your other profiles, and the [SSH hosts](/docs/ssh/) from your SSH config.

If a shell you use is not in the list, add it in **Settings → Profiles**, under **Found on this computer**.

## Split it

Press `Ctrl+Shift+\` to put a second pane beside the first, or `Ctrl+Shift+-` to put it below. The new pane starts with the same shell in the same folder. `Ctrl+Alt+arrows` move between panes, and `Ctrl+Shift+W` closes the one you are in.

## The command palette

`Ctrl+Shift+P` opens a search box for almost everything: new tabs, profiles, SSH hosts, splits with another shell, workspaces and themes. Type a few letters and press Enter.

## Close it and open it again

Go to a folder, run a command, and close EmberTerm. When you open it again, the tab is back in the same folder. Press Up to get your last commands.

This works in Git Bash, WSL, PowerShell and zsh, but not in cmd. [Session restore](/docs/session-restore/) explains what is kept and what is not.
