---
title: "Intro & credit detection"
description: "Tune matching for repeated audio at the beginning and end of episodes."
group: Reference
order: 26
---

## Analysis window

Use the dashboard’s Intro & Outro settings. These names identify saved fields. They are not environment variables.

| Field                         | Default | What it controls                                         |
| ----------------------------- | ------- | -------------------------------------------------------- |
| scanOnAdded                   | On      | Runs analysis when new media arrives.                    |
| scanIntroduction              | On      | Looks for repeated openings.                             |
| scanCredits                   | On      | Looks for repeated closing sequences.                    |
| analysisPercent               | 25%     | Fraction of an episode to inspect, 1–50%.                |
| analysisLengthLimitMinutes    | 10      | Caps the analysis window, 1–60 minutes.                  |
| minimumIntroDuration          | 15 s    | Rejects shorter intros, 1–600 seconds.                   |
| maximumIntroDuration          | 120 s   | Caps an intro, 1–600 seconds.                            |
| minimumCreditsDuration        | 15 s    | Rejects shorter credits, 1–1800 seconds.                 |
| maximumCreditsAnalysisSeconds | 450 s   | Limits how far back to inspect credits, 15–1800 seconds. |

The server raises a maximum that falls below its corresponding minimum. If the opening lasts only 12 seconds, lower the minimum intro duration before changing fingerprint sensitivity.

## Fingerprint comparison

| Field                              | Default | What it controls                                                                                              |
| ---------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------- |
| maximumFingerprintPointDifferences | 6       | Permitted differences between fingerprint points, 0–32. Higher values accept weaker matches.                  |
| maximumTimeSkipSeconds             | 3.5     | Largest gap allowed within a match, 0.1–10 seconds.                                                           |
| invertedIndexShift                 | 2       | Bit shift used to group fingerprint points for comparison, 0–8. Larger shifts group more candidates together. |
| introOutroWorkers                  | 1       | Concurrent analysis workers, 1–64.                                                                            |
| introOutroFfmpegThreads            | 4       | FFmpeg threads per worker, 0–64. An out-of-range count is rejected.                                           |

If the player skips dialogue, check the detected boundaries on several episodes. Reduce the allowed gap or point differences one at a time. Running more workers changes throughput, not the match criteria.

[Detection implementation](https://github.com/Loco-CTO/zenstream-orchestrator/blob/f3b6496/orchestrator/app/intro_outro.py)
