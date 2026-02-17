# Deployment

## Vercel (www.abadanhaly.com)

- Push to `main`; Vercel builds with `npm run build` (base `/`) and deploys the `docs/` output.
- Or run locally: `npx vercel --prod`.

## GitHub Pages (keremdnd.github.io/Abadanhaly-admin)

**One-time setup (if the workflow is not in the repo yet):**

1. On GitHub: **Code** → **Add file** → **Create new file**.
2. Set the path to: **`.github/workflows/deploy-pages.yml`**
3. Paste the contents of **`GITHUB_PAGES_WORKFLOW.yml`** from this repo (skip the first 2 comment lines).
4. Commit to `main`.
5. Go to **Settings → Pages** → **Build and deployment** → set **Source** to **GitHub Actions**.

After that, every push to `main` will run the workflow and update https://keremdnd.github.io/Abadanhaly-admin/
