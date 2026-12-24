---
title: "Backups & updates"
description: "Preserve accounts, metadata and server configuration across upgrades."
group: Administration
order: 9
---

## Unified Server 1.13

Follow the [unified upgrade instructions](/docs/docker) for the release Compose file. On Windows, stop the launcher, back up its profile and metadata, then use the matching installer. Check the installation identity, library paths, credentials and a sample playback before reopening access. The checkout commands below apply only to legacy source deployments.

## Take a consistent backup

Record the current version and paths. Stop the launcher or stop the Compose service from the Orchestrator directory.

```sh
docker compose stop orchestrator
```

Copy the whole metadata directory, including `orchestrator.db` and any adjacent database files, and save the configuration and secret key securely. Back up the media separately. Restart the service with `docker compose start orchestrator` if you are only making a backup.

## Update a Compose checkout

Review the [server releases](/download/installer) for migration steps. In a clean checkout tracking the branch you intend to run, update and rebuild.

```sh
git pull --ff-only
docker compose up -d --build
docker compose logs --tail 100 orchestrator
```

This follows the checked-out branch. For a release installation, check out the chosen release tag before building.

## Restore and verify

Stop the server. Restore the matching version, metadata directory and configuration together. Check paths and permissions before starting a scan. Sign in, open a known title and verify progress from a second device. Keep the backup until these checks pass.
