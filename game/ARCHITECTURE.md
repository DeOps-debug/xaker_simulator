# XAKER SIMULATOR — FOUNDATION architecture

This stage keeps the existing game controller and save format working while introducing stable module boundaries.

## Runtime load order
1. `core/math.js` — shared numeric helpers.
2. `core/storage.js` — local save adapter. It intentionally keeps the existing `xaker_simulator_mvp01` key so existing browser saves remain readable.
3. `data/catalog.js` — PC hardware catalog and shop category metadata.
4. `systems/world.js` — districts, NPCs, contracts and server data.
5. `systems/hardware.js` — socket, RAM, PSU compatibility, power and thermal calculations.
6. `game.js` — current game controller and gameplay systems.

## Compatibility rules
- Do not rename the save key without a migration.
- Keep gameplay actions and existing IDs stable while UI is being rebuilt.
- Add future systems as separate modules under `systems/`.
- Use the shared SVG symbol library at `assets/icons.svg`.
- Never change `main` or the production deployment while preparing this preview.

## Next modularization targets
- Character and needs
- Inventory and store
- PC assembly and XAKER OS
- Jobs and education
- Bots and server infrastructure
- Stock market and business
- City, NPCs and missions


## World systems
- `systems/world.js` — districts, NPCs, company contracts and server product data.
- `data/catalog.js` — PC hardware, laptops, software, office products and shop categories.
- City, bank, business, achievement and server-management views are integrated into the existing game controller to preserve the legacy save format.
- Save export/import is a portable local backup. It is not a live cloud sync service.
- The PWA service worker precaches all runtime modules and uses a versioned cache key.
- Production and `main` remain isolated from this preview branch.

## Verification
Run `npm run test:game` with Node.js 20+. The smoke suite checks JavaScript syntax, catalog/world data, icon references, runtime script order, service-worker precache and the core progression gates.

- `systems/hardware.js` — socket, RAM-generation, PSU wattage, cooling and compute-score model; inventory supports replacing installed parts.


## Interactive world and hardware
- The city screen renders six clickable districts with walking, bus and car travel actions.
- Starter PC uses an Intel LGA1151 + DDR4-compatible board; older saves are migrated without resetting progress.
- Component installation and replacement are checked against CPU socket, memory generation and PSU headroom.
- The hardware module is loaded before the controller and precached by the PWA service worker.

- `.github/workflows/android-preview.yml` builds a debug-signed APK artifact from the foundation branch without creating a public release.
