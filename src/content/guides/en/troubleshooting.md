---
title: "Troubleshooting"
description: "Isolate connection, startup, scan and playback problems."
group: Support
order: 22
---

## The player cannot connect

Check that Orchestrator is running. Use the server’s address and port, ordinarily 9088. On a phone, localhost refers to the phone itself. The web player’s port 9086 is separate from the server.

## No titles appear

Confirm your media drive is mounted and readable. In Docker, check LIBRARY_PATH on the host and /media in the dashboard. Correct the mount before starting another scan.

## The server won’t start

Open Logs in the Windows launcher. For Docker, run this in the Orchestrator folder to inspect recent output. Remove secrets and personal details before sharing logs.

```sh
docker compose logs --tail 100 orchestrator
```

## The dashboard returns 503

For a native source installation, build the administrator frontend and restart the backend. See the repository for the exact build commands.

[Native setup](https://github.com/Loco-CTO/zenstream-orchestrator#quick-start)

## A video starts on one device only

Compare Original and a lower quality with the same account. If only lower quality fails, check FFmpeg, AAC and libx264 availability and active transcode limits. If only the browser fails, check [allowed origins](/docs/network).

## A setting has no effect

Check whether the saved client preference overrides the environment. For Docker, check [which settings reach the service](/docs/configuration), then recreate it. For a bug report, include client and server versions, one failing action and the time it occurred.
