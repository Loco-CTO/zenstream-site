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

## Languages

English is the source locale at `/`. Japanese uses `/ja/`. Astro generates both at build time. The Japanese routes reuse the English page components. The Japanese documentation interface lives at `/ja/docs` and falls back to English for each missing translation. Internal article links follow the locale. Release text stays in English.

Edit messages in `src/i18n/en.ts` and `src/i18n/ja.ts`. Keep placeholder names identical. Run `npm run check:locales` before building and `npm run check:site` afterwards to verify locale links, search and metadata. Add a locale only when supported by the clients.

## Search and page metadata

Use Ctrl+K or Cmd+K to search the public site. The browser fetches `/search-index.json` on first use. Guides and their level-two headings are indexed automatically. Add other public routes to `src/scripts/site-index.ts`, which also supplies `/sitemap.xml`. Keep the mockups and error page out of that list.

The production origin defaults to `https://zenstream.dev`. Set `SITE_URL` at build time to override it. The origin controls canonical URLs, social previews, robots.txt and the sitemap. Confirm domain ownership and DNS before publishing. The shared 1200 × 630 preview is generated at `/share.png`.

## Site checks

Run `npm run build` followed by `npm run check:site`. This validates the generated HTML, internal links, fragment targets, documentation sources, edit URLs, metadata, sitemap and search index. It does not request external URLs. GitHub Actions also runs lint and Astro type checks on pull requests and pushes to main.

## Deploy to Cloudflare Pages

The `Site checks` GitHub workflow builds and tests each push to `main`, then uploads `dist` with Wrangler to the `zenstream-site` Pages project. Pull requests only run checks. To retry a deployment, run `Site checks` manually on `main`.

Configure the Actions variable `CLOUDFLARE_ACCOUNT_ID` and secret `CLOUDFLARE_API_TOKEN` with Cloudflare Pages edit permission on the hosting account. DNS access is unnecessary. The custom domain `zenstream.dev` uses a proxied root CNAME targeting `zenstream-site.pages.dev`.

Only the generated files are served. No server adapter or backend credentials are needed.

## Release manifest

The public entry points are [documentation](https://zenstream.dev/docs/), [downloads](https://zenstream.dev/download/) and [release history](https://zenstream.dev/download/archive/). Link to the exact release with `/download/{product}/#vX.Y.Z`. Products are `web`, `android`, `desktop`, `installer`, `portable` and `docker`. The last three share the Orchestrator release. A newly published tag missing from the manifest links directly to that GitHub tag until the next sync. Never put a private media server URL, user token or library ID in these links.

GitHub Releases owns the stable tag, notes, checksums and binaries. The site is a static view. Keep schema 1 and the existing GitHub updater URLs intact. Run `node scripts/sync-releases.mjs --check` with authenticated gh to compare the checked-in snapshot to all four repositories without writing files.

The download page and static `/releases.json` endpoint share `src/data/releases.json`. The release viewer reads this local file on demand. GitHub hosts the binaries.

The **Sync release manifest** workflow checks all four public projects every 15 minutes at minutes 7, 22, 37 and 52 UTC. It also accepts manual runs on the default branch and a `zenstream-release` repository dispatch. Product repositories can start a sync on publication. Scheduled checks run independently of notification credentials. GitHub may delay scheduled runs.

For notification setup or rotation, create a fine-grained token limited to the site repository with Actions read/write permission. Run `./scripts/configure-release-notifications.ps1` interactively as a signed-in GitHub CLI administrator to set the product repositories' `ZENSTREAM_SITE_ACTIONS_TOKEN` secrets. Renew the token before expiry. Run **Notify ZenStream site** manually in each product repository to test without publishing a release.

The workflow needs permission to push changes to the default branch. After syncing, it checks whether Site checks has succeeded or is running for the current main commit. It dispatches validation and deployment when neither exists, including when the manifest was already current. A later sync retries a failed or missed deployment. Failed queries stop the sync before writing the file.

To refresh locally, sign in with GitHub CLI and run `node scripts/sync-releases.mjs`. The generator reads published stable releases, uses GitHub's latest designation, and records SHA-256 digests when available. Review the generated diff before committing.

## Translating documentation

Create each guide in `src/content/guides/en/` first. Its filename determines the URL, and its `group` and positive `order` control navigation in every language. The special file `overview.md` supplies the docs landing page and needs no group or order.

To translate a guide, add the same filename under `src/content/guides/ja/`, for example `ja/docker.md`. Include `title` and `description` in YAML frontmatter and translate the body. Keep linked section IDs consistent across languages. Until the file exists, the page, search index and GitHub edit link use the English source. Interface labels live in `src/i18n/en.ts` and `src/i18n/ja.ts`.

### Translation review and dates

Run `npm run check:translations` after adding a translated file. Review the English source, then copy the printed `sourceHash: …` line into the translation's YAML frontmatter. Commit both together. CI rejects missing or malformed hashes and warns when English changes. Only update the hash after reviewing the new source. Untranslated files need no marker.

Guide dates use the latest Git commit touching the displayed Markdown file, in UTC. Use a full Git checkout for accurate history. Untracked files and builds without Git use the file modification date.

### Pre-deployment checks

Run `npm run build`, `npm run check:site` and `npm run test:browser`. Playwright starts and stops an isolated Astro preview. Windows uses installed Edge locally. Elsewhere install Chromium with `npx playwright install chromium`. CI tests both languages on desktop and an emulated mobile viewport.

Pages reads `public/_headers` and `public/_redirects` from the built output. Only fingerprinted Astro assets have a one-year immutable cache. Release and search JSON must revalidate. The aliases `/downloads` and `/documentation` redirect to their canonical routes in both languages. After deploying, check the preview with `curl -I https://YOUR-PREVIEW.pages.dev/downloads` and inspect headers on a regular page and a hashed asset. Astro preview does not apply Pages rules.

## Public release contracts

Keep /releases.json schema 1 for historical consumers. /release-catalog.v1.json is a read-only description of the same validated snapshot. It groups Web, Android, Desktop, Windows installer, portable server and Docker by product. Each stable pointer follows GitHub latest independently. A null pointer means no published stable release. Versions include channel, publication time, official notes, matching public assets and checksum links. Missing digests, architectures and minimum versions are null when unknown. Never infer compatibility from null or install from this catalog automatically.

An empty artifacts array preserves the notes without promising a binary. Web lists release metadata, Docker lists the deployment file. Neither proves that images are available. Check both image tags before a coordinated deployment. Windows player-only updates use the matching server release ZIP and update-player.ps1 with a trusted digest. Desktop uses GitHub latest.yml and blockmaps for signed stable same-line updates only. Unsigned Windows packages require manual installation. Android uses the existing GitHub API and requires its original production signing identity.

The site never needs a viewer account or media address. Release notifications are optional. If dispatch credentials are absent, hourly reconciliation remains the fallback. A failed sync leaves the previous snapshot intact. Japanese guides are concise localized editions with source hashes for review. Release bodies are labeled as original English text.
