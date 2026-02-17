# Deployment

## Vercel (www.abadanhaly.com)

- Push to the connected branch (e.g. `main`). Vercel builds with `npm run build` (base `/`) and deploys the `docs/` output.
- Or run locally: `npx vercel --prod`.

## GitHub Pages (keremdnd.github.io/Abadanhaly-admin)

1. In the repo: **Settings → Pages**
2. Under **Build and deployment**, set **Source** to **GitHub Actions** (not “Deploy from a branch”).
3. Push to `main`. The workflow `.github/workflows/deploy-pages.yml` runs `npm run build:github` (base `/Abadanhaly-admin/`) and deploys to Pages.

The site will be at: https://keremdnd.github.io/Abadanhaly-admin/
