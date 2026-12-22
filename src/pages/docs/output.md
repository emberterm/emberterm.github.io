---
layout: ../../layouts/Docs.astro
description: "Jump between commands, see which ones failed, copy the last command, search and open links."
---
Tools for finding, reading and copying what your commands printed.

## Jump between commands

`Ctrl+Shift+Up` goes to the previous prompt and `Ctrl+Shift+Down` to the next one. The prompt is tinted for a moment, so you see where you landed. In a full-screen program such as vim, these keys go to the program.

This needs a shell that marks its prompts: Git Bash, WSL, PowerShell or zsh.

## Failed commands

A red bar marks a command that failed. Hover over it for the exit code and the time it took. Stopping a command with Ctrl+C does not count as a failure. It works in Git Bash, WSL, PowerShell and zsh, but not in cmd.

## Copy the last command

`Ctrl+Shift+E` copies the last command and its output, with the shell and folder on top. That is handy for an AI assistant or a bug report.

- Values that look like secrets are masked, such as tokens, passwords and private keys. A message says how many.
- Output over 300 lines is shortened: you get the first 40 lines and the end.
- cmd does not mark its prompts, so there you get the last lines on screen instead.

To copy without masking, right-click and choose **Copy last command + output (raw)**.

> Masking can miss a secret. Read the text before you send it to someone.

## Find

`Ctrl+Shift+F` searches the scrollback of the pane. EmberTerm keeps 10,000 lines per pane; you can change that in **Settings → Terminal**.

## Copy and paste

- `Ctrl+C` copies when text is selected. Without a selection, it stops the running program as usual.
- `Ctrl+Shift+C` always copies.
- `Ctrl+V` and `Ctrl+Shift+V` paste.

On macOS, `Cmd+C` copies and `Ctrl+C` always stops the program. The right-click menu has copy and paste too, with **Select all**.

## Links

Click a web address to open it in your browser. Ctrl+click a Markdown file name to open it in the [preview](/docs/markdown-preview/).

## Write a prompt with several lines

`Shift+Enter` adds a new line in Claude Code and other AI coding tools instead of sending the prompt.
