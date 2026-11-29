# Ohr Chanukah

Interactive Chabad-inspired Chanukah web application featuring:
- Interactive straight-branched Rambam Menorah lighting guide (Chabad, Ashkenaz, Sephardi, and Yemenite nusach)
- Five switchable Hebrew fonts and a Single/Double-Sided printable Blessing Card studio
- Curated Yeshivish, Chabad, YouTube Upmix, SoundCloud, and 5+ minute offline instrumental Chanukah music
- Eight Days of Daily Light Chassidic reflections
- Ten interactive and printable kids Chanukah coloring worksheets

## Run Locally

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
```

## Deploy to Vercel

1. Push this folder to a GitHub, GitLab, or Bitbucket repository (or upload directly with the Vercel CLI: `npx vercel --prod`).
2. Import the repository in Vercel. `vercel.json` is already configured for Vite (`npm run build` -> `dist`).
3. Click **Deploy** — no environment variables or backend server are required.
