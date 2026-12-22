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
