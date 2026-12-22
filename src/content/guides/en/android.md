---
title: "Android"
description: "Connect a phone and choose playback defaults for Wi-Fi and mobile data."
group: Players
order: 10
---

## Install the app

Choose a stable APK on the Android download page. Open the downloaded file on your device to install the player.

[Android downloads](/download/android)

## Enter your server address

On first launch, enter the Orchestrator address. For a server on your local network, use its LAN address, for example http://192.168.1.20:9088. Replace the example IP with your server’s address.

## Sign in

Sign in to your server account and open a title. If the connection fails, confirm your phone can reach the server on the same network.

[Connection help](/docs/troubleshooting)

## Configure My Page

Open settings from My Page. Enable Wi-Fi-only streaming to prevent playback over cellular data. If you allow mobile streaming, set separate startup preferences for video and music. Test with Wi-Fi disabled before relying on the mobile profile.

## Choose a player

The default player is mpv. If a file has rendering problems, compare the same scene in Media3. Advanced mpv options include `gpu` and `gpu-next`, performance and quality profiles such as `fast` and `gpu-hq`, and bilinear or Lanczos scaling. Change one option at a time and watch for dropped frames or increased battery use. See [player defaults](/docs/player-settings).

## Language, time and updates

The interface starts in Automatic mode. Choose English or Japanese to override the device language. The metadata language is a separate setting and starts in English. Changing it affects localized descriptions, not the audio track.

The player time display starts with time remaining. Android checks for updates on startup and uses Stable unless you enable Preview. Preview can include release candidates. Switch back to Stable to limit future checks to stable versions.

## Background use

Allow picture-in-picture in Android to keep video visible when leaving the app. Review notifications and privacy preferences, then choose stable updates for everyday use or preview builds to test upcoming changes. See [offline playback](/docs/offline) before traveling.
