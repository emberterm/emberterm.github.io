---
layout: ../../layouts/Docs.astro
description: "Every setting and its default, shell profiles, and where the files are."
---
Open Settings with `Ctrl+,` or the gear in the title bar. The search box finds a setting by name from any page, and you can change it right in the results.

## All settings

### Appearance

| Setting | Default |
|---|---|
| Theme | Ember Dark |
| Font | JetBrains Mono, then Cascadia Code, then Fira Code |
| Size | 13 px (8 to 48) |
| Line height | 1.2 (1 to 2) |
| Bold in bright colors | On |
| Cursor shape | Block (or bar, or underline) |
| Cursor blink | On |
| Padding | 8 px (0 to 64) |

### Terminal

| Setting | Default |
|---|---|
| Ask before closing a running program | On |
| Scrollback, for new tabs | 10,000 lines (100 to 100,000) |
| Open Markdown after `cat` | Off |
| Let programs set the clipboard | Off |

Turn on the last one if you copy from tmux or vim over SSH. [Privacy and security](/docs/privacy-and-security/#the-clipboard) explains why it is off.

### Notifications

| Setting | Default |
|---|---|
| A program asks for me | On |
| A long command finishes | On |
| Long means at least | 10 seconds (1 to 3600) |
| Bell sound | On |

## Profiles

A profile is a shell with its arguments, start folder and environment variables. **Settings → Profiles** lists yours, and under **Found on this computer** the shells you can add. On Windows, that covers Git Bash, WSL, PowerShell, Windows PowerShell and cmd; on macOS, zsh and bash.

Click **Make default** to choose the one that new tabs use. The arrow beside `+` opens a tab with any other.

You can also write a profile by hand, as a TOML file in the `profiles` folder:

```toml
id = "work"
name = "Work"
shell = "pwsh.exe"
args = ["-NoLogo"]
cwd = "~/work"

[env]
NODE_ENV = "development"
```

Give each profile its own `id`, made of letters, digits, `-` and `_`, and name the file after it: `work.toml`.

## Where the files are

| System | Settings folder |
|---|---|
| Windows | `%APPDATA%\ember` |
| macOS | `~/Library/Application Support/ember` |

| File | Holds |
|---|---|
| `config.toml` | Settings and imported themes |
| `profiles/*.toml` | One shell profile each |
| `session.json` | Your tabs, folders and last commands |
| `workspaces/*.json` | One [workspace](/docs/workspaces/) each |

You can edit `config.toml` and the profiles while EmberTerm runs. It picks up the change when you save.

## If a file is broken

A file with an error never stops EmberTerm from starting. The file is renamed, for example to `config.toml.broken-` and a number, you get a message, and the defaults are used. Fix the text and rename the file to get your settings back.

While EmberTerm runs, a broken `config.toml` stays where it is, and EmberTerm does not save over it until you fix it.
