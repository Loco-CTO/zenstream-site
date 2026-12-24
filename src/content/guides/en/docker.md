---
title: "Docker Compose"
description: "Run Orchestrator with persistent storage and a separate media mount."
group: Installation
order: 2
---

## ZenStream Server 1.13

Use these instructions once the stable [Docker release](/download/docker) includes `compose.server.yaml`. A source archive is not the deployment file. On Linux amd64, use Compose 2.24.4 or later. Save that file in a dedicated directory. The gateway serves the bundled player and administration together. No separate Web installation is needed.

## Protect existing data

Stop the old writer. Back up the complete metadata directory, including hidden files, database sidecars and artwork, the original secret, environment, proxy configuration and image versions. Keep mounted paths and public origin unchanged. Never run two servers against one database. To roll back, stop the new version and restore the matching data snapshot and previous images together. Preserve newer writes separately.

## Start the server

Create separate existing media and writable metadata folders. In a private `.env` set `LIBRARY_PATH` and `METADATA_PATH` to their absolute paths. Preserve `SECRET_KEY` on upgrade. Only for a new installation generate it with `openssl rand -hex 32`.

```sh
docker compose -f compose.server.yaml config --quiet
docker compose -f compose.server.yaml up -d --wait
docker compose -f compose.server.yaml ps
```

Open http://127.0.0.1:9086/admin/ on the host. For first use, enter the one-time code from `.zenstream-setup-code` in the host metadata directory, create the administrator and add `/media` or a subfolder. Review [providers](/docs/metadata) or skip this step. Invite a viewer and open the player at /. If an upgrade asks for a new claim, stop and check mounts before continuing.

## Troubleshooting

The default binding is loopback. Configure a trusted proxy and HTTPS for remote access. Check port conflicts, directory permissions and image availability with `docker compose -f compose.server.yaml logs`. Keep logs private. If one component has not shipped, wait for both matching images before upgrading.
