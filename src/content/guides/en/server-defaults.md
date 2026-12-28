---
title: "Server defaults"
description: "Resolve conflicts between the launcher, environment file and saved dashboard settings."
group: Reference
order: 25
---

## Which value wins?

For playback limits, Orchestrator reads the process environment and builds an initial set of values. It then checks the saved playback settings in the database. A valid saved row takes precedence. Changing `MAX_TRANSCODES` in an environment file after saving dashboard settings may therefore have no visible effect.

The initial limits are both 0 (unlimited). Invalid environment values outside 0–64 fall back to 0. If both limits are positive, the initial per-user limit cannot exceed the server limit. For example, setting the server to 2 and the user to 4 gives an effective initial limit of 2 per user.

## Installation differences

| Setting             | Windows launcher                                     | Other deployments                                                                                               |
| ------------------- | ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Metadata directory  | `%LOCALAPPDATA%\ZenStream Orchestrator\metadata`     | The Compose host directory maps to `/app/sqlite`.                                                               |
| Allowed Web origins | Empty                                                | A missing runtime value also starts empty. The standalone Compose configuration may supply development origins. |
| HTTP listener       | `127.0.0.1:9088`                                     | Compose binds on all container interfaces. Native startup depends on the entry point.                           |
| Metadata workers    | 12 each for roots, fetches and assets                | Each worker helper defaults to 12 if unset. The example file may override those values.                         |
| Lyrics lookup       | Inherits the launcher environment, otherwise enabled | The runtime enables NetEase by default.                                                                         |

## Launcher input limits

The Windows launcher validates these fields before saving. A queue stores waiting work. Increasing queue depth alone does not add workers.

| Setting                               | Initial value | Accepted range  |
| ------------------------------------- | ------------- | --------------- |
| ORCHESTRATOR_PORT                     | 9088          | 1–65535         |
| FOREGROUND_WORKERS                    | 16            | 2–32            |
| CONTROL_WORKERS                       | 8             | 1–64            |
| AUTH_WORKERS                          | 4             | 1–16            |
| CONTROL_QUEUE                         | 32            | 0–256           |
| AUTH_QUEUE                            | 16            | 0–128           |
| METADATA_ROOT_WORKERS                 | 12            | 1–64            |
| METADATA_FETCH_WORKERS                | 12            | 1–64            |
| METADATA_ASSET_WORKERS                | 12            | 1–64            |
| PLAYBACK_SESSION_IDLE_TIMEOUT_SECONDS | 45            | 15–3600 seconds |
| METADATA_PROVIDER_TIMEOUT_SECONDS     | 20            | 3–120 seconds   |
| METADATA_IMAGE_TIMEOUT_SECONDS        | 20            | 3–60 seconds    |

See [environment variables](/docs/configuration) for what each worker handles and which variables the Compose service forwards.

## Runtime limits

The Python server accepts a wider foreground worker range than the Windows launcher. These limits apply when the process reads its environment directly.

| Variable                              | Default                 | Allowed values                                                    |
| ------------------------------------- | ----------------------- | ----------------------------------------------------------------- |
| FOREGROUND_WORKERS                    | 16                      | 1–128. The waiting queue is four times this count, capped at 512. |
| CONTROL_QUEUE                         | 32 with 8 workers       | 0–256. When unset, scales to four times CONTROL_WORKERS.          |
| AUTH_QUEUE                            | 16 with 4 workers       | 0–128. When unset, scales to four times AUTH_WORKERS.             |
| HLS_WAIT_WORKERS                      | Same as CONTROL_WORKERS | 1–64. Reserves workers for clients waiting for video segments.    |
| HLS_WAIT_QUEUE                        | Same as CONTROL_QUEUE   | 0–256 pending segment waits                                       |
| RESOURCE_RETENTION_DAYS               | 30                      | 1–3650 days of resource history                                   |
| PLAYBACK_SESSION_IDLE_TIMEOUT_SECONDS | 45                      | 15–3600 seconds before an idle session expires                    |

An explicit queue value stops that queue from following the worker count. For example, if CONTROL_WORKERS is 12 and CONTROL_QUEUE is omitted, the server allows 48 pending control requests. If the environment file explicitly sets CONTROL_QUEUE to 32, the queue stays at 32.

## Seek preview settings

| Dashboard field          | Default | Effect                                                       |
| ------------------------ | ------- | ------------------------------------------------------------ |
| trickplayFrameWidth      | 320     | Preview width, 160–640 pixels                                |
| trickplayFrameHeight     | 180     | Derived from width at 16:9. A mismatched height is rejected. |
| trickplayIntervalSeconds | 10      | Seconds between thumbnails, 1–60                             |
| trickplayWorkers         | 1       | Concurrent tasks, 1–64                                       |
| trickplayFfmpegThreads   | 4       | Threads per FFmpeg process, 0–64                             |

[Launcher validation](https://github.com/Loco-CTO/zenstream-orchestrator/blob/f3b6496/launcher/src/main/config-model.ts) · [Playback settings](https://github.com/Loco-CTO/zenstream-orchestrator/blob/f3b6496/orchestrator/app/models/playback_settings.py)
