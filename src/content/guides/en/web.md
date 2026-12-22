---
title: "Web client"
description: "Host the browser player alongside your server."
group: Players
order: 11
---

## Get the web client

Start Orchestrator first. Clone the separate web client into its own directory.

```sh
git clone https://github.com/Loco-CTO/zenstream.git
cd zenstream
```

## Set the server address

Copy .env.example to .env. Set ZENSTREAM_ORCHESTRATOR_URL to the address reachable from the browser. Use the server’s LAN address when connecting from another device. ZENSTREAM_PORT defaults to 9086.

The example file points to port 9090. For a Compose server at 192.168.1.20 use the following values instead. Replace the IP and allow the player origin in [CORS settings](/docs/network).

```ini
ZENSTREAM_PORT=9086
ZENSTREAM_ORCHESTRATOR_URL=http://192.168.1.20:9088
```

## Start the player

Pull and start the published web image from the web client directory. Open http://localhost:9086 on the host and sign in.

```sh
docker compose pull
docker compose up -d
```

## Pin a release

To keep a specific version, set ZENSTREAM_IMAGE in .env to ghcr.io/loco-cto/zenstream:vX.Y.Z using the desired tag. Repeat the pull and start commands.

[Web versions](/download/web)

The default image is `ghcr.io/loco-cto/zenstream:latest`. Pin a tag for repeatable deployments.

## Run a development copy

Set `ZENSTREAM_ORCHESTRATOR_URL` in `.env.local` in the Web repository. With pnpm installed, run the following and open the URL printed by the development server.

```sh
pnpm install
pnpm dev
```
