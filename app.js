/* ==========================================================================
   VERRA — Clinical Botanicals | Storefront Application Logic
   ========================================================================== */

(() => {
  'use strict';

  const FREE_SHIPPING_THRESHOLD = 75;
  const ROUTINE_DISCOUNT_RATE = 0.15;

  const ANNOUNCEMENTS = [
    {
      text: 'Complimentary shipping on orders over $75.',
      linkText: 'Explore catalog',
      href: '#categories',
    },
    {
      text: 'Save 15% automatically when you build a 4-step routine.',
      linkText: 'Build your routine',
      href: '#routine-builder',
    },
    {
      text: 'New release: 0.5% Cold-Pressed Bakuchiol Cellular Renewal Serum.',
      linkText: 'View serums',
      href: '#cat-serums',
    },
  ];

  const CATEGORIES = [
    {
      id: 'cleansers',
      title: 'Cleansers',
      ar: 'الغسولات',
      description: 'pH-balanced gel, cream milk, micro-foam, and melting balm cleansers that lift SPF without stripping lipids.',
      vessel: 'pump',
      tint: '#E8ECE7',
    },
    {
      id: 'moisturizers',
      title: 'Moisturizers',
      ar: 'المرطبات',
      description: 'Weightless gel-creams, electrolyte water creams, and rich 5-ceramide barrier emulsions.',
      vessel: 'jar',
      tint: '#F1E8E2',
    },
    {
      id: 'serums',
      title: 'Serums',
      ar: 'السيرومات',
      description: 'Targeted treatment serums with transparent clinical active percentages and soothing botanical buffers.',
      vessel: 'dropper',
      tint: '#E6EBE5',
    },
    {
      id: 'toners',
      title: 'Toners & Essences',
      ar: 'التونر والإيسنس',
      description: 'Alcohol-free hydrating toners, gentle PHA resurfacing liquids, calming essences, and prep mists.',
      vessel: 'tall',
      tint: '#EAE6DF',
    },
    {
      id: 'treatments',
      title: 'Creams & Specialized Treatments',
      ar: 'الكريمات والعلاجات المخصصة',
      description: 'Peptide eye creams, night recovery balms, targeted spot pastes, and broad-spectrum mineral SPF.',
      vessel: 'tube',
      tint: '#EFEAE1',
    },
  ];

  const PRODUCTS = [
    // 1. Cleansers (الغسولات)
    {
      id: 'cl-amino-gel',
      name: 'Amino Cloud Gel Cleanser',
      category: 'cleansers',
      subType: 'Gel Cleanser',
      texture: 'Gel',
      skinTypes: ['Oily', 'Combination', 'Sensitive'],
      concerns: ['Acne & Blemishes', 'Sensitivity & Redness'],
      activePct: 'pH 5.3 · Amino Acids',
      benefit: 'Dissolves excess sebum and urban debris while preserving skin hydration.',
      usage: 'Massage 1 pump onto damp skin for 30 seconds, then rinse with lukewarm water.',
      price: 28,
      size: '150 ml / 5.0 fl oz',
      rating: 4.9,
      reviews: 312,
      vessel: 'pump',
      tint: '#DCE4DD',
      badge: 'Best Seller',
      badgeType: 'bestseller',
    },
    {
      id: 'cl-oat-milk',
      name: 'Oat Lipid Milk Cleanser',
      category: 'cleansers',
      subType: 'Cream / Milk Cleanser',
      texture: 'Cream',
      skinTypes: ['Dry', 'Sensitive'],
      concerns: ['Dryness & Dehydration', 'Sensitivity & Redness'],
      activePct: '5% Colloidal Oat',
      benefit: 'Cushioning non-foaming milk that calms tight, flaking, or sensitized skin.',
      usage: 'Apply gently to dry or damp skin and rinse clean or wipe with a warm cloth.',
      price: 30,
      size: '150 ml / 5.0 fl oz',
      rating: 4.8,
      reviews: 218,
      vessel: 'pump',
      tint: '#F0E6DF',
      badge: 'Fragrance-Free',
      badgeType: 'neutral',
    },
    {
      id: 'cl-micro-foam',
      name: 'Micro-Foam Pore Cleanser',
      category: 'cleansers',
      subType: 'Foaming Cleanser',
      texture: 'Foam',
      skinTypes: ['Oily', 'Combination'],
      concerns: ['Acne & Blemishes'],
      activePct: '0.5% Willow Bark',
      benefit: 'Dense cushion foam sweeps away congestion in the T-zone without squeaky dryness.',
      usage: 'Work into a soft lather with water and cleanse morning and evening.',
      price: 29,
      size: '150 ml / 5.0 fl oz',
      rating: 4.7,
      reviews: 164,
      vessel: 'pump',
      tint: '#D8E2DA',
      badge: 'Pore Care',
      badgeType: 'neutral',
    },
    {
      id: 'cl-camellia-balm',
      name: 'Camellia Melting Cleansing Balm',
      category: 'cleansers',
      subType: 'Oil / Balm Cleanser',
      texture: 'Oil',
      skinTypes: ['Dry', 'Combination', 'Sensitive', 'Oily'],
      concerns: ['Dryness & Dehydration', 'Hyperpigmentation', 'Anti-Aging'],
      activePct: 'Camellia + Squalane',
      benefit: 'Transforms from silky balm to milky emulsion to melt waterproof SPF in one rinse.',
      usage: 'Warm a pea-sized scoop between dry fingertips, massage over dry skin, and rinse.',
      price: 34,
      size: '100 ml / 3.4 fl oz',
      rating: 4.9,
      reviews: 279,
      vessel: 'jar',
      tint: '#EDE4DA',
      badge: 'First Step',
      badgeType: 'neutral',
    },

    // 2. Moisturizers (المرطبات)
    {
      id: 'mo-dew-gel',
      name: 'Botanical Dew Gel-Cream',
      category: 'moisturizers',
      subType: 'Lightweight Gel-Cream',
      texture: 'Gel',
      skinTypes: ['Oily', 'Combination'],
      concerns: ['Acne & Blemishes', 'Hyperpigmentation'],
      activePct: '2% Ectoin + Green Tea',
      benefit: 'Oil-free cooling gel-cream that hydrates deeply with a breathable satin finish.',
      usage: 'Smooth a dime-sized amount over serum morning and night.',
      price: 38,
      size: '50 ml / 1.7 fl oz',
      rating: 4.8,
      reviews: 245,
      vessel: 'jar',
      tint: '#DDE6DE',
      badge: 'Oil-Free',
      badgeType: 'neutral',
    },
    {
      id: 'mo-ceramide-rich',
      name: '5-Ceramide Lipid Rich Cream',
      category: 'moisturizers',
      subType: 'Rich Barrier Cream',
      texture: 'Cream',
      skinTypes: ['Dry', 'Sensitive'],
      concerns: ['Dryness & Dehydration', 'Sensitivity & Redness', 'Anti-Aging'],
      activePct: '3% Bio-Ceramide Complex',
      benefit: 'Restores depleted barrier lipids and seals moisture for 24-hour comfort.',
      usage: 'Press gently into skin as your final evening step or under morning SPF.',
      price: 46,
      size: '50 ml / 1.7 fl oz',
      rating: 4.9,
      reviews: 408,
      vessel: 'jar',
      tint: '#EFE3DC',
      badge: 'Best Seller',
      badgeType: 'bestseller',
    },
    {
      id: 'mo-water-cream',
      name: 'Electrolyte Cloud Water Cream',
      category: 'moisturizers',
      subType: 'Water Cream',
      texture: 'Gel',
      skinTypes: ['Oily', 'Combination', 'Sensitive'],
      concerns: ['Dryness & Dehydration', 'Acne & Blemishes'],
      activePct: 'PCA + Birch Sap',
      benefit: 'Weightless burst hydration that replenishes dehydrated, shine-prone skin.',
      usage: 'Apply morning and evening after mist or serum on slightly damp skin.',
      price: 36,
      size: '50 ml / 1.7 fl oz',
      rating: 4.7,
      reviews: 151,
      vessel: 'jar',
      tint: '#E2E9E5',
      badge: 'Featherlight',
      badgeType: 'neutral',
    },
    {
      id: 'mo-squalane-daily',
      name: 'Squalane Daily Balance Lotion',
      category: 'moisturizers',
      subType: 'Daily Hydrator',
      texture: 'Cream',
      skinTypes: ['Combination', 'Sensitive', 'Dry'],
      concerns: ['Sensitivity & Redness', 'Hyperpigmentation'],
      activePct: '5% Sugarcane Squalane',
      benefit: 'Everyday fluid hydrator that layers cleanly under mineral sunscreen and makeup.',
      usage: 'Dispense 1–2 pumps and press evenly across face and neck.',
      price: 35,
      size: '60 ml / 2.0 fl oz',
      rating: 4.8,
      reviews: 193,
      vessel: 'pump',
      tint: '#ECE7DF',
      badge: 'Daily Staple',
      badgeType: 'neutral',
    },

    // 3. Serums (السيرومات)
    {
      id: 'sr-vit-c',
      name: 'L-Ascorbic Radiance Serum',
      category: 'serums',
      subType: 'Vitamin C Serum',
      texture: 'Serum',
      skinTypes: ['Dry', 'Combination', 'Oily'],
      concerns: ['Hyperpigmentation', 'Anti-Aging'],
      activePct: '15% Vitamin C + Ferulic',
      benefit: 'Visibly fades post-blemish marks and sun spots while boosting morning luminosity.',
      usage: 'Apply 3–4 drops every morning on clean, dry skin before moisturizer and SPF.',
      price: 48,
      size: '30 ml / 1.0 fl oz',
      rating: 4.9,
      reviews: 367,
      vessel: 'dropper',
      tint: '#F1DFC8',
      badge: '15% Vitamin C',
      badgeType: 'active',
    },
    {
      id: 'sr-hyaluronic',
      name: 'Multi-Weight Hyaluronic Serum',
      category: 'serums',
      subType: 'Hyaluronic Acid Serum',
      texture: 'Serum',
      skinTypes: ['Dry', 'Sensitive', 'Combination', 'Oily'],
      concerns: ['Dryness & Dehydration', 'Sensitivity & Redness'],
      activePct: '2% Hyaluronic Acid + B5',
      benefit: 'Binds water across four molecular weights to plump fine dehydration lines fast.',
      usage: 'Pat 3 drops onto damp skin morning and night before locking in with cream.',
      price: 38,
      size: '30 ml / 1.0 fl oz',
      rating: 4.8,
      reviews: 294,
      vessel: 'dropper',
      tint: '#DEE7E5',
      badge: '2% Hyaluronic',
      badgeType: 'active',
    },
    {
      id: 'sr-niacinamide',
      name: 'Clarity Balance Serum',
      category: 'serums',
      subType: 'Niacinamide Serum',
      texture: 'Serum',
      skinTypes: ['Oily', 'Combination', 'Sensitive'],
      concerns: ['Acne & Blemishes', 'Hyperpigmentation'],
      activePct: '10% Niacinamide + 1% Zinc',
      benefit: 'Refines enlarged pores, softens redness, and balances midday shine.',
      usage: 'Smooth 3 drops across face morning and evening after toner.',
      price: 42,
      size: '30 ml / 1.0 fl oz',
      rating: 4.9,
      reviews: 512,
      vessel: 'dropper',
      tint: '#DAE4DC',
      badge: '10% Niacinamide',
      badgeType: 'active',
    },
    {
      id: 'sr-bakuchiol',
      name: 'Bakuchiol Cellular Renewal Serum',
      category: 'serums',
      subType: 'Retinol / Bakuchiol Serum',
      texture: 'Serum',
      skinTypes: ['Dry', 'Sensitive', 'Combination'],
      concerns: ['Anti-Aging', 'Hyperpigmentation'],
      activePct: '0.5% Bakuchiol + Peptides',
      benefit: 'Firms elasticity and smooths fine lines overnight without retinoid peeling.',
      usage: 'Use 3–4 drops nightly before moisturizer; safe for sensitive skin.',
      price: 52,
      size: '30 ml / 1.0 fl oz',
      rating: 4.9,
      reviews: 231,
      vessel: 'dropper',
      tint: '#EBDAD2',
      badge: '0.5% Bakuchiol',
      badgeType: 'active',
    },
    {
      id: 'sr-salicylic',
      name: 'BHA Clarifying Pore Serum',
      category: 'serums',
      subType: 'Salicylic Acid Serum',
      texture: 'Serum',
      skinTypes: ['Oily', 'Combination'],
      concerns: ['Acne & Blemishes'],
      activePct: '2% Salicylic Acid + Cica',
      benefit: 'Dissolves oil plugs inside pores to clear blackheads and prevent breakouts.',
      usage: 'Apply 2–3 drops at night 3–4 times weekly on congestion-prone areas.',
      price: 40,
      size: '30 ml / 1.0 fl oz',
      rating: 4.8,
      reviews: 286,
      vessel: 'dropper',
      tint: '#D7E2D9',
      badge: '2% Salicylic Acid',
      badgeType: 'active',
    },

    // 4. Toners & Essences (التونر والإيسنس)
    {
      id: 'tn-snow-mushroom',
      name: 'Snow Mushroom Hydrating Toner',
      category: 'toners',
      subType: 'Hydrating Toner',
      texture: 'Toner',
      skinTypes: ['Dry', 'Sensitive', 'Combination'],
      concerns: ['Dryness & Dehydration', 'Anti-Aging'],
      activePct: 'Tremella + Beta-Glucan',
      benefit: 'Silky micro-essence toner that floods parched skin with bounce before serums.',
      usage: 'Pour a few drops into palms and press gently onto cleansed skin.',
      price: 32,
      size: '150 ml / 5.0 fl oz',
      rating: 4.9,
      reviews: 204,
      vessel: 'tall',
      tint: '#E7E3DC',
      badge: 'Plumping Prep',
      badgeType: 'neutral',
    },
    {
      id: 'tn-pha-gentle',
      name: 'PHA 4% Gentle Resurfacing Toner',
      category: 'toners',
      subType: 'Gentle Exfoliating Toner',
      texture: 'Toner',
      skinTypes: ['Oily', 'Combination', 'Dry'],
      concerns: ['Hyperpigmentation', 'Acne & Blemishes'],
      activePct: '4% Gluconolactone (PHA)',
      benefit: 'Loosens dull surface cells without stinging, brightening uneven tone daily.',
      usage: 'Sweep over skin with a reusable pad in the evening after cleansing.',
      price: 34,
      size: '150 ml / 5.0 fl oz',
      rating: 4.8,
      reviews: 176,
      vessel: 'tall',
      tint: '#E5EAE4',
      badge: '4% PHA Acid',
      badgeType: 'active',
    },
    {
      id: 'tn-centella-essence',
      name: 'Centella 85% Soothing Essence',
      category: 'toners',
      subType: 'Calming Essence',
      texture: 'Toner',
      skinTypes: ['Sensitive', 'Oily', 'Dry', 'Combination'],
      concerns: ['Sensitivity & Redness', 'Acne & Blemishes'],
      activePct: '85% Centella + Panthenol',
      benefit: 'Visibly cools flushing and calms reactive skin immediately post-cleanse.',
      usage: 'Layer 1–2 times onto clean skin whenever redness or heat appears.',
      price: 36,
      size: '120 ml / 4.0 fl oz',
      rating: 4.9,
      reviews: 339,
      vessel: 'tall',
      tint: '#DCE4DD',
      badge: 'Best Seller',
      badgeType: 'bestseller',
    },
    {
      id: 'tn-mineral-mist',
      name: 'Thermal Mineral Prep Mist',
      category: 'toners',
      subType: 'Prep Mist',
      texture: 'Toner',
      skinTypes: ['Sensitive', 'Dry', 'Combination', 'Oily'],
      concerns: ['Dryness & Dehydration', 'Sensitivity & Redness'],
      activePct: 'Isotonic Zinc + Rosewater',
      benefit: 'Ultra-fine mist that preps damp skin for hyaluronic acid and refreshes midday.',
      usage: 'Mist evenly from 8 inches away before serums or over makeup.',
      price: 26,
      size: '100 ml / 3.4 fl oz',
      rating: 4.7,
      reviews: 142,
      vessel: 'tall',
      tint: '#F0E5E0',
      badge: 'Micro-Mist',
      badgeType: 'neutral',
    },

    // 5. Creams & Specialized Treatments (الكريمات والعلاجات المخصصة)
    {
      id: 'tr-eye-peptide',
      name: 'Peptide & Caffeine Bright Eye Cream',
      category: 'treatments',
      subType: 'Eye Cream',
      texture: 'Treatment',
      skinTypes: ['Dry', 'Sensitive', 'Combination', 'Oily'],
      concerns: ['Anti-Aging', 'Hyperpigmentation'],
      activePct: '3% Matrixyl + 1% Caffeine',
      benefit: 'Depuffs morning under-eyes and softens crow’s-feet without milia.',
      usage: 'Tap a rice-grain amount along the orbital bone morning and night.',
      price: 42,
      size: '15 ml / 0.5 fl oz',
      rating: 4.8,
      reviews: 229,
      vessel: 'tube',
      tint: '#ECE6DF',
      badge: 'Ophthalmologist Tested',
      badgeType: 'neutral',
    },
    {
      id: 'tr-night-recovery',
      name: 'Overnight Melatonin Recovery Cream',
      category: 'treatments',
      subType: 'Night Recovery Cream',
      texture: 'Cream',
      skinTypes: ['Dry', 'Combination', 'Sensitive'],
      concerns: ['Anti-Aging', 'Dryness & Dehydration'],
      activePct: 'Bio-Peptides + Shea Ester',
      benefit: 'Supports overnight cellular repair so fatigued skin wakes supple and rested.',
      usage: 'Smooth a generous layer over evening serum as your final night step.',
      price: 54,
      size: '50 ml / 1.7 fl oz',
      rating: 4.9,
      reviews: 264,
      vessel: 'jar',
      tint: '#E7DED6',
      badge: 'Night Care',
      badgeType: 'neutral',
    },
    {
      id: 'tr-barrier-balm',
      name: 'Madecassoside SOS Barrier Balm',
      category: 'treatments',
      subType: 'Barrier Repair Cream',
      texture: 'Treatment',
      skinTypes: ['Sensitive', 'Dry'],
      concerns: ['Sensitivity & Redness', 'Dryness & Dehydration'],
      activePct: '5% Panthenol + Madecassoside',
      benefit: 'Targeted rescue salve for over-exfoliated, chapped, or windburned skin.',
      usage: 'Apply as a soothing wrap on dry patches or compromised areas.',
      price: 38,
      size: '40 ml / 1.35 fl oz',
      rating: 4.9,
      reviews: 315,
      vessel: 'tube',
      tint: '#DFEAE2',
      badge: 'Barrier SOS',
      badgeType: 'neutral',
    },
    {
      id: 'tr-spot-paste',
      name: 'Azelaic & Sulfur Spot Treatment',
      category: 'treatments',
      subType: 'Spot Treatment',
      texture: 'Treatment',
      skinTypes: ['Oily', 'Combination'],
      concerns: ['Acne & Blemishes'],
      activePct: '10% Azelaic + 3% Sulfur',
      benefit: 'Calms angry overnight blemishes and reduces lingering post-spot redness.',
      usage: 'Dab directly onto clean blemishes before sleep; rinse in the morning.',
      price: 26,
      size: '20 ml / 0.67 fl oz',
      rating: 4.8,
      reviews: 189,
      vessel: 'tube',
      tint: '#EAE6DF',
      badge: 'Targeted SOS',
      badgeType: 'active',
    },
    {
      id: 'tr-mineral-spf',
      name: 'Mineral Veil Fluid SPF 50',
      category: 'treatments',
      subType: 'Daily Sunscreen / SPF Cream',
      texture: 'Treatment',
      skinTypes: ['Oily', 'Dry', 'Sensitive', 'Combination'],
      concerns: ['Hyperpigmentation', 'Anti-Aging', 'Sensitivity & Redness'],
      activePct: '20% Non-Nano Zinc Oxide',
      benefit: 'Zero-white-cast broad-spectrum UVA/UVB protection with a natural skin finish.',
      usage: 'Apply two finger-lengths generously as the final morning skincare step.',
      price: 39,
      size: '50 ml / 1.7 fl oz',
      rating: 4.9,
      reviews: 446,
      vessel: 'tube',
      tint: '#F0E6DC',
      badge: 'SPF 50 PA++++',
      badgeType: 'bestseller',
    },
  ];

  const CONCERN_ROUTINES = [
    {
      id: 'Acne & Blemishes',
      title: 'Acne & Blemishes Regimen',
      desc: 'Decongests pores with 2% BHA and 10% Niacinamide while keeping your moisture barrier calm.',
      steps: {
        cleanse: 'cl-amino-gel',
        treat: 'sr-salicylic',
        moisturize: 'mo-dew-gel',
        protect: 'tr-spot-paste',
      },
    },
    {
      id: 'Dryness & Dehydration',
      title: 'Dryness & Dehydration Regimen',
      desc: 'Floods skin with multi-weight hyaluronic humectants and seals hydration with 5 bio-ceramides.',
      steps: {
        cleanse: 'cl-oat-milk',
        treat: 'sr-hyaluronic',
        moisturize: 'mo-ceramide-rich',
        protect: 'tr-barrier-balm',
      },
    },
    {
      id: 'Hyperpigmentation',
      title: 'Hyperpigmentation & Glow Regimen',
      desc: 'Targets stubborn dark spots with 15% Vitamin C and protects clarity with daily SPF 50.',
      steps: {
        cleanse: 'cl-camellia-balm',
        treat: 'sr-vit-c',
        moisturize: 'mo-squalane-daily',
        protect: 'tr-mineral-spf',
      },
    },
    {
      id: 'Sensitivity & Redness',
      title: 'Sensitivity & Redness Regimen',
      desc: 'Fragrance-free colloidal oat, centella, and panthenol layers designed for reactive barriers.',
      steps: {
        cleanse: 'cl-oat-milk',
        treat: 'tn-centella-essence',
        moisturize: 'mo-ceramide-rich',
        protect: 'tr-mineral-spf',
      },
    },
    {
      id: 'Anti-Aging',
      title: 'Firmness & Anti-Aging Regimen',
      desc: 'Cold-pressed 0.5% bakuchiol and matrixyl peptides renew texture without retinoid irritation.',
      steps: {
        cleanse: 'cl-camellia-balm',
        treat: 'sr-bakuchiol',
        moisturize: 'tr-night-recovery',
        protect: 'tr-mineral-spf',
      },
    },
  ];

  const ROUTINE_STEP_META = [
    { key: 'cleanse', num: '01', phase: 'Cleanse', allowedCats: ['cleansers'] },
    { key: 'treat', num: '02', phase: 'Tone / Treat', allowedCats: ['serums', 'toners'] },
    { key: 'moisturize', num: '03', phase: 'Moisturize', allowedCats: ['moisturizers', 'treatments'] },
    { key: 'protect', num: '04', phase: 'Protect / Repair', allowedCats: ['treatments'] },
  ];

  // Application State
  function safeGetStorage(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch {
      return fallback;
    }
  }

  const state = {
    announcementIdx: 0,
    skinType: safeGetStorage('verra_skin_type', 'all'),
    activeCategory: 'all',
    texture: 'all',
    sort: 'featured',
    concern: CONCERN_ROUTINES[0].id,
    routineSelections: { ...CONCERN_ROUTINES[0].steps },
    cart: loadCart(),
  };

  function loadCart() {
    try {
      const saved = JSON.parse(localStorage.getItem('verra_cart') || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem('verra_cart', JSON.stringify(state.cart));
    } catch {
      // Ignore storage errors under restricted file:// contexts
    }
  }

  // DOM Elements
  const el = {
    announcementText: document.getElementById('announcementText'),
    announcePrev: document.getElementById('announcePrev'),
    announceNext: document.getElementById('announceNext'),
    heroArtwork: document.getElementById('heroArtwork'),
    heroSkinPills: document.getElementById('heroSkinPills'),
    heroSkinFeedback: document.getElementById('heroSkinFeedback'),
    heroQuickAddBtn: document.getElementById('heroQuickAddBtn'),
    toolbarSkinPills: document.getElementById('toolbarSkinPills'),
    textureFilterSelect: document.getElementById('textureFilterSelect'),
    sortSelect: document.getElementById('sortSelect'),
    resultsSummary: document.getElementById('resultsSummary'),
    categoryCardsRow: document.getElementById('categoryCardsRow'),
    showAllCategoriesBtn: document.getElementById('showAllCategoriesBtn'),
    catalogSections: document.getElementById('catalogSections'),
    concernTabs: document.getElementById('concernTabs'),
    routineStepsGrid: document.getElementById('routineStepsGrid'),
    routineSummaryTitle: document.getElementById('routineSummaryTitle'),
    routineSummaryDesc: document.getElementById('routineSummaryDesc'),
    routineRetailPrice: document.getElementById('routineRetailPrice'),
    routineSavings: document.getElementById('routineSavings'),
    routineFinalPrice: document.getElementById('routineFinalPrice'),
    addRoutineBtn: document.getElementById('addRoutineBtn'),
    headerCartCount: document.getElementById('headerCartCount'),
    drawerCartCount: document.getElementById('drawerCartCount'),
    cartDrawer: document.getElementById('cartDrawer'),
    openCartBtn: document.getElementById('openCartBtn'),
    closeCartBtn: document.getElementById('closeCartBtn'),
    cartItemsContainer: document.getElementById('cartItemsContainer'),
    shippingText: document.getElementById('shippingText'),
    shippingProgressFill: document.getElementById('shippingProgressFill'),
    shippingProgressBar: document.getElementById('shippingProgressBar'),
    cartShippingVal: document.getElementById('cartShippingVal'),
    cartSubtotalVal: document.getElementById('cartSubtotalVal'),
    checkoutBtn: document.getElementById('checkoutBtn'),
    uiBackdrop: document.getElementById('uiBackdrop'),
    mobileNavDrawer: document.getElementById('mobileNavDrawer'),
    openMobileMenu: document.getElementById('openMobileMenu'),
    closeMobileMenu: document.getElementById('closeMobileMenu'),
    productModal: document.getElementById('productModal'),
    closeProductModal: document.getElementById('closeProductModal'),
    modalMedia: document.getElementById('modalMedia'),
    modalTexture: document.getElementById('modalTexture'),
    modalRating: document.getElementById('modalRating'),
    modalProductTitle: document.getElementById('modalProductTitle'),
    modalDescription: document.getElementById('modalDescription'),
    modalActiveSpec: document.getElementById('modalActiveSpec'),
    modalUsage: document.getElementById('modalUsage'),
    modalTags: document.getElementById('modalTags'),
    modalPrice: document.getElementById('modalPrice'),
    modalSize: document.getElementById('modalSize'),
    modalAddBtn: document.getElementById('modalAddBtn'),
    accountModal: document.getElementById('accountModal'),
    openAccountBtn: document.getElementById('openAccountBtn'),
    closeAccountModal: document.getElementById('closeAccountModal'),
    doneAccountBtn: document.getElementById('doneAccountBtn'),
    accountSkinPills: document.getElementById('accountSkinPills'),
    accountProfileSummary: document.getElementById('accountProfileSummary'),
    desktopSearchInput: document.getElementById('desktopSearchInput'),
    desktopSearchClear: document.getElementById('desktopSearchClear'),
    desktopSearchDropdown: document.getElementById('desktopSearchDropdown'),
    mobileSearchInput: document.getElementById('mobileSearchInput'),
    mobileSearchClear: document.getElementById('mobileSearchClear'),
    mobileSearchDropdown: document.getElementById('mobileSearchDropdown'),
    newsletterForm: document.getElementById('newsletterForm'),
    toast: document.getElementById('toast'),
  };

  // ==========================================================================
  // Bespoke Studio Photography & Vector Packaging Renderer
  // ==========================================================================
  const VESSEL_PHOTOS = {
    pump: './assets/product-cleanser.jpg',
    dropper: './assets/product-serum.jpg',
    jar: './assets/product-moisturizer.jpg',
    tall: './assets/product-toner.jpg',
  };

  function renderVesselSvg(vessel, tint = '#E5EAE4', alt = 'VERRA clinical botanical skincare bottle') {
    if (VESSEL_PHOTOS[vessel]) {
      return `<img src="${VESSEL_PHOTOS[vessel]}" alt="${escapeHtml(alt)}" loading="lazy">`;
    }

    const commonDefs = `
      <defs>
        <linearGradient id="glass-${vessel}-${tint.replace('#', '')}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
          <stop offset="55%" stop-color="${tint}" stop-opacity="0.95"/>
          <stop offset="100%" stop-color="#D5CFC4" stop-opacity="0.9"/>
        </linearGradient>
      </defs>`;
    const gradUrl = `url(#glass-${vessel}-${tint.replace('#', '')})`;

    if (vessel === 'dropper') {
      return `
        <svg viewBox="0 0 140 140" fill="none" aria-hidden="true">
          ${commonDefs}
          <ellipse cx="70" cy="124" rx="28" ry="5" fill="#1E1D1B" fill-opacity="0.08"/>
          <rect x="46" y="48" width="48" height="72" rx="10" fill="${gradUrl}" stroke="#C8C0B4" stroke-width="1.2"/>
          <rect x="52" y="64" width="36" height="36" rx="3" fill="#FAF8F5" fill-opacity="0.88" stroke="#EAE6DF"/>
          <line x1="59" y1="76" x2="81" y2="76" stroke="#1E1D1B" stroke-width="1.2" stroke-opacity="0.55"/>
          <line x1="63" y1="83" x2="77" y2="83" stroke="#6E8473" stroke-width="1.2"/>
          <rect x="58" y="38" width="24" height="10" rx="2" fill="#EAE6DF" stroke="#BDB5A8"/>
          <path d="M64 38V24C64 20.686 66.686 18 70 18C73.314 18 76 20.686 76 24V38H64Z" fill="#1E1D1B"/>
          <path d="M104 98C104 98 111 107 111 112C111 115.866 107.866 119 104 119C100.134 119 97 115.866 97 112C97 107 104 98 104 98Z" fill="#6E8473" fill-opacity="0.45"/>
        </svg>`;
    }

    if (vessel === 'pump') {
      return `
        <svg viewBox="0 0 140 140" fill="none" aria-hidden="true">
          ${commonDefs}
          <ellipse cx="70" cy="124" rx="30" ry="5" fill="#1E1D1B" fill-opacity="0.08"/>
          <rect x="44" y="40" width="52" height="80" rx="12" fill="${gradUrl}" stroke="#C8C0B4" stroke-width="1.2"/>
          <rect x="51" y="58" width="38" height="44" rx="4" fill="#FAF8F5" fill-opacity="0.9" stroke="#EAE6DF"/>
          <line x1="59" y1="72" x2="81" y2="72" stroke="#1E1D1B" stroke-width="1.2" stroke-opacity="0.55"/>
          <line x1="62" y1="80" x2="78" y2="80" stroke="#6E8473" stroke-width="1.2"/>
          <rect x="61" y="28" width="18" height="12" rx="2" fill="#1E1D1B"/>
          <path d="M67 28V20H87C88.657 20 90 21.343 90 23V24H67V28Z" fill="#1E1D1B"/>
        </svg>`;
    }

    if (vessel === 'jar') {
      return `
        <svg viewBox="0 0 140 140" fill="none" aria-hidden="true">
          ${commonDefs}
          <ellipse cx="70" cy="122" rx="36" ry="6" fill="#1E1D1B" fill-opacity="0.08"/>
          <rect x="34" y="62" width="72" height="56" rx="14" fill="${gradUrl}" stroke="#C8C0B4" stroke-width="1.2"/>
          <rect x="38" y="48" width="64" height="14" rx="5" fill="#1E1D1B"/>
          <rect x="46" y="76" width="48" height="28" rx="4" fill="#FAF8F5" fill-opacity="0.9" stroke="#EAE6DF"/>
          <line x1="56" y1="87" x2="84" y2="87" stroke="#1E1D1B" stroke-width="1.2" stroke-opacity="0.55"/>
          <line x1="62" y1="94" x2="78" y2="94" stroke="#C89D8C" stroke-width="1.4"/>
        </svg>`;
    }

    if (vessel === 'tall') {
      return `
        <svg viewBox="0 0 140 140" fill="none" aria-hidden="true">
          ${commonDefs}
          <ellipse cx="70" cy="125" rx="26" ry="5" fill="#1E1D1B" fill-opacity="0.08"/>
          <rect x="48" y="34" width="44" height="88" rx="10" fill="${gradUrl}" stroke="#C8C0B4" stroke-width="1.2"/>
          <rect x="57" y="18" width="26" height="16" rx="4" fill="#1E1D1B"/>
          <rect x="54" y="54" width="32" height="48" rx="4" fill="#FAF8F5" fill-opacity="0.88" stroke="#EAE6DF"/>
          <line x1="60" y1="70" x2="80" y2="70" stroke="#1E1D1B" stroke-width="1.2" stroke-opacity="0.55"/>
          <line x1="63" y1="78" x2="77" y2="78" stroke="#6E8473" stroke-width="1.2"/>
        </svg>`;
    }

    // tube
    return `
      <svg viewBox="0 0 140 140" fill="none" aria-hidden="true">
        ${commonDefs}
        <ellipse cx="70" cy="124" rx="22" ry="4.5" fill="#1E1D1B" fill-opacity="0.08"/>
        <path d="M46 24H94L88 104H52L46 24Z" fill="${gradUrl}" stroke="#C8C0B4" stroke-width="1.2"/>
        <rect x="44" y="20" width="52" height="6" rx="2" fill="#EAE6DF" stroke="#BDB5A8"/>
        <rect x="61" y="104" width="18" height="16" rx="3" fill="#1E1D1B"/>
        <rect x="55" y="44" width="30" height="40" rx="3" fill="#FAF8F5" fill-opacity="0.9" stroke="#EAE6DF"/>
        <line x1="61" y1="58" x2="79" y2="58" stroke="#1E1D1B" stroke-width="1.2" stroke-opacity="0.55"/>
        <line x1="63" y1="66" x2="77" y2="66" stroke="#C89D8C" stroke-width="1.3"/>
      </svg>`;
  }

  function renderHeroComposition() {
    el.heroArtwork.innerHTML = `
      <img src="./assets/product-serum.jpg" alt="VERRA translucent frosted glass serum dropper bottle with luminous botanical serum droplet on travertine">`;
  }

  // ==========================================================================
  // Announcement Bar
  // ==========================================================================
  function renderAnnouncement() {
    const item = ANNOUNCEMENTS[state.announcementIdx];
    el.announcementText.innerHTML = `${item.text} <a href="${item.href}" class="announcement-link">${item.linkText}</a>`;
  }

  function stepAnnouncement(delta) {
    state.announcementIdx = (state.announcementIdx + delta + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length;
    renderAnnouncement();
  }

  // ==========================================================================
  // Skin Type Synchronization
  // ==========================================================================
  function setSkinType(skin) {
    state.skinType = skin;
    try {
      localStorage.setItem('verra_skin_type', skin);
    } catch {
      // Ignore storage errors under restricted file:// contexts
    }

    [el.heroSkinPills, el.toolbarSkinPills, el.accountSkinPills].forEach((group) => {
      if (!group) return;
      group.querySelectorAll('.pill-btn').forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.skin === skin);
      });
    });

    const matches = PRODUCTS.filter((p) => skin === 'all' || p.skinTypes.includes(skin));
    const label = skin === 'all' ? 'all 5 categories' : `<strong>${skin} skin</strong>`;
    el.heroSkinFeedback.innerHTML = `
      <span>Showing <strong>${matches.length} formulations</strong> tailored for ${label}.</span>
      <a href="#shop-all" class="text-link">Jump to matches</a>
    `;

    el.accountProfileSummary.textContent =
      skin === 'all'
        ? 'All Skin Types · Complimentary sample added automatically at checkout.'
        : `${skin} Skin · Catalog and recommendations prioritized for ${skin.toLowerCase()} skin.`;

    renderCatalog();
  }

  // ==========================================================================
  // Category Cards & Filterable 5-Section Product Catalog
  // ==========================================================================
  function renderCategoryCards() {
    el.categoryCardsRow.innerHTML = CATEGORIES.map((cat) => {
      const count = PRODUCTS.filter((p) => p.category === cat.id).length;
      const isActive = state.activeCategory === cat.id;
      return `
        <button type="button" class="category-nav-card ${isActive ? 'is-active' : ''}" data-category="${cat.id}" role="tab" aria-selected="${isActive}">
          <div class="cat-thumb">${renderVesselSvg(cat.vessel, cat.tint)}</div>
          <div>
            <div class="cat-name">${cat.title}</div>
            <div class="cat-ar">${cat.ar}</div>
          </div>
          <div class="cat-count">${count} formulations</div>
        </button>
      `;
    }).join('');

    el.showAllCategoriesBtn.textContent =
      state.activeCategory === 'all' ? 'Viewing All 5 Categories' : 'Show All 5 Categories';
  }

  function getFilteredProducts() {
    let list = PRODUCTS.filter((p) => {
      const matchSkin = state.skinType === 'all' || p.skinTypes.includes(state.skinType);
      const matchCat = state.activeCategory === 'all' || p.category === state.activeCategory;
      const matchTex = state.texture === 'all' || p.texture === state.texture;
      return matchSkin && matchCat && matchTex;
    });

    if (state.sort === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    } else if (state.sort === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (state.sort === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }

    return list;
  }

  function renderProductCard(product) {
    const badgeClass =
      product.badgeType === 'active'
        ? 'is-active-pct'
        : product.badgeType === 'bestseller'
        ? 'is-bestseller'
        : '';

    const tagsMarkup = product.skinTypes
      .map((s) => `<span class="skin-tag">${s}</span>`)
      .join('');

    return `
      <article class="product-card" data-product-id="${product.id}">
        <div class="product-media">
          <span class="product-badge ${badgeClass}">${product.badge}</span>
          <button type="button" class="quick-view-trigger" data-quick-view="${product.id}" aria-label="Quick view ${product.name}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
          ${renderVesselSvg(product.vessel, product.tint)}
        </div>
        <div class="product-body">
          <div class="product-meta-row">
            <span class="product-texture">${product.subType}</span>
            <span class="product-rating" aria-label="Rated ${product.rating} out of 5">
              &#9733; ${product.rating.toFixed(1)} (${product.reviews})
            </span>
          </div>
          <h3 class="product-title">${product.name}</h3>
          <p class="product-benefit">${product.benefit}</p>
          <div class="product-tags">${tagsMarkup}</div>
          <div class="product-footer">
            <div class="product-price-wrap">
              <span class="product-price">$${product.price.toFixed(2)}</span>
              <span class="product-size">${product.activePct}</span>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-add-cart="${product.id}">Add to bag</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderCatalog() {
    const filtered = getFilteredProducts();
    el.resultsSummary.textContent = `${filtered.length} formulation${filtered.length === 1 ? '' : 's'}`;

    const visibleCategories =
      state.activeCategory === 'all'
        ? CATEGORIES
        : CATEGORIES.filter((c) => c.id === state.activeCategory);

    if (filtered.length === 0) {
      el.catalogSections.innerHTML = `
        <div class="empty-catalog">
          <h3 class="category-section-title" style="justify-content: center; margin-bottom: 8px;">No formulations match those exact filters</h3>
          <p style="color: var(--text-secondary); margin-bottom: 18px;">Reset texture or skin-type filters to view all 22 clinical formulas.</p>
          <button type="button" class="btn btn-secondary" id="resetFiltersBtn">Reset all filters</button>
        </div>
      `;
      document.getElementById('resetFiltersBtn')?.addEventListener('click', () => {
        state.activeCategory = 'all';
        state.texture = 'all';
        state.sort = 'featured';
        el.textureFilterSelect.value = 'all';
        el.sortSelect.value = 'featured';
        renderCategoryCards();
        setSkinType('all');
      });
      return;
    }

    el.catalogSections.innerHTML = visibleCategories
      .map((cat) => {
        const items = filtered.filter((p) => p.category === cat.id);
        if (items.length === 0) return '';
        return `
          <section class="category-section-block" id="cat-${cat.id}" aria-labelledby="heading-${cat.id}">
            <div class="category-section-head">
              <div>
                <h3 class="category-section-title" id="heading-${cat.id}">
                  <span>${cat.title}</span>
                  <span class="category-section-ar">(${cat.ar})</span>
                </h3>
                <p class="category-section-desc">${cat.description}</p>
              </div>
              <span class="results-summary">${items.length} formula${items.length === 1 ? '' : 's'}</span>
            </div>
            <div class="product-grid">
              ${items.map(renderProductCard).join('')}
            </div>
          </section>
        `;
      })
      .join('');
  }

  // ==========================================================================
  // Skin Concern & 4-Step Routine Builder
  // ==========================================================================
  function renderConcernTabs() {
    el.concernTabs.innerHTML = CONCERN_ROUTINES.map((c) => {
      const active = c.id === state.concern;
      return `
        <button type="button" class="concern-pill ${active ? 'is-active' : ''}" data-concern="${c.id}" role="tab" aria-selected="${active}">
          ${c.id}
        </button>
      `;
    }).join('');
  }

  function renderRoutineBuilder() {
    const concernObj = CONCERN_ROUTINES.find((c) => c.id === state.concern) || CONCERN_ROUTINES[0];
    el.routineSummaryTitle.textContent = concernObj.title;
    el.routineSummaryDesc.textContent = concernObj.desc;

    let retailTotal = 0;

    el.routineStepsGrid.innerHTML = ROUTINE_STEP_META.map((step) => {
      const selectedId = state.routineSelections[step.key];
      const product = PRODUCTS.find((p) => p.id === selectedId) || PRODUCTS[0];
      retailTotal += product.price;

      const options = PRODUCTS.filter((p) => step.allowedCats.includes(p.category))
        .map(
          (opt) =>
            `<option value="${opt.id}" ${opt.id === product.id ? 'selected' : ''}>${opt.name} ($${opt.price})</option>`
        )
        .join('');

      return `
        <article class="routine-step-card">
          <div class="step-badge-row">
            <span class="step-num">Step ${step.num}</span>
            <span class="step-phase">${step.phase}</span>
          </div>
          <div class="step-visual">${renderVesselSvg(product.vessel, product.tint)}</div>
          <div>
            <h3 class="step-title">${product.name}</h3>
            <p class="step-benefit">${product.activePct} · ${product.benefit}</p>
          </div>
          <label class="sr-only" for="step-select-${step.key}">Swap product for ${step.phase}</label>
          <select id="step-select-${step.key}" class="step-select" data-step-key="${step.key}">
            ${options}
          </select>
          <div class="step-price-row">
            <span>${product.size}</span>
            <span>$${product.price.toFixed(2)}</span>
          </div>
        </article>
      `;
    }).join('');

    const savings = retailTotal * ROUTINE_DISCOUNT_RATE;
    const finalPrice = retailTotal - savings;
    el.routineRetailPrice.textContent = `$${retailTotal.toFixed(2)}`;
    el.routineSavings.textContent = `-$${savings.toFixed(2)}`;
    el.routineFinalPrice.textContent = `$${finalPrice.toFixed(2)}`;
  }

  // ==========================================================================
  // Live Instant Search
  // ==========================================================================
  function bindLiveSearch(inputEl, clearEl, dropdownEl) {
    if (!inputEl) return;

    function updateDropdown() {
      const q = inputEl.value.trim().toLowerCase();
      clearEl.classList.toggle('is-visible', q.length > 0);

      if (!q) {
        dropdownEl.classList.remove('is-open');
        dropdownEl.innerHTML = '';
        return;
      }

      const matches = PRODUCTS.filter((p) => {
        const haystack = `${p.name} ${p.subType} ${p.activePct} ${p.benefit} ${p.skinTypes.join(' ')} ${p.concerns.join(' ')}`.toLowerCase();
        return haystack.includes(q);
      }).slice(0, 6);

      if (matches.length === 0) {
        dropdownEl.innerHTML = `<div class="search-empty">No matching formulations for &ldquo;${escapeHtml(inputEl.value)}&rdquo;. Try &ldquo;niacinamide&rdquo;, &ldquo;dry&rdquo;, or &ldquo;SPF&rdquo;.</div>`;
      } else {
        dropdownEl.innerHTML = `
          <div class="search-dropdown-header">
            <span>Top matches (${matches.length})</span>
            <span>Click to inspect</span>
          </div>
          ${matches
            .map(
              (m) => `
            <button type="button" class="search-result-item" data-search-pick="${m.id}" role="option">
              <div class="search-result-thumb">${renderVesselSvg(m.vessel, m.tint)}</div>
              <div>
                <div class="search-result-name">${m.name}</div>
                <div class="search-result-meta">${m.activePct} · ${m.subType}</div>
              </div>
              <div class="search-result-price">$${m.price}</div>
            </button>`
            )
            .join('')}
        `;
      }

      dropdownEl.classList.add('is-open');
    }

    inputEl.addEventListener('input', updateDropdown);
    inputEl.addEventListener('focus', () => {
      if (inputEl.value.trim()) updateDropdown();
    });

    clearEl.addEventListener('click', () => {
      inputEl.value = '';
      updateDropdown();
      inputEl.focus();
    });

    dropdownEl.addEventListener('click', (e) => {
      const item = e.target.closest('[data-search-pick]');
      if (!item) return;
      dropdownEl.classList.remove('is-open');
      openProductModal(item.dataset.searchPick);
    });
  }

  // ==========================================================================
  // Cart Drawer & Free Shipping Progress
  // ==========================================================================
  function addToCart(productId, qty = 1, openDrawer = true) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const existing = state.cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ id: productId, qty });
    }

    saveCart();
    renderCart();
    showToast(`Added ${product.name} to your bag.`);
    if (openDrawer) openCartDrawer();
  }

  function updateCartQty(productId, delta) {
    const item = state.cart.find((i) => i.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.cart = state.cart.filter((i) => i.id !== productId);
    }
    saveCart();
    renderCart();
  }

  function removeCartItem(productId) {
    state.cart = state.cart.filter((i) => i.id !== productId);
    saveCart();
    renderCart();
  }

  function renderCart() {
    const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    el.headerCartCount.textContent = totalCount;
    el.drawerCartCount.textContent = totalCount;

    let subtotal = 0;

    if (state.cart.length === 0) {
      el.cartItemsContainer.innerHTML = `
        <div class="cart-empty">
          <p style="font-family: var(--font-serif); font-size: 24px; color: var(--text-primary); margin-bottom: 6px;">Your bag is currently empty.</p>
          <p style="font-size: 13.5px; margin-bottom: 18px;">Explore our best-selling cleansers, active serums, and barrier creams.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="cartExploreBtn">Browse Best Sellers</button>
        </div>
      `;
      document.getElementById('cartExploreBtn')?.addEventListener('click', () => {
        closeAllOverlays();
        document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      el.cartItemsContainer.innerHTML = state.cart
        .map((entry) => {
          const product = PRODUCTS.find((p) => p.id === entry.id);
          if (!product) return '';
          subtotal += product.price * entry.qty;
          return `
            <div class="cart-item">
              <div class="cart-item-img">${renderVesselSvg(product.vessel, product.tint)}</div>
              <div>
                <div class="cart-item-top">
                  <div class="cart-item-name">${product.name}</div>
                  <div style="font-weight: 600; font-size: 14px;">$${(product.price * entry.qty).toFixed(2)}</div>
                </div>
                <div class="cart-item-meta">${product.activePct} · ${product.size}</div>
                <div class="cart-item-bottom">
                  <div class="qty-control">
                    <button type="button" class="qty-btn" data-qty-dec="${product.id}" aria-label="Decrease quantity">&minus;</button>
                    <span class="qty-val">${entry.qty}</span>
                    <button type="button" class="qty-btn" data-qty-inc="${product.id}" aria-label="Increase quantity">+</button>
                  </div>
                  <button type="button" class="cart-remove" data-remove-cart="${product.id}">Remove</button>
                </div>
              </div>
            </div>
          `;
        })
        .join('');
    }

    // Free Shipping Progress Bar
    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
    el.shippingProgressFill.style.width = `${pct}%`;
    el.shippingProgressBar.setAttribute('aria-valuenow', String(Math.min(FREE_SHIPPING_THRESHOLD, Math.round(subtotal))));

    if (subtotal === 0) {
      el.shippingText.innerHTML = `Add <strong>$${FREE_SHIPPING_THRESHOLD.toFixed(2)}</strong> for complimentary shipping.`;
      el.cartShippingVal.textContent = '$0.00';
    } else if (remaining > 0) {
      el.shippingText.innerHTML = `Add <strong>$${remaining.toFixed(2)}</strong> more to unlock complimentary shipping.`;
      el.cartShippingVal.textContent = '$8.00';
    } else {
      el.shippingText.innerHTML = `<strong>Complimentary shipping unlocked</strong> on this order.`;
      el.cartShippingVal.textContent = 'Free';
    }

    el.cartSubtotalVal.textContent = `$${subtotal.toFixed(2)}`;
  }

  // ==========================================================================
  // Drawers, Modals & Accessibility Overlay Manager
  // ==========================================================================
  function closeAllOverlays() {
    el.uiBackdrop.classList.remove('is-open');
    el.cartDrawer.classList.remove('is-open');
    el.mobileNavDrawer.classList.remove('is-open');
    el.productModal.classList.remove('is-open');
    el.accountModal.classList.remove('is-open');

    el.cartDrawer.setAttribute('aria-hidden', 'true');
    el.mobileNavDrawer.setAttribute('aria-hidden', 'true');
    el.productModal.setAttribute('aria-hidden', 'true');
    el.accountModal.setAttribute('aria-hidden', 'true');
    el.openMobileMenu.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
  }

  function openCartDrawer() {
    closeAllOverlays();
    el.uiBackdrop.classList.add('is-open');
    el.cartDrawer.classList.add('is-open');
    el.cartDrawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function openMobileMenu() {
    closeAllOverlays();
    el.uiBackdrop.classList.add('is-open');
    el.mobileNavDrawer.classList.add('is-open');
    el.mobileNavDrawer.setAttribute('aria-hidden', 'false');
    el.openMobileMenu.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
  }

  function openProductModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    closeAllOverlays();
    el.modalMedia.innerHTML = renderVesselSvg(product.vessel, product.tint);
    el.modalTexture.textContent = `${product.subType} · ${product.texture}`;
    el.modalRating.textContent = `★ ${product.rating.toFixed(1)} (${product.reviews} reviews)`;
    el.modalProductTitle.textContent = product.name;
    el.modalDescription.textContent = product.benefit;
    el.modalActiveSpec.textContent = product.activePct;
    el.modalUsage.textContent = `How to use: ${product.usage}`;
    el.modalTags.innerHTML = product.skinTypes
      .map((s) => `<span class="skin-tag">Suited for ${s}</span>`)
      .join('');
    el.modalPrice.textContent = `$${product.price.toFixed(2)}`;
    el.modalSize.textContent = product.size;
    el.modalAddBtn.dataset.productId = product.id;

    el.uiBackdrop.classList.add('is-open');
    el.productModal.classList.add('is-open');
    el.productModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function openAccountModal() {
    closeAllOverlays();
    el.uiBackdrop.classList.add('is-open');
    el.accountModal.classList.add('is-open');
    el.accountModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  let toastTimer = null;
  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.remove('is-visible');
    }, 2800);
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (m) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[m]));
  }

  // ==========================================================================
  // Event Wiring
  // ==========================================================================
  function bindEvents() {
    el.announcePrev.addEventListener('click', () => stepAnnouncement(-1));
    el.announceNext.addEventListener('click', () => stepAnnouncement(1));

    // Hero & Toolbar & Account Skin Type selectors
    [el.heroSkinPills, el.toolbarSkinPills, el.accountSkinPills].forEach((group) => {
      group?.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-skin]');
        if (!btn) return;
        setSkinType(btn.dataset.skin);
      });
    });

    el.heroQuickAddBtn.addEventListener('click', () => addToCart('sr-niacinamide'));

    // Category cards selection
    el.categoryCardsRow.addEventListener('click', (e) => {
      const card = e.target.closest('[data-category]');
      if (!card) return;
      const cat = card.dataset.category;
      state.activeCategory = state.activeCategory === cat ? 'all' : cat;
      renderCategoryCards();
      renderCatalog();
    });

    el.showAllCategoriesBtn.addEventListener('click', () => {
      state.activeCategory = 'all';
      renderCategoryCards();
      renderCatalog();
    });

    el.textureFilterSelect.addEventListener('change', (e) => {
      state.texture = e.target.value;
      renderCatalog();
    });

    el.sortSelect.addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderCatalog();
    });

    // Catalog grid delegation (Quick view & Add to bag)
    el.catalogSections.addEventListener('click', (e) => {
      const addBtn = e.target.closest('[data-add-cart]');
      if (addBtn) {
        addToCart(addBtn.dataset.addCart);
        return;
      }
      const qvBtn = e.target.closest('[data-quick-view]');
      if (qvBtn) {
        openProductModal(qvBtn.dataset.quickView);
      }
    });

    // Concern tabs & Routine step swapping
    el.concernTabs.addEventListener('click', (e) => {
      const tab = e.target.closest('[data-concern]');
      if (!tab) return;
      state.concern = tab.dataset.concern;
      const found = CONCERN_ROUTINES.find((c) => c.id === state.concern);
      if (found) state.routineSelections = { ...found.steps };
      renderConcernTabs();
      renderRoutineBuilder();
    });

    el.routineStepsGrid.addEventListener('change', (e) => {
      const select = e.target.closest('[data-step-key]');
      if (!select) return;
      state.routineSelections[select.dataset.stepKey] = select.value;
      renderRoutineBuilder();
    });

    el.addRoutineBtn.addEventListener('click', () => {
      Object.values(state.routineSelections).forEach((pid) => addToCart(pid, 1, false));
      openCartDrawer();
      showToast('Complete 4-step routine added to your bag.');
    });

    // Cart Drawer interactions
    el.openCartBtn.addEventListener('click', openCartDrawer);
    el.closeCartBtn.addEventListener('click', closeAllOverlays);

    el.cartItemsContainer.addEventListener('click', (e) => {
      const inc = e.target.closest('[data-qty-inc]');
      if (inc) return updateCartQty(inc.dataset.qtyInc, 1);

      const dec = e.target.closest('[data-qty-dec]');
      if (dec) return updateCartQty(dec.dataset.qtyDec, -1);

      const rem = e.target.closest('[data-remove-cart]');
      if (rem) return removeCartItem(rem.dataset.removeCart);
    });

    el.checkoutBtn.addEventListener('click', () => {
      if (state.cart.length === 0) {
        showToast('Add a formulation to your bag before checking out.');
        return;
      }
      showToast('Checkout preview ready — your routine & complimentary sample are reserved.');
    });

    // Mobile Menu & Modals
    el.openMobileMenu.addEventListener('click', openMobileMenu);
    el.closeMobileMenu.addEventListener('click', closeAllOverlays);
    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', closeAllOverlays);
    });

    el.closeProductModal.addEventListener('click', closeAllOverlays);
    el.modalAddBtn.addEventListener('click', () => {
      const pid = el.modalAddBtn.dataset.productId;
      if (pid) addToCart(pid);
    });

    el.openAccountBtn.addEventListener('click', openAccountModal);
    el.closeAccountModal.addEventListener('click', closeAllOverlays);
    el.doneAccountBtn.addEventListener('click', closeAllOverlays);

    el.uiBackdrop.addEventListener('click', closeAllOverlays);

    // Close search dropdowns on outside click
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#desktopSearchWrap')) {
        el.desktopSearchDropdown.classList.remove('is-open');
      }
      if (!e.target.closest('#mobileSearchWrap')) {
        el.mobileSearchDropdown.classList.remove('is-open');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllOverlays();
        el.desktopSearchDropdown.classList.remove('is-open');
        el.mobileSearchDropdown.classList.remove('is-open');
      }
    });

    // Newsletter form
    el.newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('newsletterEmail').value.trim();
      if (!email) return;
      el.newsletterForm.reset();
      showToast('Subscribed to VERRA Clinical Journal.');
    });

    // Live Search
    bindLiveSearch(el.desktopSearchInput, el.desktopSearchClear, el.desktopSearchDropdown);
    bindLiveSearch(el.mobileSearchInput, el.mobileSearchClear, el.mobileSearchDropdown);
  }

  // ==========================================================================
  // Boot
  // ==========================================================================
  function init() {
    renderAnnouncement();
    renderHeroComposition();
    renderCategoryCards();
    setSkinType(state.skinType);
    renderConcernTabs();
    renderRoutineBuilder();
    renderCart();
    bindEvents();
  }

  init();
})();
