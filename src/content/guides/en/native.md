---
title: "Run from source"
description: "Build the dashboard and run the Python server locally."
group: Installation
order: 3
---

## Prepare the checkout

Install Git, Python 3.14, Node.js 24 or newer and FFmpeg with ffprobe. From a terminal run the following.

```sh
git clone https://github.com/Loco-CTO/zenstream-orchestrator.git
cd zenstream-orchestrator
npm --prefix frontend ci --ignore-scripts --no-audit --no-fund
npm --prefix frontend run build
python -m venv .venv
```

## Configure Python

Activate the environment with `.venv\Scripts\Activate.ps1` in PowerShell or `source .venv/bin/activate` in Bash. Copy `.env.example` to `.env` and set a unique `SECRET_KEY`, writable metadata directory and explicit `ORCHESTRATOR_PORT=9088`. See [configuration](/docs/configuration).

```sh
python -m pip install -r requirements.txt
python orchestrator/init.py
```

## Verify startup

On a new 1.13 installation use the private setup code from the metadata directory at /admin/. Older installations retain their credentials. Visit http://127.0.0.1:9088/admin/ and [add a library](/docs/library). If the API responds but the dashboard reports 503, check the frontend build completed in this checkout.
