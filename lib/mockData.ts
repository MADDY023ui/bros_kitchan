import type {
  AdminDemoAccount,
  BillingProduct,
  DailySalesRecord,
  PublicMenuItem,
} from "@/types/kitchen";

export const BUSINESS_START_YEAR = 2026;

export const DEMO_ADMIN_ACCOUNTS: AdminDemoAccount[] = [
  {
    id: "admin-1",
    name: "Founder One",
    role: "Co-Founder & Wok Lead (Demo)",
    initials: "F1",
    emailHint: "founder1@broskitchen.demo",
  },
  {
    id: "admin-2",
    name: "Founder Two",
    role: "Co-Founder & Ops Lead (Demo)",
    initials: "F2",
    emailHint: "founder2@broskitchen.demo",
  },
];

/**
 * Editable public menu showcase items.
 * Sample display prices are illustrative placeholders only — not final live business prices.
 */
export const INITIAL_PUBLIC_MENU: PublicMenuItem[] = [
  {
    id: "chicken-rice",
    name: "Chicken Rice",
    category: "rice",
    samplePrice: 90,
    tagline: "Smoky Wok-Charred Signature",
    description:
      "Long-grain basmati tossed over high flame with tender spiced chicken, crushed pepper, garlic, and crisp spring onions.",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1000&q=85",
    spiceLevel: "Bold",
    prepTag: "Best Seller",
  },
  {
    id: "chicken-noodles",
    name: "Chicken Noodles",
    category: "noodles",
    samplePrice: 80,
    tagline: "High-Flame Street Classic",
    description:
      "Glossy wok-seared noodles folded with juicy chicken strips, charred bell peppers, dark soy glaze, and aromatic chili oil.",
    image:
      "https://images.unsplash.com/photo-1679279726940-be5ce80c632c?auto=format&fit=crop&w=1000&q=85",
    spiceLevel: "Bold",
    prepTag: "Chef's Pick",
  },
  {
    id: "veg-rice",
    name: "Veg Rice",
    category: "rice",
    samplePrice: 50,
    tagline: "Crisp Garden Wok Toss",
    description:
      "Fluffy aromatic fried rice packed with crunchy carrots, french beans, toasted garlic, and signature street-style seasoning.",
    image:
      "https://images.unsplash.com/photo-1627308595186-e6bb36712645?auto=format&fit=crop&w=1000&q=85",
    spiceLevel: "Mild",
    prepTag: "Fresh Daily",
  },
  {
    id: "veg-noodles",
    name: "Veg Noodles",
    category: "noodles",
    samplePrice: 60,
    tagline: "Silky Wok-Tossed Comfort",
    description:
      "Springy noodles flash-tossed with julienned cabbage, vibrant peppers, scallions, and a balanced umami wok sauce.",
    image:
      "https://images.unsplash.com/photo-1645850846539-c522f7b695de?auto=format&fit=crop&w=1000&q=85",
    spiceLevel: "Medium",
    prepTag: "Fan Favorite",
  },
  {
    id: "egg-rice",
    name: "Egg Rice",
    category: "rice",
    samplePrice: 70,
    tagline: "Golden Ribbon Perfection",
    description:
      "Smoky fried rice layered with golden scrambled egg ribbons, cracked black pepper, and fresh coriander-scallion finish.",
    image:
      "https://images.unsplash.com/photo-1756918375030-05c6e4d6d5b7?auto=format&fit=crop&w=1000&q=85",
    spiceLevel: "Medium",
    prepTag: "Evening Hit",
  },
  {
    id: "egg-noodles",
    name: "Egg Noodles",
    category: "noodles",
    samplePrice: 70,
    tagline: "Rich & Smoky Street Bowl",
    description:
      "Wok-charred noodles tossed with soft golden egg strands, roasted garlic, green onions, and a warm peppery kick.",
    image:
      "https://images.unsplash.com/photo-1740362381426-d5302316640e?auto=format&fit=crop&w=1000&q=85",
    spiceLevel: "Medium",
    prepTag: "Wok Special",
  },
];

/**
 * Five appetizing food photos for the automatic hero slideshow.
 */
export const HERO_SLIDES = [
  {
    id: "slide-chicken-noodles",
    title: "Chicken Noodles",
    subtitle: "High-flame wok toss",
    image:
      "https://images.unsplash.com/photo-1679279726940-be5ce80c632c?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "slide-chicken-rice",
    title: "Chicken Rice",
    subtitle: "Smoky street signature",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "slide-veg-noodles",
    title: "Veg Noodles",
    subtitle: "Crisp garden crunch",
    image:
      "https://images.unsplash.com/photo-1645850846539-c522f7b695de?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "slide-egg-rice",
    title: "Egg Rice",
    subtitle: "Golden peppered finish",
    image:
      "https://images.unsplash.com/photo-1756918375030-05c6e4d6d5b7?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "slide-egg-noodles",
    title: "Egg Noodles",
    subtitle: "Bold evening comfort",
    image:
      "https://images.unsplash.com/photo-1740362381426-d5302316640e?auto=format&fit=crop&w=1200&q=85",
  },
];

