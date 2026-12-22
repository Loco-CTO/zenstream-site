---
title: "Player settings"
description: "Compare the starting values for a new profile with the choices saved on each device."
group: Players
order: 23
---

## Web playback

Open playback settings in the Web player. The Windows desktop shell uses the Web interface, with [additional desktop controls](/docs/desktop-settings).

| Control                         | Default    | What changes                                                                           |
| ------------------------------- | ---------- | -------------------------------------------------------------------------------------- |
| Automatic initial video quality | Off        | Allows the player to choose a starting quality. A manual choice can still override it. |
| Continue in mini player         | On         | Keeps video playing when you navigate away.                                            |
| Next episode                    | On         | Starts the following episode without waiting for a click.                              |
| Browse autoplay                 | On         | Allows previews while browsing.                                                        |
| Hero trailer                    | On         | Uses an available trailer in the featured area.                                        |
| Music Data Saver                | Off        | Requests a lower bandwidth [music stream](/docs/music) when enabled.                   |
| Audio and video volume          | 100% each  | The players remember separate levels and mute states. Both start unmuted.              |
| Shuffle                         | Off        | Randomizes the music queue.                                                            |
| Loop                            | Off        | Changes what happens at the end of a track or queue.                                   |
| Home order and hidden sections  | Both empty | Uses the supplied Home layout until you reorder or hide a section.                     |

## Subtitle appearance

Web and Android start with the same visual values. The ranges below are the Web validator’s limits. In the Web player choose `native` (default) for browser rendering or `overlay` for the player’s own subtitle layer.

| Setting            | Default | Effect                                                     |
| ------------------ | ------- | ---------------------------------------------------------- |
| Font family        | sans    | Typeface used for text cues                                |
| Bold               | Off     | Heavier text strokes                                       |
| Text scale         | 100%    | Relative size, 50–200%                                     |
| Bottom spacing     | 48      | Moves captions up from the lower edge, whole numbers 0–300 |
| Text color         | #ffffff | White foreground                                           |
| Border size        | 2       | Outline width, 0–8. Set to 0 to remove the outline.        |
| Border color       | #000000 | Black outline                                              |
| Background         | #000000 | Fill behind the caption                                    |
| Background opacity | 0%      | Transparent at 0%, solid at 100%                           |

For white captions that disappear against bright scenes, increase border size or background opacity. Changing the background color alone has no visible effect at 0% opacity.

## Android video

Open **My Page → Settings**. mpv is selected on a fresh install. Select Media3 to compare Android’s playback stack. The three options below only affect mpv.

| Setting       | Default    | Alternative                                                                       |
| ------------- | ---------- | --------------------------------------------------------------------------------- |
| Video output  | `gpu`      | `gpu-next` changes the rendering backend. Try it when frames display incorrectly. |
| Video profile | `fast`     | `gpu-hq` prioritizes quality at a higher rendering cost.                          |
| Scaler        | `bilinear` | `lanczos` uses a sharper filter when resizing the image.                          |

Next-episode autoplay, continuing in the mini player and automatic picture-in-picture all start **on**. The mini player stays inside ZenStream. Picture-in-picture needs Android permission when leaving the app.

## Android network and storage

| Control                    | Default | Effect                                                                             |
| -------------------------- | ------- | ---------------------------------------------------------------------------------- |
| Wi-Fi-only streaming       | Off     | Enabling it restricts streaming away from Wi-Fi. Downloads have a separate switch. |
| Mobile video               | Auto    | Choose 480p or 720p to request a smaller starting stream.                          |
| Mobile music               | Auto    | Choose AAC at 96 or 128 kbps to reduce traffic.                                    |
| Network-aware video start  | Off     | Considers network conditions when choosing the starting stream.                    |
| Metered audio saver        | Off     | Enables lower bandwidth audio on metered connections.                              |
| Metered downloads          | Off     | Keeps background transfers off metered networks unless permitted.                  |
| Storage limit              | Unset   | No app-defined ceiling. Set a budget before subscribing to large groups.           |
| Automatically update media | Off     | Replaces changed saved files when enabled. Metadata refresh is independent.        |

## Android account and app

Metadata language starts at `en`. Watch history starts enabled and can reflect the account setting after sign-in. Startup update checks are enabled. The debug icon is hidden. Music starts at full volume with mute and shuffle off.

[Web behavior defaults](https://github.com/Loco-CTO/zenstream/blob/8d82e5b/components/playback-behavior-preferences-provider.tsx) · [Subtitle settings](https://github.com/Loco-CTO/zenstream/blob/8d82e5b/lib/subtitle-preferences.ts) · [Android player model](https://github.com/Loco-CTO/zenstream-mobile/blob/141ca9e/app/src/main/java/com/zenstream/zenstreammobile/model/MpvPlaybackSettings.kt)
