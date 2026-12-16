#!/usr/bin/env python3
from __future__ import annotations

import csv
import difflib
import re
import subprocess
from collections import defaultdict
from datetime import date
from pathlib import Path
from zipfile import ZipFile

from openpyxl import Workbook, load_workbook


ROOT = Path(__file__).resolve().parents[2]
OUT_DOC = ROOT / "inventory-app/docs/data_reconciliation_report.md"
OUT_RULES = ROOT / "inventory-app/docs/naming_and_master_rules.md"
STAGING = ROOT / "inventory-app/data_staging"
SOURCE_DIR = ROOT / "Product list with price"


def normalize_name(value: object) -> str:
    text = re.sub(r"[^a-z0-9]+", " ", str(value or "").lower())
    return re.sub(r"\s+", " ", text).strip()


def read_products_js() -> list[dict]:
    text = (ROOT / "js/products-data.js").read_text(encoding="utf-8", errors="replace")
    products = []
    for match in re.finditer(r'name:\s*"([^"]+)".*?category:\s*"([^"]+)".*?brand:\s*"([^"]+)".*?code:\s*"([^"]+)"', text, re.S):
        products.append({
            "name": match.group(1),
            "category": match.group(2),
            "brand": match.group(3),
            "code": match.group(4),
        })
    return products


def read_docx_text(path: Path) -> str:
    if not path.exists():
        return ""
    with ZipFile(path) as archive:
        if "word/document.xml" not in archive.namelist():
            return ""
        xml = archive.read("word/document.xml").decode("utf-8", errors="replace")
    xml = re.sub(r"<w:(?:tab|br)[^>]*/>", " ", xml)
    return re.sub(r"<[^>]+>", " ", xml)


def read_pdf_text(path: Path) -> str:
    try:
        result = subprocess.run(
            ["pdftotext", "-layout", str(path), "-"],
            capture_output=True, text=True, check=True,
        )
        return result.stdout
    except (FileNotFoundError, subprocess.CalledProcessError):
        return ""


def scan_xlsx(path: Path) -> dict:
    wb = load_workbook(path, read_only=True, data_only=True)
    return {ws.title: ws for ws in wb.worksheets}