/**
 * Initial demonstration billing products matching the Master Document's illustrative examples.
 */
export const INITIAL_BILLING_PRODUCTS: BillingProduct[] = [
  {
    id: "veg-noodles",
    name: "Veg Noodles",
    fixedPrice: 60,
    quantity: 6,
    entryLog: [2, 4],
    updatedAt: "Demo Seed",
  },
  {
    id: "chicken-noodles",
    name: "Chicken Noodles",
    fixedPrice: 80,
    quantity: 4,
    entryLog: [2, 2],
    updatedAt: "Demo Seed",
  },
  {
    id: "veg-rice",
    name: "Veg Rice",
    fixedPrice: 50,
    quantity: 5,
    entryLog: [3, 2],
    updatedAt: "Demo Seed",
  },
  {
    id: "chicken-rice",
    name: "Chicken Rice",
    fixedPrice: 90,
    quantity: 3,
    entryLog: [1, 2],
    updatedAt: "Demo Seed",
  },
  {
    id: "egg-rice",
    name: "Egg Rice",
    fixedPrice: 70,
    quantity: 2,
    entryLog: [2],
    updatedAt: "Demo Seed",
  },
  {
    id: "egg-noodles",
    name: "Egg Noodles",
    fixedPrice: 70,
    quantity: 4,
    entryLog: [2, 2],
    updatedAt: "Demo Seed",
  },
];

/**
 * Illustrative historical sales records (Demo Data Only — not real sales).
 * Includes records matching the Master Document's sample PDF report and Day 1 vs Day 10 comparison.
 */
