# Happy Birthday, Khushi ❤️

A heartfelt, interactive 7-page birthday surprise web application built with React, Vite, Framer Motion, and Lucide React.

## Getting Started Locally

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite (typically `http://localhost:5173`).

## Adding the Authorized Music File

1. Place your authorized `Ishq Wala Love` audio file at:
   `public/music/ishq-wala-love.mp3`
2. If you want to use a different filename or path, update `ASSETS.music.src` in `src/data/assets.js`.

## Adding Personal Photographs & Custom Illustrations

1. Place your personal photos in `public/images/memories/` (for example `photo1.jpg`, `photo2.jpg`, `photo3.jpg`).
2. Add them with captions inside `ASSETS.memories` in `src/data/assets.js`.
3. Optionally, place custom illustrations (`birthday.gif`, `bouquet.png`, `gift.png`, `couple.gif`) in `public/images/` and set their `src` paths in `src/data/assets.js`. Built-in animated SVG illustrations are used automatically whenever a custom path is `null` or missing.

## Production Build & Netlify Deployment

```bash
npm run build
```

This repository includes `netlify.toml` configured with:
- Build command: `npm run build`
- Publish directory: `dist`

You can deploy by connecting the repository in Netlify or dragging the `dist/` folder into Netlify Drop.
