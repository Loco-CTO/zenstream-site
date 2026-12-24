---
title: "Metadata & artwork"
description: "Correct a match or supply descriptions, credits and images alongside your files."
group: Media library
order: 5
---

## Choose a source

Configure TMDB with a v3 key or v4 read token for movies and series. TVDB uses v4 credentials and an optional PIN. For music, check artist and album tags before looking up MusicBrainz releases. Cover Art Archive supplies album art. On 1.13 use /admin/providers/ to opt in to Deezer, MusicBrainz, Cover Art Archive, NetEase lyrics or UtaiteDB enrichment. Last.fm is no longer offered. Local metadata does not require a key. Set a preferred metadata language before importing a large library.

## Override one title

Local XML NFO values take precedence field by field. Leave out fields you want the provider to fill. Use a same-stem file such as `Arrival (2016).nfo` beside `Arrival (2016).mkv` when multiple items share a folder. Keep each NFO within 4 MiB.

| Item    | Folder sidecars                        |
| ------- | -------------------------------------- |
| Film    | `movie.nfo`                            |
| Series  | `tvshow.nfo`, `series.nfo`, `show.nfo` |
| Season  | `season.nfo`                           |
| Episode | `episodedetails.nfo`, `episode.nfo`    |
| Artist  | `artist.nfo`                           |
| Album   | `album.nfo`, `release.nfo`             |
| Track   | `track.nfo`, `recording.nfo`           |

```xml
<movie>
  <title>Arrival</title>
  <year>2016</year>
</movie>
```

## Replace artwork

Place `poster.jpg` or `cover.jpg` in the title folder. Other recognized names include `folder`, `front`, `thumb`, `backdrop`, `fanart` and `landscape`. Number additional variants with suffixes like `-2` or `_03`. Refresh one title before applying changes across the library.

## Investigate stale results

Check local overrides first. Review the provider ID and language, then inspect refresh status. Sparse metadata refresh uses cooldown and age limits, so repeated scans may skip recent lookups. Artwork preparation can continue after titles appear.
