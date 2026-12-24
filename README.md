# 3D Home Designer — 3D હોમ ડિઝાઇનર 🏠

A photoreal 3D home interior designer with **47 real GLB furniture models** (CC0),
built for interior designers to design AND quote clients in one tool.

**🌐 Live:** https://3d-home-designer.vercel.app

## Features

### Real 3D Models (CC0, no attribution required)
- **47 photoreal PBR furniture models** from Grab3D (CC0 1.0) — real thumbnails, real sizes
- 7 categories: Living (10), Bedroom (8), Dining-Kitchen (8), Bath (5), Office (5), Lighting (5), Wall-Decor (6)
- Auto-normalized to **real-world dimensions** (cm) — a bed is a real bed size
- Lazy per-category loading with cache + full GPU memory dispose (zero leaks)
- Source + license record in `models/LICENSES.md`

### Interior Designer Sale Features
- **📋 Item List** — table of everything in the scene: name, size (cm), qty, **editable price (₹/$/€/£)**, live totals
- **📄 Quotation PDF** — one click: room 3D screenshot + item table + total + your logo/name/phone + date (A4, GU+EN)
- **➕ Own Furniture** — import your own GLB (≤15MB), set name/size/price; persists per browser
- **⚙️ Settings** — designer name, logo, phone, currency

### Design Tools
- Room size (W×D×H sliders), 8 color themes, custom wall/ceiling/floor colors, 4 floor + 3 wall types
- Drag-drop placement, wall & ceiling mounts, rotate/resize/tint items, duplicate, undo
- Smooth zoom (wheel/pinch/keys/double-click focus), 3D + top-plan views
- **EN / ગુજરાતી** language toggle
- Save in browser, Design File (.json) export/import (share designs), PNG screenshot

## Tech
Single-file Three.js r128 app + GLTFLoader; 47 GLB models + rendered thumbnails served from `/models/` and `/thumbs/`.

## Deployed on Vercel
Production: https://3d-home-designer.vercel.app