export function buildInitialDemoSalesHistory(todayIso: string): Record<string, DailySalesRecord> {
  const day1Date = "2026-11-27";
  const sampleReportDate = "2026-12-02";
  const day10Date = "2026-12-06";

  const day1Items = [
    { productId: "veg-noodles", productName: "Veg Noodles", quantity: 20, unitPrice: 60, totalAmount: 1200 },
    { productId: "chicken-noodles", productName: "Chicken Noodles", quantity: 14, unitPrice: 80, totalAmount: 1120 },
    { productId: "veg-rice", productName: "Veg Rice", quantity: 16, unitPrice: 50, totalAmount: 800 },
    { productId: "chicken-rice", productName: "Chicken Rice", quantity: 10, unitPrice: 80, totalAmount: 800 },
    { productId: "egg-rice", productName: "Egg Rice", quantity: 10, unitPrice: 54, totalAmount: 540 },
    { productId: "egg-noodles", productName: "Egg Noodles", quantity: 10, unitPrice: 54, totalAmount: 540 },
  ];

  const sampleReportItems = [
    { productId: "veg-noodles", productName: "Veg Noodles", quantity: 6, unitPrice: 60, totalAmount: 360 },
    { productId: "chicken-noodles", productName: "Chicken Noodles", quantity: 4, unitPrice: 80, totalAmount: 320 },
    { productId: "veg-rice", productName: "Veg Rice", quantity: 5, unitPrice: 50, totalAmount: 250 },
    { productId: "chicken-rice", productName: "Chicken Rice", quantity: 3, unitPrice: 90, totalAmount: 270 },
    { productId: "egg-rice", productName: "Egg Rice", quantity: 2, unitPrice: 70, totalAmount: 140 },
    { productId: "egg-noodles", productName: "Egg Noodles", quantity: 4, unitPrice: 70, totalAmount: 280 },
  ];

  const day10Items = [
    { productId: "veg-noodles", productName: "Veg Noodles", quantity: 28, unitPrice: 60, totalAmount: 1680 },
    { productId: "chicken-noodles", productName: "Chicken Noodles", quantity: 24, unitPrice: 80, totalAmount: 1920 },
    { productId: "veg-rice", productName: "Veg Rice", quantity: 20, unitPrice: 50, totalAmount: 1000 },
    { productId: "chicken-rice", productName: "Chicken Rice", quantity: 18, unitPrice: 90, totalAmount: 1620 },
    { productId: "egg-rice", productName: "Egg Rice", quantity: 16, unitPrice: 60, totalAmount: 960 },
    { productId: "egg-noodles", productName: "Egg Noodles", quantity: 14, unitPrice: 58.57, totalAmount: 820 },
  ];

  // Clean integer-friendly Day 10 dataset totaling exactly 120 qty & Rs. 8,000
  const day10ExactItems = [
    { productId: "veg-noodles", productName: "Veg Noodles", quantity: 30, unitPrice: 60, totalAmount: 1800 },
    { productId: "chicken-noodles", productName: "Chicken Noodles", quantity: 25, unitPrice: 80, totalAmount: 2000 },
    { productId: "veg-rice", productName: "Veg Rice", quantity: 20, unitPrice: 50, totalAmount: 1000 },
    { productId: "chicken-rice", productName: "Chicken Rice", quantity: 15, unitPrice: 90, totalAmount: 1350 },
    { productId: "egg-rice", productName: "Egg Rice", quantity: 15, unitPrice: 60, totalAmount: 900 },
    { productId: "egg-noodles", productName: "Egg Noodles", quantity: 15, unitPrice: 63.33, totalAmount: 950 },
  ];

  void day10Items;

  const records: Record<string, DailySalesRecord> = {
    [day1Date]: {
      date: day1Date,
      label: "Day 1 Sample (Demo)",
      isDemoData: true,
      items: day1Items,
      grandQuantity: 80,
      grandTotal: 5000,
    },
    "2026-12-01": {
      date: "2026-12-01",
      label: "Sample Day (Demo)",
      isDemoData: true,
      items: [
        { productId: "veg-noodles", productName: "Veg Noodles", quantity: 14, unitPrice: 60, totalAmount: 840 },
        { productId: "chicken-noodles", productName: "Chicken Noodles", quantity: 12, unitPrice: 80, totalAmount: 960 },
        { productId: "veg-rice", productName: "Veg Rice", quantity: 10, unitPrice: 50, totalAmount: 500 },
        { productId: "chicken-rice", productName: "Chicken Rice", quantity: 10, unitPrice: 90, totalAmount: 900 },
        { productId: "egg-rice", productName: "Egg Rice", quantity: 8, unitPrice: 70, totalAmount: 560 },
        { productId: "egg-noodles", productName: "Egg Noodles", quantity: 6, unitPrice: 70, totalAmount: 420 },
      ],
      grandQuantity: 60,
      grandTotal: 4180,
    },
    [sampleReportDate]: {
      date: sampleReportDate,
      label: "Master Doc Sample Report",
      isDemoData: true,
      items: sampleReportItems,
      grandQuantity: 24,
      grandTotal: 1620,
    },
    "2026-12-04": {
      date: "2026-12-04",
      label: "Sample Day (Demo)",
      isDemoData: true,
      items: [
        { productId: "veg-noodles", productName: "Veg Noodles", quantity: 18, unitPrice: 60, totalAmount: 1080 },
        { productId: "chicken-noodles", productName: "Chicken Noodles", quantity: 16, unitPrice: 80, totalAmount: 1280 },
        { productId: "veg-rice", productName: "Veg Rice", quantity: 12, unitPrice: 50, totalAmount: 600 },
        { productId: "chicken-rice", productName: "Chicken Rice", quantity: 14, unitPrice: 90, totalAmount: 1260 },
        { productId: "egg-rice", productName: "Egg Rice", quantity: 9, unitPrice: 70, totalAmount: 630 },
        { productId: "egg-noodles", productName: "Egg Noodles", quantity: 11, unitPrice: 70, totalAmount: 770 },
      ],
      grandQuantity: 80,
      grandTotal: 5620,
    },
    [day10Date]: {
      date: day10Date,
      label: "Day 10 Sample (Demo)",
      isDemoData: true,
      items: [
        { ...day10ExactItems[0] },
        { ...day10ExactItems[1] },
        { ...day10ExactItems[2] },
        { ...day10ExactItems[3] },
        { productId: "egg-rice", productName: "Egg Rice", quantity: 15, unitPrice: 65, totalAmount: 975 },
        { productId: "egg-noodles", productName: "Egg Noodles", quantity: 15, unitPrice: 58, totalAmount: 875 },
      ],
      grandQuantity: 120,
      grandTotal: 8000,
    },
  };

  if (!records[todayIso]) {
    records[todayIso] = {
      date: todayIso,
      label: "Today (Live Billing Demo)",
      isDemoData: true,
      items: INITIAL_BILLING_PRODUCTS.map((p) => ({
        productId: p.id,
        productName: p.name,
        quantity: p.quantity,
        unitPrice: p.fixedPrice,
        totalAmount: p.quantity * p.fixedPrice,
      })),
      grandQuantity: INITIAL_BILLING_PRODUCTS.reduce((sum, p) => sum + p.quantity, 0),
      grandTotal: INITIAL_BILLING_PRODUCTS.reduce(
        (sum, p) => sum + p.quantity * p.fixedPrice,
        0
      ),
    };
  }

  return records;
}
