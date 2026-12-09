# Troubleshooting
- **Build error after editing data:** the error names the file and line. Usually a missing comma, quote, or `}`. Compare with the surrounding blocks.
- **Missing images:** the file name must match exactly (case-sensitive on Vercel) and sit in `public/...`. Reference as `/images/name.jpg`, not `public/images/...`.
- **Video won't play:** use H.264 MP4. Check the file is in `public/videos` and the name matches `src` in `videos.ts`. A "Video file not added yet" card means the file wasn't found.
- **Wrong repository structure:** `package.json` must be at the repo root. If it's inside a folder, either move it up or set Vercel's **Root Directory** to that folder.
- **Deployment fails:** open the failed deployment's log in Vercel. Run `npm run build` locally; fix whatever fails there first.
- **Page 404s on refresh:** `vercel.json` handles this; make sure it was committed.
- **Broken links:** check `src/data/social.ts`. Open each link in a browser.
- **Mobile layout issue:** test in browser DevTools (F12 → device icon). Very long unbroken words or wide images are the usual cause.
