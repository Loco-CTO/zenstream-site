---
title: "Windows launcher"
description: "Install Orchestrator on Windows x64 and connect your storage."
group: Installation
order: 1
---

## Choose a build

Download the Windows x64 installer for a standard installation. The [portable executable](/download/portable) runs without installing. For an upgrade, back up your metadata and reuse your original data directory and secret. Both start the server and its administrator dashboard.

[Windows downloads](/download/installer)

## Configure the launcher

Open the launcher and confirm the data folder, host and port. Use a persistent, writable data folder. Start the server. On 1.13, open /admin/ and complete setup only for a new installation. On older servers save the generated administrator credentials.

## Connect your media

Choose your first media folder. The launcher queues a scan and offers to open the dashboard. By default, the dashboard runs at http://127.0.0.1:9088/admin/.

[Manage libraries](/docs/library)

## Change the address

Open Configuration to check the listening host, port and public Web URL. A loopback address only accepts local connections. To connect from another device, choose an interface reachable from your home network. Use the public Web URL for links to the player. Check Logs after restarting and test the dashboard before connecting a client.

[Network settings](/docs/network)
