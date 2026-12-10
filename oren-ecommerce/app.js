/* ==========================================================================
   OREN STUDIO — Interactive E-Commerce Application
   ========================================================================== */

(() => {
  'use strict';

  const FREE_SHIPPING_THRESHOLD = 250;
  const PROMO_CODES = {
    OREN15: { rate: 0.15, label: '15% studio welcome' },
    STUDIO10: { rate: 0.10, label: '10% archive privilege' }
  };

  const PRODUCTS = [
    {
      id: 'architectural-wool-trench',
      title: 'Architectural Wool Trench',
      category: 'women',
      price: 480,
      badge: 'New Arrival',
      isNew: true,
      featuredOrder: 1,
      fit: 'Relaxed',
      fabricShort: '420gsm Italian Virgin Wool',
      modelNote: 'Model is 177cm / 5\'9" and wears size M.',
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      description: 'Double-breasted full-length coat cut with dropped shoulders, horn buttons, and a deep inverted back pleat for unencumbered stride and modest layering.',
      fabricDetail: 'Woven in Biella, Italy from 100% RWS-certified double-faced virgin wool (420gsm). Finished with interior French seams and cupro sleeve lining.',
      careDetail: 'Specialist dry clean only. Air between wears on a wide cedar hanger. Steam lightly from the reverse side.',
      colors: [
        {
          name: 'Charcoal',
          hex: '#242424',
          images: ['./assets/women-trench-front.png', './assets/women-trench-alt.png']
        },
        {
          name: 'Stone',
          hex: '#9D9A93',
          images: ['./assets/women-trench-alt.png', './assets/women-trench-front.png']
        }
      ]
    },
    {
      id: 'okayama-wool-overshirt',
      title: 'Okayama Brushed Overshirt',
      category: 'men',
      price: 295,
      badge: 'New Arrival',
      isNew: true,
      featuredOrder: 2,
      fit: 'Boxy',
      fabricShort: '340gsm Japanese Wool Twill',
      modelNote: 'Model is 185cm / 6\'1" and wears size L.',
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      description: 'Structured boxy overshirt bridging shirting and light outerwear. Features concealed chest welt pockets, corozo nut buttons, and a crisp architectural collar.',
      fabricDetail: 'Loomed in Okayama, Japan from 85% virgin wool and 15% combed organic cotton for dry structure and breathable drape.',
      careDetail: 'Dry clean or gentle cold hand wash inside out. Reshape and dry flat away from direct heat.',
      colors: [
        {
          name: 'Stone',
          hex: '#9D9A93',
          images: ['./assets/men-overshirt-front.png', './assets/men-overshirt-alt.png']
        },
        {
          name: 'Charcoal',
          hex: '#242424',
          images: ['./assets/men-overshirt-alt.png', './assets/men-overshirt-front.png']
        }
      ]
    },
    {
      id: 'pleated-wide-trouser',
      title: 'Pleated Wide-Leg Trouser',
      category: 'women',
      price: 215,
      badge: 'Editorial Pick',
      badgeAccent: true,
      isNew: true,
      featuredOrder: 3,
      fit: 'Wide-Leg',
      fabricShort: '290gsm Wool-Linen Twill',
      modelNote: 'Model is 175cm / 5\'9" and wears size S.',
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      description: 'High-waisted full-length trouser anchored by twin deep front pleats, an extended tab waistband, and a fluid column leg that elongates the silhouette.',
      fabricDetail: '60% virgin wool, 40% Belgian flax linen woven into a high-twist diagonal twill that resists creasing during travel.',
      careDetail: 'Dry clean recommended. Press with a damp cotton cloth on medium wool setting.',
      colors: [
        {
          name: 'Terracotta',
          hex: '#C85A32',
          images: ['./assets/trouser-terracotta-front.png', './assets/trouser-terracotta-alt.png']
        },
        {
          name: 'Charcoal',
          hex: '#242424',
          images: ['./assets/trouser-terracotta-alt.png', './assets/trouser-terracotta-front.png']
        }
      ]
    },
    {
      id: 'sculpted-saddle-crossbody',
      title: 'Sculpted Saddle Crossbody',
      category: 'accessories',
      price: 360,
      badge: 'Limited Run',
      isNew: true,
      featuredOrder: 4,
      fit: 'Tailored',
      fabricShort: 'Full-Grain Vegetable Leather',
      modelNote: 'Strap adjusts from 92cm to 118cm drop.',
      sizes: ['One Size'],
      description: 'Minimalist crescent-edged crossbody bag crafted from matte Tuscan bridle leather with custom solid brass hardware and bonded suede interior.',
      fabricDetail: '100% vegetable-tanned full-grain calfskin from Santa Croce sull\'Arno, hand-painted raw edges, unplated brushed brass buckle.',
      careDetail: 'Store stuffed in the included organic cotton dust bag. Condition sparingly with neutral beeswax balm.',
      colors: [
        {
          name: 'Black',
          hex: '#141414',
          images: ['./assets/acc-bag-front.png', './assets/acc-bag-alt.png']
        },
        {
          name: 'Terracotta',
          hex: '#C85A32',
          images: ['./assets/acc-bag-alt.png', './assets/acc-bag-front.png']
        }
      ]
    },
    {
      id: 'heavyweight-merino-crew',
      title: 'Heavyweight Merino Crewneck',
      category: 'women',
      price: 245,
      badge: 'Core Capsule',
      isNew: false,
      featuredOrder: 5,
      fit: 'Relaxed',
      fabricShort: '5-Gauge Extrafine Merino',
      modelNote: 'Model is 176cm / 5\'9" and wears size M.',
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      description: 'Generously proportioned ribbed crewneck knitted on 5-gauge flatbed frames for lofty warmth, elongated cuffs, and effortless modest coverage.',
      fabricDetail: '100% extrafine 19.5-micron Zegna Baruffa merino wool spun in Piedmont. Seamless tubular saddle shoulder construction.',
      careDetail: 'Hand wash cool with wool detergent or air outdoors. Dry flat on a towel; never hang.',
      colors: [
        {
          name: 'Ecru',
          hex: '#EAE5DC',
          images: ['./assets/knit-ecru-front.png', './assets/knit-ecru-alt.png']
        },
        {
          name: 'Stone',
          hex: '#9D9A93',
          images: ['./assets/knit-ecru-alt.png', './assets/knit-ecru-front.png']
        }
      ]
    },
    {
      id: 'column-tailored-trouser-men',
      title: 'Column Pleated Wool Trouser',
      category: 'men',
      price: 265,
      badge: 'Core Capsule',
      isNew: false,
      featuredOrder: 6,
      fit: 'Wide-Leg',
      fabricShort: '310gsm Cavalry Twill',
      modelNote: 'Model is 186cm / 6\'1" and wears size M.',
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      description: 'Single-pleat wide trouser tailored with side-tab adjusters, deep watch pocket, and clean blind-hemmed cuffs.',
      fabricDetail: '100% high-twist Merino cavalry twill woven in Yorkshire for crisp vertical drape and year-round weight.',
      careDetail: 'Dry clean only. Hang by cuffs using a clamp hanger to maintain sharp front crease.',
      colors: [
        {
          name: 'Charcoal',
          hex: '#242424',
          images: ['./assets/men-overshirt-alt.png', './assets/men-overshirt-front.png']
        },
        {
          name: 'Terracotta',
          hex: '#C85A32',
          images: ['./assets/trouser-terracotta-front.png', './assets/trouser-terracotta-alt.png']
        }
      ]
    },
    {
      id: 'poplin-architect-shirt',
      title: 'Organic Poplin Tunic Shirt',
      category: 'women',
      price: 185,
      badge: '',
      isNew: false,
      featuredOrder: 7,
      fit: 'Relaxed',
      fabricShort: '145gsm Organic Cotton Poplin',
      modelNote: 'Model is 177cm / 5\'9" and wears size S.',
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      description: 'Longline crisp poplin shirt featuring a concealed placket, high side vents, and structured gusseted cuffs.',
      fabricDetail: '100% GOTS-certified long-staple Egyptian cotton woven at high thread density for a dry, paper-crisp handfeel.',
      careDetail: 'Machine wash cold gentle cycle. Line dry and steam lightly while damp.',
      colors: [
        {
          name: 'Ecru',
          hex: '#EAE5DC',
          images: ['./assets/knit-ecru-front.png', './assets/women-trench-alt.png']
        }
      ]
    },
    {
      id: 'structured-merino-scarf',
      title: 'Brushed Alpaca Atelier Stole',
      category: 'accessories',
      price: 165,
      badge: '',
      isNew: false,
      featuredOrder: 8,
      fit: 'Relaxed',
      fabricShort: 'Baby Alpaca & Merino',
      modelNote: 'Dimensions: 215cm x 48cm.',
      sizes: ['One Size'],
      description: 'Oversized blanket scarf brushed with natural teasels for a soft halo texture and substantial drape over tailored coats.',
      fabricDetail: '70% Peruvian baby alpaca, 30% extrafine merino wool. Hand-knotted self-fringe ends.',
      careDetail: 'Dry clean only. Brush lightly with a soft garment brush along the nap.',
      colors: [
        {
          name: 'Terracotta',
          hex: '#C85A32',
          images: ['./assets/trouser-terracotta-alt.png', './assets/acc-bag-front.png']
        },
        {
          name: 'Ecru',
          hex: '#EAE5DC',
          images: ['./assets/knit-ecru-front.png', './assets/acc-bag-front.png']
        }
      ]
    }
  ];

  const SIZE_GUIDE_DATA = {
    cm: [
      { size: 'XS', chest: '82–86', waist: '64–68', hip: '88–92', shoulder: '41' },
      { size: 'S', chest: '87–91', waist: '69–73', hip: '93–97', shoulder: '43' },
      { size: 'M', chest: '92–97', waist: '74–79', hip: '98–103', shoulder: '45' },
      { size: 'L', chest: '98–104', waist: '80–86', hip: '104–110', shoulder: '47' },
      { size: 'XL', chest: '105–112', waist: '87–94', hip: '111–118', shoulder: '49' }
    ],
    in: [
      { size: 'XS', chest: '32–34', waist: '25–27', hip: '34.5–36', shoulder: '16.1' },
      { size: 'S', chest: '34–36', waist: '27–29', hip: '36.5–38', shoulder: '16.9' },
      { size: 'M', chest: '36–38', waist: '29–31', hip: '38.5–40.5', shoulder: '17.7' },
      { size: 'L', chest: '38.5–41', waist: '31.5–34', hip: '41–43.5', shoulder: '18.5' },
      { size: 'XL', chest: '41.5–44', waist: '34.5–37', hip: '43.5–46.5', shoulder: '19.3' }
    ]
  };

  /* -------------------- State -------------------- */
  const state = {
    route: 'home',
    plp: {
      category: 'all',
      sizes: new Set(),
      colors: new Set(),
      fits: new Set(),
      price: 'all',
      sort: 'featured'
    },
    pdp: {
      productId: PRODUCTS[0].id,
      colorIndex: 0,
      imageIndex: 0,
      selectedSize: 'M',
      isZoomed: false
    },
    cart: loadCart(),
    promoCode: null,
    sizeUnit: 'cm'
  };

  function loadCart() {
    try {
      const saved = localStorage.getItem('oren_cart_v1');
      if (saved !== null) {
        return JSON.parse(saved);
      }
    } catch (_) {
      // Ignore storage errors in restricted environments
    }
    // Seed 1 signature item so drawer progress bar & controls are immediately palpable
    return [
      {
        productId: 'pleated-wide-trouser',
        colorName: 'Terracotta',
        size: 'M',
        qty: 1
      }
    ];
  }

  function saveCart() {
    try {
      localStorage.setItem('oren_cart_v1', JSON.stringify(state.cart));
    } catch (_) {
      // Ignore storage errors
    }
  }

  /* -------------------- DOM Helpers -------------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const formatMoney = (amount) => `$${amount.toFixed(2).replace(/\.00$/, '')}`;
  const formatMoneyExact = (amount) => `$${amount.toFixed(2)}`;

  let toastTimer = null;
  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  }

  /* -------------------- Routing -------------------- */
  function navigateTo(route, options = {}) {
    if (route === 'plp') {
      if (options.cat) state.plp.category = options.cat;
      if (options.fit) {
        state.plp.fits.clear();
        state.plp.fits.add(options.fit);
      }
      state.route = 'plp';
      window.location.hash = state.plp.category === 'all' ? '#shop' : `#shop/${state.plp.category}`;
    } else if (route === 'pdp' && options.productId) {
      state.route = 'pdp';
      state.pdp.productId = options.productId;
      state.pdp.colorIndex = options.colorIndex || 0;
      state.pdp.imageIndex = 0;
      state.pdp.isZoomed = false;
      const prod = PRODUCTS.find((p) => p.id === options.productId) || PRODUCTS[0];
      state.pdp.selectedSize = prod.sizes.includes('M') ? 'M' : prod.sizes[0];
      window.location.hash = `#product/${prod.id}`;
    } else {
      state.route = 'home';
      window.location.hash = '#home';
    }
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function syncFromHash() {
    const hash = window.location.hash.replace(/^#/, '');
    if (!hash || hash === 'home') {
      state.route = 'home';
    } else if (hash === 'shop' || hash.startsWith('shop/')) {
      const cat = hash.split('/')[1] || 'all';
      if (['all', 'women', 'men', 'accessories'].includes(cat)) {
        state.plp.category = cat;
      }
      state.route = 'plp';
    } else if (hash.startsWith('product/')) {
      const id = hash.split('/')[1];
      const found = PRODUCTS.find((p) => p.id === id);
      if (found) {
        state.route = 'pdp';
        state.pdp.productId = found.id;
        state.pdp.colorIndex = 0;
        state.pdp.imageIndex = 0;
        state.pdp.isZoomed = false;
        state.pdp.selectedSize = found.sizes.includes('M') ? 'M' : found.sizes[0];
      } else {
        state.route = 'plp';
      }
    }
    renderCurrentView();
  }

  function renderCurrentView() {
    const views = {
      home: $('#view-home'),
      plp: $('#view-plp'),
      pdp: $('#view-pdp')
    };

    Object.entries(views).forEach(([key, el]) => {
      const active = key === state.route;
      el.hidden = !active;
      el.classList.toggle('is-active', active);
    });

    // Update active nav link
    $$('.primary-nav .nav-link').forEach((link) => {
      const r = link.dataset.route;
      const c = link.dataset.cat;
      const isMatch =
        (r === 'home' && state.route === 'home') ||
        (r === 'plp' && state.route === 'plp' && c === state.plp.category);
      link.classList.toggle('is-active', isMatch);
    });

    if (state.route === 'home') {
      renderHomeArrivals();
    } else if (state.route === 'plp') {
      syncPlpFilterControls();
      renderPlp();
    } else if (state.route === 'pdp') {
      renderPdp();
    }
  }

  /* -------------------- Product Card Renderer -------------------- */
  function createProductCard(product) {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.dataset.productId = product.id;

    let activeColorIdx = 0;
    const defaultColor = product.colors[activeColorIdx];
    const primaryImg = defaultColor.images[0];
    const secondaryImg = defaultColor.images[1] || defaultColor.images[0];

    card.innerHTML = `
      <div class="product-media">
        ${product.badge ? `<span class="product-badge ${product.badgeAccent ? 'is-accent' : ''}">${product.badge}</span>` : ''}
        <a href="#product/${product.id}" class="product-img-link" aria-label="View ${product.title}">
          <img src="${primaryImg}" alt="${product.title} in ${defaultColor.name}" class="product-img-primary" loading="lazy">
          <img src="${secondaryImg}" alt="${product.title} alternate detail" class="product-img-secondary" loading="lazy">
        </a>
        <div class="quick-add-bar" aria-label="Quick add size selector">
          <div class="quick-add-header">
            <span>Quick Add</span>
            <span class="quick-color-label">${defaultColor.name}</span>
          </div>
          <div class="quick-size-row">
            ${product.sizes.map((sz) => `<button type="button" class="quick-size-btn" data-size="${sz}">${sz}</button>`).join('')}
          </div>
        </div>
      </div>
      <div class="product-info">
        <div class="product-top-row">
          <h3 class="product-title"><a href="#product/${product.id}">${product.title}</a></h3>
          <span class="product-price">${formatMoney(product.price)}</span>
        </div>
        <div class="product-submeta">${product.fit} · ${product.fabricShort}</div>
        <div class="card-swatches" role="group" aria-label="Available colors">
          ${product.sizes.length ? product.colors.map((c, idx) => `
            <button type="button"
              class="card-swatch-btn ${idx === 0 ? 'is-active' : ''}"
              style="background-color: ${c.hex};"
              data-color-idx="${idx}"
              aria-label="${c.name}"
              aria-pressed="${idx === 0}"></button>
          `).join('') : ''}
        </div>
      </div>
    `;

    // Link to PDP
    $$('.product-img-link, .product-title a', card).forEach((a) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo('pdp', { productId: product.id, colorIndex: activeColorIdx });
      });
    });

    // Swatch switching on card
    $$('.card-swatch-btn', card).forEach((btn) => {
      btn.addEventListener('click', () => {
        activeColorIdx = Number(btn.dataset.colorIdx);
        const color = product.colors[activeColorIdx];
        $('.product-img-primary', card).src = color.images[0];
        $('.product-img-secondary', card).src = color.images[1] || color.images[0];
        $('.quick-color-label', card).textContent = color.name;
        $$('.card-swatch-btn', card).forEach((s, i) => {
          s.classList.toggle('is-active', i === activeColorIdx);
          s.setAttribute('aria-pressed', String(i === activeColorIdx));
        });
      });
    });

    // Quick add size buttons
    $$('.quick-size-btn', card).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const size = btn.dataset.size;
        const colorName = product.colors[activeColorIdx].name;
        addToCart(product.id, colorName, size, 1);
      });
    });

    return card;
  }

  /* -------------------- View 1: Homepage -------------------- */
  function renderHomeArrivals() {
    const grid = $('#homeNewArrivalsGrid');
    grid.innerHTML = '';
    const arrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 4);
    arrivals.forEach((p) => grid.appendChild(createProductCard(p)));
  }

  function initCarouselControls() {
    const track = $('#categoriesTrack');
    const prev = $('#catPrevBtn');
    const next = $('#catNextBtn');
    if (!track || !prev || !next) return;

    const scrollStep = () => Math.max(260, track.clientWidth * 0.65);
    prev.addEventListener('click', () => track.scrollBy({ left: -scrollStep(), behavior: 'smooth' }));
    next.addEventListener('click', () => track.scrollBy({ left: scrollStep(), behavior: 'smooth' }));
  }

  /* -------------------- View 2: Product Listing Page (PLP) -------------------- */
  function getFilteredProducts() {
    const { category, sizes, colors, fits, price, sort } = state.plp;

    let list = PRODUCTS.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (sizes.size > 0 && !p.sizes.some((s) => sizes.has(s))) return false;
      if (colors.size > 0 && !p.colors.some((c) => colors.has(c.name))) return false;
      if (fits.size > 0 && !fits.has(p.fit)) return false;

      if (price === 'under-250' && p.price >= 250) return false;
      if (price === '250-400' && (p.price < 250 || p.price > 400)) return false;
      if (price === 'over-400' && p.price <= 400) return false;

      return true;
    });

    list = [...list];
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sort === 'newest') list.sort((a, b) => Number(b.isNew) - Number(a.isNew) || a.featuredOrder - b.featuredOrder);
    else list.sort((a, b) => a.featuredOrder - b.featuredOrder);

    return list;
  }

  function syncPlpFilterControls() {
    $$('[data-filter-cat]').forEach((btn) => {
      btn.classList.toggle('is-selected', btn.dataset.filterCat === state.plp.category);
    });
    $$('[data-filter-size]').forEach((btn) => {
      btn.classList.toggle('is-selected', state.plp.sizes.has(btn.dataset.filterSize));
    });
    $$('[data-filter-color]').forEach((btn) => {
      btn.classList.toggle('is-selected', state.plp.colors.has(btn.dataset.filterColor));
    });
    $$('.fit-checkbox').forEach((cb) => {
      cb.checked = state.plp.fits.has(cb.value);
    });
    $$('[data-filter-price]').forEach((btn) => {
      btn.classList.toggle('is-selected', btn.dataset.filterPrice === state.plp.price);
    });
    $('#plpSortSelect').value = state.plp.sort;
  }

  function renderPlp() {
    const titles = {
      all: 'All Pieces',
      women: 'Womenswear',
      men: 'Menswear',
      accessories: 'Leather & Accessories'
    };

    const heading = titles[state.plp.category] || 'All Pieces';
    $('#plpHeading').textContent = heading;
    $('#plpBreadcrumbCurrent').textContent = heading;

    const results = getFilteredProducts();
    $('#plpCount').textContent = `${results.length} ${results.length === 1 ? 'piece' : 'pieces'}`;

    const activeCount =
      (state.plp.category !== 'all' ? 1 : 0) +
      state.plp.sizes.size +
      state.plp.colors.size +
      state.plp.fits.size +
      (state.plp.price !== 'all' ? 1 : 0);

    $('#activeFilterCountLabel').textContent =
      activeCount === 0 ? 'No active filters' : `${activeCount} active ${activeCount === 1 ? 'filter' : 'filters'}`;
    $('#clearFiltersBtn').hidden = activeCount === 0;
    $('#mobileFilterDot').hidden = activeCount === 0;

    const grid = $('#plpGrid');
    const empty = $('#plpEmptyState');
    grid.innerHTML = '';

    if (results.length === 0) {
      empty.hidden = false;
    } else {
      empty.hidden = true;
      results.forEach((p) => grid.appendChild(createProductCard(p)));
    }
  }

  function resetAllFilters() {
    state.plp.category = 'all';
    state.plp.sizes.clear();
    state.plp.colors.clear();
    state.plp.fits.clear();
    state.plp.price = 'all';
    syncPlpFilterControls();
    renderPlp();
  }

  function initPlpFilters() {
    $$('[data-filter-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.plp.category = btn.dataset.filterCat;
        syncPlpFilterControls();
        renderPlp();
      });
    });

    $$('[data-filter-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.filterSize;
        if (state.plp.sizes.has(val)) state.plp.sizes.delete(val);
        else state.plp.sizes.add(val);
        syncPlpFilterControls();
        renderPlp();
      });
    });

    $$('[data-filter-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.filterColor;
        if (state.plp.colors.has(val)) state.plp.colors.delete(val);
        else state.plp.colors.add(val);
        syncPlpFilterControls();
        renderPlp();
      });
    });

    $$('.fit-checkbox').forEach((cb) => {
      cb.addEventListener('change', () => {
        if (cb.checked) state.plp.fits.add(cb.value);
        else state.plp.fits.delete(cb.value);
        renderPlp();
      });
    });

    $$('[data-filter-price]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.plp.price = btn.dataset.filterPrice;
        syncPlpFilterControls();
        renderPlp();
      });
    });

    $('#plpSortSelect').addEventListener('change', (e) => {
      state.plp.sort = e.target.value;
      renderPlp();
    });

    $('#clearFiltersBtn').addEventListener('click', resetAllFilters);
    $('#emptyResetBtn').addEventListener('click', resetAllFilters);

    // Mobile filter drawer controls
    const sidebar = $('#plpSidebar');
    const openBtn = $('#openMobileFilters');
    const closeBtn = $('#closeMobileFilters');
    const applyBtn = $('#applyMobileFilters');

    const closeDrawer = () => {
      sidebar.classList.remove('is-open');
      document.body.classList.remove('no-scroll');
    };

    openBtn.addEventListener('click', () => {
      sidebar.classList.add('is-open');
      document.body.classList.add('no-scroll');
    });
    closeBtn.addEventListener('click', closeDrawer);
    applyBtn.addEventListener('click', closeDrawer);
  }

  /* -------------------- View 3: Product Detail Page (PDP) -------------------- */
  function renderPdp() {
    const product = PRODUCTS.find((p) => p.id === state.pdp.productId) || PRODUCTS[0];
    const color = product.colors[state.pdp.colorIndex] || product.colors[0];
    const galleryImages = color.images;
    const activeSrc = galleryImages[state.pdp.imageIndex] || galleryImages[0];

    const catLabel = product.category.charAt(0).toUpperCase() + product.category.slice(1);
    const catLink = $('#pdpBreadcrumbCat');
    catLink.textContent = catLabel;
    catLink.dataset.cat = product.category;
    catLink.href = `#shop/${product.category}`;
    $('#pdpBreadcrumbName').textContent = product.title;

    $('#pdpFitTag').textContent = `${product.fit} Fit`;
    $('#pdpFabricShort').textContent = product.fabricShort;
    $('#pdpTitle').textContent = product.title;
    $('#pdpPrice').textContent = formatMoney(product.price);
    $('#pdpDescription').textContent = product.description;
    $('#pdpModelNote').textContent = product.modelNote;
    $('#pdpFabricDetail').textContent = product.fabricDetail;
    $('#pdpCareDetail').textContent = product.careDetail;

    // Gallery Main & Thumbnails
    const mainImg = $('#pdpMainImg');
    mainImg.src = activeSrc;
    mainImg.alt = `${product.title} in ${color.name}`;

    const zoomContainer = $('#pdpZoomContainer');
    zoomContainer.classList.toggle('is-zoomed', state.pdp.isZoomed);
    $('#pdpZoomHint').textContent = state.pdp.isZoomed ? 'Click to reset zoom' : 'Click to zoom';

    const thumbsWrap = $('#pdpThumbnails');
    thumbsWrap.innerHTML = '';
    galleryImages.forEach((src, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `pdp-thumb-btn ${idx === state.pdp.imageIndex ? 'is-active' : ''}`;
      btn.setAttribute('aria-label', `View angle ${idx + 1}`);
      btn.innerHTML = `<img src="${src}" alt="${product.title} angle ${idx + 1}">`;
      btn.addEventListener('click', () => {
        state.pdp.imageIndex = idx;
        state.pdp.isZoomed = false;
        renderPdp();
      });
      thumbsWrap.appendChild(btn);
    });

    // Color Variants
    $('#pdpSelectedColorName').textContent = color.name;
    const colorWrap = $('#pdpColorSwatches');
    colorWrap.innerHTML = '';
    product.colors.forEach((c, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `pdp-color-btn ${idx === state.pdp.colorIndex ? 'is-active' : ''}`;
      btn.style.backgroundColor = c.hex;
      btn.setAttribute('aria-label', `Select color ${c.name}`);
      btn.setAttribute('aria-pressed', String(idx === state.pdp.colorIndex));
      btn.addEventListener('click', () => {
        state.pdp.colorIndex = idx;
        state.pdp.imageIndex = 0;
        state.pdp.isZoomed = false;
        renderPdp();
      });
      colorWrap.appendChild(btn);
    });

    // Size Selector
    if (!product.sizes.includes(state.pdp.selectedSize)) {
      state.pdp.selectedSize = product.sizes[0];
    }
    $('#pdpSelectedSizeLabel').textContent = state.pdp.selectedSize;
    const sizeGrid = $('#pdpSizeGrid');
    sizeGrid.innerHTML = '';
    product.sizes.forEach((sz) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `pdp-size-btn ${sz === state.pdp.selectedSize ? 'is-selected' : ''}`;
      btn.textContent = sz;
      btn.addEventListener('click', () => {
        state.pdp.selectedSize = sz;
        renderPdp();
      });
      sizeGrid.appendChild(btn);
    });

    // Related Products
    const relatedGrid = $('#pdpRelatedGrid');
    relatedGrid.innerHTML = '';
    PRODUCTS.filter((p) => p.id !== product.id)
      .slice(0, 4)
      .forEach((p) => relatedGrid.appendChild(createProductCard(p)));
  }

  function initPdpInteractions() {
    const zoomContainer = $('#pdpZoomContainer');
    const mainImg = $('#pdpMainImg');

    zoomContainer.addEventListener('click', (e) => {
      state.pdp.isZoomed = !state.pdp.isZoomed;
      zoomContainer.classList.toggle('is-zoomed', state.pdp.isZoomed);
      if (state.pdp.isZoomed) {
        updateZoomOrigin(e);
        $('#pdpZoomHint').textContent = 'Click to reset zoom';
      } else {
        mainImg.style.transformOrigin = 'center center';
        $('#pdpZoomHint').textContent = 'Click to zoom';
      }
    });

    zoomContainer.addEventListener('mousemove', (e) => {
      if (!state.pdp.isZoomed) return;
      updateZoomOrigin(e);
    });

    function updateZoomOrigin(e) {
      const rect = zoomContainer.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      mainImg.style.transformOrigin = `${x.toFixed(1)}% ${y.toFixed(1)}%`;
    }

    // Add to Bag
    $('#pdpAddToBagBtn').addEventListener('click', () => {
      const product = PRODUCTS.find((p) => p.id === state.pdp.productId) || PRODUCTS[0];
      const color = product.colors[state.pdp.colorIndex] || product.colors[0];
      addToCart(product.id, color.name, state.pdp.selectedSize, 1);
    });

    // Accordions
    $$('.accordion-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const expanded = trigger.getAttribute('aria-expanded') === 'true';
        const panelId = trigger.getAttribute('aria-controls');
        const panel = document.getElementById(panelId);
        trigger.setAttribute('aria-expanded', String(!expanded));
        panel.hidden = expanded;
      });
    });
  }

  /* -------------------- View 4: Slide-Out Cart Drawer -------------------- */
  function addToCart(productId, colorName, size, qty = 1) {
    const existing = state.cart.find(
      (item) => item.productId === productId && item.colorName === colorName && item.size === size
    );
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ productId, colorName, size, qty });
    }
    saveCart();
    renderCart();
    openCartDrawer();
    const product = PRODUCTS.find((p) => p.id === productId);
    showToast(`Added ${product ? product.title : 'item'} (${size}) to bag`);
  }

  function updateCartQty(index, delta) {
    const item = state.cart[index];
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.cart.splice(index, 1);
    }
    saveCart();
    renderCart();
  }

  function removeCartItem(index) {
    state.cart.splice(index, 1);
    saveCart();
    renderCart();
  }

  function renderCart() {
    const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const headerCount = $('#headerBagCount');
    headerCount.textContent = String(totalCount);
    headerCount.classList.toggle('has-items', totalCount > 0);
    $('#cartDrawerCount').textContent = String(totalCount);

    const container = $('#cartItemsContainer');
    const emptyState = $('#cartEmptyState');
    const footer = $('#cartDrawerFooter');

    container.innerHTML = '';

    if (state.cart.length === 0) {
      emptyState.hidden = false;
      footer.hidden = true;
      updateShippingBar(0);
      return;
    }

    emptyState.hidden = true;
    footer.hidden = false;

    let subtotal = 0;

    state.cart.forEach((item, index) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return;
      const colorObj = product.colors.find((c) => c.name === item.colorName) || product.colors[0];
      const lineTotal = product.price * item.qty;
      subtotal += lineTotal;

      const row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML = `
        <img src="${colorObj.images[0]}" alt="${product.title}" class="cart-item-thumb">
        <div class="cart-item-body">
          <div class="cart-item-head">
            <div>
              <h3 class="cart-item-title">${product.title}</h3>
              <p class="cart-item-variant">${item.colorName} · Size ${item.size}</p>
            </div>
            <span class="cart-item-price">${formatMoneyExact(lineTotal)}</span>
          </div>
          <div class="cart-item-controls">
            <div class="qty-stepper" aria-label="Quantity selector">
              <button type="button" class="qty-btn qty-dec" aria-label="Decrease quantity">−</button>
              <span class="qty-value">${item.qty}</span>
              <button type="button" class="qty-btn qty-inc" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="remove-item-btn">Remove</button>
          </div>
        </div>
      `;

      $('.qty-dec', row).addEventListener('click', () => updateCartQty(index, -1));
      $('.qty-inc', row).addEventListener('click', () => updateCartQty(index, 1));
      $('.remove-item-btn', row).addEventListener('click', () => removeCartItem(index));
      container.appendChild(row);
    });

    // Calculate discount & shipping
    let discountAmount = 0;
    const discountRow = $('#cartDiscountRow');
    if (state.promoCode && PROMO_CODES[state.promoCode]) {
      discountAmount = subtotal * PROMO_CODES[state.promoCode].rate;
      discountRow.hidden = false;
      $('#cartPromoLabel').textContent = state.promoCode;
      $('#cartDiscountAmount').textContent = `-${formatMoneyExact(discountAmount)}`;
    } else {
      discountRow.hidden = true;
    }

    const afterDiscount = Math.max(0, subtotal - discountAmount);
    const qualifiesFreeShipping = afterDiscount >= FREE_SHIPPING_THRESHOLD;
    const shippingFee = qualifiesFreeShipping ? 0 : 18;

    $('#cartSubtotal').textContent = formatMoneyExact(subtotal);
    $('#cartShippingCost').textContent = qualifiesFreeShipping ? 'Complimentary' : '$18.00';
    $('#cartTotal').textContent = formatMoneyExact(afterDiscount + shippingFee);

    updateShippingBar(afterDiscount);
  }

  function updateShippingBar(currentAmount) {
    const pct = Math.min(100, (currentAmount / FREE_SHIPPING_THRESHOLD) * 100);
    $('#shippingProgressFill').style.width = `${pct}%`;
    $('#shippingProgressBar').setAttribute('aria-valuenow', String(Math.round(currentAmount)));

    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - currentAmount);
    const textEl = $('#shippingProgressText');
    if (currentAmount === 0) {
      textEl.textContent = `Complimentary express shipping on orders over ${formatMoney(FREE_SHIPPING_THRESHOLD)}.`;
    } else if (remaining > 0) {
      textEl.textContent = `Add ${formatMoneyExact(remaining)} more for complimentary express shipping.`;
    } else {
      textEl.textContent = 'You have unlocked complimentary express shipping.';
    }
  }

  function openCartDrawer() {
    $('#cartBackdrop').hidden = false;
    $('#cartDrawer').hidden = false;
    document.body.classList.add('no-scroll');
    $('#closeCartBtn').focus();
  }

  function closeCartDrawer() {
    $('#cartBackdrop').hidden = true;
    $('#cartDrawer').hidden = true;
    document.body.classList.remove('no-scroll');
  }

  function initCartDrawer() {
    $('#openCartBtn').addEventListener('click', openCartDrawer);
    $('#closeCartBtn').addEventListener('click', closeCartDrawer);
    $('#cartBackdrop').addEventListener('click', closeCartDrawer);
    $('#cartExploreBtn').addEventListener('click', () => {
      closeCartDrawer();
      navigateTo('plp', { cat: 'all' });
    });

    $('#promoForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const code = $('#promoInput').value.trim().toUpperCase();
      const feedback = $('#promoFeedback');
      if (!code) return;

      if (PROMO_CODES[code]) {
        state.promoCode = code;
        feedback.textContent = `Applied ${code} — ${PROMO_CODES[code].label}.`;
        renderCart();
      } else {
        feedback.textContent = 'Code not recognized. Try OREN15 for 15% off.';
      }
    });

    $('#expressCheckoutBtn').addEventListener('click', () => {
      $('#checkoutFeedback').textContent = 'Express checkout session ready — redirect paused in prototype preview.';
      showToast('Express checkout initialized');
    });
  }

  /* -------------------- Modals, Search & Mobile Nav -------------------- */
  function initOverlays() {
    // Mobile Nav
    const openMobile = () => {
      $('#mobileNavBackdrop').hidden = false;
      $('#mobileNavDrawer').hidden = false;
      document.body.classList.add('no-scroll');
    };
    const closeMobile = () => {
      $('#mobileNavBackdrop').hidden = true;
      $('#mobileNavDrawer').hidden = true;
      document.body.classList.remove('no-scroll');
    };

    $('#openMobileMenu').addEventListener('click', openMobile);
    $('#closeMobileMenu').addEventListener('click', closeMobile);
    $('#mobileNavBackdrop').addEventListener('click', closeMobile);

    // Search Overlay
    const openSearch = () => {
      $('#searchOverlay').hidden = false;
      renderSearchResults('');
      $('#searchInput').value = '';
      $('#searchInput').focus();
    };
    const closeSearch = () => {
      $('#searchOverlay').hidden = true;
    };

    $('#openSearchBtn').addEventListener('click', openSearch);
    $('#closeSearchBtn').addEventListener('click', closeSearch);
    $('#searchInput').addEventListener('input', (e) => renderSearchResults(e.target.value));

    function renderSearchResults(query) {
      const q = query.trim().toLowerCase();
      const matches = q
        ? PRODUCTS.filter(
            (p) =>
              p.title.toLowerCase().includes(q) ||
              p.category.toLowerCase().includes(q) ||
              p.fabricShort.toLowerCase().includes(q) ||
              p.colors.some((c) => c.name.toLowerCase().includes(q))
          )
        : PRODUCTS.slice(0, 4);

      const container = $('#searchResults');
      container.innerHTML = '';

      if (matches.length === 0) {
        container.innerHTML = '<p class="search-empty">No pieces found for that search.</p>';
        return;
      }

      matches.slice(0, 4).forEach((p) => {
        const hit = document.createElement('a');
        hit.href = `#product/${p.id}`;
        hit.className = 'search-hit';
        hit.innerHTML = `
          <img src="${p.colors[0].images[0]}" alt="${p.title}">
          <div>
            <div class="product-title">${p.title}</div>
            <div class="product-submeta">${formatMoney(p.price)} · ${p.category}</div>
          </div>
        `;
        hit.addEventListener('click', (e) => {
          e.preventDefault();
          closeSearch();
          navigateTo('pdp', { productId: p.id });
        });
        container.appendChild(hit);
      });
    }

    // Size Guide Modal
    const openSizeGuide = () => {
      renderSizeTable();
      $('#sizeGuideBackdrop').hidden = false;
      $('#sizeGuideModal').hidden = false;
      document.body.classList.add('no-scroll');
    };
    const closeSizeGuide = () => {
      $('#sizeGuideBackdrop').hidden = true;
      $('#sizeGuideModal').hidden = true;
      document.body.classList.remove('no-scroll');
    };

    $('#openSizeGuideBtn').addEventListener('click', openSizeGuide);
    $('#footerSizeGuideBtn').addEventListener('click', openSizeGuide);
    $('#closeSizeGuideBtn').addEventListener('click', closeSizeGuide);
    $('#sizeGuideBackdrop').addEventListener('click', closeSizeGuide);

    $$('.unit-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.sizeUnit = btn.dataset.unit;
        $$('.unit-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
        renderSizeTable();
      });
    });

    function renderSizeTable() {
      const rows = SIZE_GUIDE_DATA[state.sizeUnit];
      const tbody = $('#sizeGuideTableBody');
      tbody.innerHTML = rows
        .map(
          (r) => `
          <tr>
            <td><strong>${r.size}</strong></td>
            <td>${r.chest}</td>
            <td>${r.waist}</td>
            <td>${r.hip}</td>
            <td>${r.shoulder}</td>
          </tr>
        `
        )
        .join('');
    }

    // Newsletter Form
    $('#newsletterForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = $('#newsletterEmail').value.trim();
      if (!email) return;
      $('#newsletterStatus').textContent = `Confirmed — ${email} added to studio dispatches.`;
      $('#newsletterEmail').value = '';
    });

    // Global Escape Key
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      closeCartDrawer();
      closeMobile();
      closeSearch();
      closeSizeGuide();
      $('#plpSidebar').classList.remove('is-open');
    });
  }

  /* -------------------- Global Link Routing Delegation -------------------- */
  function initRouteDelegation() {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('[data-route]');
      if (!link) return;
      e.preventDefault();

      // Close mobile menu if open
      $('#mobileNavBackdrop').hidden = true;
      $('#mobileNavDrawer').hidden = true;
      document.body.classList.remove('no-scroll');

      const route = link.dataset.route;
      const cat = link.dataset.cat;
      const fit = link.dataset.filterFit;
      navigateTo(route, { cat, fit });
    });

    window.addEventListener('hashchange', syncFromHash);
  }

  /* -------------------- Bootstrap -------------------- */
  function init() {
    initRouteDelegation();
    initCarouselControls();
    initPlpFilters();
    initPdpInteractions();
    initCartDrawer();
    initOverlays();
    renderCart();
    syncFromHash();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
