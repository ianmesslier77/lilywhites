export type ProductCategory = 'bottles' | 'subscriptions';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  metaLabel: string;
  volumeLabel: string;
  description: string;
  tastingNote: string;
  priceCents: number;
  image: string;
  imageAlt: string;
  isSubscription?: boolean;
}

export interface PurityStandard {
  index: string;
  title: string;
  description: string;
  metricLabel: string;
  metricValue: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  meta: string;
}

export interface DeliveryWindow {
  id: string;
  label: string;
  sublabel: string;
}

export const HERO_MEDIA = {
  image: '/src/assets/images/hero_lilywhites_bottle_1796036366677.jpg',
  alt: 'Chilled clear glass bottle of Lilywhites Milk with deep cobalt collar band resting on warm travertine stone in dawn sunlight',
  batchLabel: 'Batch No. 334',
  caption: 'Bottled 04:00 · Chilled 4°C Cold Chain',
} as const;

export const PURITY_STANDARDS: PurityStandard[] = [
  {
    index: '01.',
    title: '100% Single-Origin Cow Milk',
    description:
      'Sourced exclusively from one pasture-raised highland herd each morning—never pooled across anonymous bulk tankers—for consistent seasonal sweetness and full batch traceability.',
    metricLabel: 'Natural Milkfat',
    metricValue: '3.8% Whole Cream',
  },
  {
    index: '02.',
    title: 'Low-Temp Pasteurized Daily',
    description:
      'Gently vat-pasteurized at 63°C for 30 minutes before sunrise. Slow, careful heat protects delicate cream proteins and preserves the clean, velvety finish lost in industrial UHT processing.',
    metricLabel: 'Pasteurization Profile',
    metricValue: '63°C · 30 Minutes',
  },
  {
    index: '03.',
    title: 'Zero Preservatives or Added Sugar',
    description:
      'Nothing enters the bottle except pure chilled milk. No stabilizers, no permeate dilution, no whitening agents, and no added sugars—just honest fresh dairy with a natural cream line.',
    metricLabel: 'Ingredients List',
    metricValue: '100% Fresh Cow Milk',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: '250ml-glass-bottle',
    name: '250ml Glass Bottle',
    category: 'bottles',
    metaLabel: 'Single Serve · Returnable Glass',
    volumeLabel: '250 ml',
    description:
      'A crisp personal dawn pour sized for morning espresso, ceremonial matcha, or enjoying cold straight from the bottle.',
    tastingNote: 'Clean sweet finish',
    priceCents: 350,
    image: '/src/assets/images/product_250ml_bottle_1796036367081.jpg',
    imageAlt: 'Chilled 250ml Lilywhites clear glass milk bottle with matte deep cobalt cap on travertine stone',
  },
  {
    id: '500ml-daily-bottle',
    name: '500ml Daily Bottle',
    category: 'bottles',
    metaLabel: 'Daily Essential · Returnable Glass',
    volumeLabel: '500 ml',
    description:
      'Our signature half-liter bottle sealed with a natural cream top—crafted for daily breakfast tables and home coffee bars.',
    tastingNote: 'Rich natural cream line',
    priceCents: 600,
    image: '/src/assets/images/product_500ml_bottle_1796036369330.jpg',
    imageAlt: 'Tall 500ml Lilywhites clear glass daily milk bottle showing a subtle natural cream layer near the neck',
  },
  {
    id: '1l-family-carafe',
    name: '1L Family Carafe',
    category: 'bottles',
    metaLabel: 'Household Pour · Heavy-Base Glass',
    volumeLabel: '1,000 ml',
    description:
      'Sculptural one-liter glass table carafe built for families, weekend baking, and effortless silky microfoam steaming.',
    tastingNote: 'Full-bodied velvet texture',
    priceCents: 1050,
    image: '/src/assets/images/product_1l_carafe_1796036369200.jpg',
    imageAlt: 'Heavy-base 1-liter clear glass Lilywhites milk carafe with matte cobalt stopper beside a white ceramic cup',
  },
  {
    id: 'weekly-morning-pass',
    name: 'Weekly Morning Pass',
    category: 'subscriptions',
    metaLabel: 'Subscription · 7× 500ml Bottles',
    volumeLabel: '7× 500 ml',
    description:
      'Seven consecutive dawn deliveries of our 500ml Daily Bottle with automatic doorstep glass exchange and complimentary delivery.',
    tastingNote: 'Save 10% · Free dawn drop',
    priceCents: 3800,
    image: '/src/assets/images/product_weekly_pass_1796036369878.jpg',
    imageAlt: 'Artisanal oak and deep cobalt canvas milk caddy holding four chilled glass milk bottles in soft morning sunlight',
    isSubscription: true,
  },
];

export const DELIVERY_WINDOWS: DeliveryWindow[] = [
  {
    id: 'early-dawn',
    label: '05:30 – 06:30',
    sublabel: 'First Dawn Route',
  },
  {
    id: 'sunrise-drop',
    label: '06:30 – 07:30',
    sublabel: 'Sunrise Route',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'shelf-life',
    question: 'How long does Lilywhites Milk stay fresh after delivery?',
    meta: 'Shelf Life · 3–4 Days',
    answer:
      'Because our milk is gently low-temperature pasteurized with zero preservatives or stabilizers, it keeps fresh for 3 to 4 days unopened when held steadily between 2°C and 4°C. Once opened, enjoy it within 48 hours for peak natural sweetness.',
  },
  {
    id: 'storage-placement',
    question: 'Where in the refrigerator should I store the glass bottles?',
    meta: 'Storage · 2°C – 4°C',
    answer:
      'Place bottles on an interior middle or lower shelf rather than the refrigerator door. Door compartments experience warm air drafts every time the fridge opens, which accelerates souring in fresh non-UHT milk.',
  },
  {
    id: 'cream-line',
    question: 'Why does a layer of rich cream rise to the top of the bottle?',
    meta: 'Non-Homogenized Texture',
    answer:
      'We avoid harsh high-pressure homogenization so natural milkfat globules remain intact. Simply tilt and gently swirl the closed bottle once before pouring for an even velvety blend, or spoon the top cream directly into espresso and oats.',
  },
  {
    id: 'glass-return',
    question: 'How does the reusable glass bottle exchange work?',
    meta: 'Zero-Waste Return',
    answer:
      'After finishing a bottle, rinse it with cool water and place it back in your insulated doorstep pouch with the cap on. Our dawn courier collects empty bottles during your next drop-off for commercial steam sanitization at our creamery.',
  },
  {
    id: 'subscription-flexibility',
    question: 'Can I pause or adjust my Weekly Morning Pass delivery window?',
    meta: 'Flexible Subscription',
    answer:
      'Yes. Message our creamery desk on WhatsApp before 20:00 the evening prior to skip a morning, travel-pause your remaining bottles, or switch between the 05:30–06:30 and 06:30–07:30 dawn windows at no charge.',
  },
];
