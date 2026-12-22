---
title: "Discord & Lumi"
description: "Set up server notifications and a local assistant."
group: Integrations
order: 18
---

## Send a test notification

Create a webhook for the intended Discord channel. In the dashboard Webhooks settings, paste its URL, select the events to send and use **Send test**. Check the target channel. Treat the URL like a password and review whether viewers’ names should appear there.

## Check progress events

Playback milestones at 25%, 50%, 75% and 90% apply to live playback. Test with an active session. After changing the server secret, re-enter the webhook URL if the stored credential can no longer be read.

Desktop Discord presence is a separate opt-in [client setting](/docs/desktop).

## Configure Lumi

In Lumi settings install the runtime and download a model that fits the server. Prefer GPU execution when available or choose CPU for a machine without a supported GPU. Start with a small context and output limit, then test a short request in the Web player.

Increase context for longer conversations only after checking memory use. Review history and summary settings to control how earlier conversation is carried forward.
