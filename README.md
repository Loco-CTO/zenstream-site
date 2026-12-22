# ZenStream website

This static Astro project is the public product website for ZenStream. It runs independently of the streaming client and the ZenStream Orchestrator backend.

## Develop

Use Node.js 26 LTS (see `.node-version`) and npm. Open a new terminal in the project directory after installing Node. On Windows, use `npm.cmd` in place of `npm` if PowerShell blocks scripts.

```sh
npm ci
npm run dev
```

Open [localhost:4321](http://localhost:4321/) or the address Astro prints if the port is busy. Stop the server with Ctrl+C.

Edit `src/pages/index.astro` for the home page. Add reusable Astro components in `src/components/` and document layouts in `src/layouts/`. Keep shared CSS tokens in `src/styles/global.css`. Files under `public/assets/` are served unchanged at `/assets/`.

## Verify and build

```sh
npm run check
npm run lint
npm run format:check
npm run build
npm run preview
```

Run `npm run format` to apply Prettier. Preview serves the latest static build from `dist/`. Rebuild after source changes.

## Deploy to Cloudflare Pages

1. Push the source and lockfile to `Loco-CTO/zenstream-site` and connect the repository to a Cloudflare Pages project.
2. Select `main` for production and use the repository root. Set the build command to `npm run build` and output directory to `dist`.
3. Use the Node version in `.node-version` and include development dependencies during installation. Deploy and verify the generated Pages URL.

Only the generated files are served. No server adapter or backend credentials are needed.

## Release manifest

The download page and static `/releases.json` endpoint share `src/data/releases.json`. The release viewer reads this local file on demand. GitHub hosts the binaries.

The **Sync release manifest** workflow checks all four public projects hourly at minute 17 UTC. It also accepts manual runs on the default branch and a `zenstream-release` repository dispatch. The product repositories use workflow dispatch to start a sync on publication. The hourly check runs independently.

For notification setup or rotation, create a fine-grained token limited to the site repository with Actions read/write permission. Run `./scripts/configure-release-notifications.ps1` interactively as a signed-in GitHub CLI administrator to set the product repositories' `ZENSTREAM_SITE_ACTIONS_TOKEN` secrets. Renew the token before expiry. Run **Notify ZenStream site** manually in each product repository to test without publishing a release.

The workflow needs permission to push changes to the default branch. Connect Cloudflare Pages to that branch for automatic deployment. Failed queries stop the sync before writing the file.

To refresh locally, sign in with GitHub CLI and run `node scripts/sync-releases.mjs`. The generator reads published stable releases, uses GitHub's latest designation, and records SHA-256 digests when available. Review the generated diff before committing.
