# Getting the site online (Windows)

Nothing here costs money. Do NOT buy anything until you choose to.

## A. Get the files
1. Download the project folder/zip from this chat and unzip it (right-click → Extract All). Put it somewhere simple like `C:\Users\YourName\declan-pearl-site`.
2. Install Node.js: https://nodejs.org → download LTS → run the installer, keep defaults.
3. Install Git: https://git-scm.com/download/win → keep defaults.
4. Open the folder in File Explorer, click the address bar, type `cmd`, press Enter.
5. Run `npm install`, then `npm run dev` to preview it.

## B. GitHub
1. Create an account at https://github.com/signup.
2. Click **+ → New repository**. Name: `declan-pearl-site`. Choose Public (or Private; Vercel works with both). Do NOT tick "Add a README". Click **Create repository**.
3. In the same `cmd` window (inside the project folder), run:
```
git init
git add .
git commit -m "Initial site"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/declan-pearl-site.git
git push -u origin main
```
(Sign in when the browser prompt appears.) Make sure `package.json` appears at the TOP of the repo on github.com — not inside a subfolder.

Video files can be large. GitHub rejects single files over 100 MB; keep each video under that (compress with HandBrake if needed).

Future changes: edit files → `git add .` → `git commit -m "Describe change"` → `git push`. Vercel redeploys automatically.

## C. Vercel
1. Go to https://vercel.com/signup → **Continue with GitHub**.
2. **Add New → Project** → import `declan-pearl-site`.
3. Framework Preset: **Vite**. Build Command: `npm run build`. Output Directory: `dist`. Install: `npm install`.
4. Click **Deploy**. Wait ~1 minute.
5. Your live URL (like `declan-pearl-site.vercel.app`) appears on the success screen and under the project's **Domains** tab.
6. Updates: every `git push` to `main` redeploys automatically.

## D. Custom domain (optional, paid by you)
1. Check availability at a registrar (Namecheap, Cloudflare, Porkbun, Google-style registrars) by searching `declanpearl.com`. Typically ~$10–15/year.
2. Purchase it yourself — I won't buy anything.
3. In Vercel: Project → **Settings → Domains → Add** `declanpearl.com`.
4. Vercel shows DNS records. DNS is the internet's address book. At your registrar's DNS page add exactly what Vercel shows (typically an `A` record `@` → `76.76.21.21` and a `CNAME` record `www` → `cname.vercel-dns.com`; use the values Vercel displays if they differ).
5. Wait 5 minutes to a few hours. Vercel shows a green check when verified.

---
# Uploading with GitHub Desktop (recommended for your videos)
Your videos are 25–100 MB. The browser upload on github.com caps at 25 MB per file, so use GitHub Desktop. GitHub blocks any single file over 100 MB (and warns above 50 MB), so keep each video under 100 MB.

1. Install GitHub Desktop: https://desktop.github.com → sign in with your GitHub account.
2. Unzip the project to `C:\Users\YourName\Documents\GitHub\declan-pearl-site`.
3. Copy your videos into `public\videos` and thumbnails into `public\thumbnails`. Names must match exactly: `edit-01.mp4` … `edit-04.mp4`, `psa.mp4`, `paloma-blanca.mp4`, `south-texas-film-reel.mp4`, and `.jpg` thumbnails with the same names.
4. In GitHub Desktop: **File → Add local repository…** → Choose the `declan-pearl-site` folder. If it says "not a Git repository," click **create a repository**, keep the name `declan-pearl-site`, and click **Create repository**.
5. In the left panel you'll see all changed files. Type a summary like `Add site and videos` and click **Commit to main**.
6. Click **Publish repository**. Name: `declan-pearl-site`. Choose Public or Private. Click **Publish repository**. The upload of ~hundreds of MB can take several minutes.
7. On github.com open the repo and confirm `package.json` is at the top level and `public/videos` lists your files.
8. In Vercel: **Add New → Project → Import** the repo → Framework **Vite**, Build `npm run build`, Output `dist` → **Deploy**.

Future updates: edit/copy files → GitHub Desktop shows them → **Commit to main** → **Push origin**. Vercel redeploys on its own.
Tip: if total repo size gets near 1 GB, compress videos with HandBrake (free) to ~1080p, H.264.
