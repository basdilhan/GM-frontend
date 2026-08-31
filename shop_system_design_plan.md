# Shop Stock & Price Management System – Proposed Design Plan

## 1. Product Goal

Build a modern shop management system for a hand tractor spare parts business that can:

- track stock and price of every item
- link each item to one or more tractor models
- support fast search by part name, model, category, and size
- help staff find the right part using tractor model and measurements
- work fully offline on a single laptop first, with optional mobile access later

This system should be practical for a shop owner, a store assistant, and a mechanic.

---

## 2. Recommended Solution

### Recommended platform
Use a web application first, and make it installable as a mobile-friendly Progressive Web App (PWA).

This gives you:
- one app for desktop and mobile
- easy updates
- offline support
- simple future expansion

### Recommended stack

#### Frontend
- React + TypeScript + Vite
- Tailwind CSS or Bootstrap
- PWA support with Vite PWA plugin

#### Backend
- FastAPI (Python) or Flask
- SQLAlchemy ORM
- SQLite for v1
- FTS5 full-text search for fast lookup

#### Database
- SQLite for v1
- PostgreSQL later if multi-user or cloud use is needed

#### Optional mobile app later
- Flutter or React Native
- Same backend API
- Use the web app/PWA first to reduce cost and speed delivery

---

## 3. Core Features

### 3.1 Inventory Management
- add new item
- edit cost price and sell price
- increase / decrease stock
- low-stock threshold alerts
- search by name, category, subtype, model, and size

### 3.2 Tractor Compatibility Mapping
- each item can fit one or more tractor models
- examples:
  - RK 80
  - K75
  - ER50
  - ER65
  - Landmaster
  - Kubota 105
- the same part is stored once, but linked to many models

### 3.3 Measurement-Based Part Lookup
This is the new feature you described.

When a user enters measurements such as:
- 30 x 60 x 12
- 35 x 72 x 12
- 20 x 47 x 14

The system should suggest likely parts such as:
- oil seals
- bearings
- bushings
- gasket rings

The lookup should work by matching:
- inner diameter
- outer diameter
- width
- type
- part family
- brand

### 3.4 Tractor-Based Part Lookup
A user should be able to select a tractor model and instantly see:
- all compatible parts
- bearings used in that tractor
- oil seals used in that tractor
- spare parts by category

This removes the need to remember every part number manually.

---

## 4. Main Modules

### 4.1 Inventory Module
Handles all stock operations.

Functions:
- add item
- edit item
- stock in/out
- low-stock alerts
- product history

### 4.2 Catalog Module
Handles product information.

Functions:
- categories
- sub-types
- product names
- brands
- descriptions
- images

### 4.3 Compatibility Module
Handles tractor model relationships.

Functions:
- link item to one or more tractor models
- show all items for one tractor model
- show all compatible tractors for one item

### 4.4 Measurement Lookup Module
Handles the smart part suggestion engine.

Functions:
- receive measurements
- normalize values
- search matching parts
- return ranked suggestions
- show confidence and alternatives

### 4.5 Backup & Data Safety Module
Handles backup and restore.

Functions:
- manual backup
- automatic backup weekly
- export/import to JSON/CSV
- restore from backup

---

## 5. Data Model Design

### 5.1 Categories
| Field | Type | Description |
|---|---|---|
| id | integer | primary key |
| name | text | Bearings, Belts, Oil Seals, etc. |

### 5.2 Subtypes
| Field | Type | Description |
|---|---|---|
| id | integer | primary key |
| name | text | 6205, 6206, 30x60x12, etc. |
| category_id | integer | linked to category |

### 5.3 Tractor Models
| Field | Type | Description |
|---|---|---|
| id | integer | primary key |
| name | text | RK 80, K75, ER50, etc. |
| brand | text | optional |
| notes | text | optional |

### 5.4 Products / Items
| Field | Type | Description |
|---|---|---|
| id | integer | primary key |
| name | text | part name |
| brand | text | SKF, local brand, etc. |
| category_id | integer | linked category |
| subtype_id | integer | linked subtype |
| unit | text | pcs / box / meter |
| quantity | integer | current stock |
| cost_price | decimal | cost |
| sell_price | decimal | selling price |
| low_stock_threshold | integer | alert level |
| notes | text | optional |

### 5.5 Product-Model Links
| Field | Type | Description |
|---|---|---|
| id | integer | primary key |
| product_id | integer | linked to product |
| tractor_model_id | integer | linked to tractor model |

### 5.6 Part Specification Table
This is important for measurement-based lookup.

| Field | Type | Description |
|---|---|---|
| id | integer | primary key |
| product_id | integer | linked product |
| part_type | text | bearing, oil seal, bushing |
| inner_diameter | decimal | ID |
| outer_diameter | decimal | OD |
| width | decimal | thickness/width |
| unit | text | mm |
| standard_code | text | optional reference code |
| manufacturer | text | optional |
| notes | text | optional |

