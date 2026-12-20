# lifescroll

A demo of a full-screen, snap-scrolling feed of image, text and sound segments (branded ChromaScroll in the UI). All content is sample data and the create form saves nothing.

## Run locally

```bash
npm ci
npm run dev        # http://localhost:9002
```

## Checks

```bash
npm run typecheck
npm run lint
npm run build      # static export to ./out
```

## Deploy

Pushes to `main` run `.github/workflows/deploy.yml`, which typechecks, lints, builds with `GITHUB_PAGES=true` (sets the `/lifescroll` base path) and publishes `./out` to GitHub Pages.
