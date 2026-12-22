---
title: "Jobs & monitoring"
description: "Schedule scans and background work around viewing hours."
group: Administration
order: 7
---

## Inspect activity

Start in Overview for current activity. Check live sessions before a maintenance window and Storage before preparing downloads or generating previews. Use Jobs to distinguish queued work from running tasks.

## Schedule recurring work

Choose a job and review its triggers. Use app startup for work that should follow a restart, an interval for recurring checks, or daily and weekly triggers for predictable maintenance. Avoid starting a full scan, artwork preparation and video analysis together.

## Diagnose a slow queue

Run one job manually and check its status and logs. Terminate a stuck job from Jobs before retrying. For slow external lookups, check provider responses before increasing metadata workers. For high CPU during playback, check transcodes and [analysis tasks](/docs/analysis) first.
