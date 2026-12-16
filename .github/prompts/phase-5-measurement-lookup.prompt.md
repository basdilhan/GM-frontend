---
description: 'Phase 5: Build Caliper Measurement Lookup Engine with exact and tolerance matches'
agent: 'agent'
---

Execute **Phase 5: Caliper Measurement Lookup Engine**.

Build specification CRUD and exact/tolerance measurement lookup APIs, with strict exact-match-first behavior and explicit `SUGGESTION_VERIFY_FIT` labeling for fuzzy or tolerance suggestions. Add the Caliper UI and `backfill_dimensions.py` preview helper. Test exact matches, partial queries, tolerance labels, and string parsing.

Run `py -3 -m pytest` in `inventory-app/backend/` and `npm run build` in `inventory-app/frontend/`.
