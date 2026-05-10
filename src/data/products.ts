export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  image: string;
  hoverImage: string;
  description: string;
  fullDescription: string;
  concerns: string[];
  skinTypes: string[];
  ingredients: { name: string; function: string }[];
  howToUse: string[];
  benefits: string[];
  bestSeller?: boolean;
}

export const PRODUCTS: Product[] = [
  // Acne Defense (Obsidian Ritual)
  {
    id: "h-acne-01",
    slug: "salicylic-dermal-wash",
    name: "Salicylic Dermal Wash",
    category: "Obsidian Ritual: Step 1",
    price: 75,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1000&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=1000&auto=format&fit=crop",
    description: "Deep cleansing wash targeting active breakouts and congestion.",
    fullDescription: "A clinical-strength wash formulated with Salicylic Acid to penetrate deep into pores, removing excess oil and debris without compromising the skin's moisture barrier.",
    concerns: ["Acne", "Oily Skin"],
    skinTypes: ["Oily", "Combination"],
    ingredients: [{ name: "Salicylic Acid", function: "Exfoliates inside the pore" }],
    howToUse: ["Massage onto damp skin for 60 seconds", "Rinse with lukewarm water"],
    benefits: ["Clears active acne", "Regulates sebum production"]
  },
  {
    id: "h-acne-02",
    slug: "niacinamide-serum-10",
    name: "Niacinamide 10% Serum",
    category: "Obsidian Ritual: Step 2",
    price: 95,
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=1000&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?q=80&w=1000&auto=format&fit=crop",
    description: "High-concentration Vitamin B3 to refine pores and strengthen barrier.",
    fullDescription: "Targeted dermal correction for uneven texture and persistent marks. Strengthens the skin's surface and visibly reduces pore size.",
    concerns: ["Acne", "Dark Marks", "Texture"],
    skinTypes: ["All Skin Types"],
    bestSeller: true,
    ingredients: [{ name: "Niacinamide", function: "Barrier repair and pore refinement" }],
    howToUse: ["Apply 2-3 drops to clean skin", "Follow with moisturizer"],
    benefits: ["Refines skin texture", "Fades post-acne marks"]
  },
  {
    id: "h-acne-03",
    slug: "obsidian-repair-moisturizer",
    name: "Obsidian Repair Moisturizer",
    category: "Obsidian Ritual: Step 3",
    price: 85,
    image: "https://images.unsplash.com/photo-1611082216849-7c390239a381?q=80&w=1000&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=1000&auto=format&fit=crop",
    description: "Intensive recovery cream for compromised skin.",
    fullDescription: "Harnessing volcanic minerals and ceramides to provide a protective seal while repairing dermal damage.",
    concerns: ["Dryness", "Barrier Repair"],
    skinTypes: ["Normal", "Dry", "Sensitive"],
    ingredients: [{ name: "Volcanic Ash", function: "Mineral-rich detoxifying agent" }],
    howToUse: ["Apply morning and evening as the final step"],
    benefits: ["Soothes irritation", "Locks in moisture for 24h"]
  },
  // Pigment Correction (Alabaster Ritual)
  {
    id: "h-pigment-02",
    slug: "kojic-radiance-lotion",
    name: "Kojic Radiance Lotion",
    category: "Alabaster Ritual: Step 3",
    price: 110,
    image: "https://images.unsplash.com/photo-1556228578-8316fc1cb47a?q=80&w=1000&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?q=80&w=1000&auto=format&fit=crop",
    description: "Targeted correction for stubborn hyperpigmentation.",
    fullDescription: "Clinically formulated with Kojic Acid to inhibit melanin overproduction, promoting an even, luminous skin tone.",
    concerns: ["Hyperpigmentation", "Uneven Tone"],
    skinTypes: ["Normal", "Dry", "Combination"],
    ingredients: [{ name: "Kojic Acid", function: "Melanin inhibitor" }],
    howToUse: ["Apply to affected areas twice daily"],
    benefits: ["Fades dark spots", "Evens complexion"]
  },
  {
    id: "h-pigment-03",
    slug: "glycolic-resurfacing-toner",
    name: "Glycolic Resurfacing Toner",
    category: "Alabaster Ritual: Step 1",
    price: 90,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1000&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1579154212624-9df2496a8497?q=80&w=1000&auto=format&fit=crop",
    description: "Exfoliating treatment for instant dermal glow.",
    fullDescription: "An AHA complex that gently dissolves dead skin cells, revealing fresh, smoother skin underneath.",
    concerns: ["Texture", "Dullness"],
    skinTypes: ["Oily", "Normal", "Combination"],
    ingredients: [{ name: "Glycolic Acid", function: "Surface exfoliant" }],
    howToUse: ["Sweep over skin with a cotton pad in the evening"],
    benefits: ["Instant smoothness", "Clears congestion"]
  },
  // Essentials
  {
    id: "h-ess-01",
    slug: "moisture-glow-body-oil",
    name: "Moisture Glow Body Oil",
    category: "Body Care",
    price: 65,
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=1000&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1611082216849-7c390239a381?q=80&w=1000&auto=format&fit=crop",
    description: "Luxury botanical oil for head-to-toe radiance.",
    fullDescription: "A blend of South African seed oils that sinks in instantly for a soft-focus finish.",
    concerns: ["Dryness", "Body Glow"],
    skinTypes: ["All Skin Types"],
    ingredients: [{ name: "Squalane", function: "Lightweight hydration" }],
    howToUse: ["Apply to damp skin after showering"],
    benefits: ["Non-greasy glow", "Silky soft skin"]
  },
  {
    id: "h-ess-02",
    slug: "hydrate-body-lotion",
    name: "Hydrate Body Lotion",
    category: "Body Care",
    price: 55,
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=1000&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1000&auto=format&fit=crop",
    description: "Daily essential moisturizer for soft, resilient skin.",
    fullDescription: "Lightweight yet intensive hydration for the entire body. Absorbs instantly with a clean botanical scent.",
    concerns: ["Dryness"],
    skinTypes: ["All Skin Types"],
    ingredients: [{ name: "Panthenol", function: "Soothing humectant" }],
    howToUse: ["Massage daily onto clean skin"],
    benefits: ["24h hydration", "Strengthens body skin barrier"]
  }
];

export const CONCERNS = [
  {
    id: "acne",
    name: "Acne",
    description: "Persistent breakouts and inflammation.",
    longDescription: "Acne in South Africa is often exacerbated by environmental pollutants and heat, leading to deep-seated inflammation and long-lasting marks.",
    products: ["h-acne-01", "h-acne-02", "h-acne-03"]
  },
  {
    id: "hyperpigmentation",
    name: "Hyperpigmentation",
    description: "Uneven skin tone and stubborn dark spots.",
    longDescription: "UV radiation in the Southern Hemisphere triggers excess melanin production. Our formulas target the root cause of pigment overproduction.",
    products: ["h-pigment-02", "h-pigment-03"]
  },
  {
    id: "dark-marks",
    name: "Dark Marks",
    description: "Lingering marks left after acne or injury.",
    longDescription: "Post-inflammatory hyperpigmentation (PIH) requires specific clinical actives that speed up cellular turnover while staying gentle.",
    products: ["h-acne-02", "h-pigment-03"]
  }
];
