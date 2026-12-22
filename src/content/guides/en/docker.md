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

Copy .env.example to .env unless you already have one. Replace SECRET_KEY with a random secret. Set LIBRARY_PATH to an existing media folder and METADATA_PATH to a separate writable directory for the database and caches. Keep .env private.

## Start Orchestrator

Run these commands from the repository directory. Save the root administrator credentials printed on the first startup. Press Ctrl+C to leave the log viewer. The server keeps running.

```sh
docker compose up -d --build
docker compose logs -f orchestrator
```

## Open the dashboard

On the host, visit http://localhost:9088/web/ and sign in. Docker mounts your library at /media inside the container.

[Add your first library](/docs/library)

## Check the mounts

For example, with `LIBRARY_PATH=/srv/video` and `METADATA_PATH=/srv/zenstream/data`, a film under `/srv/video/Movies` appears inside the container under `/media/Movies`. The database lives under `/app/sqlite`. Keep the metadata directory outside the folder you scan.

```sh
docker compose ps
docker compose exec orchestrator ls /media
```

After editing environment variables, run `docker compose up -d` to recreate the affected service. A restart alone retains the old environment. Check [which variables Compose passes through](/docs/configuration).
