import type { Category, HomeBanner, Product } from '../types/store';

export const STORE_INFO = {
  name: 'Kavery Stores',
  tagline: 'Grocery, Agricultural & Everyday Store',
  address: 'Vangal (PO), near Checkpost, Manmangalam (TK), Karur (DT) - 639116',
  shortLocation: 'Vangal, Karur',
  whatsappNumber: '919876543210',
  whatsappDisplay: '+91 98765 43210',
  email: 'orders@kaverystores.in',
  mapQuery: 'Vangal, Manmangalam, Karur, Tamil Nadu 639116',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Vangal+Manmangalam+Karur+Tamil+Nadu+639116',
  mapEmbedUrl: 'https://maps.google.com/maps?q=Vangal%20Manmangalam%20Karur%20639116&t=&z=14&ie=UTF8&iwloc=&output=embed'
};

export const defaultCategories: Category[] = [
  {
    id: 'grains-millets-seeds',
    slug: 'grains-millets-seeds',
    name: 'Grains, millets & seeds',
    description: 'Maize (makka cholam), paddy (nel), sorghum (cholam), pearl millet (kambu), finger millet (kelvaragu) and seed varieties.',
    image: '/images/categories/cat-grains.jpg',
    accentColor: '#B45309',
    order: 1,
    active: true,
    featured: true
  },
  {
    id: 'rice-pulses-poha',
    slug: 'rice-pulses-poha',
    name: 'Rice, pulses & poha',
    description: 'Seeraga samba, basmati, karuppu kavuni, mappillai samba, urad dal and red/white aval.',
    image: '/images/categories/cat-rice.svg',
    accentColor: '#0F766E',
    order: 2,
    active: true,
    featured: true
  },
  {
    id: 'flours-staples',
    slug: 'flours-staples',
    name: 'Flours & staples',
    description: 'Maida, rava, salt, jaggery, appalam and related pantry items.',
    image: '/images/categories/cat-flours.svg',
    accentColor: '#D97706',
    order: 3,
    active: true,
    featured: true
  },
  {
    id: 'spices-masalas-condiments',
    slug: 'spices-masalas-condiments',
    name: 'Spices, masalas & condiments',
    description: 'Pepper, fenugreek, cardamom, dry chilli, idli powder, fish masala and pickles.',
    image: '/images/categories/cat-spices.svg',
    accentColor: '#B91C1C',
    order: 4,
    active: true,
    featured: true
  },
  {
    id: 'dry-fruits-grocery-essentials',
    slug: 'dry-fruits-grocery-essentials',
    name: 'Dry fruits & grocery essentials',
    description: 'Raisins, cashew and other listed grocery products.',
    image: '/images/categories/cat-dryfruits.jpg',
    accentColor: '#9333EA',
    order: 5,
    active: true,
    featured: true
  },
  {
    id: 'animal-feed-oil-cakes-bran',
    slug: 'animal-feed-oil-cakes-bran',
    name: 'Animal feed, oil cakes & bran',
    description: 'Groundnut cake, sesame cake, coconut cake, cottonseed cake, bran and feed mix products.',
    image: '/images/categories/cat-feed.jpg',
    accentColor: '#4D7C0F',
    order: 6,
    active: true,
    featured: true
  },
  {
    id: 'household-cleaning-pooja',
    slug: 'household-cleaning-pooja',
    name: 'Household, cleaning & pooja',
    description: 'Lysol, Harpic, incense sticks and other listed home essentials.',
    image: '/images/categories/cat-household.svg',
    accentColor: '#1D4ED8',
    order: 7,
    active: true,
    featured: true
  },
  {
    id: 'hardware-electrical',
    slug: 'hardware-electrical',
    name: 'Hardware & electrical (selected)',
    description: 'GI pipe/fittings, wire, nails, tape and pipe reel entries.',
    image: '/images/categories/cat-hardware.svg',
    accentColor: '#334155',
    order: 8,
    active: true,
    featured: true
  }
];

