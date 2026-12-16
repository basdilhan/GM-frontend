# GM Motors Workspace Instructions

## Repository boundaries
- Keep the public static website in its existing root files and `css/`, `js/`, and `images/` folders.
- Build the private inventory system inside `inventory-app/` only.
- Do not modify public website files or source data files unless a phase prompt explicitly requires it.
- Treat `inventory-app/data_staging/` as generated staging data, not as verified shop truth until physically reviewed.
- Do not infer physical stock from bill quantities or diary entries.

## System constraints
- v1 is private, offline, and single-laptop.
- Use SQLite for the local database and an immutable stock movement ledger.
- Bind the backend only to `127.0.0.1:8000`.
- Keep public catalog exports read-only and whitelist only explicitly approved fields/items.
- Preserve source provenance, effective dates, and price types for every imported reference price.
- Never present tolerance/nearest measurements as guaranteed fitment.

## Engineering expectations
- Use minimal, focused changes consistent with the current phase.
- Make destructive imports preview-only until explicit confirmation.
- Wrap real imports and restore operations in atomic database transactions.
- Use the canonical naming/category/model rules produced in Phase 0.
- Run the phase's required terminal checks and report exact passing or failing results.
