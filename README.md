# GM Motors — Hand Tractor Spare Parts Website

Modern, responsive web application for **GM Motors**, a real agricultural machinery and hand tractor spare parts business established in 1997 in Hikkaduwa, Sri Lanka.

Live Production URL: [https://gmmotors04.netlify.app/](https://gmmotors04.netlify.app/)  
Repository: [https://github.com/basdilhan/GM-frontend](https://github.com/basdilhan/GM-frontend)

---

## Verified Business Information

- **Business Name:** GM Motors &ndash; Tractor Spare Parts
- **Tagline / Establishment:** Since 1997 &bull; Your Trusted Partner
- **Physical Address:** Fourway Junction, Hikkaduwa East, Hikkaduwa, Southern Province, Sri Lanka
- **Phone (Voice):** `0775699694` (International: `+94775699694`)
- **WhatsApp:** `https://wa.me/94775699694`
- **Email:** `samudu104@gmail.com`
- **Opening Hours:** Daily 8:00 AM &ndash; 6:30 PM (Sri Lanka Standard Time, UTC+5:30)
- **Exact Coordinates:** `6.1414084, 80.1355102` (CID: `0x3ae17798517c2a27:0x507561e461a55bb2`)
- **Google Maps Profile:** [https://maps.app.goo.gl/N1KxEUKqQTb4CfQ67](https://maps.app.goo.gl/N1KxEUKqQTb4CfQ67)

### Stocked Brands & Classification
- **NTN** (Original Japan &ndash; Precision Bearings)
- **NSK** (Original Japan &ndash; Industrial & Agricultural Bearings)
- **FBJ** (Genuine Vietnam &ndash; Durable Cost-Effective Bearings)
- **Mitsuboshi / Bando** (Original Japan &ndash; Heavy-Duty Agricultural V-Belts)
- **NPR** (Original Japan &ndash; Single-Cylinder Diesel Piston Ring Sets)
- **KUBOTA** (Genuine &amp; OEM Compatible Tractor &amp; Engine Spares)
- **Standard / High-Tensile** (Stainless steel corrosion-resistant bolts &amp; nuts, rotary oil seals)

### Supported Tractor Models
- **RK 80** (Walking Hand Tractor)
- **K75** (Walking Two-Wheel Tractor)
- **ER50** (Two-Wheel Agricultural Tractor)
- **ER65** (Two-Wheel Agricultural Tractor)
- **Landmaster** (Cultivator & Rotary Tiller)
- **Kubota 105** (Agricultural Combine & Tractor Components)

---

## Key Features & Mobile UX Architecture

1. **Unified Mobile Bottom Action Bar (< 992px):**
   - 4 accessible touch targets (≥ 48px): **Products**, **Call**, **WhatsApp**, and **Directions**.
   - Safe area inset padding (`env(safe-area-inset-bottom)`).
   - Omitted floating WhatsApp bubble on mobile screens to completely eliminate control collision.
2. **Compact Mobile Header & Offcanvas Drawer:**
   - Real-time shop open/closed status pill (calculates based on Sri Lanka Time).
   - Fast offcanvas drawer for Home, Products, About, Contact, and direct shop shortcuts.
3. **Instant Search & Multi-Faceted Catalogue Filter:**
   - Real-time instant search input matching part code (e.g. `6205`), tractor model (e.g. `RK 80`), brand, dimensions (`30x60x12`), or Sinhala terms.
   - One-tap tractor model filter pills and component category pills.
   - Synchronized with browser URL parameters (`?category=bearings`, `?model=RK+80`, `?q=...`) for shareable, direct-link filtering.
4. **Context-Preserving WhatsApp Inquiries:**
   - Clicking *"Ask Price & Stock"* automatically opens WhatsApp with a prefilled, URL-encoded inquiry specifying part name, part code, brand, and compatible tractor model.
   - Streamlined contact form with optional name/phone and auto-fill for parts.
5. **Accessible Product Detail Modal:**
   - High-detail specifications table (Inner Diameter, Outer Diameter, Width, Models, Availability).
   - Image zoom on click/tap.
   - Fully keyboard accessible (`Escape` key, backdrop click, focus management).
6. **SEO & Accessibility:**
   - Canonical URLs, Open Graph images, Twitter Cards, `sitemap.xml`, and `robots.txt`.
   - Rich Schema.org `AutoPartsStore` structured data with verified geographic coordinates.
   - `prefers-reduced-motion` compliance.

---

## Project Structure

```
/
│-- index.html              # Homepage (compact hero, model quick-browse, shop story)
│-- products.html           # Catalogue (search, filters, dynamic cards, modal)
│-- about.html              # Business heritage, brand breakdown, storefront photo
│-- contact.html            # Exact Google Maps embed, text address, inquiry form
│-- robots.txt              # Production search engine crawler rules
│-- sitemap.xml             # Canonical sitemap
│-- test-website.js         # Automated verification test suite
│-- css/
│   └── style.css           # Design tokens, mobile bottom bar, modal, daylight contrast
│-- js/
│   ├── shop-info.js        # Central business contact, location, and hours configuration
│   ├── products-data.js    # Central product records & WhatsApp URL generator
│   └── script.js           # Catalogue engine, drawer, status, modal & interactions
└── images/                 # Genuine shop photos and product category visuals
```

---

## Local Development & Preview

Run a lightweight local HTTP server:
```bash
npx serve -l 3000 .
```
Then open `http://localhost:3000` in your web browser.

### Running Automated Tests
To run the verification test suite:
```bash
node test-website.js
```

---

## Maintaining Product Data

To update shop contact details, location, or hours, edit `js/shop-info.js`. To add or update spare parts, edit `js/products-data.js`.

Each product record supports:
```javascript
{
  id: "ntn-6205",
  name: "6205 Deep Groove Ball Bearing",
  sinhalaName: "6205 බෙයාරින්",
  category: "bearings",         // bearings, belts, fasteners, seals, tractor, engine, kubota
  brand: "NTN",
  code: "6205",
  origin: "Japan",
  classification: "Original Japan",
  compatibleModels: ["RK 80", "K75", "ER50"],
  dimensions: {
    inner_mm: 25,
    outer_mm: 52,
    width_mm: 15
  },
  image: "images/sl_bearings.png",
  description: "High-grade Japanese deep groove ball bearing with superior load capacity...",
  availabilityStatus: "In Stock", // "In Stock" or "Confirm Availability"
  availabilityNote: "Regularly stocked item.",
  searchAliases: ["6205", "25x52x15", "ntn 6205"]
}
```

---

## Netlify Deployment

This repository is continuously deployed to Netlify:
- **Build command:** (None required &ndash; pure static site)
- **Publish directory:** `.` (root directory)
- **Domain:** `https://gmmotors04.netlify.app`
