# Deploying WheresMyHostel.com to GitHub & Connecting Your Domain

Follow these exact steps to put your website live for free on GitHub Pages right now, and later attach **`wheresmyhostel.com`** once you purchase the domain.

---

## Step 1: Upload Files to GitHub

> **Important:** Upload the project files inside the `wheresmyhostel` folder — **do NOT upload `node_modules` or `dist`** (`.gitignore` automatically ignores them if you use Git).

### Option A: Using GitHub Website (Easiest, No Git CLI Needed)
1. Go to [github.com](https://github.com) and sign in (or create a free account).
2. Click **`+`** (top right) → **New repository**.
3. Name the repository `wheresmyhostel`, choose **Public** (required for free GitHub Pages), and click **Create repository**.
4. Click **uploading an existing file**.
5. Drag and drop everything from `wheresmyhostel/` **except** `node_modules` and `dist` (be sure to include `.github`, `public`, `src`, `index.html`, `package.json`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, `README.md`, `DEPLOYMENT.md`, `.gitignore`, `.env.example`, `.oxlintrc.json`).
6. Click **Commit changes** to branch `main`.

### Option B: Using Git CLI / GitHub Desktop
```bash
cd path/to/wheresmyhostel
git init
git add .
git commit -m "Initial launch build for wheresmyhostel.com"
git branch -M main
git remote add origin https://github.com/<YOUR-USERNAME>/wheresmyhostel.git
git push -u origin main
```

---

## Step 2: Turn On Free Live Hosting (GitHub Pages)

This project already includes `.github/workflows/deploy.yml`, which builds and publishes your Vite React app automatically!

1. Open your repository on GitHub → click **Settings**.
2. In the left sidebar, click **Pages**.
3. Under **Build and deployment** → **Source**, select **GitHub Actions**.
4. Go to the **Actions** tab in your repository. You will see **Deploy WheresMyHostel to GitHub Pages** running (or click **Run workflow**).
5. Within 1–2 minutes, your website goes live at:
   `https://<YOUR-USERNAME>.github.io/wheresmyhostel/`

---

## Step 3: Connect `wheresmyhostel.com` After Purchasing the Domain

Once you buy `wheresmyhostel.com` (from Namecheap, GoDaddy, Cloudflare, Porkbun, etc.):

1. **In GitHub**:
   - Go to **Settings → Pages → Custom domain**.
   - Enter `wheresmyhostel.com` and click **Save** (GitHub will create/update the `CNAME` file, or you can rename `public/CNAME.example` to `public/CNAME` and push).
2. **In Your Domain Registrar's DNS Settings**:
   Add these four **A records** pointing `@` (root domain) to GitHub Pages:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
   And add one **CNAME record**:
   - Host/Name: `www` → Value: `<YOUR-USERNAME>.github.io`
3. Back in **GitHub → Settings → Pages**, check **Enforce HTTPS** once DNS finishes propagating (usually 10–30 minutes).

---

## Step 4 (Optional): Enable Live Firebase Cloud Sync

By default, the site persists changes cleanly in browser storage (`localStorage`) so everything works out-of-the-box with zero setup.

When you are ready for multi-user live database sync:
1. Create a free project at [console.firebase.google.com](https://console.firebase.google.com).
2. Enable **Authentication → Anonymous** and **Firestore Database**.
3. Copy `.env.example` to `.env.local` for local development, or add the `VITE_FIREBASE_*` values as **GitHub Repository Secrets/Variables** if deploying with cloud sync.
