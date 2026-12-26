# LICENSES — 3D Assets (v3)

All assets are **CC0 1.0 (Public Domain)** — free for commercial use, no attribution required.
This file records the source of every model, HDRI and texture for provenance.

## HDRIs — Poly Haven (4 files, `hdris/`)

| File | Source asset | License |
|---|---|---|
| hdris/warm.hdr | https://polyhaven.com/a/wooden_lounge | CC0 1.0 |
| hdris/day.hdr | https://polyhaven.com/a/studio_small_03 | CC0 1.0 |
| hdris/evening.hdr | https://polyhaven.com/a/venice_sunset | CC0 1.0 |
| hdris/soft.hdr | https://polyhaven.com/a/monochrome_studio_01 | CC0 1.0 |

## Furniture models — Poly Haven (36, `models/ph/<name>/`)

All from https://polyhaven.com (CC0 1.0). gltf + .bin + textures/ per model.

| Model | Source |
|---|---|
| Sofa_01, sofa_02, sofa_03 | https://polyhaven.com/a/sofa_01 · /sofa_02 · /sofa_03 |
| ArmChair_01, GreenChair_01, modern_arm_chair_01 | https://polyhaven.com/a/armchair_01 · /green_chair_01 · /modern_arm_chair_01 |
| mid_century_lounge_chair | https://polyhaven.com/a/mid_century_lounge_chair |
| CoffeeTable_01, modern_coffee_table_01, coffee_table_round_01, industrial_coffee_table | https://polyhaven.com/a/coffee_table_01 · /modern_coffee_table_01 · /coffee_table_round_01 · /industrial_coffee_table |
| Ottoman_01 | https://polyhaven.com/a/ottoman_01 |
| Shelf_01, wooden_bookshelf_worn | https://polyhaven.com/a/shelf_01 · /wooden_bookshelf_worn |
| GothicBed_01, old_bed_frame, vintage_day_bed | https://polyhaven.com/a/gothic_bed_01 · /old_bed_frame · /vintage_day_bed |
| ClassicNightstand_01 | https://polyhaven.com/a/classic_nightstand_01 |
| GothicCabinet_01, GothicCommode_01, drawer_cabinet, vintage_cabinet_01 | https://polyhaven.com/a/gothic_cabinet_01 · /gothic_commode_01 · /drawer_cabinet · /vintage_cabinet_01 |
| ornate_mirror_01 | https://polyhaven.com/a/ornate_mirror_01 |
| dining_table, WoodenTable_01, WoodenTable_03 | https://polyhaven.com/a/dining_table · /wooden_table_01 · /wooden_table_03 |
| WoodenChair_01, dining_chair_02, SchoolChair_01, bar_chair_round_01 | https://polyhaven.com/a/wooden_chair_01 · /dining_chair_02 · /school_chair_01 · /bar_chair_round_01 |
| chinese_tea_table, painted_wooden_bench | https://polyhaven.com/a/chinese_tea_table · /painted_wooden_bench |
| metal_office_desk, SchoolDesk_01, BarberShopChair_01, metal_stool_01 | https://polyhaven.com/a/metal_office_desk · /school_desk_01 · /barbershop_chair_01 · /metal_stool_01 |

## Furniture models — Grab3D (22, `models/*.glb`)

CC0 1.0, from https://grab3d.com/models/furniture/ (bath / kitchen / lighting / wall-decor gap-fill):

| Model file | Source page |
|---|---|
| toilet.glb | https://grab3d.com/models/furniture/toilet/ |
| bathtub.glb | https://grab3d.com/models/furniture/bathtub/ |
| shower-cabin.glb | https://grab3d.com/models/furniture/shower-cabin/ |
| bathroom-sink.glb | https://grab3d.com/models/furniture/bathroom-sink/ |
| bathroom-mirror.glb | https://grab3d.com/models/furniture/bathroom-mirror/ |
| kitchen-counter.glb | https://grab3d.com/models/furniture/kitchen-counter/ |
| kitchen-island.glb | https://grab3d.com/models/furniture/kitchen-island/ |
| kitchen-sink.glb | https://grab3d.com/models/furniture/kitchen-sink/ |
| chandelier.glb | https://grab3d.com/models/furniture/chandelier/ |
| ceiling-lamp.glb | https://grab3d.com/models/furniture/ceiling-lamp/ |
| ceiling-fan.glb | https://grab3d.com/models/furniture/ceiling-fan/ |
| floor-lamp.glb | https://grab3d.com/models/furniture/floor-lamp/ |
| table-lamp.glb | https://grab3d.com/models/furniture/table-lamp/ |
| desk-lamp.glb | https://grab3d.com/models/furniture/desk-lamp/ |
| wall-clock.glb | https://grab3d.com/models/furniture/wall-clock/ |
| curtains.glb | https://grab3d.com/models/furniture/curtains/ |
| wall-art.glb | https://grab3d.com/models/furniture/wall-art/ |
| fireplace.glb | https://grab3d.com/models/furniture/fireplace/ |
| bathroom-cabinet.glb | https://grab3d.com/models/furniture/bathroom-cabinet/ |
| cork-board.glb | https://grab3d.com/models/furniture/cork-board/ |
| tv-stand.glb | https://grab3d.com/models/furniture/tv-stand/ |
| rug.glb | https://grab3d.com/models/furniture/rug/ |

## Floor textures — Poly Haven (`textures/`)

| File | Source |
|---|---|
| wood_floor_deck_diff/nor.jpg | https://polyhaven.com/a/wood_floor_deck |
| marble_01_diff/nor.jpg | https://polyhaven.com/a/marble_01 |
| wood_planks_grey_diff/nor.jpg | https://polyhaven.com/a/wood_planks_grey |
| interior_tiles_diff/nor.jpg | https://polyhaven.com/a/interior_tiles |

- **License text:** https://creativecommons.org/publicdomain/zero/1.0/
- **Download dates:** 2026-12-24 (grab3d models), 2026-12-26 (HDRIs, textures, PH models)
- Thumbnails in `models/thumbs/` are rendered from these same models by this project.

## On-demand catalog — FurniMesh (1000+ items, `catalog/*.json` references)

Per furnimesh.com: models are **free for commercial use, no attribution required**.
The catalog JSONs reference furnimesh-hosted GLBs (Google Cloud Storage,
`storage.googleapis.com/furnimesh-3d/gbl-files/*.glb`), streamed on demand through
the app's `/api/model` proxy (same-origin). Thumbnails hotlink
`storage.googleapis.com/furnimesh-3d/original/*` images. Source pages:
`https://furnimesh.com/library/{category}/{subcategory}/{model-slug}/`
License/terms: https://furnimesh.com (Free Commercial Use)
