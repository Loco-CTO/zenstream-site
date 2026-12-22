---
title: "Video & subtitles"
description: "Choose a stream quality, audio language and subtitle appearance."
group: Using ZenStream
order: 14
---

## Choose the playback path

Start with Original. Direct Play sends compatible media as stored. Remux changes the container while retaining compatible streams. When conversion is needed, Orchestrator can produce segmented HLS streams. Check live sessions while playing a file to see the server workload.

## Reduce video bandwidth

Choose a lower initial quality before starting playback. These profiles use H.264 video and 128 kbps AAC audio. The server needs FFmpeg with libx264 and AAC.

| Profile | Maximum frame | Target / peak video rate |
| ------- | ------------- | ------------------------ |
| 480p    | 854 × 480     | 1000 / 1250 kbps         |
| 720p    | 1280 × 720    | 2000 / 2500 kbps         |

The profiles do not upscale smaller sources. Use Original for HDR. If only converted streams fail, inspect the [transcode limits](/docs/configuration) and FFmpeg logs.

## Set language and captions

In Web settings, choose preferred audio and subtitle languages. Open the player’s track menu to override the selection for a title. A preference only applies when a matching track exists.

Use the subtitle preview to compare renderer, font, bold weight, size and bottom spacing. Adjust text color, border and background opacity against both light and dark scenes.

## Video keyboard shortcuts

Focus the Web or Windows video player. Press **Shift + ?** to see the shortcuts available in your version. Desktop bundles a particular Web revision, so the controls can differ between releases.

| Keys             | Action                                           |
| ---------------- | ------------------------------------------------ |
| Space or K       | Play or pause                                    |
| J or Left arrow  | Go back 10 seconds                               |
| L or Right arrow | Go forward 10 seconds                            |
| 0–9              | Jump to 0–90% of a video with a known duration   |
| Home or End      | Jump to the beginning or end                     |
| Up or Down       | Change volume in 5% steps                        |
| M                | Mute or unmute                                   |
| F                | Toggle fullscreen                                |
| P                | Toggle picture-in-picture when supported         |
| A                | Choose between multiple audio tracks             |
| C                | Toggle available subtitles                       |
| S                | Open the subtitle track menu                     |
| [ or ]           | Adjust subtitle timing with the overlay renderer |
| Q                | Open quality settings                            |
| < or >           | Decrease or increase playback speed              |

If the bracket keys have no effect, check the [subtitle renderer](/docs/player-settings#subtitle-appearance). Web starts with native rendering.

## Leave the player

Choose whether playback continues in a mini player when navigating away. For episodic viewing, configure automatic next-episode playback separately.
