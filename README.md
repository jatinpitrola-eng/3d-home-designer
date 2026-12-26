# 3D Home Designer — PRO 🏠🎬

Photoreal 3D home interior designer for professionals — Planner 5D level.

**🌐 Live:** https://3d-home-designer.vercel.app

## v3 PRO Upgrade

### 🛋 5,600+ Item Catalog (on-demand CDN)
- **index.json 8KB** → category JSONs lazy-load on demand
- Sources: FurniMesh (5,142 + 105 verified) + Poly Haven API (522) + bundled 58 — all free commercial/CC0
- **Late-binding**: item click → `/api/meta` resolves real GLB URL + dims server-side (no CORS anywhere)
- **IndexedDB LRU cache 200MB** → second add = INSTANT, concurrency cap 4, download % badge
- Search GU/EN (debounced), subcategory chips, virtual scroll (1,000+ items @ 60fps)

### 🎬 Video Tour Export
- Orbit 360° · Walkthrough (auto waypoints) · Free record
- 720p/1080p, 15/30/60s, designer name/phone overlay branding
- MediaRecorder vp9→vp8 fallback, UI auto-hidden, `{design}-tour-{date}.webm` download

### 🏗 Full Home Builder
- 2D Plan mode: click-click wall draw, 10cm grid snap, length edit, delete
- Doors (90×210) + windows (120×120) auto-place on walls — real 3D frames
- Room zones with labels + per-room area; total m² + sqft
- Area summary auto-embedded in Item List + Quote PDF
- Save/export backward compatible (v2 designs load clean)

### v2 base: HDRI env lighting · 58 PBR models · loading queue (zero freeze) · contact shadows · PBR floors · Quote PDF · Own GLB import

All client-side — static hosting + 2 tiny serverless proxies.
License sources: `models/LICENSES.md`
