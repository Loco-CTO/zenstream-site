---
title: "Desktop settings"
description: "Configure Windows integration, offline storage and update behavior."
group: Players
order: 24
---

## Window and background behavior

| Setting                | Default               | What it controls                                                                                                   |
| ---------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Interface scale        | 100%                  | Changes the size of the whole interface. Available values are 75, 80, 90, 100, 110, 125, 150, 175 and 200 percent. |
| Background mode        | Off                   | Enable it to keep the app available in the tray. Use Quit to stop it.                                              |
| Discord presence       | Off                   | Shares current activity with Discord when enabled and configured.                                                  |
| Discord application ID | Empty unless supplied | Requires 17–20 digits. A saved value takes priority over `ZENSTREAM_DISCORD_CLIENT_ID`.                            |

## Saved media

Download settings apply to the active profile. Desktop starts online unless the profile previously selected offline mode.

| Setting             | Default                            | What it controls                                                                                                          |
| ------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Folder              | `assets` under the store directory | Location for saved media on this computer                                                                                 |
| Size limit          | 0 bytes                            | Zero removes the app limit. A positive value sets a storage budget.                                                       |
| Automatic downloads | On                                 | Keeps tracked selections up to date after the initial download.                                                           |
| Ahead               | 0                                  | Zero disables the look-ahead cap. A value from 1 to 100 limits upcoming items, counting pending items toward that number. |

If an entire series starts downloading, check Ahead before lowering the size limit. One controls the number of queued items and the other controls disk use.

## Desktop updates

Only packaged, signed stable Windows builds with updates enabled check for newer patches on the same major and minor version. Eligible updates download in the background and install on quit. Failed checks can retry later. Unsigned builds and changes to another minor version require a [manual installer](/download/desktop). Exit from the tray first. Preserve your profile and download folder. Do not remove local data to retry a failed update.

[Download implementation](https://github.com/Loco-CTO/zenstream-desktop/blob/8db8e10/src/downloads.cjs) · [Updater](https://github.com/Loco-CTO/zenstream-desktop/blob/8db8e10/src/updates.cjs)
