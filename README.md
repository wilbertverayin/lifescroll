# lifescroll

A demo of a full-screen, snap-scrolling feed (branded ChromaScroll in the UI). Each post is a colour study of three nested squares; a part can also carry an image and a sound. All content is sample data (`src/lib/sample-posts.ts`) and the create form saves nothing.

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
