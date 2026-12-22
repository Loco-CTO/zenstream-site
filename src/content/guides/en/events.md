---
title: "Webhook events"
description: "Choose which account, playback and library events reach Discord."
group: Integrations
order: 30
---

## Account activity

`user.login` and `user.logout` report sign-in and sign-out. Leave these unselected if channel members should not see account activity. Follow [Discord setup](/docs/notifications) to test the destination.

## Playback events

| Event                 | When it fires                                                   |
| --------------------- | --------------------------------------------------------------- |
| playback.started      | Video playback begins.                                          |
| playback.paused       | The viewer pauses a video.                                      |
| playback.resumed      | Playback continues after a pause.                               |
| playback.progress     | A live session reaches a progress milestone at 25%, 50% or 75%. |
| playback.completed    | A video reaches 90%. The player can still be running.           |
| playback.stopped      | Video playback ends.                                            |
| playback.disconnected | The viewer disconnects.                                         |
| music.started         | A track begins.                                                 |

If you only want to know when someone finishes watching, choose `playback.completed`. Selecting both completion and stop can produce two messages for the same session.

## Library events

`library.movie_added`, `library.episode_added` and `library.album_added` report newly indexed films, episodes and albums respectively. Choose only the types relevant to the destination channel.

[Webhook event definitions](https://github.com/Loco-CTO/zenstream-orchestrator/blob/f3b6496/orchestrator/app/discord_webhooks.py)
