/**
 * GM Motors — Application Script v3
 * High-performance mobile UI/UX, instant catalogue search & filtering,
 * accessible product modal, and context-preserving WhatsApp inquiries.
 */

document.addEventListener("DOMContentLoaded", function () {
  const shopInfo = window.GM_SHOP_INFO || {};

  const correctSinhalaTractorEnding = "\u0da7\u0dbb\u0dca";
  document.querySelectorAll('[lang="si"]').forEach(element => {
    element.textContent = element.textContent.replace(/\u0a1f\u0a30/g, correctSinhalaTractorEnding);
  });

  if (shopInfo.phoneTel) document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.href = `tel:${shopInfo.phoneTel}`;
    if (link.textContent.replace(/\D/g, '') === shopInfo.whatsappNumber) link.textContent = shopInfo.phoneDisplay;
  });
  if (shopInfo.email) document.querySelectorAll('a[href^="mailto:"]').forEach(link => { link.href = `mailto:${shopInfo.email}`; });
  if (shopInfo.mapsUrl) document.querySelectorAll('a[href*="maps.app.goo.gl"]').forEach(link => { link.href = shopInfo.mapsUrl; });
  if (shopInfo.whatsappNumber) {
    document.querySelectorAll('a[href*="wa.me/"]').forEach(link => {
      const linkUrl = new URL(link.href);
      linkUrl.pathname = `/${shopInfo.whatsappNumber}`;
      link.href = linkUrl.toString();
    });
  }
  document.querySelectorAll('.shop-address').forEach(el => { el.textContent = shopInfo.address || el.textContent; });
  document.querySelectorAll('.shop-hours').forEach(el => { el.textContent = `${shopInfo.openingHours || ''} (Daily)`; });
  document.querySelectorAll('.shop-phone').forEach(el => { el.textContent = shopInfo.phoneDisplay || el.textContent; });
  if (shopInfo.mapsEmbedUrl) document.querySelectorAll('iframe[src*="maps.google.com/maps"]').forEach(frame => { frame.src = shopInfo.mapsEmbedUrl; });

  // ─── Immediate Content Display (No Artificial Delays) ───
  const loader = document.querySelector('.page-loader');
  if (loader) {
    loader.classList.add('loaded');
  }

  // ─── Scroll Progress Bar ───
  const progressBar = document.querySelector('.progress-bar-top');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const percent = total > 0 ? (scrolled / total) * 100 : 0;
      progressBar.style.width = percent + '%';
    }, { passive: true });
  }

  // ─── Active Navigation States (Sidebar, Drawer, Bottom Bar) ───
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navSelectors = '.sidebar-nav a, .mobile-drawer-nav a, .mobile-bottom-bar a';
  document.querySelectorAll(navSelectors).forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;
    const cleanHref = href.split('?')[0];
    if (currentPage === cleanHref || (currentPage === '' && cleanHref === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // ─── Desktop Sidebar Interactions ───
  const sidebar = document.querySelector('.sidebar');
  if (sidebar) {
    let closeTimeout;
    sidebar.addEventListener('mouseenter', () => {
      clearTimeout(closeTimeout);
      sidebar.classList.add('open');
    });
    sidebar.addEventListener('mouseleave', () => {
      closeTimeout = setTimeout(() => sidebar.classList.remove('open'), 250);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') sidebar.classList.remove('open');
    });
  }

  // ─── Mobile Header & Offcanvas Drawer ───
  const mobileMenuBtn = document.getElementById('mobileMenuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileDrawerBackdrop = document.getElementById('mobileDrawerBackdrop');
  const mobileDrawerClose = document.getElementById('mobileDrawerClose');

  function openDrawer() {
    if (mobileDrawer && mobileDrawerBackdrop) {
      mobileDrawer.classList.add('active');
      mobileDrawerBackdrop.classList.add('active');
      document.body.style.overflow = 'hidden';
      mobileDrawerClose && mobileDrawerClose.focus();
    }
  }

  function closeDrawer() {
    if (mobileDrawer && mobileDrawerBackdrop) {
      mobileDrawer.classList.remove('active');
      mobileDrawerBackdrop.classList.remove('active');
      document.body.style.overflow = '';
      mobileMenuBtn && mobileMenuBtn.focus();
    }
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openDrawer);
  if (mobileDrawerClose) mobileDrawerClose.addEventListener('click', closeDrawer);
  if (mobileDrawerBackdrop) mobileDrawerBackdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer && mobileDrawer.classList.contains('active')) {
      closeDrawer();
    }
  });

  // ─── Real-Time Open/Closed Shop Status (Sri Lanka Time UTC+5:30) ───
  function updateShopStatus() {
    const statusEls = document.querySelectorAll('.shop-status-text');
    const navStatus = document.querySelector('.nav-status');
    if (statusEls.length === 0 && !navStatus) return;

    try {
      const now = new Date();
      // Format to Sri Lanka timezone
      const slDateStr = now.toLocaleString("en-US", { timeZone: "Asia/Colombo" });
      const slDate = new Date(slDateStr);
      const hours = slDate.getHours();
      const minutes = slDate.getMinutes();
      const timeVal = hours + minutes / 60;

      // GM Motors Hours: 8:00 AM (8.0) to 6:30 PM (18.5)
      const isOpen = timeVal >= (shopInfo.opensAtHour || 8) && timeVal < (shopInfo.closesAtHour || 18.5);

      statusEls.forEach(el => {
        if (isOpen) {
          el.innerHTML = `<span class="mobile-status-dot"></span> Open Today &bull; Closes ${shopInfo.openingHours?.split('–')[1]?.trim() || '6:30 PM'}`;
          el.closest('.mobile-status-pill')?.classList.remove('closed');
        } else {
          el.innerHTML = `<span class="mobile-status-dot" style="background:#f59e0b;"></span> Opens at ${shopInfo.openingHours?.split('–')[0]?.trim() || '8:00 AM'}`;
          el.closest('.mobile-status-pill')?.classList.add('closed');
        }
      });
      if (navStatus) {
        navStatus.textContent = isOpen ? 'Open Now • Closes 6:30 PM' : 'Closed Now • Opens 8:00 AM';
        navStatus.classList.toggle('closed', !isOpen);
      }
    } catch (e) {
      // Fallback
      statusEls.forEach(el => {
        el.textContent = `Open Daily · ${shopInfo.openingHours || '8:00 AM – 6:30 PM'}`;
      });
      if (navStatus) navStatus.textContent = 'Open Daily';
    }
  }
  updateShopStatus();

  // ─── Back to Top Button ───
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('visible', window.scrollY > 350);
    }, { passive: true });
    backToTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ─── Product Catalogue Engine (products.html) ───
  const catalogGrid = document.getElementById('catalogGrid');
  const catalogSearch = document.getElementById('catalogSearch');
  const catalogSearchClear = document.getElementById('catalogSearchClear');
  const resultsCount = document.getElementById('resultsCount');
  const clearFiltersBtn = document.getElementById('clearFiltersBtn');
  const catalogEmptyState = document.getElementById('catalogEmptyState');

  if (catalogGrid && window.GM_DATA) {
    const { PRODUCTS, CATEGORIES, TRACTOR_MODELS, BRANDS, buildWhatsAppUrl, filterProducts } = window.GM_DATA;

    // Read initial filters from URL query parameters
    const urlParams = new URLSearchParams(window.location.search);
    let state = {
      query: urlParams.get('q') || '',
      category: urlParams.get('category') || 'all',
      model: urlParams.get('model') || 'all',
      brand: urlParams.get('brand') || 'all'
    };

    if (catalogSearch && state.query) {
      catalogSearch.value = state.query;
      catalogSearchClear && catalogSearchClear.classList.add('visible');
    }

    // Render filter pills
    const categoryPillsContainer = document.getElementById('categoryPills');
    if (categoryPillsContainer) {
      categoryPillsContainer.innerHTML = `
        <button type="button" class="pill-btn ${state.category === 'all' ? 'active' : ''}" data-cat="all">All Categories</button>
        ${CATEGORIES.map(c => `
          <button type="button" class="pill-btn ${state.category === c.id ? 'active' : ''}" data-cat="${c.id}">
            <i class="fas ${c.icon}"></i> ${c.name}
          </button>
        `).join('')}
      `;

      categoryPillsContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-cat]');
        if (!btn) return;
        state.category = btn.getAttribute('data-cat');
        categoryPillsContainer.querySelectorAll('.pill-btn').forEach(b => b.classList.toggle('active', b === btn));
        syncUrlAndRender();
      });
    }

    const modelPillsContainer = document.getElementById('modelPills');
    if (modelPillsContainer) {
      modelPillsContainer.innerHTML = `
        <button type="button" class="pill-btn ${state.model === 'all' ? 'active' : ''}" data-model="all">All Models</button>
        ${TRACTOR_MODELS.map(m => `
          <button type="button" class="pill-btn ${state.model.toLowerCase() === m.name.toLowerCase() ? 'active' : ''}" data-model="${m.name}">
            <i class="fas fa-tractor"></i> ${m.name}
          </button>
        `).join('')}
      `;

      modelPillsContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-model]');
        if (!btn) return;
        state.model = btn.getAttribute('data-model');
        modelPillsContainer.querySelectorAll('.pill-btn').forEach(b => b.classList.toggle('active', b === btn));
        syncUrlAndRender();
      });
    }

    // Search input handler
    if (catalogSearch) {
      catalogSearch.addEventListener('input', (e) => {
        state.query = e.target.value.trim();
        if (catalogSearchClear) {
          catalogSearchClear.classList.toggle('visible', state.query.length > 0);
        }
        syncUrlAndRender();
      });
    }

    if (catalogSearchClear) {
      catalogSearchClear.addEventListener('click', () => {
        catalogSearch.value = '';
        state.query = '';
        catalogSearchClear.classList.remove('visible');
        catalogSearch.focus();
        syncUrlAndRender();
      });
    }

    if (clearFiltersBtn) {
      clearFiltersBtn.addEventListener('click', () => {
        state.query = '';
        state.category = 'all';
        state.model = 'all';
        state.brand = 'all';
        if (catalogSearch) catalogSearch.value = '';
        if (catalogSearchClear) catalogSearchClear.classList.remove('visible');
        categoryPillsContainer?.querySelectorAll('.pill-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-cat') === 'all'));
        modelPillsContainer?.querySelectorAll('.pill-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-model') === 'all'));
        syncUrlAndRender();
      });
    }

    function syncUrlAndRender() {
      // Update browser URL without reload
      const newParams = new URLSearchParams();
      if (state.query) newParams.set('q', state.query);
      if (state.category && state.category !== 'all') newParams.set('category', state.category);
      if (state.model && state.model !== 'all') newParams.set('model', state.model);
      if (state.brand && state.brand !== 'all') newParams.set('brand', state.brand);

      const newUrl = window.location.pathname + (newParams.toString() ? '?' + newParams.toString() : '');
      window.history.replaceState({}, '', newUrl);

      renderCatalog();
    }

    function renderCatalog() {
      const filtered = filterProducts(state.query, state.category, state.model, state.brand);

      if (resultsCount) {
        resultsCount.textContent = `Showing ${filtered.length} of ${PRODUCTS.length} parts`;
      }

      if (filtered.length === 0) {
        catalogGrid.innerHTML = '';
        if (catalogEmptyState) {
          catalogEmptyState.style.display = 'block';
          const emptySearchQuery = document.getElementById('emptySearchQuery');
          if (emptySearchQuery) emptySearchQuery.textContent = state.query ? `"${state.query}"` : 'selected filters';
          const emptyWaBtn = document.getElementById('emptyWaBtn');
          if (emptyWaBtn) {
            emptyWaBtn.href = buildWhatsAppUrl({ searchQuery: state.query, selectedModel: state.model !== 'all' ? state.model : null });
          }
        }
        return;
      }

      if (catalogEmptyState) catalogEmptyState.style.display = 'none';

      catalogGrid.innerHTML = filtered.map(item => {
        const inStock = item.availabilityStatus === "In Stock";
        const categoryName = CATEGORIES.find(category => category.id === item.category)?.name || item.category;
        let originClass = '';
        if (/vietnam/i.test(item.origin)) originClass = 'origin-vietnam';
        else if (/japan/i.test(item.origin)) originClass = 'origin-japan';
        const waUrl = buildWhatsAppUrl({
          product: item,
          selectedModel: state.model !== 'all' ? state.model : (item.compatibleModels[0] || null)
        });

        return `
          <div class="col-lg-4 col-md-6 col-12 mb-4">
            <article class="product-card" data-id="${item.id}">
              <div class="product-card-img-box" tabindex="0" role="button" aria-label="View details and photo for ${item.name}" onclick="openProductModal('${item.id}')">
                <img src="${item.image}" alt="${item.name} – GM Motors Hikkaduwa" loading="lazy">
                <div class="product-zoom-hint"><i class="fas fa-search-plus me-1"></i> View Specs</div>
              </div>
              <div class="product-card-body">
                <div class="product-badges">
                  <span class="product-category-tag">${categoryName}</span>
                  <span class="product-brand-tag">${item.brand}</span>
                  <span class="product-origin-tag ${originClass}">${item.origin}</span>
                </div>
                <h3 class="product-card-title">${item.name}</h3>
                ${item.code ? `<div class="product-card-code">Part / Code: ${item.code}</div>` : ''}
                <div class="product-card-models"><strong>Fits:</strong> ${item.compatibleModels.map(model => `<span class="model-chip">${model}</span>`).join(' ')}</div>
                <p class="product-card-desc">${item.description}</p>
                <div class="product-availability-row">
                  <span class="stock-pill ${inStock ? 'in-stock' : 'confirm'}">
                    <i class="fas ${inStock ? 'fa-check-circle' : 'fa-clock'}"></i>
                    ${item.availabilityStatus}
                  </span>
                  <span class="text-muted small">${item.availabilityNote || 'Hikkaduwa Shop'}</span>
                </div>
                <div class="product-card-actions">
                  <a href="${waUrl}" target="_blank" rel="noopener" class="btn-inquire-wa" aria-label="Ask price and availability for ${item.name} on WhatsApp">
                    <i class="fab fa-whatsapp"></i> Inquire on WhatsApp
                  </a>
                  <button type="button" class="btn-view-details" onclick="openProductModal('${item.id}')" aria-label="View specifications for ${item.name}">
                    <i class="fas fa-info-circle me-1"></i> Specs
                  </button>
                </div>
              </div>
            </article>
          </div>
        `;
      }).join('');
    }

    // Initial render
    renderCatalog();

    // Check if URL has ?id= to open specific product modal directly
    const directId = urlParams.get('id');
    if (directId) {
      setTimeout(() => openProductModal(directId), 200);
    }
  }

  // ─── Accessible Product Modal / Dialog ───
  const productModalBackdrop = document.getElementById('productModal');
  const productModalClose = document.getElementById('productModalClose');
  let lastFocusedTrigger = null;

  window.openProductModal = function (productId) {
    if (!window.GM_DATA || !productModalBackdrop) return;
    const product = window.GM_DATA.PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    lastFocusedTrigger = document.activeElement;

    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalSinhala').textContent = product.sinhalaName ? `(${product.sinhalaName})` : '';
    document.getElementById('modalBrand').textContent = product.brand;
    document.getElementById('modalOrigin').textContent = product.origin || 'Japan / Genuine';
    document.getElementById('modalCode').textContent = product.code || 'Standard Specification';
    document.getElementById('modalModels').textContent = product.compatibleModels.join(', ');
    document.getElementById('modalDesc').textContent = product.description;

    const imgContainer = document.getElementById('modalImgContainer');
    const modalImg = document.getElementById('modalImg');
    if (modalImg) {
      modalImg.src = product.image;
      modalImg.alt = product.name;
      imgContainer.classList.remove('zoomed');
    }

    // Specifications row
    const specsContainer = document.getElementById('modalSpecs');
    if (specsContainer) {
      let specHtml = '';
      if (product.dimensions && product.dimensions.inner_mm) {
        specHtml += `<tr><th>Inner Diameter (ID)</th><td>${product.dimensions.inner_mm} mm</td></tr>`;
        specHtml += `<tr><th>Outer Diameter (OD)</th><td>${product.dimensions.outer_mm} mm</td></tr>`;
        specHtml += `<tr><th>Thickness / Width</th><td>${product.dimensions.width_mm} mm</td></tr>`;
      } else if (product.dimensions && product.dimensions.spec) {
        specHtml += `<tr><th>Specifications</th><td>${product.dimensions.spec}</td></tr>`;
      } else if (product.dimensions && product.dimensions.profile) {
        specHtml += `<tr><th>Profile &amp; Size</th><td>${product.dimensions.profile} / ${product.dimensions.lengthCode}</td></tr>`;
      }
      specHtml += `<tr><th>Availability</th><td><strong style="color: ${product.availabilityStatus === 'In Stock' ? 'var(--success)' : 'var(--warning)'}">${product.availabilityStatus}</strong> &ndash; ${product.availabilityNote || 'Confirm for your exact machinery'}</td></tr>`;
      specHtml += `<tr><th>Shop Location</th><td>${shopInfo.address || 'Fourway Junction, Hikkaduwa East, Hikkaduwa, Sri Lanka'}</td></tr>`;
      specsContainer.innerHTML = specHtml;
    }

    // WhatsApp CTA button inside modal
    const modalWaBtn = document.getElementById('modalWaBtn');
    if (modalWaBtn) {
      modalWaBtn.href = window.GM_DATA.buildWhatsAppUrl({ product: product });
    }

    productModalBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
    productModalClose && productModalClose.focus();
  };

  function closeProductModal() {
    if (productModalBackdrop) {
      productModalBackdrop.classList.remove('active');
      document.body.style.overflow = '';
      if (lastFocusedTrigger) lastFocusedTrigger.focus();
    }
  }

  if (productModalClose) productModalClose.addEventListener('click', closeProductModal);
  if (productModalBackdrop) {
    productModalBackdrop.addEventListener('click', (e) => {
      if (e.target === productModalBackdrop) closeProductModal();
    });
  }

  // Toggle Zoom on modal image click
  const modalImgContainer = document.getElementById('modalImgContainer');
  if (modalImgContainer) {
    modalImgContainer.addEventListener('click', () => {
      modalImgContainer.classList.toggle('zoomed');
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && productModalBackdrop && productModalBackdrop.classList.contains('active')) {
      closeProductModal();
    }
  });

  // ─── Contact Page Enhancements (contact.html) ───
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    // Parse query params to prefill from catalogue inquiries
    const urlParams = new URLSearchParams(window.location.search);
    const prefillProduct = urlParams.get('product') || '';
    const prefillModel = urlParams.get('model') || '';
    const prefillCode = urlParams.get('code') || '';

    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");
    const tractorModelInput = document.getElementById("tractorModel");
    const quantityInput = document.getElementById("quantity");

    if (subjectInput && prefillProduct) {
      subjectInput.value = prefillProduct + (prefillCode ? ` (${prefillCode})` : '');
    }
    if (tractorModelInput && prefillModel) tractorModelInput.value = prefillModel;
    if (messageInput && prefillProduct) {
      let msg = `Hello GM Motors, I would like to check price and availability for ${prefillProduct}`;
      if (prefillModel) msg += ` for tractor model ${prefillModel}`;
      msg += `. Please let me know if it is currently in stock at the Hikkaduwa shop.`;
      messageInput.value = msg;
    }

    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("name") ? document.getElementById("name").value.trim() : '';
      const phone = document.getElementById("phone") ? document.getElementById("phone").value.trim() : '';
      const subject = subjectInput ? subjectInput.value.trim() : '';
      const tractorModel = tractorModelInput ? tractorModelInput.value.trim() : '';
      const quantity = quantityInput ? quantityInput.value.trim() : '';
      const message = messageInput ? messageInput.value.trim() : '';

      let waText = `*Inquiry – GM Motors Website*\n\n`;
      if (name) waText += `*Name:* ${name}\n`;
      if (phone) waText += `*Phone:* ${phone}\n`;
      if (subject) waText += `*Part / Code:* ${subject}\n`;
      if (tractorModel) waText += `*Tractor Model:* ${tractorModel}\n`;
      if (quantity) waText += `*Quantity:* ${quantity}\n`;
      if (message) waText += `*Dimensions / Details:* ${message}\n`;
      waText += `(Sent via GM Motors Website &ndash; Hikkaduwa)`;

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const origText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fab fa-whatsapp me-2"></i>Opening WhatsApp with your inquiry...';
      submitBtn.disabled = true;

      window.open(`https://wa.me/${shopInfo.whatsappNumber || '94775699694'}?text=` + encodeURIComponent(waText), "_blank");

      setTimeout(() => {
        submitBtn.innerHTML = origText;
        submitBtn.disabled = false;
      }, 2500);
    });
  }

  // Direct Photo Inquiry button
  const photoInquiryBtn = document.getElementById('photoInquiryBtn');
  if (photoInquiryBtn) {
    photoInquiryBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const text = "Hello GM Motors, I need help identifying a spare part for my tractor. I will send a photo in this chat.";
      window.open(`https://wa.me/${shopInfo.whatsappNumber || '94775699694'}?text=` + encodeURIComponent(text), "_blank");
    });
  }

  // ─── Premium interaction layer ───
  const desktopNav = document.querySelector('.desktop-nav');
  const syncPremiumScroll = () => desktopNav?.classList.toggle('is-scrolled', window.scrollY > 60);
  syncPremiumScroll();
  window.addEventListener('scroll', syncPremiumScroll, { passive: true });

  const catalogHeaderBar = document.querySelector('.catalog-header-bar');
  if (catalogHeaderBar) {
    const syncCatalogHeader = () => {
      if (!catalogHeaderBar.classList.contains('is-condensed') && window.scrollY > 260) catalogHeaderBar.classList.add('is-condensed');
      if (catalogHeaderBar.classList.contains('is-condensed') && window.scrollY < 120) catalogHeaderBar.classList.remove('is-condensed');
    };
    syncCatalogHeader();
    window.addEventListener('scroll', syncCatalogHeader, { passive: true });
  }

  const revealTargets = document.querySelectorAll('main section, .feature-box, .tip-card, .brand-card, .value-card, .contact-info-card, .product-card');
  revealTargets.forEach((element, index) => {
    element.classList.add('reveal-premium');
    element.style.transitionDelay = `${Math.min(index % 6, 5) * 70}ms`;
  });
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    }), { threshold: .15 });
    revealTargets.forEach(element => revealObserver.observe(element));
  } else {
    revealTargets.forEach(element => element.classList.add('is-visible'));
  }

  document.querySelectorAll('.feature-box, .tip-card, .brand-card, .product-card, .model-link').forEach(card => {
    card.addEventListener('pointermove', event => {
      const bounds = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${event.clientX - bounds.left}px`);
      card.style.setProperty('--mouse-y', `${event.clientY - bounds.top}px`);
    }, { passive: true });
  });

  const heroCard = document.querySelector('.hero-shop-card');
  if (heroCard && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    heroCard.addEventListener('pointermove', event => {
      const bounds = heroCard.getBoundingClientRect();
      const rotateY = ((event.clientX - bounds.left) / bounds.width - .5) * 10;
      const rotateX = ((event.clientY - bounds.top) / bounds.height - .5) * -10;
      heroCard.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    heroCard.addEventListener('pointerleave', () => { heroCard.style.transform = ''; });
  }

  const heroSearchInput = document.querySelector('.hero-search input[type="search"]');
  const heroSearch = document.querySelector('.hero-search');
  if (heroSearchInput && heroSearch) {
    const hint = document.createElement('span');
    hint.className = 'hero-search-hint';
    hint.textContent = '/';
    heroSearch.appendChild(hint);
    const suggestions = document.createElement('div');
    suggestions.className = 'hero-suggestions';
    suggestions.hidden = true;
    heroSearch.appendChild(suggestions);
    const quickItems = ['6205 Bearing', 'A-40 Mitsuboshi Belt', 'K75 Tractor Parts', 'RK 80', 'Sifang', 'NPR Engine Rings', 'Oil Seal 30 x 60 x 12'];
    const renderSuggestions = query => {
      const normalized = query.toLowerCase();
      const matches = quickItems.filter(item => !normalized || item.toLowerCase().includes(normalized)).slice(0, 5);
      suggestions.innerHTML = matches.map(item => `<a class="hero-suggestion" href="products.html?q=${encodeURIComponent(item)}"><i class="fas fa-arrow-right"></i><span>${item}</span><small>Parts</small></a>`).join('');
      if (query) suggestions.innerHTML += `<a class="hero-suggestion" href="https://wa.me/${shopInfo.whatsappNumber || '94775699694'}?text=${encodeURIComponent(`Hello GM Motors, please help me find: ${query}`)}" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i><span>Ask on WhatsApp for “${query}”</span></a>`;
      suggestions.hidden = !query && document.activeElement !== heroSearchInput;
    };
    heroSearchInput.addEventListener('focus', () => renderSuggestions(heroSearchInput.value.trim()));
    heroSearchInput.addEventListener('input', () => renderSuggestions(heroSearchInput.value.trim()));
    document.addEventListener('click', event => { if (!heroSearch.contains(event.target)) suggestions.hidden = true; });
    document.addEventListener('keydown', event => { if (event.key === '/' && document.activeElement?.tagName !== 'INPUT') { event.preventDefault(); heroSearchInput.focus(); } });
  }

  const modelLinks = [...document.querySelectorAll('a[href*="products.html?model"]')];
  if (modelLinks.length) {
    const tabs = document.createElement('div');
    tabs.className = 'model-tabs';
    tabs.setAttribute('role', 'tablist');
    tabs.innerHTML = '<button class="model-tab active" type="button" role="tab" data-model-group="popular">Popular Hand Tractors</button><button class="model-tab" type="button" role="tab" data-model-group="classic">Classic &amp; Compact Models</button>';
    modelLinks[0].closest('.row')?.before(tabs);
    const popular = ['RK 80', 'K75', 'Kubota 105', 'Sifang', 'Landmaster', 'Yanmar'];
    const setModelGroup = group => {
      tabs.querySelectorAll('.model-tab').forEach(tab => tab.classList.toggle('active', tab.dataset.modelGroup === group));
      modelLinks.forEach(link => {
        const label = link.textContent.trim();
        const isPopular = popular.some(model => label.startsWith(model));
        link.closest('[class*="col-"]')?.toggleAttribute('hidden', group === 'popular' ? !isPopular : isPopular);
      });
    };
    tabs.addEventListener('click', event => { const tab = event.target.closest('.model-tab'); if (tab) setModelGroup(tab.dataset.modelGroup); });
    setModelGroup('popular');
  }

  const brandRow = document.querySelector('.brands-section .d-flex.flex-wrap');
  if (brandRow && !brandRow.classList.contains('brand-marquee')) {
    const badges = [...brandRow.children];
    const track = document.createElement('div');
    track.className = 'brand-marquee-track';
    badges.forEach(badge => track.appendChild(badge));
    badges.forEach(badge => track.appendChild(badge.cloneNode(true)));
    brandRow.className = 'brand-marquee';
    brandRow.replaceChildren(track);
  }

  document.querySelectorAll('.photo-help-banner').forEach(banner => {
    if (!banner.querySelector('.premium-steps')) {
      const steps = document.createElement('div');
      steps.className = 'premium-steps';
      steps.innerHTML = '<div class="premium-step"><strong>01</strong><span>Snap the part</span></div><div class="premium-step"><strong>02</strong><span>Send via WhatsApp</span></div><div class="premium-step"><strong>03</strong><span>Match stock &amp; price</span></div>';
      banner.querySelector('.col-lg-8')?.appendChild(steps);
    }
  });

  document.querySelectorAll('.stat-value').forEach(element => {
    const finalText = element.textContent.trim();
    const numeric = parseInt(finalText, 10);
    if (Number.isNaN(numeric) || element.dataset.counted) return;
    element.dataset.counted = 'true';
    element.dataset.final = finalText;
    element.textContent = '0';
    const animateCount = () => {
      const start = performance.now();
      const tick = now => {
        const progress = Math.min((now - start) / 850, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        element.textContent = `${Math.round(numeric * eased)}${finalText.replace(String(numeric), '')}`;
        if (progress < 1) requestAnimationFrame(tick);
        else element.textContent = finalText;
      };
      requestAnimationFrame(tick);
    };
    if ('IntersectionObserver' in window) new IntersectionObserver((entries, observer) => { if (entries[0].isIntersecting) { animateCount(); observer.disconnect(); } }, { threshold: .4 }).observe(element);
    else animateCount();
  });

  const showToast = message => {
    let toast = document.querySelector('.toast-premium');
    if (!toast) { toast = document.createElement('div'); toast.className = 'toast-premium'; document.body.appendChild(toast); }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toast.hideTimer);
    toast.hideTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  };
  document.querySelectorAll('.shop-phone, .shop-address, a[href^="mailto:"]').forEach(element => {
    element.addEventListener('dblclick', async event => {
      event.preventDefault();
      const value = element.textContent.trim();
      try { await navigator.clipboard.writeText(value); showToast(`Copied ${value}`); } catch { showToast(value); }
    });
  });

});
