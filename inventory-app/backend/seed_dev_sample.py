import csv
import sys
from pathlib import Path

from db import init_db, transaction


BACKEND_DIR = Path(__file__).resolve().parent
APP_DIR = BACKEND_DIR.parent


def foundation_lists(db):
    with (APP_DIR / "data_staging" / "01_categories.csv").open("r", newline="", encoding="utf-8-sig") as file:
        for row in csv.DictReader(file):
            db.execute(
                "INSERT OR IGNORE INTO categories(name, sort_order) VALUES (?, ?)",
                (row["category_name"], int(row["sort_order"])),
            )

    with (APP_DIR / "data_staging" / "02_subtypes.csv").open("r", newline="", encoding="utf-8-sig") as file:
        for row in csv.DictReader(file):
            category = db.execute(
                "SELECT id FROM categories WHERE name = ?", (row["category_name"],)
            ).fetchone()
            if category:
                db.execute(
                    "INSERT OR IGNORE INTO subtypes(category_id, name) VALUES (?, ?)",
                    (category["id"], row["subtype_name"]),
                )

    with (APP_DIR / "data_staging" / "03_tractor_models.csv").open("r", newline="", encoding="utf-8-sig") as file:
        for row in csv.DictReader(file):
            canonical = "Laurel" if row["canonical_name"] == "Laural" else row["canonical_name"]
            cursor = db.execute(
                "INSERT OR IGNORE INTO tractor_models(canonical_name, brand) VALUES (?, ?)",
                (canonical, row["brand"] or None),
            )
            model = db.execute(
                "SELECT id FROM tractor_models WHERE canonical_name = ?", (canonical,)
            ).fetchone()
            if model:
                aliases = [value.strip() for value in row["aliases"].split(";") if value.strip()]
                if canonical == "Laurel":
                    aliases = list(dict.fromkeys(aliases + ["Laural"]))
                for alias in aliases:
                    db.execute(
                        "INSERT OR IGNORE INTO model_aliases(model_id, alias) VALUES (?, ?)",
                        (model["id"], alias),
                    )


def seed_dev_items(db):
    category = db.execute(
        "SELECT id FROM categories WHERE name = ?", ("Bearings & Racers",)
    ).fetchone()
    bearing_subtype = db.execute(
        "SELECT id FROM subtypes WHERE name = ?", ("Deep Groove Ball Bearing",)
    ).fetchone()
    belt_category = db.execute(
        "SELECT id FROM categories WHERE name = ?", ("Belts",)
    ).fetchone()
    belt_subtype = db.execute(
        "SELECT id FROM subtypes WHERE name = ?", ("A-Section Belt",)
    ).fetchone()

    items = []
    for number in range(1, 11):
        items.append({
            "sku_code": f"DEV-BRG-{number:02d}",
            "name": f"[DEV] 620{number} Deep Groove Ball Bearing — NTN",
            "category_id": category["id"],
            "subtype_id": bearing_subtype["id"],
            "brand": "NTN",
            "unit": "pcs",
        })
    for number in range(1, 6):
        items.append({
            "sku_code": f"DEV-BLT-{number:02d}",
            "name": f"[DEV] A-{number + 35} V-Belt — Mitsuboshi",
            "category_id": belt_category["id"],
            "subtype_id": belt_subtype["id"],
            "brand": "Mitsuboshi",
            "unit": "pcs",
        })

    for item in items:
        db.execute(
            """
            INSERT OR IGNORE INTO items(
                sku_code, name, category_id, subtype_id, brand, unit
            ) VALUES (?, ?, ?, ?, ?, ?)
            """,
            (
                item["sku_code"], item["name"], item["category_id"], item["subtype_id"],
                item["brand"], item["unit"],
            ),
        )


def main():
    init_db()
    with transaction() as db:
        foundation_lists(db)
        seed_dev_items(db)
    print("Seeded foundation lists and 15 clearly marked dev sample items.")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"Seed failed: {exc}", file=sys.stderr)
        raise
