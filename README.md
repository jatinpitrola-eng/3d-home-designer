# 3D Home Designer — 3D હોમ ડિઝાઇનર 🏠

A photoreal 3D home interior designer that runs entirely in the browser.
Single self-contained HTML file — no build, no server, works offline once loaded.

**🌐 Live:** https://3d-home-designer.vercel.app

## Features
- **Realistic 3D render** — ACES filmic tone mapping, environment reflections, soft shadows, rounded furniture geometry (no cartoon look)
- **Full zoom controls** — scroll/pinch zoom, zoom-to-cursor, +/- keys, double-click to focus-zoom on any item, deep zoom-in to 0.8m
- **42 furniture items** across Living / Bedroom / Dining-Kitchen / Bath / Office / Lighting / Wall-Decor
- **EN / ગુજરાતી language toggle**
- **8 color theme presets** (Warm Cream, Nordic White, Modern Grey, Royal Gold, Industrial Loft, Sage Green, Ocean Blue, Terracotta) + full custom colors for wall / ceiling / floor, 4 floor types, 3 wall types
- Room size controls (width / depth / height), drag-drop placement, wall & ceiling mounts
- Rotate / resize / recolor any item, duplicate, delete, undo
- Save in browser, export/import JSON, PNG screenshot
- Responsive — desktop, tablet and mobile

## Tech
Three.js (WebGL), single-file build assembled from modular sources in `scripts/design3d/`.

## Deployed on Vercel
Static site; production URL: https://3d-home-designer.vercel.app
