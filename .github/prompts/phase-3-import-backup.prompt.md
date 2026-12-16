---
description: 'Phase 3: Implement dry-run Excel/CSV importer and verified SQLite backup/restore'
agent: 'agent'
---

Execute **Phase 3: Safe Dry-Run Importer & Verified Backup/Restore**.

Implement SQLite online backups, JSON/CSV export, pre-restore safety snapshots and integrity checks, plus a mandatory non-destructive two-mode dry-run importer for opening physical stock and reference prices. Opening stock imports must create `opening_balance` movement rows. Commit imports only after explicit confirmation and one atomic transaction.

Add pytest tests for duplicate/missing-field dry runs and exact backup/modify/restore state. Run `py -3 -m pytest` in `inventory-app/backend/` and `npm run build` in `inventory-app/frontend/`.
