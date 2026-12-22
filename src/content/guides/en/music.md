---
title: "Music & lyrics"
description: "Manage music quality, album matches and lyric sources."
group: Using ZenStream
order: 15
---

## Check an album

Browse by artist and album. If tracks appear under different releases, compare album artist, album title, disc and track tags. Correct the tags or add [local metadata](/docs/metadata) before rescanning.

## Stream on a limited connection

Choose Data Saver for online music. Compatible tracks at or below 128 kbps can play directly. Other tracks use an AAC 128 kbps HLS stream. This preference does not change downloads, video or SyncPlay sessions.

## Control lyric lookups

Use embedded lyrics or a local sidecar first. When neither is present, opening Lyrics or preparing a music download can send artist and track names to NetEase. Set `ZENSTREAM_NETEASE_LYRICS=0` on the server to disable this lookup.

For Japanese artist aliases, `ZENSTREAM_UTAITE_METADATA=1` enables enrichment through an exact active MusicBrainz relationship to UtaiteDB. It is off by default.
