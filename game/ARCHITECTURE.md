# XAKER SIMULATOR — FOUNDATION architecture

This stage keeps the existing game controller and save format working while introducing stable module boundaries.

## Runtime load order
1. `core/math.js` — shared numeric helpers.
2. `core/storage.js` — local save adapter. It intentionally keeps the existing `xaker_simulator_mvp01` key so existing browser saves remain readable.
3. `data/catalog.js` — PC hardware catalog and shop category metadata.
4. `game.js` — current game controller and gameplay systems.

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
