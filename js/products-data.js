/**
 * GM Motors — Central Product & Catalogue Data
 * Verified Sri Lankan Hand Tractor & Agricultural Machinery Spare Parts
 * Location: Fourway Junction, Hikkaduwa East, Hikkaduwa
 * Phone / WhatsApp: 0775699694 / +94775699694
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./shop-info.js'));
  } else {
    root.GM_DATA = factory(root.GM_SHOP_INFO);
  }
}(typeof self !== 'undefined' ? self : this, function (shopInfo) {

  const BUSINESS_INFO = Object.assign({}, shopInfo, {
    tagline: "Tractor Spare Parts – Since 1997",
    address: (() => {
      const [junction, locality, city, region, country] = shopInfo.address.split(', ');
      return { junction, locality, city, region, country, full: shopInfo.address };
    })(),
    hours: shopInfo.openingHours + " (Daily)",
    productionUrl: "https://gmmotors04.netlify.app"
  });

  const CATEGORIES = [
    { id: "bearings", name: "Bearings & Racers", sinhala: "බෙයාරින්", icon: "fa-circle-notch", desc: "High-precision ball & roller bearings for tractors & machinery" },
    { id: "belts", name: "Drive Belts", sinhala: "ඩ්‍රයිව් බෙල්ට්", icon: "fa-infinity", desc: "Heavy-duty V-belts and agricultural transmission belts" },
    { id: "fasteners", name: "Bolts & Nuts", sinhala: "ඇණ සහ නට්", icon: "fa-screwdriver", desc: "High-tensile & stainless steel bolts resistant to mud and water" },
    { id: "seals", name: "Oil Seals", sinhala: "ඔයිල් සීල්", icon: "fa-ring", desc: "Leak-proof rotary oil seals in standard metric dimensions" },
    { id: "tractor", name: "Tractor Parts", sinhala: "ට්‍රැක්ටර් අමතර කොටස්", icon: "fa-tractor", desc: "Blades, cables, clutches & attachments for walking tractors" },
    { id: "engine", name: "Engine & Rings", sinhala: "එන්ජින් කොටස්", icon: "fa-cogs", desc: "Piston rings, gaskets, filters & diesel engine components" },
    { id: "kubota", name: "KUBOTA Parts", sinhala: "කුබෝටා කොටස්", icon: "fa-wrench", desc: "Genuine & compatible parts for Kubota hand tractors & engines" }
  ];

  const TRACTOR_MODELS = [
    { id: "rk80", name: "RK 80", desc: "Kubota / Yanmar RK 80 Series Hand Tractor" },
    { id: "k75", name: "K75", desc: "K75 Walking Two-Wheel Tractor" },
    { id: "er50", name: "ER50", desc: "ER50 Two-Wheel Agricultural Tractor" },
    { id: "er65", name: "ER65", desc: "ER65 Two-Wheel Agricultural Tractor" },
    { id: "er70", name: "ER70", desc: "ER70 Two-Wheel Agricultural Tractor" },
    { id: "landmaster", name: "Landmaster", desc: "Landmaster Rotary & Walking Cultivators" },
    { id: "kubota105", name: "Kubota 105", desc: "Kubota 105 Series Agricultural Machinery" },
    { id: "sifang", name: "Sifang", desc: "GN-12 / S195 / S1110 diesel hand tractor models" },
    { id: "yanmar", name: "Yanmar", desc: "Yanmar agricultural machinery" },
    { id: "k7-k8", name: "K7 / K8", desc: "K7 and K8 hand tractor models" },
    { id: "rv80", name: "RV80", desc: "RV80 hand tractor model" },
    { id: "ts70", name: "TS70", desc: "TS70 hand tractor model" },
    { id: "laural", name: "Laural", desc: "Laural agricultural machinery" }
  ];

  const BRANDS = [
    { id: "ntn", name: "NTN", origin: "Japan", highlight: "Original Japan Precision Bearings" },
    { id: "nsk", name: "NSK", origin: "Japan", highlight: "Original Japan Industrial & Agri Bearings" },
    { id: "koyo", name: "Koyo", origin: "Japan", highlight: "Japanese precision bearings" },
    { id: "fbj", name: "FBJ", origin: "Vietnam", highlight: "Durable Cost-Effective Agricultural Bearings" },
    { id: "kubota", name: "KUBOTA", origin: "Japan", highlight: "Genuine & Compatible Tractor & Engine Spares" },
    { id: "npr", name: "NPR", origin: "Japan", highlight: "Original Japan Precision Piston Ring Sets" },
    { id: "mitsuboshi", name: "Mitsuboshi", origin: "Japan", highlight: "Heavy-Duty Agricultural V-Belts" },
    { id: "bando", name: "Bando", origin: "Japan", highlight: "Industrial Grade Agricultural Belts" },
    { id: "standard", name: "Standard / OEM", origin: "Various", highlight: "Standard Metric Spec Fasteners & Seals" }
  ];

  const PRODUCTS = [
    {
      id: "ntn-6205",
      name: "6205 Deep Groove Ball Bearing",
      sinhalaName: "6205 බෙයාරින්",
      category: "bearings",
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
      description: "High-grade Japanese deep groove ball bearing with superior load capacity, designed for hand tractor transmission shafts and gearbox assemblies.",
      availabilityStatus: "In Stock",
      availabilityNote: "Regularly stocked item. Confirm stock level for bulk orders.",
      searchAliases: ["6205", "25x52x15", "25 52 15", "ntn 6205", "rk80 bearing", "k75 bearing", "er50 bearing"]
    },
    {
      id: "nsk-6206",
      name: "6206 Deep Groove Ball Bearing",
      sinhalaName: "6206 බෙයාරින්",
      category: "bearings",
      brand: "NSK",
      code: "6206",
      origin: "Japan",
      classification: "Original Japan",
      compatibleModels: ["ER65", "Kubota 105"],
      dimensions: {
        inner_mm: 30,
        outer_mm: 62,
        width_mm: 16
      },
      image: "images/sl_bearings.png",
      description: "Original NSK Japan precision bearing engineered for high rotational speeds, dirt resistance, and long service life in ER65 and Kubota machinery.",
      availabilityStatus: "In Stock",
      availabilityNote: "Regularly stocked item.",
      searchAliases: ["6206", "30x62x16", "30 62 16", "nsk 6206", "er65 bearing", "kubota bearing"]
    },
    {
      id: "fbj-6300",
      name: "6300 Ball Bearing",
      sinhalaName: "6300 බෙයාරින්",
      category: "bearings",
      brand: "FBJ",
      code: "6300",
      origin: "Vietnam",
      classification: "Genuine FBJ",
      compatibleModels: ["RK 80"],
      dimensions: {
        inner_mm: 10,
        outer_mm: 35,
        width_mm: 11
      },
      image: "images/sl_bearings.png",
      description: "Cost-effective, reliable FBJ bearing made in Vietnam, widely used in secondary shaft assemblies and auxiliary pulleys on RK 80 hand tractors.",
      availabilityStatus: "In Stock",
      availabilityNote: "Regularly stocked item.",
      searchAliases: ["6300", "10x35x11", "10 35 11", "fbj 6300", "rk80 pulley bearing"]
    },
    {
      id: "seal-30-60-12",
      name: "Oil Seal 30 x 60 x 12 mm",
      sinhalaName: "ඔයිල් සීල් 30x60x12",
      category: "seals",
      brand: "Standard / OEM",
      code: "30x60x12",
      origin: "Taiwan / OEM",
      classification: "OEM Replacement",
      compatibleModels: ["RK 80", "ER50"],
      dimensions: {
        inner_mm: 30,
        outer_mm: 60,
        width_mm: 12
      },
      image: "images/sl_agri_parts.png",
      description: "Double-lip rotary shaft oil seal with stainless spring for effective mud and oil sealing in flooded paddy field operations.",
      availabilityStatus: "In Stock",
      availabilityNote: "Multiple sizes available in store.",
      searchAliases: ["30x60x12", "30 60 12", "oil seal", "rk80 seal", "er50 seal"]
    },
    {
      id: "seal-35-72-14",
      name: "Oil Seal 35 x 72 x 14 mm",
      sinhalaName: "ඔයිල් සීල් 35x72x14",
      category: "seals",
      brand: "Standard / OEM",
      code: "35x72x14",
      origin: "Taiwan / OEM",
      classification: "OEM Replacement",
      compatibleModels: ["K75"],
      dimensions: {
        inner_mm: 35,
        outer_mm: 72,
        width_mm: 14
      },
      image: "images/sl_agri_parts.png",
      description: "Heavy-duty nitrile rubber oil seal designed for K75 wheel axle and drive hubs to protect internal bearings from abrasive grit.",
      availabilityStatus: "In Stock",
      availabilityNote: "Confirm exact axle diameter.",
      searchAliases: ["35x72x14", "35 72 14", "k75 seal", "axle seal"]
    },
    {
      id: "belt-a40-mitsuboshi",
      name: "A-Belt (A-40) Heavy Duty V-Belt",
      sinhalaName: "A-40 ඩ්‍රයිව් බෙල්ට්",
      category: "belts",
      brand: "Mitsuboshi / Bando",
      code: "A-40",
      origin: "Japan",
      classification: "Original Japan",
      compatibleModels: ["Landmaster", "RK 80"],
      dimensions: {
        profile: "A-Section",
        lengthCode: "40"
      },
      image: "images/mitsuboshi-drive-belts.jpeg",
      description: "Original Mitsuboshi / Bando reinforced rubber drive belt engineered to maintain proper tension without stretching under intense agricultural workloads.",
      availabilityStatus: "In Stock",
      availabilityNote: "Full range of A, B, and FM belt sizes available in store.",
      searchAliases: ["a40", "a-40", "v belt", "mitsuboshi belt", "landmaster belt", "drive belt"]
    },
    {
      id: "bolts-nuts-stainless",
      name: "High-Tensile Stainless Steel Bolts & Nuts",
      sinhalaName: "ස්ටේන්ලස් ස්ටීල් ඇණ සහ නට්",
      category: "fasteners",
      brand: "Standard / High-Tensile",
      code: "M6 to M16",
      origin: "Industrial Grade",
      classification: "Corrosion Resistant",
      compatibleModels: ["RK 80", "K75", "ER50", "ER65", "Landmaster", "Kubota 105"],
      dimensions: {
        spec: "M6, M8, M10, M12, M14, M16 Metric & Imperial"
      },
      image: "images/sl_bolts.png",
      description: "Corrosion-resistant stainless steel and high-tensile structural bolts, washers, and lock-nuts. Crucial for rotary blades, chassis joints, and wet paddy conditions.",
      availabilityStatus: "In Stock",
      availabilityNote: "Sold individually or in bulk workshop packs.",
      searchAliases: ["bolts", "nuts", "fasteners", "stainless", "m8", "m10", "m12", "ana", "nat"]
    },
    {
      id: "tractor-blades-tines",
      name: "Rotary Cultivator Blades & Tines",
      sinhalaName: "රොටරි තල / බ්ලේඩ්",
      category: "tractor",
      brand: "Standard / Compatible",
      code: "ROTARY-BLD",
      origin: "High-Carbon Steel",
      classification: "Compatible Replacement",
      compatibleModels: ["RK 80", "K75", "ER50", "ER65"],
      dimensions: {
        spec: "Forged High-Carbon Steel"
      },
      image: "images/sl_hand_tractor.png",
      description: "Wear-resistant forged tines and blades engineered for tough Sri Lankan clay and mud soils. Provides even tilling and extended service life.",
      availabilityStatus: "Confirm Availability",
      availabilityNote: "Check rotary bracket hole spacing.",
      searchAliases: ["rotary", "blade", "tine", "thala", "rk80 blades", "k75 blades"]
    },
    {
      id: "tractor-control-cables",
      name: "Hand Tractor Control Cables (Clutch, Brake, Throttle)",
      sinhalaName: "කේබල් (ක්ලච් / බ්‍රේක් / ත්‍රොටල්)",
      category: "tractor",
      brand: "OEM Compatible",
      code: "CBL-SET",
      origin: "Industrial",
      classification: "Compatible Replacement",
      compatibleModels: ["RK 80", "K75", "ER50", "ER65"],
      dimensions: {
        spec: "Standard Cable Lengths with Protective Outer Sleeves"
      },
      image: "images/sl_hand_tractor.png",
      description: "Tough inner wire core with smooth PVC protective sleeves for responsive clutching, braking, and throttling on walking tractors.",
      availabilityStatus: "In Stock",
      availabilityNote: "Bring sample or specify tractor model.",
      searchAliases: ["cable", "clutch cable", "brake cable", "throttle cable", "cables"]
    },
    {
      id: "npr-piston-rings",
      name: "NPR Japan Piston Ring Sets",
      sinhalaName: "NPR පිස්ටන් රින්ග් සෙට්",
      category: "engine",
      brand: "NPR",
      code: "NPR-SET",
      origin: "Japan",
      classification: "Original Japan",
      compatibleModels: ["RK 80", "K75", "Kubota 105"],
      dimensions: {
        spec: "Precision Single-Cylinder Diesel Specs"
      },
      image: "images/cylinder-liner-set-em185.jpeg",
      description: "Original Japan NPR piston ring sets providing maximum compression, low oil blow-by, and reliable cylinder protection for tractor diesel engines.",
      availabilityStatus: "In Stock",
      availabilityNote: "Standard and oversize sizes available. Confirm bore size.",
      searchAliases: ["npr", "piston rings", "rings", "engine parts", "piston"]
    },
    {
      id: "kubota-engine-spares",
      name: "KUBOTA Engine & Hydraulic Components",
      sinhalaName: "කුබෝටා එන්ජින් සහ හයිඩ්‍රොලික් කොටස්",
      category: "kubota",
      brand: "KUBOTA",
      code: "KUB-ENG",
      origin: "Japan / Genuine & Compatible",
      classification: "Genuine & Compatible",
      compatibleModels: ["Kubota 105", "RK 80"],
      dimensions: {
        spec: "OEM Specifications"
      },
      image: "images/kubota-engine-spares.jpeg",
      description: "Gaskets, oil filters, diesel filters, injection nozzles, and hydraulic seals specifically for Kubota agricultural machinery and walking tractors.",
      availabilityStatus: "Confirm Availability",
      availabilityNote: "Provide your engine model number for exact match.",
      searchAliases: ["kubota", "kubota parts", "kubota 105", "diesel filter", "oil filter"]
    },
    {
      id: "agri-machinery-spares",
      name: "Combine Harvester & Machinery Components",
      sinhalaName: "අස්වනු නෙළන යන්ත්‍ර අමතර කොටස්",
      category: "tractor",
      brand: "Standard / Compatible",
      code: "AGRI-GEN",
      origin: "Heavy Duty",
      classification: "Specialized Spares",
      compatibleModels: ["RK 80", "K75", "ER50", "ER65", "Kubota 105"],
      dimensions: {
        spec: "Heavy duty sprockets, chains, tensioners"
      },
      image: "images/sl_agri_parts.png",
      description: "Drive sprockets, roller chains, idler pulleys, and agricultural machine linkages built to endure continuous harvest-season operation.",
      availabilityStatus: "Confirm Availability",
      availabilityNote: "Contact with sample measurements or photos.",
      searchAliases: ["harvester", "sprocket", "chain", "machinery parts", "roller chain"]
    }
  ];

  /**
   * Helper function to build a context-preserving WhatsApp inquiry URL.
   */
  function buildWhatsAppUrl(params) {
    const base = "https://wa.me/" + BUSINESS_INFO.whatsappNumber;
    let text = "Hello GM Motors, ";

    if (params && params.type === "photo") {
      text += "I would like to identify a spare part. I will attach a photo in this chat.\n\n";
      if (params.model) text += "*Tractor Model:* " + params.model + "\n";
      if (params.notes) text += "*Details:* " + params.notes + "\n";
      text += "(Sent from GM Motors website)";
      return base + "?text=" + encodeURIComponent(text);
    }

    if (params && params.product) {
      text += "I would like to check the price, availability, and compatibility for:\n\n";
      text += "*Part:* " + params.product.name + "\n";
      if (params.product.code) text += "*Code/Part No:* " + params.product.code + "\n";
      if (params.product.brand) text += "*Brand:* " + params.product.brand + "\n";
      if (params.selectedModel) text += "*My Tractor Model:* " + params.selectedModel + "\n";
      if (params.quantity) text += "*Quantity Needed:* " + params.quantity + "\n";
      if (params.product.dimensions && params.product.dimensions.inner_mm) {
        text += "*Dimensions:* " + params.product.dimensions.inner_mm + "x" + params.product.dimensions.outer_mm + "x" + params.product.dimensions.width_mm + " mm\n";
      }
      text += "\nPlease let me know if this is currently available at the Hikkaduwa shop.\n";
      text += "(Ref: " + BUSINESS_INFO.productionUrl + "/products.html?id=" + encodeURIComponent(params.product.id) + ")";
      return base + "?text=" + encodeURIComponent(text);
    }

    if (params && params.searchQuery) {
      text += "I am searching for: \"" + params.searchQuery + "\"";
      if (params.selectedModel) text += " for tractor model " + params.selectedModel;
      text += ". Could you please confirm if you have this in stock at your Hikkaduwa shop?\n";
      text += "(Sent from GM Motors website)";
      return base + "?text=" + encodeURIComponent(text);
    }

    text += "I would like to inquire about agricultural spare parts at your Hikkaduwa shop.";
    return base + "?text=" + encodeURIComponent(text);
  }

  /**
   * Search and filter products
   */
  function filterProducts(query, category, model, brand) {
    const q = (query || "").trim().toLowerCase();
    const cat = (category || "").toLowerCase();
    const mdl = (model || "").toLowerCase();
    const brd = (brand || "").toLowerCase();

    return PRODUCTS.filter(p => {
      // Category filter
      if (cat && cat !== "all" && p.category !== cat) {
        return false;
      }

      // Tractor model filter
      if (mdl && mdl !== "all") {
        const matchesModel = p.compatibleModels.some(m => m.toLowerCase().includes(mdl) || mdl.includes(m.toLowerCase()));
        if (!matchesModel) return false;
      }

      // Brand filter
      if (brd && brd !== "all" && !p.brand.toLowerCase().includes(brd)) {
        return false;
      }

      // Text query
      if (q) {
        const matchName = p.name.toLowerCase().includes(q);
        const matchSinhala = (p.sinhalaName || "").toLowerCase().includes(q);
        const matchCode = (p.code || "").toLowerCase().includes(q);
        const matchBrand = p.brand.toLowerCase().includes(q);
        const matchDesc = p.description.toLowerCase().includes(q);
        const matchAlias = (p.searchAliases || []).some(a => a.toLowerCase().includes(q));
        const matchModels = p.compatibleModels.some(m => m.toLowerCase().includes(q));

        // Dimension query check (e.g. "30x60x12" or "30 60 12")
        let matchDim = false;
        if (p.dimensions && p.dimensions.inner_mm) {
          const dimStr = p.dimensions.inner_mm + "x" + p.dimensions.outer_mm + "x" + p.dimensions.width_mm;
          const dimSpc = p.dimensions.inner_mm + " " + p.dimensions.outer_mm + " " + p.dimensions.width_mm;
          matchDim = dimStr.includes(q) || dimSpc.includes(q);
        }

        if (!matchName && !matchSinhala && !matchCode && !matchBrand && !matchDesc && !matchAlias && !matchModels && !matchDim) {
          return false;
        }
      }

      return true;
    });
  }

  return {
    BUSINESS_INFO: BUSINESS_INFO,
    CATEGORIES: CATEGORIES,
    TRACTOR_MODELS: TRACTOR_MODELS,
    BRANDS: BRANDS,
    PRODUCTS: PRODUCTS,
    buildWhatsAppUrl: buildWhatsAppUrl,
    filterProducts: filterProducts
  };
}));
