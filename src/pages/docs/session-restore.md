---
layout: ../../layouts/Docs.astro
description: "What comes back when you reopen EmberTerm, how it works, and what is never saved."
---
When you open EmberTerm again, your last session is back. You do not have to save anything.

## What comes back

- Every tab, in order, with its title
- The panes of each tab, with their dividers where you left them
- The shell and folder of each pane
- The last 10 commands of each pane: press Up to get them
- The size and position of the window

The shells themselves are new. Programs that were running are not started again, and the old output is not kept.

[SSH panes](/docs/ssh/) come back too, but wait for Enter before they connect.

## Which shells support it

| Shell | Folder | Last commands |
|---|---|---|
| Git Bash, WSL (bash) | Yes | Yes |
| PowerShell | Yes | Yes |
| zsh | Yes | Yes |
| cmd | No | No |

Shells that are not in this table, such as fish, open normally, but start in the folder of their profile and without earlier commands.

## How it works

EmberTerm adds a small prompt hook when it starts your shell. After each command, the hook tells EmberTerm the current folder and the command. It does not change your startup files.

For zsh, EmberTerm uses a `ZDOTDIR` of its own that loads your startup files first, from your own `ZDOTDIR` if you set one, and then adds its hooks. On macOS, a profile without arguments starts zsh or bash as a login shell, as Terminal does.

The same hook tells EmberTerm when a command is running in Git Bash, WSL (with bash 4.4 or later) and zsh. That makes the question before closing a pane accurate. It also marks [failed commands](/docs/output/).

## What is never saved

A command is left out of the saved session when it:

- starts with a space
- spans several lines, or is very long
- looks like it holds a secret, such as `token=` or `password:`

> The check for secrets is a safety net and can miss one. When a command holds a secret, start it with a space.

The session is a plain file, `session.json`, in the [settings folder](/docs/settings/#where-the-files-are).

## My folder does not come back

In Git Bash and WSL, look for a line in your `~/.bashrc` that assigns `PROMPT_COMMAND=...` or `PS0=...`. It replaces the hook. Append to it instead:

```sh
PROMPT_COMMAND="${PROMPT_COMMAND:+$PROMPT_COMMAND;}your_command"
```

EmberTerm does not restore network folders (`\\server\share`), because opening one can send your Windows login hash to that server. Those panes start in the folder of their profile.
