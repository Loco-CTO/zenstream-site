---
title: "Network & ports"
description: "Distinguish the player address, administrator dashboard and server API."
group: Reference
order: 19
---

## Unified Server 1.13

Use one server origin for the player, API and administration. Windows defaults to port 9088. The Docker gateway defaults to port 9086 on loopback. Use the configured origin on the host and append /admin/ for administration. For remote access use a trusted HTTPS proxy. Separate browser origins below apply to split deployments.

## Test from the viewing device

| Address on an example LAN         | Purpose                           |
| --------------------------------- | --------------------------------- |
| `http://192.168.1.20:9088`        | Server address entered in clients |
| `http://192.168.1.20:9088/admin/` | Administrator dashboard           |
| `http://192.168.1.20:9086`        | Separately hosted Web player      |

Replace the IP with the server’s address. Loopback (`127.0.0.1` or `localhost`) always refers to the device making the request. In Docker it refers to the current container.

## Allow the Web origin

Set `CORS_ORIGINS` on Orchestrator to the browser origin, including protocol and port. Separate multiple origins with commas. The example below allows two ways of opening the Web player.

```ini
CORS_ORIGINS=http://localhost:9086,http://192.168.1.20:9086
ZENSTREAM_PUBLIC_WEB_URL=http://192.168.1.20:9086
```

Recreate the service after the change. If Android connects but Web fails, inspect the browser console for an origin mismatch or a secure page attempting to load an HTTP API.

## Behind a proxy

Use HTTPS for both public addresses. Set the public Web URL to the player’s external address and configure the player with the external API address. Restrict `TRUSTED_PROXY_IPS` to proxies you operate. Keep administration access restricted to trusted networks.
