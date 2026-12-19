import sqlite3

import pytest
from fastapi.testclient import TestClient

import db
import main


@pytest.fixture
def client(tmp_path, monkeypatch):
    db.DB_PATH = tmp_path / "test.db"
    db.init_db()
    with TestClient(main.app) as test_client:
        yield test_client


def create_category_and_item(client, name="6205 Deep Groove Ball Bearing - NTN"):
    category = client.post("/categories", json={"name": "Bearings & Racers", "sort_order": 1})
    assert category.status_code == 200
    payload = {
        "sku_code": "TEST-6205",
        "name": name,
        "category_id": category.json()["id"],
        "brand": "NTN",
        "unit": "pcs",
    }
    item = client.post("/items", json=payload)
    assert item.status_code == 200
    return item.json()


def test_single_item_integrity_and_duplicate_name(client):
    item = create_category_and_item(client)
    duplicate = client.post(
        "/items",
        json={
            "sku_code": "TEST-DUP",
            "name": item["name"],
            "category_id": item["category_id"],
            "brand": "NTN",
            "unit": "pcs",
        },
    )
    assert duplicate.status_code == 409
    search = client.get("/items", params={"q": "6205"})
    assert len(search.json()) == 1


def test_movement_logging_and_stock_balance(client):
    item = create_category_and_item(client)
    opening = client.post(
        f"/items/{item['id']}/opening",
        json={"quantity": 10, "reason": "Physical shelf count", "source_reference": "Shelf A"},
    )
    stock_out = client.post(f"/items/{item['id']}/stock-out", json={"quantity": 3})

    assert opening.status_code == 200
    assert opening.json()["movement_type"] == "opening_balance"
    assert stock_out.status_code == 200
    assert stock_out.json()["balance_before"] == 10
    assert stock_out.json()["balance_after"] == 7
    movements = client.get(f"/items/{item['id']}/movements").json()
    assert [movement["movement_type"] for movement in movements] == ["opening_balance", "stock_out"]


def test_negative_stock_is_protected(client):
    item = create_category_and_item(client)
    opening = client.post(f"/items/{item['id']}/opening", json={"quantity": 2})
    stock_out = client.post(f"/items/{item['id']}/stock-out", json={"quantity": 3})
    assert opening.status_code == 200
    assert stock_out.status_code == 409
    assert stock_out.json()["detail"] == "Negative stock is not allowed"
    stored = client.get(f"/items/{item['id']}").json()
    assert stored["current_stock"] == 2


def test_search_by_name_brand_and_category(client):
    item = create_category_and_item(client)
    by_name = client.get("/items", params={"q": "6205"})
    by_brand = client.get("/items", params={"brand": "NTN"})
    by_category = client.get("/items", params={"category_id": item["category_id"]})
    assert len(by_name.json()) == 1
    assert len(by_brand.json()) == 1
    assert len(by_category.json()) == 1


def test_stock_movements_are_immutable(tmp_path):
    db.DB_PATH = tmp_path / "immutability.db"
    db.init_db()
    with db.transaction() as connection:
        category = connection.execute(
            "INSERT INTO categories(name) VALUES (?) RETURNING id",
            ("Test",),
        ).fetchone()
        item = connection.execute(
            "INSERT INTO items(name, category_id, unit) VALUES (?, ?, ?) RETURNING id",
            ("Test Item", category["id"], "pcs"),
        ).fetchone()
        movement = connection.execute(
            """
            INSERT INTO stock_movements(
                item_id, movement_type, quantity_delta, balance_before, balance_after
            ) VALUES (?, 'opening_balance', 1, 0, 1) RETURNING id
            """,
            (item["id"],),
        ).fetchone()

    with db.transaction() as connection:
        with pytest.raises(sqlite3.IntegrityError, match="immutable"):
            connection.execute(
                "UPDATE stock_movements SET reason = 'changed' WHERE id = ?",
                (movement["id"],),
            )