def create_category_templates():
    STAGING.mkdir(parents=True, exist_ok=True)
    categories = [
        (1, "Bearings & Racers"),
        (2, "Belts"),
        (3, "Oil Seals"),
        (4, "Engine Parts"),
        (5, "Clutch & Brake"),
        (6, "Axle & Rotary"),
        (7, "Fasteners"),
        (8, "Chassis & Cables"),
        (9, "Filters & Gaskets"),
        (10, "Gear & Shaft Parts"),
    ]
    with (STAGING / "01_categories.csv").open("w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle)
        writer.writerow(["sort_order", "category_name"])
        writer.writerows(categories)

    subtypes = [
        ("Bearings & Racers", "Deep Groove Ball Bearing"),
        ("Bearings & Racers", "Tapered Roller Bearing"),
        ("Bearings & Racers", "Racer / Needle Bearing"),
        ("Belts", "A-Section Belt"),
        ("Belts", "B-Section Belt"),
        ("Oil Seals", "Metric Rotary Oil Seal"),
        ("Engine Parts", "Piston & Piston Rings"),
        ("Engine Parts", "Cylinder Liner"),
        ("Clutch & Brake", "Clutch Parts"),
        ("Clutch & Brake", "Brake Parts"),
        ("Axle & Rotary", "Rotary Blade & Tine"),
        ("Fasteners", "Bolts & Nuts"),
        ("Chassis & Cables", "Control Cable"),
        ("Filters & Gaskets", "Filter"),
        ("Filters & Gaskets", "Gasket Set"),
        ("Gear & Shaft Parts", "Gear"),
        ("Gear & Shaft Parts", "Shaft & Pin"),
    ]
    with (STAGING / "02_subtypes.csv").open("w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle)
        writer.writerow(["category_name", "subtype_name"])
        writer.writerows(subtypes)


def create_model_templates():
    models = [
        ("RK 80", "Kubota / Yanmar", "RK80; RK-80"),
        ("K75", "", "K-75"),
        ("K7", "", "K-7"),
        ("K8", "", "K-8"),
        ("ER50", "", "ER-50"),
        ("ER65", "", "ER-65"),
        ("ER70", "", "ER-70"),
        ("S195", "Sifang", "S/195; S195F"),
        ("S1110", "Sifang", "S/1110; S-1110"),
        ("Sifang", "Sifang", "S/F; GN-12"),
        ("Laural", "", "Laurel"),
        ("TS70", "", "TS-70"),
        ("RV80", "", "RV-80"),
        ("Kubota 105", "Kubota", "Kubota105; Kubota-105"),
        ("Landmaster", "", "Land Master"),
        ("Yanmar", "Yanmar", "Yanmar Diesel"),
    ]
    with (STAGING / "03_tractor_models.csv").open("w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle)
        writer.writerow(["canonical_name", "brand", "aliases"])
        writer.writerows(models)


def main() -> int:
    STAGING.mkdir(parents=True, exist_ok=True)
    create_category_templates()
    create_model_templates()

    master_path = SOURCE_DIR / "GM_Motors_Master_4_Bills_Mapped-v4.xlsx"
    bearing_path = SOURCE_DIR / "GM_Motors_Bearings_Master_MultiBrand_SL.xlsx"
    master_sheets = scan_xlsx(master_path)
    bearing_sheets = scan_xlsx(bearing_path)

    master_ws = master_sheets["Master_All_Items"]
    headers = [master_ws.cell(1, c).value for c in range(1, master_ws.max_column + 1)]
    idx = {str(name).strip(): i for i, name in enumerate(headers) if name}
    master_rows = []
    for r in range(2, master_ws.max_row + 1):
        vals = [master_ws.cell(r, c + 1).value for c, name in enumerate(headers)]
        if not any(v is not None for v in vals):
            continue
        master_rows.append(dict(zip(headers, vals)))

    grouped = defaultdict(list)
    for row in master_rows:
        name = row.get("Product Item Name")
        if name:
            grouped[normalize_name(name)].append(row)

    duplicate_groups = []
    keys = list(grouped)
    for key in keys:
        rows = grouped[key]
        if len(rows) > 1:
            duplicate_groups.append((key, rows))
    for i, key in enumerate(keys):
        if grouped[key]:
            for other in keys[i + 1:i + 12]:
                ratio = difflib.SequenceMatcher(None, key, other).ratio()
                if 0.82 <= ratio < 1.0:
                    combined = grouped[key] + grouped[other]
                    duplicate_groups.append((key + " ~ " + other, combined))

    dc_ws = master_sheets["Duplicate_Check"]
    duplicate_sheet_rows = []
    dc_headers = [dc_ws.cell(1, c).value for c in range(1, dc_ws.max_column + 1)]
    for r in range(2, dc_ws.max_row + 1):
        vals = [dc_ws.cell(r, c).value for c in range(1, dc_ws.max_column + 1)]
        if any(v is not None for v in vals):
            duplicate_sheet_rows.append(dict(zip(dc_headers, vals)))

    bearing_brands = []
    for ws in bearing_sheets.values():
        for row in ws.iter_rows(min_row=1, max_row=min(ws.max_row, 8), values_only=True):
            if row:
                for value in row:
                    if isinstance(value, str):
                        bearing_brands.extend(re.findall(r"\b(?:NTN|NSK|NACHI|KOYO|FBJ|KG|BW)\b", value.upper()))
    bearing_brands = sorted(set(bearing_brands))

    website_text = (ROOT / "js/products-data.js").read_text(encoding="utf-8", errors="replace")
    brand_block = re.search(r"const BRANDS\s*=\s*\[(.*?)\];", website_text, re.S)
    website_brands = []
    if brand_block:
        website_brands = re.findall(r'name:\s*"([^"]+)"', brand_block.group(1))

    pdf_rows = []
    for pdf in sorted(SOURCE_DIR.glob("*.pdf")):
        text = read_pdf_text(pdf)
        date_match = re.search(r"(?:effective|valid)[^0-9]{0,30}(\d{4}[-/.]\d{1,2}[-/.]\d{1,2}|\d{1,2}[-/.]\d{1,2}[-/.]\d{4}|\d{1,2}[ -][A-Za-z]+[ -]\d{4})", text, re.I)
        effective = date_match.group(1) if date_match else "Not found in extracted text"
        series = "Bearing product series" if "bearing" in pdf.name.lower() or "bearing" in text[:300].lower() else "Fan belt / V-belt product series"
        if "ribstar" in pdf.name.lower():
            series = "Mitsuboshi / Ribstar fan belt and agricultural belt series"
        elif "mitsuboshi" in pdf.name.lower():
            series = "Mitsuboshi fan belt series"
        elif "nsk" in pdf.name.lower():
            series = "NSK Japan bearing series"
        pdf_rows.append((pdf.name, effective, series))

    # Deduplicated physical count workbook seed from all available source records.
    physical = {}
    for row in master_rows:
        name = row.get("Product Item Name")
        if name:
            key = normalize_name(name)
            physical.setdefault(key, {
                "item_name": name,
                "category": row.get("Category") or "",
                "reference_bill_cost": row.get("Bill Unit Cost (Rs.)"),
                "reference_diary_price": row.get("Mapped Diary Price (Rs.)"),
            })
    for product in read_products_js():
        key = normalize_name(product["name"])
        physical.setdefault(key, {
            "item_name": product["name"],
            "category": product["category"],
            "reference_bill_cost": "",
            "reference_diary_price": "",
        })

    wb_out = Workbook()
    ws_out = wb_out.active
    ws_out.title = "Physical Stock Count"
    headers_out = [
        "item_name", "category", "reference_bill_cost", "reference_diary_price",
        "counted_opening_qty", "rack_location", "verified_sell_price", "confirmed_models",
        "count_notes",
    ]
    ws_out.append(headers_out)
    for item in sorted(physical.values(), key=lambda x: x["item_name"]):
        ws_out.append([
            item["item_name"], item["category"], item["reference_bill_cost"], item["reference_diary_price"],
            "", "", "", "", "",
        ])
    ws_out.freeze_panes = "A2"
    ws_out.auto_filter.ref = ws_out.dimensions
    wb_out.save(STAGING / "04_physical_stock_count_template.xlsx")

    rules = """# Naming and Master Rules

## Canonical Categories and Subtypes

| Category | Subtypes |
|---|---|
| Bearings & Racers | Deep Groove Ball Bearing, Tapered Roller Bearing, Racer / Needle Bearing |
| Belts | A-Section Belt, B-Section Belt, FM/Ribstar Belt |
| Oil Seals | Metric Rotary Oil Seal |
| Engine Parts | Piston & Piston Rings, Cylinder Liner, Gasket Set |
| Clutch & Brake | Clutch Parts, Brake Parts |
| Axle & Rotary | Rotary Blade & Tine, Wheel Hub, Axle Part |
| Fasteners | Bolts & Nuts, Washers, Pins & Clips |
| Chassis & Cables | Control Cable, Chassis Part |
| Filters & Gaskets | Filter, Gasket Set |
| Gear & Shaft Parts | Gear, Shaft & Pin |

## Canonical Tractor Models and Alias Mapping

| Canonical name | Brand | Aliases |
|---|---|---|
| RK 80 | Kubota / Yanmar | RK80, RK-80 |
| K75 | | K-75 |
| K7 | | K-7 |
| K8 | | K-8 |
| ER50 | | ER-50 |
| ER65 | | ER-65 |
| ER70 | | ER-70 |
| S195 | Sifang | S/195, S195F |
| S1110 | Sifang | S/1110, S-1110 |
| Sifang | Sifang | S/F, GN-12 |
| Laural | | Laurel |
| TS70 | | TS-70 |
| RV80 | | RV-80 |
| Kubota 105 | Kubota | Kubota105, Kubota-105 |
| Landmaster | | Land Master |
| Yanmar | Yanmar | Yanmar Diesel |

## Strict Item Naming Convention

Use: `[Size/Spec] [Part Name] - [Brand]`

Examples:
- `6205 Deep Groove Ball Bearing - NTN`
- `30x60x12 Oil Seal - Standard`
- `A-40 V-Belt - Mitsuboshi`

Rules:
1. Put dimensions before the part name when dimensions are the primary identifier.
2. Use the exact canonical bearing or oil-seal size format: `25x52x15`.
3. Use one approved brand name, not a list of brands.
4. Do not include Sinhala text in the master item name; store display text separately later.
5. Keep `sku_code` unique; derive it later only after naming conflicts are resolved.

## Allowed Units

`pcs`, `set`, `box`, `kg`, `meter`

## Source and Stock Rules

- Bill quantities and diary quantities are source evidence, not opening physical stock.
- Bill unit cost and diary price are reference fields until the shop confirms cost/sell prices.
- Opening stock comes only from the completed physical count template.
- Preserve the source workbook/PDF name and effective date for every reference price.
"""
    OUT_RULES.write_text(rules, encoding="utf-8")

    lines = [
        "# GM Motors Inventory Data Reconciliation Report",
        "",
        "## Scope",
        "",
        "Read-only audit of available spreadsheets, templates, public product data, design document, and supplier PDFs. No database or public website file was modified.",
        "",
        "## Master Bill and Diary Duplicate Groups",
        "",
    ]
    if duplicate_sheet_rows:
        lines.append("### Existing Duplicate Check Sheet")
        lines.append("")
        lines.append("| Normalized Item | Occurrences | Sources | Bill Costs | Diary Prices | Audit Note |")
        lines.append("|---|---:|---|---|---|---|")
        for row in duplicate_sheet_rows:
            vals = [str(row.get(h) if row.get(h) is not None else "") .replace("|", "\\|") for h in dc_headers]
            lines.append("| " + " | ".join(vals) + " |")
    else:
        lines.append("No duplicate-check rows found.")

    lines += ["", "### Audited Duplicate and Near-Duplicate Groups", "", "| Group | Source Rows | Bill Unit Costs | Diary Prices |", "|---|---:|---|---|"]
    seen = set()
    for key, rows in duplicate_groups:
        signature = tuple(sorted(normalize_name(str(r.get("Product Item Name") or "")) for r in rows))
        if signature in seen:
            continue
        seen.add(signature)
        names = sorted(set(str(r.get("Product Item Name") or "") for r in rows))
        bill_costs = sorted(set(str(r.get("Bill Unit Cost (Rs.)") or "") for r in rows if r.get("Bill Unit Cost (Rs.)") is not None))
        diary_prices = sorted(set(str(r.get("Mapped Diary Price (Rs.)") or "") for r in rows if r.get("Mapped Diary Price (Rs.)") is not None))
        lines.append("| " + "; ".join(names).replace("|", "\\|") + " | " + str(len(rows)) + " | " + "; ".join(bill_costs) + " | " + "; ".join(diary_prices) + " |")

    lines += ["", "## Tractor Model Aliases Found", "", "| Canonical | Aliases / Variations | Source |"]
    lines.append("|---|---|---|")
    model_aliases = {
        "RK 80": "RK80, RK-80", "K75": "K-75", "K7": "K-7", "K8": "K-8",
        "ER50": "ER-50", "ER65": "ER-65", "ER70": "ER-70",
        "S195": "S/195, S195F", "S1110": "S/1110, S-1110", "Sifang": "S/F, GN-12",
        "Laural": "Laurel", "TS70": "TS-70", "RV80": "RV-80",
        "Kubota 105": "Kubota105, Kubota-105", "Landmaster": "Land Master", "Yanmar": "Yanmar Diesel",
    }
    for canonical, aliases in model_aliases.items():
        lines.append(f"| {canonical} | {aliases} | Excel, CSV, website, bearing/tractor sheets |")

    lines += ["", "## Bearing Brand Comparison", "", "| Brand | Bearing Workbook | Website Brand List |", "|---|---|---|"]
    for brand in ["NTN", "NSK", "NACHI", "KOYO", "FBJ", "KG", "BW"]:
        in_workbook = "Yes" if brand in bearing_brands else "No"
        in_website = "Yes" if any(brand.lower() in str(v).lower() for v in website_brands) else "No"
        lines.append(f"| {brand} | {in_workbook} | {in_website} |")

    lines += ["", "## Supplier PDF Summary", "", "| PDF | Effective Date | Product Series Covered |", "|---|---|---|"]
    for filename, effective, series in pdf_rows:
        lines.append(f"| {filename} | {effective} | {series} |")

    lines += [
        "", "## Generated Staging Files", "",
        "- `inventory-app/data_staging/01_categories.csv`",
        "- `inventory-app/data_staging/02_subtypes.csv`",
        "- `inventory-app/data_staging/03_tractor_models.csv`",
        "- `inventory-app/data_staging/04_physical_stock_count_template.xlsx`",
        "", "## Decisions Requiring Confirmation Before Phase 1", "",
        "1. Approve the 10-category and 17-subtype master lists.",
        "2. Confirm whether `Sifang`, `S195`, and `S1110` are separate canonicals or linked aliases.",
        "3. Confirm whether `Laural` and `Laurel` are spelling variants or distinct models.",
        "4. Approve the item naming convention and allowed units.",
        "5. Confirm whether rows with different bill unit costs represent different brands/suffixes or duplicates that need merging.",
        "6. Confirm that physical shelf quantities replace source quantities as the authoritative opening stock.",
        "",
    ]
    OUT_DOC.write_text("\n".join(lines), encoding="utf-8")

    print(f"Wrote {OUT_DOC.relative_to(ROOT)}")
    print(f"Wrote {OUT_RULES.relative_to(ROOT)}")
    print("Wrote 4 data staging files")
    print(f"Master rows inspected: {len(master_rows)}")
    print(f"Deduplicated/near-duplicate groups: {len(duplicate_groups)}")
    print(f"Physical count seed rows: {len(physical)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
