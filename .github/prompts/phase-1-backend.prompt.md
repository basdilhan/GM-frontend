---
description: 'Phase 1: Build normalized SQLite schema, immutable stock_movements ledger, FastAPI backend, and pytest suite'
agent: 'agent'
---

Execute **Phase 1: Normalized SQLite Database & FastAPI Backend Foundation**.

Follow `.github/copilot-instructions.md` and `inventory-app/docs/naming_and_master_rules.md`. Build `inventory-app/backend/` with Python, FastAPI, SQLite at `inventory-app/data/gm_motors.db`, Pydantic, and pytest. Bind only to `127.0.0.1:8000`; restrict CORS to `http://localhost:5173` and `http://127.0.0.1:5173`; enable `PRAGMA foreign_keys = ON` for every connection.

Create the normalized tables, CRUD and search APIs, atomic stock-in/out/adjust operations with movement logging and negative-stock protection, and `seed_dev_sample.py` containing only foundation lists plus 15 clearly marked dev sample items. Write pytest tests for single-item integrity, movement logging, negative stock, and search.

Run `py -3 -m pytest` in `inventory-app/backend/` and report all passing results.
