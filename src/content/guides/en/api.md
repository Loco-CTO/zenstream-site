---
title: "API explorer"
description: "Inspect the API schema for your installed server version."
group: Reference
order: 21
---

## Open the live reference

Visit http://localhost:9088/api/swagger/ on the host, replacing the port if needed. Download the machine-readable schema from `/api/openapi.json`. Use the installed schema to check parameters, authentication and response types before building a client.

```sh
curl http://localhost:9088/api/openapi.json
```

## Trace a connection

Start with `/api/config` to check the target server. In an authenticated session, inspect `/api/auth/me` to confirm the active user. Administrative endpoints such as `/api/admin/jobs` require appropriate access. Avoid including session tokens in bug reports.

## Source repositories

These guides follow [Orchestrator](https://github.com/Loco-CTO/zenstream-orchestrator/tree/f3b6496), [Web](https://github.com/Loco-CTO/zenstream/tree/8d82e5b), [Android](https://github.com/Loco-CTO/zenstream-mobile/tree/141ca9e) and [Desktop](https://github.com/Loco-CTO/zenstream-desktop/tree/8db8e10) development snapshots. Compare your [installed release](/download) if a control is missing.
