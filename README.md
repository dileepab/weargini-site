# weargini.com — GINI Streetwear Flagship Storefront

Separate main brand storefront for `https://weargini.com/`, keeping `https://studio.weargini.com/` (`07_web/gini-studio-app`) dedicated to the 1-piece custom print designer.

## GitHub Pages Deployment Steps
1. Create a new public GitHub repository under `dileepab` (e.g. `dileepab/weargini-site`).
2. Push this folder:
   ```bash
   cd /Users/Dileepa/Personal/TikTokBrand/07_web/weargini-site
   git remote add origin https://github.com/dileepab/weargini-site.git
   git branch -M main
   git push -u origin main
   ```
3. In GitHub **Settings → Pages**:
   - Source: **Deploy from a branch** → `main` / `/ (root)`
   - Custom domain: `weargini.com` (`CNAME` file is already included) → enable **Enforce HTTPS** once DNS propagates.
4. In your Domain Registrar DNS for `weargini.com`:
   - Remove the current `302` URL redirect pointing `weargini.com` → `studio.weargini.com`.
   - Keep `studio` CNAME pointing to `dileepab.github.io` (so `studio.weargini.com` stays untouched).
   - Add GitHub Pages apex `A` records for `@` (`weargini.com`):
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - Optional `www` CNAME → `dileepab.github.io`.
