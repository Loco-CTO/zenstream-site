---
title: "Scan schedules"
description: "Check when a library or background job will run and what it changes."
group: Administration
order: 29
---

## Libraries and collections

The server creates physical libraries with watching enabled and a 1,440-minute scan interval unless the client supplies different values. The interval is bounded to 15–43,200 minutes. Entering zero falls back to 1,440 minutes. Use the watch switch to change file monitoring.

A Collection library has no directory. Select at least one existing Movie or TV source library. Use a unique library name even when capitalization differs. If the collection looks incomplete, check the source libraries before changing the scan schedule.

## Initial job schedules

These are the intervals used to create job definitions. Existing triggers, manual runs and first-run work can change the next execution. Check Jobs for the current schedule. Daily clock times use server local time.

| Job                       | Initial schedule | Work performed                                                           |
| ------------------------- | ---------------- | ------------------------------------------------------------------------ |
| Missing metadata          | Every day        | Finds items without metadata.                                            |
| Metadata upgrade          | Every 7 days     | Looks for better provider data for indexed titles and music.             |
| Music catalog repair      | Every day        | Repairs identities and participating artist credits.                     |
| Metadata refresh          | Every 30 days    | Revisits indexed records. See [refresh rules](/docs/refresh).            |
| Metadata cleanup          | Every 7 days     | Removes leftover inventory, metadata and artwork from deleted libraries. |
| Trickplay extraction      | Every hour       | Generates missing seek previews.                                         |
| Intro and outro detection | Every hour       | Compares audio fingerprints for unscanned episodes.                      |
| Bazarr sync               | 02:00 daily      | Updates series and episode mappings.                                     |
| Calendar sync             | 03:00 daily      | Collects upcoming entries.                                               |
| Future metadata           | 04:00 daily      | Fills in details for upcoming titles.                                    |

## Choose a trigger

Use an interval for regular spacing, daily for a particular time, weekly for a weekday and time, or app startup to run after a restart. Set resource-intensive work outside viewing hours. A newly created analysis job may run immediately, ahead of its next interval.

[Job definitions](https://github.com/Loco-CTO/zenstream-orchestrator/blob/f3b6496/orchestrator/app/jobs.py) · [Library creation](https://github.com/Loco-CTO/zenstream-orchestrator/blob/f3b6496/orchestrator/app/library.py)
