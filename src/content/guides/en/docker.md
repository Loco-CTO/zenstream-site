---
title: "Docker Compose"
description: "Run Orchestrator with persistent storage and a separate media mount."
group: Installation
order: 2
---

## Get the server

Install Git and Docker with Compose on the host. From a terminal, clone the Orchestrator repository.

```sh
git clone https://github.com/Loco-CTO/zenstream-orchestrator.git
cd zenstream-orchestrator
```

## Configure storage

Copy .env.example to .env unless you already have one. Generate SECRET_KEY only for a new installation. On upgrade keep the original secret, media mounts and metadata path. Set LIBRARY_PATH to an existing media folder and METADATA_PATH to a separate writable directory for the database and caches. Keep .env private.

## Start Orchestrator

Run these commands from the repository directory. On a new 1.12.1 server, save the initial administrator credentials. For 1.13 use the setup code described below. Press Ctrl+C to leave the log viewer. The server keeps running.

```sh
docker compose up -d --build
docker compose logs -f orchestrator
```

## Open the dashboard

On the host, visit http://localhost:9088/web/ and sign in. Docker mounts your library at /media inside the container.

[Add your first library](/docs/library)

## Unified deployment in 1.13

Use matching [Web](/download/web) and [Orchestrator](/download/docker) releases in sibling directories with Compose 2.24.4 or later. For an existing installation, back up the database and metadata before upgrading. Stop the previous writer first. In the server directory run the following commands instead of the standalone startup above.

```sh
docker compose -f docker-compose.yml -f compose.unified.yml config --quiet
docker compose -f docker-compose.yml -f compose.unified.yml up -d --build --wait
```

Open http://127.0.0.1:9086/admin/ on the host. For a fresh installation use the private .zenstream-setup-code file in METADATA_PATH. If setup appears during an upgrade, stop and check your mounts. Keep your existing public server origin when configuring the proxy. The project website never supplies your media server address.

## Check the mounts

For example, with `LIBRARY_PATH=/srv/video` and `METADATA_PATH=/srv/zenstream/data`, a film under `/srv/video/Movies` appears inside the container under `/media/Movies`. The database lives under `/app/sqlite`. Keep the metadata directory outside the folder you scan.

```sh
docker compose ps
docker compose exec orchestrator ls /media
```

After editing environment variables, run `docker compose up -d` to recreate the affected service. A restart alone retains the old environment. Check [which variables Compose passes through](/docs/configuration).
