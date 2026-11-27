export interface Category {
  slug: string;
  label: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  isBestSeller?: boolean;
  price: number;
  mrp?: number;
  discountPercent?: number;
  images: string[];
  ingredients: string;
  quantity: string;
  benefits: string;
}

export interface StoreConfig {
  name: string;
  tagline: string;
  phone: string;
  whatsappCountryCode: string;
  instagramUrl: string;
  logoUrl: string;
  bannerUrl: string;
  bannerHeadline: string;
  currency: string;
}

/**
 * Edit this single configuration object to customize the storefront
 * for your own brand, contact numbers, categories, and products.
 */
export const STORE_CONFIG: StoreConfig = {
  name: 'CH+ COSMO HEAVEN',
  tagline: '💵 COD Available 🚚📦 | 📍 Shipping all over India 🇮🇳',
  phone: '8452837817',
  whatsappCountryCode: '91',
  instagramUrl: 'https://instagram.com/cosmoheaven.official',
  logoUrl: '/images/logo.jpg',
  bannerUrl: '/images/banner.jpg',
  bannerHeadline: 'Real Results. Real Confidence.',
  currency: '₹',
};

export const CATEGORIES: Category[] = [
  { slug: 'best-sellers', label: 'Best Sellers✨' },
  { slug: 'new-launch', label: '🆕🎉New Launch' },
  { slug: 'facial-kits', label: '🧖🏻‍♀️✨Facial Kits' },
  { slug: 'special-combos', label: '🎁✨ Special Combos' },
  { slug: 'face-body-creams', label: '🌙✨ Face & Body Creams' },
  { slug: 'soaps', label: '🧼✨ Soaps' },
  { slug: 'face-washes', label: '🧴✨ Face Washes' },
  { slug: 'body-care', label: '🌸✨Body Care' },
  { slug: 'hair-care', label: '💇‍♀️✨ Hair Care' },
  { slug: 'bridal-range', label: '👰✨ Bridal Range' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'combo-1',
    slug: 'combo-1-daily-fairness-care-set-2',
    name: '⭐COMBO 1 – Daily Fairness Care Set ✅',
    categorySlug: 'special-combos',
    isBestSeller: true,
    price: 850,
    mrp: 1030,
    discountPercent: 17,
    images: ['/images/product-combo.jpg', '/images/product-night-cream.jpg'],
    ingredients:
      'Enriched with Saffron Extract, Vitamin E, Almond Oil, Shea Butter & Organic Botanicals.',
    quantity: '3-Piece Daily Routine Set (Day Cream + Night Cream + Scrub Soap)',
    benefits:
      'Complete AM-to-PM brightening routine that gently exfoliates, hydrates, and visibly evens skin tone ✨',
  },
  {
    id: 'bridal-night-cream',
    slug: 'bridal-night-cream',
    name: 'Bridal Night Cream ✅',
    categorySlug: 'bridal-range',
    isBestSeller: true,
    price: 700,
    images: ['/images/product-bridal.jpg', '/images/product-night-cream.jpg'],
    ingredients:
      'Infused with Kashmiri Saffron, Pearl Powder, Rosehip Oil, Niacinamide & Shea Butter.',
    quantity: '50gm',
    benefits:
      'Intensive pre-bridal overnight glow treatment that restores radiance, softens texture & fades stubborn marks 👰✨',
  },
  {
    id: 'fairness-night-cream',
    slug: 'fairness-night-cream',
    name: 'Fairness Night Cream ✅',
    categorySlug: 'face-body-creams',
    isBestSeller: true,
    price: 500,
    images: ['/images/product-night-cream.jpg', '/images/product-bridal.jpg'],
    ingredients:
      'Enriched with Vitamin E, Almond Oil & Shea Butter, plus other skin-loving essentials.',
    quantity: '25ml',
    benefits:
      'Fades dark spots, reduces dullness & pigmentation ✨ A complete solution to all skin concerns for overnight radiance 🌙✨',
  },
  {
    id: 'body-whitening-100',
    slug: 'body-whitening-cream-100gm',
    name: 'Body Whitening Cream 100gm ✅',
    categorySlug: 'face-body-creams',
    price: 1200,
    mrp: 1450,
    discountPercent: 17,
    images: ['/images/product-body-cream.jpg', '/images/product-night-cream.jpg'],
    ingredients:
      'Formulated with Kojic Acid Dipalmitate, Licorice Root Extract, Vitamin C & Cocoa Butter.',
    quantity: '100gm',
    benefits:
      'Brightens uneven body tone, elbows, knees & underarms while keeping skin deeply nourished 🌸',
  },
  {
    id: 'body-whitening-50',
    slug: 'body-whitening-cream-50gm',
    name: 'Body Whitening Cream 50gm ✅',
    categorySlug: 'face-body-creams',
    price: 800,
    images: ['/images/product-body-cream.jpg'],
    ingredients:
      'Formulated with Kojic Acid Dipalmitate, Licorice Root Extract, Vitamin C & Cocoa Butter.',
    quantity: '50gm',
    benefits:
      'Targets tan and hyperpigmentation across arms, neck & legs for visibly smoother skin ✨',
  },
  {
    id: 'body-whitening-150',
    slug: 'body-whitening-cream-150gm',
    name: 'Body Whitening Cream 150gm ✅',
    categorySlug: 'face-body-creams',
    price: 1650,
    mrp: 1950,
    discountPercent: 15,
    images: ['/images/product-body-cream.jpg'],
    ingredients:
      'Formulated with Kojic Acid Dipalmitate, Licorice Root Extract, Vitamin C & Cocoa Butter.',
    quantity: '150gm Value Pack',
    benefits:
      'Full-body luminosity value jar designed for consistent 60-day transformation ✨',
  },
  {
    id: 'fairness-day-cream',
    slug: 'fairness-day-cream',
    name: 'Fairness Day Cream ✅',
    categorySlug: 'face-body-creams',
    price: 300,
    images: ['/images/product-night-cream.jpg'],
    ingredients:
      'Lightweight Aloe Vera, Vitamin B3, Mulberry Extract & natural mineral UV shield.',
    quantity: '30gm',
    benefits:
      'Non-greasy matte daytime glow with hydration and daily sun-tan protection ☀️✨',
  },
  {
    id: 'lip-lightening-cream',
    slug: 'lip-lightening-cream',
    name: 'Lip Lightening Cream ✅',
    categorySlug: 'face-body-creams',
    price: 300,
    images: ['/images/product-bridal.jpg'],
    ingredients:
      'Beetroot Extract, Sweet Almond Oil, Rose Wax & Vitamin E.',
    quantity: '15gm',
    benefits:
      'Gently lightens dark pigmented lips and restores soft rosy hydration 💋✨',
  },
  {
    id: 'saffron-glow-facial-kit',
    slug: 'saffron-glow-facial-kit',
    name: 'Saffron & Gold Glow Facial Kit ✨',
    categorySlug: 'facial-kits',
    price: 950,
    mrp: 1150,
    discountPercent: 17,
    images: ['/images/product-combo.jpg'],
    ingredients:
      '5-Step Salon Kit with Kashmiri Saffron, 24K Gold Dust, Papaya Enzymes & Honey.',
    quantity: '250gm (5-Step Kit)',
    benefits:
      'Instant salon-like glass-skin radiance at home for parties and festive occasions 🧖🏻‍♀️✨',
  },
  {
    id: 'herbal-scrub-soap',
    slug: 'herbal-ubtan-scrub-soap',
    name: 'Herbal Ubtan Scrub Soap 🧼',
    categorySlug: 'soaps',
    price: 220,
    images: ['/images/product-combo.jpg'],
    ingredients:
      'Cold-pressed Coconut Oil, Besan, Turmeric, Sandalwood & Rose Petals.',
    quantity: '100gm',
    benefits:
      'Gently polishes away dead skin cells and tan without stripping natural moisture 🌿',
  },
  {
    id: 'vitamin-c-face-wash',
    slug: 'vitamin-c-radiance-face-wash',
    name: 'Vitamin C Radiance Face Wash 🧴',
    categorySlug: 'face-washes',
    price: 349,
    images: ['/images/product-body-cream.jpg'],
    ingredients:
      'Kakadu Plum Vitamin C, Hyaluronic Acid & Gentle Botanical Cleansers.',
    quantity: '100ml',
    benefits:
      'Deeply cleanses pores, controls excess oil, and leaves skin fresh and luminous ✨',
  },
  {
    id: 'rose-body-butter',
    slug: 'velvet-rose-body-care-butter',
    name: 'Velvet Rose Body Polishing Butter 🌸',
    categorySlug: 'body-care',
    price: 550,
    images: ['/images/product-bridal.jpg'],
    ingredients:
      'Damask Rose Oil, Whipped Shea Butter, Argan Oil & Vitamin E.',
    quantity: '150gm',
    benefits:
      '48-hour silky moisture barrier that softens dry patches with a subtle floral scent 🌸✨',
  },
  {
    id: 'bhringraj-hair-elixir',
    slug: 'bhringraj-rosemary-hair-elixir',
    name: 'Bhringraj & Rosemary Hair Elixir 💇‍♀️',
    categorySlug: 'hair-care',
    price: 499,
    mrp: 599,
    discountPercent: 17,
    images: ['/images/product-body-cream.jpg'],
    ingredients:
      'Cold-Infused Bhringraj, Rosemary Essential Oil, Black Seed & Coconut Milk.',
    quantity: '100ml',
    benefits:
      'Strengthens roots, reduces hair fall, and promotes thick glossy hair growth 🌿',
  },
  {
    id: 'glass-skin-serum-launch',
    slug: 'peptide-glass-skin-serum',
    name: '🆕 Peptide Glass-Skin Dew Serum ✨',
    categorySlug: 'new-launch',
    price: 649,
    mrp: 799,
    discountPercent: 19,
    images: ['/images/product-body-cream.jpg'],
    ingredients:
      'Multi-Peptide Complex, 5% Niacinamide, Rice Ferment & Centella Asiatica.',
    quantity: '30ml',
    benefits:
      'Newly launched lightweight serum for plump, bouncy, mirror-like skin glow 🎉✨',
  },
];

export function formatCurrency(amount: number): string {
  return `${STORE_CONFIG.currency}${amount.toLocaleString('en-IN')}`;
}

export function buildWhatsAppUrl(message: string): string {
  const digits = `${STORE_CONFIG.whatsappCountryCode}${STORE_CONFIG.phone}`.replace(
    /\D/g,
    ''
  );
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function getCategoryLabel(slug: string): string {
  return CATEGORIES.find((c) => c.slug === slug)?.label ?? 'Best Sellers✨';
}
