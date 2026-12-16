# Naming and Master Rules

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
