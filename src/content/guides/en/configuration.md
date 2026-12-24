---
title: "Server configuration"
description: "Look up environment variables, defaults and Docker overrides."
group: Reference
order: 20
---

## Unified Server 1.13

Review runtime options at /admin/settings/ and provider keys at /admin/providers/. An explicit environment override locks the corresponding setting. Remove that override and recreate the service to use the saved value. Check playback limits in Playback. The unified Compose file uses ZENSTREAM_PORT on the host. The table below describes standalone deployment.

## Where settings apply

These values follow the [example environment](https://github.com/Loco-CTO/zenstream-orchestrator/blob/main/.env.example) unless marked as runtime defaults. Omit unused environment overrides entirely. Keep `.env` private.

The supplied Compose file reads paths for mounts and the port for publishing. It forwards the secret, public Web URL, CORS origins, lyric and Utaite options, tool paths and transcode limits. Other runtime variables need an explicit service environment entry. For example, add this to `compose.override.yaml` alongside your Compose file.

```yaml
services:
  orchestrator:
    environment:
      METADATA_FETCH_WORKERS: "6"
      ZENSTREAM_LOG_LEVEL: "INFO"
```

Run `docker compose up -d` to apply. Use paths visible inside the container.

## Storage and network

| Variable                  | Example or default                            | Purpose                                                                                                                |
| ------------------------- | --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| SECRET_KEY                | Set yourself                                  | Protects sessions and encrypted secrets. Preserve across restarts.                                                     |
| LIBRARY_PATH              | ./library                                     | Host media root mounted at `/media`                                                                                    |
| METADATA_PATH             | ./metadata                                    | Writable data mounted at `/app/sqlite`                                                                                 |
| ORCHESTRATOR_HOST         | 127.0.0.1                                     | Native bind address. Compose listens on 0.0.0.0 inside the container.                                                  |
| ORCHESTRATOR_PORT         | 9088                                          | Published host port. Internal Compose port stays 9088. Native startup can fall back to 9090 without an explicit value. |
| ZENSTREAM_PUBLIC_WEB_URL  | Empty                                         | Public player links                                                                                                    |
| CORS_ORIGINS              | `http://localhost:3000,http://localhost:8000` | Allowed browser origins. Add the actual [Web origin](/docs/network).                                                   |
| TRUSTED_PROXY_IPS         | Empty                                         | Trusted forwarding proxies                                                                                             |
| ZENSTREAM_LOG_LEVEL       | INFO                                          | Diagnostic verbosity                                                                                                   |
| ORCHESTRATOR_MEMORY_LIMIT | 4g                                            | Compose container memory limit                                                                                         |

## Scanning and metadata

| Variable                          | Default | Purpose                                           |
| --------------------------------- | ------- | ------------------------------------------------- |
| METADATA_ROOT_WORKERS             | 4       | Concurrent root processing                        |
| METADATA_FETCH_WORKERS            | 12      | Concurrent metadata lookups                       |
| METADATA_ASSET_WORKERS            | 4       | Concurrent asset processing                       |
| METADATA_PROVIDER_TIMEOUT_SECONDS | 20      | Provider request timeout                          |
| METADATA_IMAGE_TIMEOUT_SECONDS    | 20      | Artwork request timeout                           |
| MUSIC_SCAN_TAG_WORKERS            | 4       | Tag readers, maximum 8                            |
| ZENSTREAM_NETEASE_LYRICS          | 1       | Online fallback for missing [lyrics](/docs/music) |
| ZENSTREAM_UTAITE_METADATA         | 0       | UtaiteDB enrichment                               |

## Playback and storage limits

| Variable                              | Default     | Purpose                               |
| ------------------------------------- | ----------- | ------------------------------------- |
| FFMPEG_PATH                           | Empty       | Override FFmpeg executable            |
| FFPROBE_PATH                          | Empty       | Override stream inspection executable |
| MAX_TRANSCODES                        | 0           | Server-wide simultaneous transcodes   |
| MAX_TRANSCODES_PER_USER               | 0           | Per-account simultaneous transcodes   |
| PLAYBACK_SESSION_IDLE_TIMEOUT_SECONDS | 45          | Idle playback session timeout         |
| OFFLINE_PREPARED_MAX_BYTES            | 21474836480 | Prepared download budget, 20 GiB      |
| RESOURCE_RETENTION_DAYS               | 30          | Resource history retention            |

Both transcode limits accept 0 for unlimited or up to 64. Direct Play and remux are exempt. For example, set the server limit to 3 and the user limit to 1 so one account cannot occupy all three slots.

## Request handling

| Variable           | Default          | Purpose                     |
| ------------------ | ---------------- | --------------------------- |
| FOREGROUND_WORKERS | 16               | Foreground work             |
| CONTROL_WORKERS    | 8                | Control requests            |
| AUTH_WORKERS       | 4                | Authentication requests     |
| CONTROL_QUEUE      | 32               | Pending control work        |
| AUTH_QUEUE         | 16               | Pending authentication work |
| HLS_WAIT_WORKERS   | CONTROL_WORKERS  | HLS wait capacity           |
| HLS_WAIT_QUEUE     | CONTROL_QUEUE    | Pending HLS waits           |
| USE_RELOADER       | Development only | Reload on source changes    |

Check [job activity](/docs/jobs) before tuning concurrency. Change one limit at a time and compare playback responsiveness during the same scan.
