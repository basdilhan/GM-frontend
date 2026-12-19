from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Optional
import sqlite3

from db import init_db, transaction


app = FastAPI(title="GM Motors Inventory API", version="1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.exception_handler(sqlite3.IntegrityError)
async def integrity_error_handler(request, exc):
    raise HTTPException(status_code=409, detail=str(exc))


class CategoryCreate(BaseModel):
    name: str
    sort_order: int = 0


class SubtypeCreate(BaseModel):
    category_id: int
    name: str


class ModelCreate(BaseModel):
    canonical_name: str
    brand: Optional[str] = None


class ModelAliasCreate(BaseModel):
    alias: str


class ItemCreate(BaseModel):
    sku_code: Optional[str] = None
    name: str
    category_id: int
    subtype_id: Optional[int] = None
    model_id: Optional[int] = None
    spec: Optional[str] = None
    brand: Optional[str] = None
    grade: Optional[str] = None
    origin: Optional[str] = None
    unit: str = Field(pattern="^(pcs|set|box|kg|meter)$")
    barcode: Optional[str] = None


class ItemUpdate(BaseModel):
    sku_code: Optional[str] = None
    name: Optional[str] = None
    category_id: Optional[int] = None
    subtype_id: Optional[int] = None
    model_id: Optional[int] = None
    spec: Optional[str] = None
    brand: Optional[str] = None
    grade: Optional[str] = None
    origin: Optional[str] = None
    unit: Optional[str] = Field(default=None, pattern="^(pcs|set|box|kg|meter)$")
    barcode: Optional[str] = None
    is_active: Optional[int] = Field(default=None, ge=0, le=1)


class StockOperation(BaseModel):
    quantity: float = Field(gt=0)
    reason: Optional[str] = None
    source_reference: Optional[str] = None


class AdjustmentOperation(BaseModel):
    quantity_delta: float
    reason: Optional[str] = None
    source_reference: Optional[str] = None


class PriceReferenceCreate(BaseModel):
    source_name: str
    effective_date: str
    price_type: str = Field(pattern="^(bill_cost|diary_price|reference_price|confirmed_cost|confirmed_sell)$")
    price: float = Field(ge=0)
    currency: str = "LKR"
    source_reference: Optional[str] = None


@app.on_event("startup")
def startup() -> None:
    init_db()


@app.get("/health")
def health() -> dict:
    return {"status": "ok", "database": "initialized"}


@app.post("/categories")
def create_category(payload: CategoryCreate) -> dict:
    with transaction() as db:
        cursor = db.execute(
            "INSERT INTO categories(name, sort_order) VALUES (?, ?)",
            (payload.name.strip(), payload.sort_order),
        )
        row = db.execute("SELECT * FROM categories WHERE id = ?", (cursor.lastrowid,)).fetchone()
        return dict(row)


@app.get("/categories")
def list_categories() -> list:
    with transaction() as db:
        return [dict(row) for row in db.execute("SELECT * FROM categories ORDER BY sort_order, name")]


@app.post("/subtypes")
def create_subtype(payload: SubtypeCreate) -> dict:
    with transaction() as db:
        cursor = db.execute(
            "INSERT INTO subtypes(category_id, name) VALUES (?, ?)",
            (payload.category_id, payload.name.strip()),
        )
        row = db.execute("SELECT * FROM subtypes WHERE id = ?", (cursor.lastrowid,)).fetchone()
        return dict(row)


@app.get("/subtypes")
def list_subtypes(category_id: Optional[int] = None) -> list:
    with transaction() as db:
        if category_id is not None:
            rows = db.execute("SELECT * FROM subtypes WHERE category_id = ? ORDER BY name", (category_id,))
        else:
            rows = db.execute("SELECT * FROM subtypes ORDER BY name")
        return [dict(row) for row in rows]


@app.post("/tractor-models")
def create_model(payload: ModelCreate) -> dict:
    with transaction() as db:
        cursor = db.execute(
            "INSERT INTO tractor_models(canonical_name, brand) VALUES (?, ?)",
            (payload.canonical_name.strip(), payload.brand),
        )
        row = db.execute("SELECT * FROM tractor_models WHERE id = ?", (cursor.lastrowid,)).fetchone()
        return dict(row)


@app.get("/tractor-models")
def list_models() -> list:
    with transaction() as db:
        rows = db.execute("SELECT * FROM tractor_models ORDER BY canonical_name")
        result = []
        for row in rows:
            model = dict(row)
            model["aliases"] = [
                alias["alias"] for alias in db.execute(
                    "SELECT alias FROM model_aliases WHERE model_id = ? ORDER BY alias",
                    (model["id"],),
                )
            ]
            result.append(model)
        return result


@app.post("/tractor-models/{model_id}/aliases")
def add_model_alias(model_id: int, payload: ModelAliasCreate) -> dict:
    with transaction() as db:
        if not db.execute("SELECT 1 FROM tractor_models WHERE id = ?", (model_id,)).fetchone():
            raise HTTPException(status_code=404, detail="Tractor model not found")
        cursor = db.execute(
            "INSERT INTO model_aliases(model_id, alias) VALUES (?, ?)",
            (model_id, payload.alias.strip()),
        )
        return dict(db.execute("SELECT * FROM model_aliases WHERE id = ?", (cursor.lastrowid,)).fetchone())


@app.post("/items")
def create_item(payload: ItemCreate) -> dict:
    with transaction() as db:
        cursor = db.execute(
            """
            INSERT INTO items(
                sku_code, name, category_id, subtype_id, model_id, spec, brand, grade,
                origin, unit, barcode
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                payload.sku_code, payload.name.strip(), payload.category_id, payload.subtype_id,
                payload.model_id, payload.spec, payload.brand, payload.grade, payload.origin,
                payload.unit, payload.barcode,
            ),
        )
        return dict(db.execute("SELECT * FROM items WHERE id = ?", (cursor.lastrowid,)).fetchone())


@app.get("/items")
def search_items(
    q: Optional[str] = None,
    category_id: Optional[int] = None,
    model_id: Optional[int] = None,
    brand: Optional[str] = None,
) -> list:
    with transaction() as db:
        sql = "SELECT * FROM items WHERE 1 = 1"
        params = []
        if q:
            sql += " AND (name LIKE ? OR spec LIKE ? OR sku_code LIKE ?)"
            term = f"%{q}%"
            params.extend([term, term, term])
        if category_id is not None:
            sql += " AND category_id = ?"
            params.append(category_id)
        if model_id is not None:
            sql += " AND model_id = ?"
            params.append(model_id)
        if brand:
            sql += " AND brand = ?"
            params.append(brand)
        sql += " ORDER BY name"
        return [dict(row) for row in db.execute(sql, params)]


@app.get("/items/{item_id}")
def get_item(item_id: int) -> dict:
    with transaction() as db:
        row = db.execute("SELECT * FROM items WHERE id = ?", (item_id,)).fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Item not found")
        return dict(row)


@app.patch("/items/{item_id}")
def update_item(item_id: int, payload: ItemUpdate) -> dict:
    updates = payload.model_dump(exclude_unset=True)
    if not updates:
        return get_item(item_id)
    fields = ", ".join(f"{name} = ?" for name in updates)
    values = list(updates.values()) + [item_id]
    with transaction() as db:
        cursor = db.execute(f"UPDATE items SET {fields}, updated_at = CURRENT_TIMESTAMP WHERE id = ?", values)
        if cursor.rowcount == 0:
            raise HTTPException(status_code=404, detail="Item not found")
        return dict(db.execute("SELECT * FROM items WHERE id = ?", (item_id,)).fetchone())


def apply_movement(item_id: int, movement_type: str, quantity_delta: float,
                   reason: Optional[str], source_reference: Optional[str]) -> dict:
    with transaction() as db:
        item = db.execute("SELECT * FROM items WHERE id = ?", (item_id,)).fetchone()
        if not item:
            raise HTTPException(status_code=404, detail="Item not found")

        before = float(item["current_stock"])
        after = before + quantity_delta
        if after < 0:
            raise HTTPException(status_code=409, detail="Negative stock is not allowed")
        if movement_type == "opening_balance":
            if before != 0:
                raise HTTPException(status_code=409, detail="Opening balance can only be set from zero")
            after = quantity_delta

        db.execute(
            "UPDATE items SET current_stock = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
            (after, item_id),
        )
        cursor = db.execute(
            """
            INSERT INTO stock_movements(
                item_id, movement_type, quantity_delta, balance_before,
                balance_after, reason, source_reference
            ) VALUES (?, ?, ?, ?, ?, ?, ?)
            """,
            (item_id, movement_type, quantity_delta, before, after, reason, source_reference),
        )
        return dict(db.execute("SELECT * FROM stock_movements WHERE id = ?", (cursor.lastrowid,)).fetchone())


@app.post("/items/{item_id}/opening")
def opening_stock(item_id: int, payload: StockOperation) -> dict:
    return apply_movement(item_id, "opening_balance", payload.quantity, payload.reason, payload.source_reference)


@app.post("/items/{item_id}/stock-in")
def stock_in(item_id: int, payload: StockOperation) -> dict:
    return apply_movement(item_id, "stock_in", payload.quantity, payload.reason, payload.source_reference)


@app.post("/items/{item_id}/stock-out")
def stock_out(item_id: int, payload: StockOperation) -> dict:
    return apply_movement(item_id, "stock_out", -payload.quantity, payload.reason, payload.source_reference)


@app.post("/items/{item_id}/adjust")
def adjust_stock(item_id: int, payload: AdjustmentOperation) -> dict:
    if payload.quantity_delta == 0:
        raise HTTPException(status_code=422, detail="Adjustment quantity must be non-zero")
    return apply_movement(item_id, "adjustment", payload.quantity_delta, payload.reason, payload.source_reference)


@app.get("/items/{item_id}/movements")
def list_movements(item_id: int) -> list:
    with transaction() as db:
        rows = db.execute(
            "SELECT * FROM stock_movements WHERE item_id = ? ORDER BY id",
            (item_id,),
        )
        return [dict(row) for row in rows]


@app.post("/items/{item_id}/prices")
def add_price(item_id: int, payload: PriceReferenceCreate) -> dict:
    with transaction() as db:
        if not db.execute("SELECT 1 FROM items WHERE id = ?", (item_id,)).fetchone():
            raise HTTPException(status_code=404, detail="Item not found")
        cursor = db.execute(
            """
            INSERT INTO price_references(
                item_id, source_name, effective_date, price_type, price, currency, source_reference
            ) VALUES (?, ?, ?, ?, ?, ?, ?)
            """,
            (item_id, payload.source_name, payload.effective_date, payload.price_type,
             payload.price, payload.currency, payload.source_reference),
        )
        return dict(db.execute("SELECT * FROM price_references WHERE id = ?", (cursor.lastrowid,)).fetchone())


@app.get("/items/{item_id}/prices")
def list_prices(item_id: int) -> list:
    with transaction() as db:
        rows = db.execute(
            "SELECT * FROM price_references WHERE item_id = ? ORDER BY effective_date, id",
            (item_id,),
        )
        return [dict(row) for row in rows]


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="127.0.0.1", port=8000)