### 5.7 Measurement Lookup Rules Table
| Field | Type | Description |
|---|---|---|
| id | integer | primary key |
| part_type | text | bearing / oil seal |
| tolerance_mm | decimal | allowed matching tolerance |
| matching_strategy | text | exact / fuzzy / nearest |

---

## 6. How the Measurement Lookup Will Work

### Input example
User enters:
- inner diameter = 30
- outer diameter = 62
- width = 16

### Matching logic
1. Normalize units to mm
2. Search exact matches in the specification table
3. If no exact match, search within tolerance range
4. If still no exact result, show nearest likely matches
5. Rank results by:
   - exact dimension match
   - part type match
   - brand match
   - tractor compatibility

### Example output
- 6205 Bearing — SKF
- 6205 Bearing — Local Brand
- 30x62x16 Oil Seal — Standard

The app should show:
- matched part name
- stock quantity
- sell price
- compatible tractor models
- confidence level

---

## 7. User Interface Design

### 7.1 Main pages
- Dashboard
- Inventory list
- Add/Edit item
- Tractor models page
- Compatibility page
- Measurement lookup page
- Low-stock alerts page
- Backup page

### 7.2 Search experience
Users should be able to search in three ways:
- by part name
- by tractor model
- by measurements

### 7.3 Mobile-friendly design
The app should be easy to use on a phone while standing in the shop.

Example flow:
1. Tap “Find Part”
2. Choose tractor model or enter dimensions
3. See matching items
4. Open product details
5. Update stock if sold

---

## 8. System Architecture

### Client
- React frontend
- mobile-friendly UI
- offline cache using local storage or IndexedDB

### API Layer
- REST API or FastAPI endpoints
- endpoints for inventory, models, compatibility, lookup, backup

### Service Layer
- inventory service
- compatibility service
- lookup service
- backup service

### Data Layer
- SQLite database
- optional export/import

### Backup Layer
- local file backup
- optional USB copy
- optional cloud backup later

---

## 9. Suggested API Endpoints

### Inventory
- GET /api/products
- GET /api/products/:id
- POST /api/products
- PUT /api/products/:id
- POST /api/products/:id/stock-in
- POST /api/products/:id/stock-out

### Models and compatibility
- GET /api/tractor-models
- GET /api/products/by-model/:modelId
- POST /api/products/:id/models

### Search and lookup
- GET /api/search?q=
- GET /api/lookup?type=bearing&inner=30&outer=62&width=16

### Backup
- POST /api/backup
- GET /api/export
- POST /api/import

---

## 10. Offline and Backup Strategy

### v1 offline requirements
- app runs from one laptop
- database stored locally
- no dependency on internet
- no server required

### Backup plan
- daily or weekly backup of database file
- copy database to USB or cloud folder
- export important inventory lists as CSV/JSON

### Recommended backup rule
- backup every Friday evening
- keep 3 recent copies
- store one copy outside the laptop

---

## 11. Security and Data Safety

### v1 security
- single-user local app
- simple admin password optional
- no public internet exposure

### Data safety rules
- every stock update should be logged
- never delete stock history immediately
- always preserve backup copies

---

## 12. Suggested Development Phases

### Phase 1 – Core inventory system
- categories
- subtypes
- products
- stock in/out
- search

### Phase 2 – Tractor compatibility system
- tractor models
- product-model links
- model-based search

### Phase 3 – Measurement lookup engine
- measurement fields
- search ranking logic
- suggestion results

### Phase 4 – Mobile-friendly PWA
- installable app
- better mobile experience
- offline caching

### Phase 5 – Advanced features
- barcode scanning
- photos per part
- supplier tracking
- sales history
- reports

---

## 13. Recommended Database Seed Data
Initial setup should include:
- categories: Bearings, Oil Seals, Belts, Bolts & Nuts, Engine Parts
- tractor models: RK 80, K75, ER50, ER65, Landmaster, Kubota 105
- sample subtypes: 6205, 6206, 6300, 30x60x12, 35x72x14

---

## 14. Best Implementation Approach for Your Current Project

Since your current workspace is a static website, the fastest path is:

1. keep the current branding and pages
2. add a new section or sub-application for inventory management
3. build a local web app inside the same project folder
4. use SQLite for data storage
5. later convert it into a PWA or mobile app

This gives you a practical start without overbuilding too early.

---

## 15. Final Recommendation

Build this as:
- a web-based inventory + lookup system first
- installable as a PWA for mobile use
- backed by SQLite for offline reliability
- designed around two core ideas:
  1. one product stored once
  2. many tractor models linked to that product

That design will support both:
- shop stock management
- smart part lookup by tractor model and measurements

This is the right foundation for your business and the feature you described.
