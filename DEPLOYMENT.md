# Deploying WheresMyHostel.com to GitHub & Going Live

Follow these steps to push this folder to GitHub and go live on **GitHub Pages** (free static hosting) or **Cloudflare Pages + D1** (full live multi-user database sync), then attach **`wheresmyhostel.com`**.

---

## Step 1: Push Project Files to GitHub

> **Important:** `.gitignore` automatically excludes `node_modules/` and `dist/` so Git only tracks your source files, `public/`, `functions/`, `schema.sql`, `wrangler.toml`, and `.github/workflows/deploy.yml`.

### Using Git CLI (Recommended)
```bash
git init
git add .
git commit -m "Prepare wheresmyhostel.com for live deployment"
git branch -M main
git remote add origin https://github.com/<YOUR-USERNAME>/<YOUR-REPO>.git
git push -u origin main
```
*(If your folder is already connected to a remote, run `git add .`, `git commit -m "Update site for live deployment"`, and `git push -u origin main`.)*

### Using GitHub Web Upload (If Git is not installed)
Ensure you include `.github/workflows/deploy.yml`, `public/`, `src/`, `functions/`, `index.html`, `package.json`, `package-lock.json`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, `schema.sql`, `wrangler.toml`, `README.md`, `DEPLOYMENT.md`, `.gitignore`, `.env.example`, and `.oxlintrc.json` (do **not** upload `node_modules/`).

---

## Step 2: Go Live on GitHub Pages (Static Mode)

This project includes [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml), which automatically builds (`npm ci && npm run build`) and publishes `./dist` whenever you push to `main`.

1. Open your repository on GitHub → click **Settings**.
2. In the left sidebar, click **Pages**.
3. Under **Build and deployment** → **Source**, select **GitHub Actions**.
4. Open the **Actions** tab to watch **Deploy WheresMyHostel to GitHub Pages** finish (1–2 minutes).
5. Your live URL will appear in the workflow output and **Settings → Pages** (e.g. `https://<YOUR-USERNAME>.github.io/<YOUR-REPO>/`).

> **Note:** On GitHub Pages (static hosting), the site runs cleanly in **Local Browser Mode** (`localStorage`). For shared multi-user data across devices, connect Cloudflare Pages + D1 below.

---

## Step 3 (Optional): Go Live on Cloudflare Pages + D1 (Full Live Database Sync)

1. Sign in to **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git** and choose your GitHub repository.
2. Set build settings:
   - **Production branch:** `main`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Create a **D1 Database** (e.g. `wheresmyhostel_db`), execute [`schema.sql`](./schema.sql) (`wrangler d1 execute wheresmyhostel_db --file=./schema.sql` or paste in Cloudflare D1 Console), and bind it to your Pages project as variable name **`DB`**.
4. In **Settings → Environment variables**, set **`ADMIN_PASSKEY`** (and optionally `ADMIN_EMAIL`, which defaults to `wheresmyhostel@gmail.com`).
5. Trigger a redeploy — once `DB` is bound, `/api/health` activates **Cloudflare Live Sync** automatically.

---

## Step 4: Connect `wheresmyhostel.com` Custom Domain

- **On GitHub Pages:** Go to **Settings → Pages → Custom domain**, enter `wheresmyhostel.com`, point your DNS `@` A records (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) and `www` CNAME (`<YOUR-USERNAME>.github.io`), then enable **Enforce HTTPS**.
- **On Cloudflare Pages:** Go to **Custom domains → Set up a custom domain**, enter `wheresmyhostel.com` and `www.wheresmyhostel.com`, and Cloudflare configures SSL automatically.
