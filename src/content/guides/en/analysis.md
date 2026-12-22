---
title: "Video analysis"
description: "Tune seek previews and intro and credits detection."
group: Administration
order: 8
---

## Generate seek previews

Trickplay builds small frames for the playback timeline. Start with the default 320 × 180 preview every 10 seconds. Width accepts 160–640 pixels and interval accepts 1–60 seconds. A five-second interval produces roughly twice as many frames as ten seconds.

Start with one worker and four threads. Increase the interval if storage grows too quickly. Confirm FFmpeg can read a sample episode before running a large job.

## Tune intro and outro detection

In Intro & Outro, choose how much of each episode to analyze. The percentage and duration cap bound the search. Check minimum and maximum intro lengths and the credits window against a few episodes of the same series.

If unrelated scenes match, review fingerprint thresholds and the blocklist. Adjust one setting at a time. Clearing previous analysis removes results and requires new analysis. Limit workers and threads if playback stutters during processing.