export const defaultBanners: HomeBanner[] = [
  {
    id: 'banner-1',
    placement: 'hero',
    theme: 'green',
    title: 'Fresh Groceries, Healthy Life!',
    subtitle: 'Order clean millets, heritage rice varieties, spices, cattle feed, household cleaners and more from Kavery Stores.',
    badge: 'Kavery Stores · Vangal Checkpost',
    image: '/images/hero-fresh-groceries.jpg',
    link: '/shop',
    ctaLabel: 'Browse All Categories',
    order: 1,
    active: true
  },
  {
    id: 'banner-2',
    placement: 'hero',
    theme: 'forest',
    title: 'Heritage Rice & Traditional Millets',
    subtitle: 'Seeraga Samba, Karuppu Kavuni, Mappillai Samba, Kambu & Kelvaragu packed in 500 g, 1 kg, 2 kg and 5 kg packs.',
    badge: 'Rice & Millets',
    image: '/images/hero-heritage-rice.jpg',
    link: '/shop?category=rice-pulses-poha',
    ctaLabel: 'Shop Rice & Pulses',
    order: 2,
    active: true
  }
];

export const defaultSpotlightBanners: HomeBanner[] = [
  {
    id: 'spotlight-1',
    placement: 'spotlight',
    theme: 'green',
    title: 'Heritage Rice & Pulses',
    subtitle: 'Seeraga Samba, Karuppu Kavuni & Urad Dal',
    badge: '',
    image: '/images/categories/cat-rice.svg',
    link: '/shop?category=rice-pulses-poha',
    ctaLabel: 'Shop Now',
    order: 1,
    active: true
  },
  {
    id: 'spotlight-2',
    placement: 'spotlight',
    theme: 'amber',
    title: 'Spices, Masalas & Staples',
    subtitle: 'Whole pepper, cardamom, chilli & jaggery',
    badge: '',
    image: '/images/categories/cat-spices.svg',
    link: '/shop?category=spices-masalas-condiments',
    ctaLabel: 'Shop Now',
    order: 2,
    active: true
  },
  {
    id: 'spotlight-3',
    placement: 'spotlight',
    theme: 'forest',
    title: 'Animal Feed & Oil Cakes',
    subtitle: 'Groundnut, sesame, coconut cake & bran',
    badge: '',
    image: '/images/categories/cat-feed.svg',
    link: '/shop?category=animal-feed-oil-cakes-bran',
    ctaLabel: 'Shop Now',
    order: 3,
    active: true
  }
];

