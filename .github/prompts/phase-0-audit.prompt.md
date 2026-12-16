---
description: 'Phase 0: Audit Excel/PDF sources, reconcile duplicates/models, and generate physical stock-count templates'
agent: 'agent'
---

Execute **Phase 0: Data Reconciliation & Master Template Generation**.

Inspect `Shop_System_Design_Document.docx`, `shop_system_design_plan.md`, `js/products-data.js`, `data_templates/`, and all files inside `Product list with price/`. Do NOT create the web app or database yet, and do NOT modify any source files or public website files.

Create:
1. `inventory-app/scripts/audit_sources.py` (read-only Python script) that inspects the Excel workbooks and `js/products-data.js` and generates `inventory-app/docs/data_reconciliation_report.md` covering all duplicate or near-duplicate item groups across bills and diary entries with bill/diary price differences; all tractor model variations and aliases named in the supplied source set; bearing brands in the bearing workbook compared with the public website; and a summary table of the three supplier PDFs with exact effective dates and product series covered.
2. `inventory-app/docs/naming_and_master_rules.md` defining 8-12 canonical Categories and Subtypes, canonical Tractor Models plus alias mapping, one strict item naming convention, and allowed units (`pcs`, `set`, `box`, `kg`, `meter`).
3. Clean templates in `inventory-app/data_staging/`: `01_categories.csv`, `02_subtypes.csv`, `03_tractor_models.csv` (`canonical_name`, `brand`, `aliases`), and `04_physical_stock_count_template.xlsx` pre-filled with deduplicated item names, categories, reference bill costs, diary prices, and blank `counted_opening_qty`, `rack_location`, `verified_sell_price`, and `confirmed_models` columns.

Run `py -3 inventory-app/scripts/audit_sources.py` and verify it completes with zero errors. List the exact duplicate/naming decisions that remain to be confirmed before Phase 1.
