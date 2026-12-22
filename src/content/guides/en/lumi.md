---
title: "Lumi settings"
description: "Set resource limits for the local assistant before opening it to other accounts."
group: Integrations
order: 28
---

## Enable a model

Lumi starts disabled. The runtime release tag and default model are unset. Install the runtime, download a model, choose it as the default, then enable Lumi. The model catalog and model overrides start empty. If a model fails its integrity check, remove the affected download and reinstall it.

| Setting           | Default   | Effect                                                                              |
| ----------------- | --------- | ----------------------------------------------------------------------------------- |
| gpuMode           | automatic | Lets the runtime select acceleration. Use CPU mode when GPU support is unavailable. |
| defaultThinking   | Off       | Controls whether supported models start with thinking enabled.                      |
| webSearchUrl      | Empty     | No external search endpoint is configured initially.                                |
| idleUnloadSeconds | 300       | Frees an idle model after five minutes. The next request may take longer to start.  |

## Conversation limits

| Field                  | Default   | Effect                                                            |
| ---------------------- | --------- | ----------------------------------------------------------------- |
| contextMode            | automatic | Lets the runtime size the context window.                         |
| maxContextTokens       | 8192      | Configured context budget for the text the model can consider.    |
| outputMode             | automatic | Lets the runtime choose the generation budget.                    |
| maxOutputTokens        | 2048      | Configured ceiling for a generated response.                      |
| turnTimeoutMinutes     | 30        | Time budget for one turn.                                         |
| maxConcurrentChats     | 1         | Limits simultaneous chat work.                                    |
| maxActiveConversations | 128       | Caps active conversations independently of concurrent generation. |

These are initial configuration values. In automatic modes the effective budget can vary by model. If responses slow down during playback, start by checking whether the model and FFmpeg are competing for the same hardware.

[Lumi host configuration](https://github.com/Loco-CTO/zenstream-orchestrator/blob/f3b6496/orchestrator/app/lumi_host.py)
