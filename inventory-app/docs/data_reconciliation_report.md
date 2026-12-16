# GM Motors Inventory Data Reconciliation Report

## Scope

Read-only audit of available spreadsheets, templates, public product data, design document, and supplier PDFs. No database or public website file was modified.

## Master Bill and Diary Duplicate Groups

### Existing Duplicate Check Sheet

| Normalized Item | Occurrences | Sources | Bill Costs | Diary Prices | Audit Note |
|---|---:|---|---|---|---|
| K7 Eng. Packing Set | 2 | 11/10/2026 \| 17/10/2026 | 365.00 \| 365.00 | 490.00 \| 495.00 | Different selling prices across dates — review |
| K7 Piston with Pin | 2 | 17/10/2026 \| 28/10/2026 | 4,050.00 \| 4,050.00 | 5,490.00 \| 5,670.00 | Different selling prices across dates — review |
| K7 Sleeve | 2 | 11/10/2026 \| 31/10/2026 | 6,875.00 \| 6,875.00 | 8,690.00 \| 8,940.00 | Different selling prices across dates — review |
| K75 Axle Seal W/K | 2 | 11/10/2026 \| Diary 03 Sat | 995.00 \| Blank | - \| 1,295.00 | Diary price fills missing price from earlier bill |
| K75 Double Wheel | 2 | 17/10/2026 \| 31/10/2026 | 2,750.00 \| 2,750.00 | 3,690.00 \| 3,690.00 | Same item restocked across multiple bills |
| K75 Eng. Packing Set | 2 | 11/10/2026 \| 17/10/2026 | 350.00 \| 350.00 | 490.00 \| 495.00 | Different selling prices across dates — review |
| K75 Rotary Seal W/K | 2 | 11/10/2026 \| Diary 03 Sat | 995.00 \| Blank | - \| 1,295.00 | Diary price fills missing price from earlier bill |
| RK80 Crank Wheel | 2 | 11/10/2026 \| 17/10/2026 | 4,100.00 \| 4,100.00 | 5,390.00 \| 5,490.00 | Different selling prices across dates — review |
| S1110 Con Rod | 2 | 17/10/2026 \| 31/10/2026 | 4,675.00 \| 4,675.00 | 5,995.00 \| 5,980.00 | Different selling prices across dates — review |
| S1110 Piston Pin | 2 | 31/10/2026 \| Diary 04 Sun | 715.00 \| Blank | 980.00 \| 860.00 | Diary price fills missing price from earlier bill |
| TS70 Valve | 2 | 11/10/2026 \| 17/10/2026 | 475.00 \| 515.00 | - \| - | Supplier cost changed between bills |

### Audited Duplicate and Near-Duplicate Groups

| Group | Source Rows | Bill Unit Costs | Diary Prices |
|---|---:|---|---|
| K7 Sleeve | 2 | 6875 | 8690; 8940 |
| K75 Rotary Seal W/K | 2 | 995 | -; 1295 |
| K75 Eng. Packing Set | 2 | 350 | 490; 495 |
| K7 Eng. Packing Set | 2 | 365 | 490; 495 |
| RK80 Crank Wheel | 2 | 4100 | 5390; 5490 |
| TS70 Valve | 2 | 475; 515 | - |
| K75 Axle Seal W/K | 2 | 995 | -; 1295 |
| K7 Piston with Pin | 2 | 4050 | 5490; 5670 |
| K75 Double Wheel | 2 | 2750 | 3690 |
| S1110 Con Rod; S1110 Con. Rod | 2 | 4675 | 5980; 5995 |
| S1110 Piston Pin | 2 | 715 | 860; 980 |
| ER50 Ringset NPR; RK80 Ringset NPR | 2 | 2750; 2800 | 3780 |
| K7 Eng. Packing Set; K75 Eng. Packing Set | 4 | 350; 365 | 490; 495 |
| ER50 Eng. Packing Set; K75 Eng. Packing Set | 3 | 350 | 490; 495 |
| ER50 Eng. Packing Set; K7 Eng. Packing Set | 3 | 350; 365 | 490; 495 |
| RK80 Cam Wheel; RK80 Crank Wheel | 3 | 4100; 4700 | 5390; 5490; 6190 |
| K7 Piston with Pin; K75 Piston with Pin | 3 | 3900; 4050 | 5450; 5490; 5670 |
| K75 Clutch Spring Spl (I); K75 Clutch Spring Spl (TW) | 2 | 1075; 490 | 1850; 725 |
| K700 Gear Packing Set; K75 Gear Packing Set | 2 | 600 | 830; 840 |
| OR 3x2; OR 6x2 | 2 | 10; 5 | - |
| RK80 Piston Pin; RK80 Piston Pin Bush | 2 | 1030; 825 | 1175; 1350 |
| RK80 Piston Pin Bush; S/F Piston Pin Bush | 2 | 1030; 687.5 | -; 1350 |
| K7 Starting Handle; TS70 Starting Handle | 2 |  | 1790; 1990 |
| ER65 Bearing 1.00; RK80 Bearing 1.00 | 2 |  | 2250; 2290 |

