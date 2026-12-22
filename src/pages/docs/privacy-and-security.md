---
layout: ../../layouts/Docs.astro
description: "What EmberTerm sends, what it saves, and what programs in it may do."
---
EmberTerm has no account and no telemetry. It sends nothing about you.

## What goes over the network

EmberTerm contacts one service, and only when you click **Check for updates**: GitHub. It asks `github.com` and `api.github.com` for the latest release and its notes, without a login. Links open in your browser when you click them.

What your shells and programs do is up to them.

## What is saved on your computer

Settings, profiles, workspaces and the session are plain files in your [settings folder](/docs/settings/#where-the-files-are). The session holds your folders and the last 10 commands of each pane. Commands that start with a space or look like they hold a secret [are left out](/docs/session-restore/#what-is-never-saved).

Read these files before you paste them into an issue. They can contain paths and commands.

## The clipboard

A program can ask a terminal to set your clipboard with a hidden code (`OSC 52`). So can a file that you show with `cat`, and it could swap in a command that you then paste. EmberTerm ignores such requests unless you turn on **Settings → Terminal → Let programs set the clipboard**.

## Text from programs and files

- **Links:** only `http` and `https` addresses open.
- **Markdown:** a file is cleaned before it is shown, and images from the web are not loaded.
- **Network paths:** restored folders, the git status and the Markdown preview do not open `\\server\share` paths, because Windows could send your login hash to that server. Files inside WSL are the exception, for the preview.
- **Notifications:** the text from a program is shown as plain text only.

## SSH

EmberTerm runs the `ssh` program on your computer. Passwords, keys and agents stay between you and it, and no connection is made until you ask for one.

## Updates

An update installs only after you click **Install**, and only if it is signed with the project's key. The first download is different: the installers are [not signed for Windows or notarized for macOS](/docs/install/#why-your-system-warns-you) yet.

## Report a problem

Please report a security problem in private: on the [repository](https://github.com/emberterm/emberterm), open the **Security** tab and choose **Report a vulnerability**. The [security policy](https://github.com/emberterm/emberterm/blob/main/SECURITY.md) has the details.
