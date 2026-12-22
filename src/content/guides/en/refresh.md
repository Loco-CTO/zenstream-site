---
title: "Metadata refresh rules"
description: "Find out why a scan skipped a title or fetched replacement artwork."
group: Media library
order: 27
---

## Default eligibility

Refresh is enabled for all four video types. The cooldown is the minimum wait before another attempt. A cutoff of −1 disables the age cutoff. A minimum provider ID count of 0 means the count alone does not exclude an item.

| Type    | Cooldown   | Age cutoff | Checks enabled                                                                            |
| ------- | ---------- | ---------- | ----------------------------------------------------------------------------------------- |
| Movie   | 30 days    | None       | Missing title or overview                                                                 |
| Series  | 30 days    | None       | Missing title or overview, status review after 180 days                                   |
| Season  | 30 days    | None       | Missing overview                                                                          |
| Episode | 60 minutes | 14 days    | Missing title, overview or name, a date used as a name, or a flagged name in the overview |

For example, a month-old episode can be outside the default cutoff even if its overview is missing. Check `cutoffDays` before shortening `cooldownMinutes`. For films, series and seasons the stored cooldown is 43,200 minutes.

## Text and status

`documentMaxAgeDays` starts at 7. `statusAfterDays` is −1 except for series. `minimumProviderIds` accepts non-negative integers. Raise it only if you intend to skip entries with fewer known provider identifiers.

`seriesBlockList` and `badNames` both start empty. Use the first to exempt series and the second to identify placeholder names. The `overviewContainsBadName` check is enabled for episodes by default.

## Images and replacement

Primary artwork checks start enabled for all four types. Backdrop checks start enabled only for series. Logo and Banner checks start off. Each image type has its own `enabled` switch and `maxAgeDays` value, initially 7.

The initial metadata locale list contains English (`en`). The preference for language-neutral backdrops is off.

`replaceAllMetadata` and `replaceAllImages` start off. Enable only the kind of replacement you intend to perform. `pretend` starts off. Use it to inspect proposed work before applying broad changes.

[Refresh settings](https://github.com/Loco-CTO/zenstream-orchestrator/blob/f3b6496/orchestrator/app/models/metadata.py)
