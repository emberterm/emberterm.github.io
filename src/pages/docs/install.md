---
layout: ../../layouts/Docs.astro
description: "Install EmberTerm on Windows or macOS, get past the first-launch warning, and keep it up to date."
---
Download the latest build from the [install section](/#install) or from [GitHub Releases](https://github.com/emberterm/emberterm/releases/latest). You do this once; later versions install from inside the app.

| System | File |
|---|---|
| Windows | `-setup.exe`, or the `.msi` |
| macOS 12 or later, Apple silicon and Intel | `.dmg` |

There is no Linux build yet. [Issue 40](https://github.com/emberterm/emberterm/issues/40) tracks it.

## Windows

1. Download the `-setup.exe` file and run it.
2. If SmartScreen shows a warning, choose **More info**, then **Run anyway**.

EmberTerm uses WebView2, which comes with Windows 11.

## macOS

macOS blocks the first launch, once.

1. Open the `.dmg` and drag EmberTerm to **Applications**.
2. Try to open EmberTerm. macOS blocks it.
3. Go to **System Settings → Privacy & Security** and scroll to **Security**.
4. Click **Open Anyway** next to the EmberTerm message, and confirm with your password or Touch ID.

On macOS 15 and later, right-click and **Open** no longer gets past the block. From a terminal, this command clears it too:

```sh
xattr -dr com.apple.quarantine /Applications/EmberTerm.app
```

## Why your system warns you

The Windows installers are not code-signed yet, so Windows cannot tell who made them. The macOS builds are ad-hoc signed but not notarized, because notarization needs a paid Apple Developer Program membership. [Issue 62](https://github.com/emberterm/emberterm/issues/62) has the signing plan.

If you would rather not run an unsigned build, the code is open and you can [build it from source](#build-from-source).

## Updates

Open **Settings → About** and click **Check for updates**. EmberTerm shows what changed in every release since yours. Nothing is downloaded or installed until you click **Install**. Then EmberTerm restarts, and your tabs come back.

Each update is checked against the project's own signing key before it is installed.

## Build from source

You need [Rust](https://rustup.rs) 1.85 or later, [Node.js](https://nodejs.org) 22 or later and [pnpm](https://pnpm.io) 9 or later, with WebView2 on Windows or the Xcode command line tools on macOS.

```sh
git clone https://github.com/emberterm/emberterm
cd emberterm
pnpm install
pnpm dev
```

The [README](https://github.com/emberterm/emberterm#development) has the commands for tests and installers.
