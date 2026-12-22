---
layout: ../../layouts/Docs.astro
description: "Open the hosts of your SSH config in a tab or a split."
---
EmberTerm reads the hosts of your `~/.ssh/config` and puts them in its menus. It runs your own `ssh`, so it never handles a password or a key.

## Open a host

Click the arrow beside `+` and pick a host under **SSH hosts**. The menu shows the first six; **All hosts…** opens the full list in the command palette. In the palette, you can also open a host in a split: type "split" and part of its name.

## Which hosts are listed

A host in your config like this one shows up as `staging`:

```txt
Host staging
  HostName 10.0.0.5
  User deploy
```

- Files that you add with `Include` are read too.
- Patterns such as `Host *` or `web-?` are not listed, because they do not name one host.
- The list is read again each time you open the menu, so a new host shows up right away.
- Nothing is listed if there is no `ssh` program on your `PATH`.

Ports, keys, jump hosts and everything else stay in your SSH config, and `ssh` reads them as always.

## When the connection drops

The pane stays open with its output and says "Press Enter to connect". SSH panes wait in the same way when a session or workspace is opened: EmberTerm never connects by itself.

If you log out normally, the pane closes like any other.

## What works differently

- The folder on the remote computer is not restored.
- Files on an SSH host cannot open in the [Markdown preview](/docs/markdown-preview/).