## Tractor Model Aliases Found

| Canonical | Aliases / Variations | Source |
|---|---|---|
| RK 80 | RK80, RK-80 | Excel, CSV, website, bearing/tractor sheets |
| K75 | K-75 | Excel, CSV, website, bearing/tractor sheets |
| K7 | K-7 | Excel, CSV, website, bearing/tractor sheets |
| K8 | K-8 | Excel, CSV, website, bearing/tractor sheets |
| ER50 | ER-50 | Excel, CSV, website, bearing/tractor sheets |
| ER65 | ER-65 | Excel, CSV, website, bearing/tractor sheets |
| ER70 | ER-70 | Excel, CSV, website, bearing/tractor sheets |
| S195 | S/195, S195F | Excel, CSV, website, bearing/tractor sheets |
| S1110 | S/1110, S-1110 | Excel, CSV, website, bearing/tractor sheets |
| Sifang | S/F, GN-12 | Excel, CSV, website, bearing/tractor sheets |
| Laural | Laurel | Excel, CSV, website, bearing/tractor sheets |
| TS70 | TS-70 | Excel, CSV, website, bearing/tractor sheets |
| RV80 | RV-80 | Excel, CSV, website, bearing/tractor sheets |
| Kubota 105 | Kubota105, Kubota-105 | Excel, CSV, website, bearing/tractor sheets |
| Landmaster | Land Master | Excel, CSV, website, bearing/tractor sheets |
| Yanmar | Yanmar Diesel | Excel, CSV, website, bearing/tractor sheets |

## Bearing Brand Comparison

| Brand | Bearing Workbook | Website Brand List |
|---|---|---|
| NTN | Yes | Yes |
| NSK | Yes | Yes |
| NACHI | Yes | No |
| KOYO | Yes | Yes |
| FBJ | Yes | Yes |
| KG | Yes | No |
| BW | Yes | No |

## Supplier PDF Summary

| PDF | Effective Date | Product Series Covered |
|---|---|---|
| GM Motors - Mitsuboshi Brand Fan Belts Price List.pdf | 2026.10.09 | Mitsuboshi fan belt series |
| GM Motors - Mitsuboshi Fan Belts (Ribstar) Price List.pdf | 2026.07.16 | Mitsuboshi / Ribstar fan belt and agricultural belt series |
| GM Motors - NSK Brand Bearings (Japan Only) Price List.pdf | 2026.08.31 | NSK Japan bearing series |

## Generated Staging Files

- `inventory-app/data_staging/01_categories.csv`
- `inventory-app/data_staging/02_subtypes.csv`
- `inventory-app/data_staging/03_tractor_models.csv`
- `inventory-app/data_staging/04_physical_stock_count_template.xlsx`

## Decisions Requiring Confirmation Before Phase 1

1. Approve the 10-category and 17-subtype master lists.
2. Confirm whether `Sifang`, `S195`, and `S1110` are separate canonicals or linked aliases.
3. Confirm whether `Laural` and `Laurel` are spelling variants or distinct models.
4. Approve the item naming convention and allowed units.
5. Confirm whether rows with different bill unit costs represent different brands/suffixes or duplicates that need merging.
6. Confirm that physical shelf quantities replace source quantities as the authoritative opening stock.