export const defaultProducts: Product[] = [
  // 1. Grains, millets & seeds
  {
    id: 'ks-maize',
    name: 'Maize (Makka Cholam)',
    category: 'grains-millets-seeds',
    description: 'Sun-dried whole yellow maize (makka cholam) cleaned and packed for household and farm use.',
    unitNote: 'Cleaned whole grain',
    image: '/images/products/maize-makka-cholam.svg',
    variants: [
      { label: '500 g', price: 32, stock: 40 },
      { label: '1 kg', price: 60, stock: 55 },
      { label: '2 kg', price: 116, stock: 30 },
      { label: '5 kg', price: 280, stock: 18 }
    ],
    price: 32,
    published: true,
    featured: true,
    createdAt: '2026-11-18T08:00:00.000Z'
  },
  {
    id: 'ks-paddy',
    name: 'Paddy (Nel)',
    category: 'grains-millets-seeds',
    description: 'Selected clean paddy (nel) packed in standard weights for traditional milling and farm use.',
    unitNote: 'Whole paddy grain',
    image: '/images/products/sorghum-cholam.svg',
    variants: [
      { label: '1 kg', price: 48, stock: 45 },
      { label: '2 kg', price: 94, stock: 30 },
      { label: '5 kg', price: 230, stock: 20 }
    ],
    price: 48,
    published: true,
    featured: false,
    createdAt: '2026-11-18T08:02:00.000Z'
  },
  {
    id: 'ks-sorghum',
    name: 'Sorghum (Cholam)',
    category: 'grains-millets-seeds',
    description: 'Traditional white sorghum (cholam) grains cleaned for everyday dosa, roti and millet recipes.',
    unitNote: 'Cleaned millet grain',
    image: '/images/products/sorghum-cholam.svg',
    variants: [
      { label: '500 g', price: 36, stock: 32 },
      { label: '1 kg', price: 68, stock: 44 },
      { label: '2 kg', price: 132, stock: 20 },
      { label: '5 kg', price: 325, stock: 14 }
    ],
    price: 36,
    published: true,
    featured: false,
    createdAt: '2026-11-18T08:04:00.000Z'
  },
  {
    id: 'ks-kambu',
    name: 'Pearl Millet (Kambu)',
    category: 'grains-millets-seeds',
    description: 'Locally sourced pearl millet (kambu), stone-free and ready for traditional koozh, dosai or porridge.',
    unitNote: 'Farm sourced millet',
    image: '/images/products/pearl-millet-kambu.svg',
    variants: [
      { label: '500 g', price: 38, stock: 45 },
      { label: '1 kg', price: 72, stock: 60 },
      { label: '2 kg', price: 140, stock: 25 },
      { label: '5 kg', price: 340, stock: 12 }
    ],
    price: 38,
    published: true,
    featured: true,
    createdAt: '2026-11-18T08:06:00.000Z'
  },
  {
    id: 'ks-kelvaragu',
    name: 'Finger Millet (Kelvaragu)',
    category: 'grains-millets-seeds',
    description: 'Calcium-rich whole finger millet (kelvaragu / ragi) for kali, malt and everyday cooking.',
    unitNote: 'Whole ragi grain',
    image: '/images/products/finger-millet-kelvaragu.svg',
    variants: [
      { label: '500 g', price: 40, stock: 38 },
      { label: '1 kg', price: 76, stock: 50 },
      { label: '2 kg', price: 148, stock: 20 },
      { label: '5 kg', price: 360, stock: 12 }
    ],
    price: 40,
    published: true,
    featured: false,
    createdAt: '2026-11-18T08:08:00.000Z'
  },
  {
    id: 'ks-seed-varieties',
    name: 'Seed Varieties (Selected)',
    category: 'grains-millets-seeds',
    description: 'Selected agricultural and kitchen grain seed varieties stocked seasonally at Kavery Stores.',
    unitNote: 'Selected seed packs',
    image: '/images/categories/cat-grains.jpg',
    variants: [
      { label: '250 g', price: 45, stock: 25 },
      { label: '500 g', price: 85, stock: 20 },
      { label: '1 kg', price: 160, stock: 15 }
    ],
    price: 45,
    published: true,
    featured: false,
    createdAt: '2026-11-18T08:10:00.000Z'
  },

  // 2. Rice, pulses & poha
  {
    id: 'ks-seeraga-samba',
    name: 'Seeraga Samba Rice',
    category: 'rice-pulses-poha',
    description: 'Aromatic short-grain Seeraga Samba rice ideal for biriyani and festive South Indian meals.',
    unitNote: 'Aged aromatic rice',
    image: '/images/products/seeraga-samba.svg',
    variants: [
      { label: '1 kg', price: 128, stock: 60 },
      { label: '2 kg', price: 250, stock: 34 },
      { label: '5 kg', price: 610, stock: 22 }
    ],
    price: 128,
    published: true,
    featured: true,
    createdAt: '2026-11-18T08:12:00.000Z'
  },
  {
    id: 'ks-basmati',
    name: 'Basmati Rice',
    category: 'rice-pulses-poha',
    description: 'Long-grain aged basmati rice with fluffy non-sticky cooking texture.',
    unitNote: 'Aged long grain',
    image: '/images/products/basmati-rice.svg',
    variants: [
      { label: '1 kg', price: 135, stock: 42 },
      { label: '2 kg', price: 265, stock: 25 },
      { label: '5 kg', price: 645, stock: 12 }
    ],
    price: 135,
    published: true,
    featured: false,
    createdAt: '2026-11-18T08:14:00.000Z'
  },
  {
    id: 'ks-karuppu-kavuni',
    name: 'Karuppu Kavuni Rice',
    category: 'rice-pulses-poha',
    description: 'Traditional Tamil Nadu heritage black rice prized for rich fibre, antioxidants and natural nutrition.',
    unitNote: 'Heritage whole grain',
    image: '/images/products/karuppu-kavuni.svg',
    variants: [
      { label: '500 g', price: 92, stock: 30 },
      { label: '1 kg', price: 175, stock: 40 },
      { label: '2 kg', price: 342, stock: 16 }
    ],
    price: 92,
    published: true,
    featured: true,
    createdAt: '2026-11-18T08:16:00.000Z'
  },
  {
    id: 'ks-mappillai-samba',
    name: 'Mappillai Samba Rice',
    category: 'rice-pulses-poha',
    description: 'Nutritious red heritage Mappillai Samba rice known for stamina, iron and everyday wholesome meals.',
    unitNote: 'Heritage red rice',
    image: '/images/products/karuppu-kavuni.svg',
    variants: [
      { label: '500 g', price: 62, stock: 35 },
      { label: '1 kg', price: 118, stock: 45 },
      { label: '2 kg', price: 230, stock: 20 },
      { label: '5 kg', price: 560, stock: 12 }
    ],
    price: 62,
    published: true,
    featured: false,
    createdAt: '2026-11-18T08:18:00.000Z'
  },
  {
    id: 'ks-urad-dal',
    name: 'Urad Dal',
    category: 'rice-pulses-poha',
    description: 'High-yield whole urad dal for crisp dosai, soft idli batter and daily tempering.',
    unitNote: 'Sortex cleaned',
    image: '/images/products/urad-dal.svg',
    variants: [
      { label: '500 g', price: 78, stock: 50 },
      { label: '1 kg', price: 152, stock: 45 },
      { label: '2 kg', price: 298, stock: 20 }
    ],
    price: 78,
    published: true,
    featured: true,
    createdAt: '2026-11-18T08:20:00.000Z'
  },
  {
    id: 'ks-red-aval',
    name: 'Red Aval (Poha)',
    category: 'rice-pulses-poha',
    description: 'Freshly flattened red rice flakes (sigappu aval) for quick breakfasts, upma and snacks.',
    unitNote: 'Red rice flakes',
    image: '/images/products/red-white-aval.svg',
    variants: [
      { label: '250 g', price: 28, stock: 40 },
      { label: '500 g', price: 52, stock: 50 },
      { label: '1 kg', price: 98, stock: 28 }
    ],
    price: 28,
    published: true,
    featured: false,
    createdAt: '2026-11-18T08:22:00.000Z'
  },
  {
    id: 'ks-white-aval',
    name: 'White Aval (Poha)',
    category: 'rice-pulses-poha',
    description: 'Light and crisp white rice flakes (vellai aval) for tiffin and festive sweet aval.',
    unitNote: 'White rice flakes',
    image: '/images/products/red-white-aval.svg',
    variants: [
      { label: '250 g', price: 24, stock: 45 },
      { label: '500 g', price: 45, stock: 55 },
      { label: '1 kg', price: 86, stock: 30 }
    ],
    price: 24,
    published: true,
    featured: false,
    createdAt: '2026-11-18T08:24:00.000Z'
  },

  // 3. Flours & staples
  {
    id: 'ks-maida',
    name: 'Maida',
    category: 'flours-staples',
    description: 'Fine milled refined wheat flour (maida) packed hygienically for parotta, bakery and snacks.',
    unitNote: 'Fine flour',
    image: '/images/products/maida-rava.svg',
    variants: [
      { label: '500 g', price: 32, stock: 55 },
      { label: '1 kg', price: 60, stock: 48 },
      { label: '2 kg', price: 116, stock: 22 }
    ],
    price: 32,
    published: true,
    featured: false,
    createdAt: '2026-11-18T08:26:00.000Z'
  },
  {
    id: 'ks-rava',
    name: 'Rava (Sooji)',
    category: 'flours-staples',
    description: 'Clean granulated wheat rava for soft upma, kesari and crispy rava dosai.',
    unitNote: 'Granulated wheat',
    image: '/images/products/maida-rava.svg',
    variants: [
      { label: '500 g', price: 36, stock: 58 },
      { label: '1 kg', price: 68, stock: 50 },
      { label: '2 kg', price: 132, stock: 24 }
    ],
    price: 36,
    published: true,
    featured: false,
    createdAt: '2026-11-18T08:28:00.000Z'
  },
  {
    id: 'ks-salt',
    name: 'Cooking Salt',
    category: 'flours-staples',
    description: 'Everyday iodized table and crystal salt packed for daily kitchen cooking.',
    unitNote: 'Kitchen staple',
    image: '/images/products/appalam-salt.svg',
    variants: [
      { label: '500 g', price: 15, stock: 80 },
      { label: '1 kg', price: 26, stock: 95 }
    ],
    price: 15,
    published: true,
    featured: false,
    createdAt: '2026-11-18T08:30:00.000Z'
  },
  {
    id: 'ks-jaggery',
    name: 'Jaggery (Vellam)',
    category: 'flours-staples',
    description: 'Traditional unrefined cane jaggery blocks for payasam, pongal and daily kitchen staples.',
    unitNote: 'Natural cane sweetener',
    image: '/images/products/jaggery-vellam.svg',
    variants: [
      { label: '500 g', price: 44, stock: 45 },
      { label: '1 kg', price: 84, stock: 55 },
      { label: '2 kg', price: 162, stock: 18 }
    ],
    price: 44,
    published: true,
    featured: true,
    createdAt: '2026-11-18T08:32:00.000Z'
  },
  {
    id: 'ks-appalam',
    name: 'Appalam',
    category: 'flours-staples',
    description: 'Crispy ulundhu appalam packs prepared for everyday South Indian meals.',
    unitNote: 'Crispy pantry pack',
    image: '/images/products/appalam-salt.svg',
    variants: [
      { label: '100 g', price: 25, stock: 60 },
      { label: '250 g', price: 56, stock: 45 }
    ],
    price: 25,
    published: true,
    featured: false,
    createdAt: '2026-11-18T08:34:00.000Z'
  },

  // 4. Spices, masalas & condiments
  {
    id: 'ks-pepper',
    name: 'Black Pepper',
    category: 'spices-masalas-condiments',
    description: 'Aromatic whole black pepper (milagu) cleaned and packed in small and family packs.',
    unitNote: 'Whole spice',
    image: '/images/products/black-pepper.svg',
    variants: [
      { label: '50 g', price: 52, stock: 50 },
      { label: '100 g', price: 98, stock: 42 },
      { label: '250 g', price: 235, stock: 24 },
      { label: '500 g', price: 460, stock: 10 }
    ],
    price: 52,
    published: true,
    featured: true,
    createdAt: '2026-11-18T08:36:00.000Z'
  },
  {
    id: 'ks-fenugreek',
    name: 'Fenugreek (Vendhayam)',
    category: 'spices-masalas-condiments',
    description: 'Clean golden fenugreek seeds (vendhayam) for idli batter, kulambu and tempering.',
    unitNote: 'Whole spice seed',
    image: '/images/products/black-pepper.svg',
    variants: [
      { label: '100 g', price: 24, stock: 55 },
      { label: '250 g', price: 54, stock: 40 },
      { label: '500 g', price: 102, stock: 25 }
    ],
    price: 24,
    published: true,
    featured: false,
    createdAt: '2026-11-18T08:38:00.000Z'
  },
  {
    id: 'ks-cardamom',
    name: 'Cardamom (Elakkai)',
    category: 'spices-masalas-condiments',
    description: 'Fragrant whole green cardamom pods for tea, payasam, biriyani and sweets.',
    unitNote: 'Aromatic whole pods',
    image: '/images/products/dry-chilli-cardamom.svg',
    variants: [
      { label: '50 g', price: 145, stock: 35 },
      { label: '100 g', price: 280, stock: 28 },
      { label: '250 g', price: 685, stock: 12 }
    ],
    price: 145,
    published: true,
    featured: false,
    createdAt: '2026-11-18T08:40:00.000Z'
  },
  {
    id: 'ks-dry-chilli',
    name: 'Dry Chilli',
    category: 'spices-masalas-condiments',
    description: 'Sun-dried whole red chillies with rich colour and heat for daily tempering and masala grinding.',
    unitNote: 'Sun-dried whole pods',
    image: '/images/products/dry-chilli-cardamom.svg',
    variants: [
      { label: '100 g', price: 42, stock: 45 },
      { label: '250 g', price: 98, stock: 35 },
      { label: '500 g', price: 190, stock: 22 },
      { label: '1 kg', price: 370, stock: 14 }
    ],
    price: 42,
    published: true,
    featured: false,
    createdAt: '2026-11-18T08:42:00.000Z'
  },
  {
    id: 'ks-idli-powder',
    name: 'Idli Powder (Idli Milagai Podi)',
    category: 'spices-masalas-condiments',
    description: 'Freshly roasted and ground South Indian idli milagai podi with balanced spice and aroma.',
    unitNote: 'Traditional spice blend',
    image: '/images/products/idli-fish-masala.svg',
    variants: [
      { label: '50 g', price: 28, stock: 55 },
      { label: '100 g', price: 52, stock: 48 },
      { label: '250 g', price: 122, stock: 26 }
    ],
    price: 28,
    published: true,
    featured: false,
    createdAt: '2026-11-18T08:44:00.000Z'
  },
  {
    id: 'ks-fish-masala',
    name: 'Fish Masala',
    category: 'spices-masalas-condiments',
    description: 'Authentic spiced fish curry and fry masala blend prepared with roasted spices.',
    unitNote: 'Fresh spice blend',
    image: '/images/products/idli-fish-masala.svg',
    variants: [
      { label: '50 g', price: 32, stock: 50 },
      { label: '100 g', price: 60, stock: 40 },
      { label: '250 g', price: 145, stock: 20 }
    ],
    price: 32,
    published: true,
    featured: false,
    createdAt: '2026-11-18T08:46:00.000Z'
  },
  {
    id: 'ks-pickles',
    name: 'Pickles',
    category: 'spices-masalas-condiments',
    description: 'Traditional South Indian mango, lime and garlic pickles packed hygienically.',
    unitNote: 'Condiment pack',
    image: '/images/categories/cat-spices.svg',
    variants: [
      { label: '100 g', price: 38, stock: 42 },
      { label: '250 g', price: 88, stock: 30 },
      { label: '500 g', price: 168, stock: 16 }
    ],
    price: 38,
    published: true,
    featured: false,
    createdAt: '2026-11-18T08:48:00.000Z'
  },

  // 5. Dry fruits & grocery essentials
  {
    id: 'ks-raisins',
    name: 'Raisins (Dry Grapes)',
    category: 'dry-fruits-grocery-essentials',
    description: 'Sweet golden seedless raisins for payasam, kesari, baking and healthy snacking.',
    unitNote: 'Freshly packed',
    image: '/images/products/cashew-raisins.svg',
    variants: [
      { label: '50 g', price: 30, stock: 50 },
      { label: '100 g', price: 56, stock: 45 },
      { label: '250 g', price: 132, stock: 30 },
      { label: '500 g', price: 255, stock: 18 }
    ],
    price: 30,
    published: true,
    featured: false,
    createdAt: '2026-11-18T08:50:00.000Z'
  },
  {
    id: 'ks-cashew',
    name: 'Cashew Nuts',
    category: 'dry-fruits-grocery-essentials',
    description: 'Whole creamy cashew nuts packed cleanly for festive sweets, biriyani and daily snacking.',
    unitNote: 'Whole grade cashews',
    image: '/images/products/cashew-raisins.svg',
    variants: [
      { label: '50 g', price: 56, stock: 40 },
      { label: '100 g', price: 108, stock: 48 },
      { label: '250 g', price: 260, stock: 30 },
      { label: '500 g', price: 510, stock: 16 }
    ],
    price: 56,
    published: true,
    featured: true,
    createdAt: '2026-11-18T08:52:00.000Z'
  },

  // 6. Animal feed, oil cakes & bran
  {
    id: 'ks-groundnut-cake',
    name: 'Groundnut Cake (Kadalai Punnakku)',
    category: 'animal-feed-oil-cakes-bran',
    description: 'Pure expeller-pressed groundnut oil cake for dairy cattle and livestock nutrition.',
    unitNote: 'Cattle & farm feed',
    image: '/images/products/groundnut-cake.svg',
    variants: [
      { label: '1 kg', price: 58, stock: 80 },
      { label: '2 kg', price: 112, stock: 60 },
      { label: '5 kg', price: 275, stock: 40 }
    ],
    price: 58,
    published: true,
    featured: true,
    createdAt: '2026-11-18T08:54:00.000Z'
  },
  {
    id: 'ks-sesame-cake',
    name: 'Sesame Cake (Ellu Punnakku)',
    category: 'animal-feed-oil-cakes-bran',
    description: 'Nutrient-rich cold-pressed sesame oil cake for healthy livestock feeding.',
    unitNote: 'Natural oil cake',
    image: '/images/products/coconut-sesame-cake.svg',
    variants: [
      { label: '1 kg', price: 52, stock: 65 },
      { label: '2 kg', price: 100, stock: 45 },
      { label: '5 kg', price: 245, stock: 30 }
    ],
    price: 52,
    published: true,
    featured: false,
    createdAt: '2026-11-18T08:56:00.000Z'
  },
  {
    id: 'ks-coconut-cake',
    name: 'Coconut Cake (Thengai Punnakku)',
    category: 'animal-feed-oil-cakes-bran',
    description: 'Pure copra coconut oil cake packed for cattle and farm animal feed.',
    unitNote: 'Dairy feed cake',
    image: '/images/products/coconut-sesame-cake.svg',
    variants: [
      { label: '1 kg', price: 46, stock: 70 },
      { label: '2 kg', price: 90, stock: 50 },
      { label: '5 kg', price: 220, stock: 35 }
    ],
    price: 46,
    published: true,
    featured: false,
    createdAt: '2026-11-18T08:58:00.000Z'
  },
  {
    id: 'ks-cottonseed-cake',
    name: 'Cottonseed Cake',
    category: 'animal-feed-oil-cakes-bran',
    description: 'High-protein cottonseed oil cake supporting milk yield and cattle health.',
    unitNote: 'Livestock protein cake',
    image: '/images/products/groundnut-cake.svg',
    variants: [
      { label: '1 kg', price: 44, stock: 75 },
      { label: '2 kg', price: 86, stock: 55 },
      { label: '5 kg', price: 210, stock: 32 }
    ],
    price: 44,
    published: true,
    featured: false,
    createdAt: '2026-11-18T09:00:00.000Z'
  },
  {
    id: 'ks-bran',
    name: 'Wheat & Rice Bran (Thavidu)',
    category: 'animal-feed-oil-cakes-bran',
    description: 'Freshly milled grain bran (thavidu) for cattle, goats and poultry feed.',
    unitNote: 'Farm bran',
    image: '/images/categories/cat-feed.jpg',
    variants: [
      { label: '1 kg', price: 32, stock: 85 },
      { label: '2 kg', price: 62, stock: 60 },
      { label: '5 kg', price: 150, stock: 40 }
    ],
    price: 32,
    published: true,
    featured: false,
    createdAt: '2026-11-18T09:02:00.000Z'
  },
  {
    id: 'ks-feed-mix',
    name: 'Balanced Cattle Feed Mix',
    category: 'animal-feed-oil-cakes-bran',
    description: 'Ready-to-serve balanced cattle feed mix formulated from grains, bran and oil cakes.',
    unitNote: 'Prepared feed mix',
    image: '/images/categories/cat-feed.jpg',
    variants: [
      { label: '1 kg', price: 38, stock: 70 },
      { label: '2 kg', price: 74, stock: 50 },
      { label: '5 kg', price: 180, stock: 35 }
    ],
    price: 38,
    published: true,
    featured: false,
    createdAt: '2026-11-18T09:04:00.000Z'
  },

  // 7. Household, cleaning & pooja
  {
    id: 'ks-lysol',
    name: 'Lysol Surface Disinfectant',
    category: 'household-cleaning-pooja',
    description: 'Effective surface and floor disinfectant liquid for everyday home hygiene.',
    unitNote: 'Sealed bottle',
    image: '/images/products/lysol-harpic.svg',
    variants: [
      { label: '500 ml', price: 108, stock: 42 },
      { label: '1 L', price: 205, stock: 28 }
    ],
    price: 108,
    published: true,
    featured: false,
    createdAt: '2026-11-18T09:06:00.000Z'
  },
  {
    id: 'ks-harpic',
    name: 'Harpic Toilet Cleaner',
    category: 'household-cleaning-pooja',
    description: 'Deep-cleaning bathroom disinfectant liquid for daily household sanitation.',
    unitNote: 'Sealed bottle',
    image: '/images/products/lysol-harpic.svg',
    variants: [
      { label: '500 ml', price: 98, stock: 45 },
      { label: '1 L', price: 188, stock: 30 }
    ],
    price: 98,
    published: true,
    featured: false,
    createdAt: '2026-11-18T09:08:00.000Z'
  },
  {
    id: 'ks-incense-sticks',
    name: 'Incense Sticks & Pooja Essentials',
    category: 'household-cleaning-pooja',
    description: 'Fragrant agarbathi incense sticks, camphor and daily home pooja essentials.',
    unitNote: 'Daily pooja pack',
    image: '/images/products/incense-pooja.svg',
    variants: [
      { label: '1 Pack', price: 35, stock: 65 },
      { label: '250 g', price: 115, stock: 30 }
    ],
    price: 35,
    published: true,
    featured: false,
    createdAt: '2026-11-18T09:10:00.000Z'
  },

  // 8. Hardware & electrical (selected)
  {
    id: 'ks-gi-pipe-fittings',
    name: 'GI Pipe & Fittings',
    category: 'hardware-electrical',
    description: 'Selected galvanized iron pipe elbows, couplings and fittings for household & farm water lines.',
    unitNote: 'Selected stock item',
    image: '/images/products/gi-pipe-fittings.svg',
    variants: [
      { label: '1 Piece', price: 65, stock: 35 },
      { label: '1 Set', price: 240, stock: 16 }
    ],
    price: 65,
    published: true,
    featured: false,
    createdAt: '2026-11-18T09:12:00.000Z'
  },
  {
    id: 'ks-wire',
    name: 'Electrical Wire',
    category: 'hardware-electrical',
    description: 'Selected insulated copper household electrical wire lengths for basic repair and wiring.',
    unitNote: 'Selected electrical',
    image: '/images/products/wire-nails-tape.svg',
    variants: [
      { label: '10 m', price: 185, stock: 25 },
      { label: '1 Roll', price: 680, stock: 10 }
    ],
    price: 185,
    published: true,
    featured: false,
    createdAt: '2026-11-18T09:14:00.000Z'
  },
  {
    id: 'ks-nails',
    name: 'Iron Nails',
    category: 'hardware-electrical',
    description: 'Assorted heavy-duty iron wire nails packed by weight for carpentry and farm repairs.',
    unitNote: 'Hardware staple',
    image: '/images/products/wire-nails-tape.svg',
    variants: [
      { label: '250 g', price: 42, stock: 45 },
      { label: '500 g', price: 78, stock: 35 },
      { label: '1 kg', price: 150, stock: 24 }
    ],
    price: 42,
    published: true,
    featured: false,
    createdAt: '2026-11-18T09:16:00.000Z'
  },
  {
    id: 'ks-tape',
    name: 'Electrical Insulation Tape',
    category: 'hardware-electrical',
    description: 'Flame-retardant PVC electrical insulation tape roll for household and agricultural wiring.',
    unitNote: 'Single roll',
    image: '/images/products/wire-nails-tape.svg',
    variants: [
      { label: '1 Roll', price: 25, stock: 60 },
      { label: '1 Pack', price: 115, stock: 25 }
    ],
    price: 25,
    published: true,
    featured: false,
    createdAt: '2026-11-18T09:18:00.000Z'
  },
  {
    id: 'ks-pipe-reel',
    name: 'Pipe Reel',
    category: 'hardware-electrical',
    description: 'Durable water hose / pipe reel entry stocked for farm and household water supply.',
    unitNote: 'Selected stock entry',
    image: '/images/categories/cat-hardware.svg',
    variants: [
      { label: '1 Roll', price: 420, stock: 12 },
      { label: '1 Piece', price: 180, stock: 18 }
    ],
    price: 180,
    published: true,
    featured: false,
    createdAt: '2026-11-18T09:20:00.000Z'
  }
];
