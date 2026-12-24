---
title: "Add a library"
description: "Organize separate roots for films, shows and albums."
group: Media library
order: 4
---

## Open the administrator dashboard

On the server, open http://localhost:9088/admin/ using the default port. Sign in with your existing administrator account or complete first-run setup.

## Choose the library path

Add a library in the dashboard. For Docker, enter /media or a subfolder such as /media/Movies. For a native server, use the folder’s actual path on the host.

## Choose a type

Choose Movies, TV Series or Music to match the folder. For example, use a layout like this and add each top-level folder separately.

```text
Movies/
  Arrival (2016)/Arrival (2016).mkv
TV/
  Example Show/Season 01/Example Show S01E01.mkv
Music/
  Artist/Album/01 - Track.flac
```

Preview the selected folder and check that the server sees the right files. Rename and reorder libraries to control how people find them. Give each [account](/docs/accounts) access to the appropriate libraries.

## Check the scan

Wait for the scan to finish and confirm your titles appear. If the library is empty, check the folder and read permissions before rescanning.

[Connect a player](/docs#players)

## Pick up changes

The file watcher groups rapid changes before scanning affected locations. After a large move, verify the mount first, then start a manual scan and follow it in Jobs. If many titles disappear at once, the scanner may guard against mass removal. Restore the original path before trying again.
