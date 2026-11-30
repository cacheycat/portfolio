# Jia Xin Low · Portfolio

Personal portfolio site built with [Astro](https://astro.build). Fully static, no backend.

## Edit content

All text lives in `src/data/profile.ts`. The resume PDF is `public/JiaXinLow_Resume.pdf` (replace the file to update it).

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Deploy on Vercel

1. Go to https://vercel.com/new and sign in with GitHub.
2. Import this repository. Vercel detects Astro automatically (build `npm run build`, output `dist`).
3. Click **Deploy**. Every push to `main` redeploys.
