---
title: "Calendar & subtitles"
description: "Map Sonarr, Radarr and Bazarr to the libraries they serve."
group: Integrations
order: 17
---

## Link a calendar

In the administrator integration settings, add the service base URL and API key. Choose Sonarr v3 or v5 for series or Radarr v3 for films. Map each service to the matching ZenStream library. Use an address reachable from Orchestrator, including from inside Docker.

## Verify upcoming items

Run the calendar sync job and check a known title. The default `calendar_sync` job runs at 03:00 and `future_metadata` at 04:00 in server local time. Event timestamps use UTC.

For a series that appears twice, compare TVDB identities. After the media arrives, scan and check the link to the local title. A viewer still needs library access to play it.

## Connect Bazarr

Enter the Bazarr base URL and API key. If the same file has different paths in each service, map their common roots. For example, a film under `/movies` in Bazarr may live under `/media/Movies` in Orchestrator. Verify one film and one episode before applying mappings more broadly.
