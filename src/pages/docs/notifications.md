---
layout: ../../layouts/Docs.astro
description: "How EmberTerm tells you that a pane needs you, and how to set it up for Claude Code."
---
Start something long, go to another tab, and let EmberTerm call you back.

## What you see

| Where you are | What EmberTerm shows |
|---|---|
| In that pane | Nothing, you are already there |
| In another pane of the tab | A yellow ring around the pane |
| In another tab | A **needs you** badge on the tab |
| In another app | A desktop notification as well |

`Ctrl+Shift+A` goes to the pane that asked last. On Windows, a click on the notification goes to its pane too.

## When a pane asks for you

- A program sends a notification with `OSC 9` or `OSC 777`.
- A program rings the bell while a command is running.
- A command that took 10 seconds or more ends. This does not work in cmd.

**Settings → Notifications** has a switch for programs that ask, one for long commands, the number of seconds that counts as long, and the bell sound.

## Claude Code

Claude Code sends nothing in a terminal that it does not recognize. To have it ring the bell when it needs your permission or is done, add this to `~/.claude/settings.json`:

```json
{ "preferredNotifChannel": "terminal_bell" }
```

If the file already has settings, add only the `preferredNotifChannel` entry to them.

## From your own scripts

In bash or zsh, this asks for you with a message of your own:

```sh
printf '\e]9;The backup is done\a'
```

The message shows in the desktop notification, as plain text under the name of the tab.

## macOS

The desktop notification comes from Script Editor, and a click on it does not open the pane. Use `Cmd+Shift+A` instead.
