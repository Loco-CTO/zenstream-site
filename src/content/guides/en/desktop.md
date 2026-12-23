---
title: "Windows desktop"
description: "Use the Windows player, system controls and local downloads."
group: Players
order: 12
---

## Get the desktop player

The [desktop player](/download/desktop) is separate from the Windows server launcher. If a stable installer is unavailable, follow the desktop repository’s source setup.

[Desktop source setup](https://github.com/Loco-CTO/zenstream-desktop#deployment)

## Connect

Enter the Orchestrator address, select Connect and sign in. Use Change server on the sign-in screen or in the profile menu to switch servers.

## Save for offline playback

Choose Download on a title and wait for it to appear in Downloads → Saved. You can set the download folder and storage limit in settings.

## Control playback

Use picture-in-picture while working, or control media from the Windows taskbar. Press **Shift + ?** for shortcuts. Choose Quit from the tray to fully exit. Signing out and forgetting a saved server are separate actions.

## Build from source

Use Node.js 24 and pnpm. Clone [Web](https://github.com/Loco-CTO/zenstream) and [Desktop](https://github.com/Loco-CTO/zenstream-desktop) into sibling folders. From their parent directory run the following.

```sh
cd zenstream
pnpm install --frozen-lockfile
cd ../zenstream-desktop
npm ci
npm start
```

## Override desktop defaults

| Environment variable          | Use                                                         |
| ----------------------------- | ----------------------------------------------------------- |
| `ZENSTREAM_ORCHESTRATOR_URL`  | Initial server address. A saved selection takes precedence. |
| `ZENSTREAM_WEB_DIR`           | Point to a different Web checkout.                          |
| `ZENSTREAM_DESKTOP_USER_DATA` | Separate app data for a test profile.                       |
| `ZENSTREAM_DISCORD_CLIENT_ID` | Supply a Discord application ID for opt-in presence.        |
