// Rajas Garden - Product Catalog Database
// 100% English Edition
// Categories: Live Plants, Herbal Soaps, Hair Oil (250ml & 500ml)

const PRODUCTS = [
  // ==========================================
  // CATEGORY: PLANTS
  // ==========================================
  {
    id: "plant-1",
    category: "plants",
    categoryNameEn: "Live Plants",
    nameEn: "Holy Basil (Krishna Tulsi)",
    tagline: "Sacred medicinal plant with rich aromatic, immunity-boosting leaves",
    price: 120,
    originalPrice: 180,
    discount: "33% OFF",
    rating: 4.9,
    reviewsCount: 142,
    badge: "Bestseller",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    potSize: "6-inch Eco Nursery Pot",
    sunlight: "Full Sunlight (4-6 hours daily)",
    watering: "Daily moderate watering",
    descriptionEn: "Krishna Tulsi is revered as the Queen of Herbs in traditional wellness. It releases oxygen for up to 20 hours a day, purifies home air, and provides fresh, antioxidant-rich leaves for daily herbal tea and home remedies.",
    specs: {
      type: "Medicinal Herb",
      maintenance: "Low Maintenance",
      growthRate: "Moderate"
    }
  },
  {
    id: "plant-2",
    category: "plants",
    categoryNameEn: "Live Plants",
    nameEn: "Madurai Fragrant Jasmine (Gundumalli)",
    tagline: "Intensely fragrant classic white blooms perfect for home gardens",
    price: 199,
    originalPrice: 280,
    discount: "29% OFF",
    rating: 4.8,
    reviewsCount: 98,
    badge: "Popular Bloom",
    image: "https://images.unsplash.com/photo-1592150621744-aca64f48394a?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    potSize: "7-inch Ceramic / Nursery Pot",
    sunlight: "Direct Sunlight (5-7 hours)",
    watering: "Alternate days / Keep soil evenly moist",
    descriptionEn: "Authentic fragrant Jasmine plant that flowers profusely from spring through late autumn. Fills the entire surroundings with a divine, uplifting aroma. Easy to grow in balcony pots or terrace gardens with regular organic compost.",
    specs: {
      type: "Flowering Shrub",
      maintenance: "Medium Maintenance",
      growthRate: "Fast"
    }
  },
  {
    id: "plant-3",
    category: "plants",
    categoryNameEn: "Live Plants",
    nameEn: "Red Layered Hibiscus (Sembaruthi)",
    tagline: "Vibrant scarlet medicinal flower for natural hair care and garden beauty",
    price: 160,
    originalPrice: 240,
    discount: "33% OFF",
    rating: 4.7,
    reviewsCount: 76,
    badge: "Garden Favorite",
    image: "https://images.unsplash.com/photo-1550950158-d0d960dff51b?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    potSize: "8-inch Terracotta / Plastic Pot",
    sunlight: "Full Sunlight (6+ hours)",
    watering: "Daily regular watering",
    descriptionEn: "Large, vibrant multi-layered red Hibiscus. Both the flowers and tender leaves are widely used for homemade herbal hair oils, natural hair cleansers, and cooling herbal teas. Extremely hardy and flowers year-round.",
    specs: {
      type: "Flowering & Herbal Shrub",
      maintenance: "Low to Medium",
      growthRate: "Fast"
    }
  },
  {
    id: "plant-4",
    category: "plants",
    categoryNameEn: "Live Plants",
    nameEn: "Aromatic Curry Leaf Plant (Karuveppilai)",
    tagline: "Fresh indigenous culinary essential with lush, aromatic dark green foliage",
    price: 140,
    originalPrice: 200,
    discount: "30% OFF",
    rating: 4.9,
    reviewsCount: 114,
    badge: "Kitchen Must-Have",
    image: "https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    potSize: "8-inch Sturdy Nursery Pot",
    sunlight: "Direct Sun (4-6 hours)",
    watering: "Moderate (allow topsoil to dry between waterings)",
    descriptionEn: "Garden-fresh native curry leaf plant directly grown from healthy nursery saplings. An essential herb for fresh culinary seasoning, packed with natural iron, beta-carotene, and essential minerals that nourish hair and digestion.",
    specs: {
      type: "Culinary Herb",
      maintenance: "Low",
      growthRate: "Moderate"
    }
  },
  {
    id: "plant-5",
    category: "plants",
    categoryNameEn: "Live Plants",
    nameEn: "Golden Money Plant (Pothos)",
    tagline: "Lush indoor air-purifier and universal symbol of prosperity and calm",
    price: 180,
    originalPrice: 250,
    discount: "28% OFF",
    rating: 4.8,
    reviewsCount: 88,
    badge: "Top Air Purifier",
    image: "https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    potSize: "Self-Watering Tabletop Pot",
    sunlight: "Bright Indirect Light or Partial Shade",
    watering: "Once every 3-4 days",
    descriptionEn: "NASA-certified top air-purifying indoor plant that removes airborne toxins and thrives effortlessly with minimal care. Looks gorgeous on office desks, coffee tables, living rooms, and hanging planters.",
    specs: {
      type: "Indoor Air Purifier",
      maintenance: "Very Low Maintenance",
      growthRate: "Fast"
    }
  },
  {
    id: "plant-6",
    category: "plants",
    categoryNameEn: "Live Plants",
    nameEn: "Pure Medicinal Aloe Vera",
    tagline: "Natural skin healing succulent with thick, soothing fresh gel leaves",
    price: 110,
    originalPrice: 160,
    discount: "31% OFF",
    rating: 4.9,
    reviewsCount: 160,
    badge: "Medicinal Succulent",
    image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    potSize: "6-inch Drainage Pot",
    sunlight: "Bright Sunlight or Partial Sun",
    watering: "Once a week (Drought Tolerant)",
    descriptionEn: "Hardy medicinal Aloe Vera filled with pure, cooling botanical gel. Perfect for soothing sunburns, moisturizing dry skin, deep conditioning hair, and natural home wellness recipes.",
    specs: {
      type: "Medicinal Succulent",
      maintenance: "Very Low",
      growthRate: "Moderate"
    }
  },
  {
    id: "plant-7",
    category: "plants",
    categoryNameEn: "Live Plants",
    nameEn: "Piper Betel Leaf Plant (Vetrilai)",
    tagline: "Traditional medicinal climber prized for digestion and auspicious occasions",
    price: 175,
    originalPrice: 250,
    discount: "30% OFF",
    rating: 4.8,
    reviewsCount: 52,
    badge: "Traditional Herb",
    image: "https://images.unsplash.com/photo-1512428813834-c702c7702b78?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    potSize: "7-inch Pot with Support Trellis",
    sunlight: "Partial Shade / Filtered Sunlight",
    watering: "Daily misting & moist soil",
    descriptionEn: "Healthy, vigorous rooted vine of traditional Piper Betel. Ideal for balconies, veranda walls, and shaded terraces. Fresh leaves have been valued for centuries for respiratory wellness and digestive support.",
    specs: {
      type: "Climber / Vine",
      maintenance: "Medium",
      growthRate: "Fast"
    }
  },
  {
    id: "plant-8",
    category: "plants",
    categoryNameEn: "Live Plants",
    nameEn: "Traditional Paneer Scented Pink Rose",
    tagline: "Divine classic scented pink rose with authentic sweet rosewater aroma",
    price: 185,
    originalPrice: 260,
    discount: "29% OFF",
    rating: 4.9,
    reviewsCount: 130,
    badge: "Sweet Fragrance",
    image: "https://images.unsplash.com/photo-1559563458-527698bf5295?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    potSize: "8-inch Nursery Pot",
    sunlight: "Direct Sunlight (6+ hours)",
    watering: "Daily morning watering",
    descriptionEn: "The quintessential Indian Paneer Rose renowned for its enchanting, sweet natural perfume and delicate soft pink petals. Excellent for making natural rosewater, face mists, culinary gulkand, and fresh daily garden blooms.",
    specs: {
      type: "Flowering Bush",
      maintenance: "Medium",
      growthRate: "Moderate"
    }
  },

  // ==========================================
  // CATEGORY: SOAPS
  // ==========================================
  {
    id: "soap-1",
    category: "soaps",
    categoryNameEn: "Herbal Soaps",
    nameEn: "Neem & Tulsi Herbal Purifying Bar (100g)",
    tagline: "Antibacterial organic bath bar for clear skin, acne control, and deep cleansing",
    price: 85,
    originalPrice: 120,
    discount: "29% OFF",
    rating: 4.9,
    reviewsCount: 210,
    badge: "Top Seller",
    image: "https://images.unsplash.com/photo-1607006314187-5730248c8230?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    weight: "100 grams",
    skinType: "All Skin Types / Acne Prone",
    ingredientsEn: "Cold pressed virgin coconut oil, fresh farm-picked neem leaf juice, holy basil extract, essential tea tree oil.",
    descriptionEn: "Handcrafted cold-processed soap loaded with fresh therapeutic neem and tulsi leaves. Gently unclogs pores, eliminates body odor, combats blemishes, and leaves skin refreshed, clean, and balanced without dryness.",
    specs: {
      chemicalFree: "100% Paraben & Sulphate Free",
      fragrance: "Natural Herbal Aroma",
      shelfLife: "24 Months"
    }
  },
  {
    id: "soap-2",
    category: "soaps",
    categoryNameEn: "Herbal Soaps",
    nameEn: "Wild Turmeric & Mysore Sandalwood Soap (100g)",
    tagline: "Golden glow beauty bar with wild kasturi turmeric and pure sandalwood oil",
    price: 95,
    originalPrice: 135,
    discount: "30% OFF",
    rating: 5.0,
    reviewsCount: 184,
    badge: "Golden Glow",
    image: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    weight: "100 grams",
    skinType: "Normal to Dry / Dull Skin",
    ingredientsEn: "Organic wild kasturi turmeric, pure sandalwood essential oil, raw unrefined shea butter, pure coconut oil.",
    descriptionEn: "Infused with potent wild turmeric (Kasturi Manjal) and authentic therapeutic sandalwood oil. Reduces sun tan, gently evens skin pigmentation, and imparts a natural, radiant, youthful complexion.",
    specs: {
      chemicalFree: "100% Chemical Free & Cruelty Free",
      fragrance: "Calming Pure Sandalwood",
      shelfLife: "24 Months"
    }
  },
  {
    id: "soap-3",
    category: "soaps",
    categoryNameEn: "Herbal Soaps",
    nameEn: "Pure Aloe Vera & Cooling Cucumber Soap (100g)",
    tagline: "Deep hydration and soothing moisture bar for soft, supple, glowing skin",
    price: 85,
    originalPrice: 120,
    discount: "29% OFF",
    rating: 4.8,
    reviewsCount: 95,
    badge: "Summer Refresh",
    image: "https://images.unsplash.com/photo-1608248597359-54830155b93d?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    weight: "100 grams",
    skinType: "Sensitive, Dry & Sun-Exposed Skin",
    ingredientsEn: "Fresh garden harvested aloe vera pulp, crisp cucumber juice, extra virgin olive oil, sweet almond oil.",
    descriptionEn: "An ultra-gentle moisturizing bar crafted from freshly scooped Aloe Vera gel. Cools summer heat, restores natural moisture balance, calms irritation, and leaves skin revitalized and smooth.",
    specs: {
      chemicalFree: "No SLS / Zero Artificial Colors",
      fragrance: "Refreshing Cucumber & Aloe",
      shelfLife: "24 Months"
    }
  },
  {
    id: "soap-4",
    category: "soaps",
    categoryNameEn: "Herbal Soaps",
    nameEn: "Vetiver Roots & Fresh Coconut Milk Soap (100g)",
    tagline: "Exquisite grounding aroma with natural exfoliating vetiver grass roots",
    price: 110,
    originalPrice: 150,
    discount: "27% OFF",
    rating: 4.9,
    reviewsCount: 140,
    badge: "Luxury Artisan",
    image: "https://images.unsplash.com/photo-1546554137-f86b9593a222?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    weight: "100 grams",
    skinType: "All Skin Types",
    ingredientsEn: "Native vetiver root extract (Khus), creamy fresh coconut milk, cold pressed sesame oil, essential vetiver oil.",
    descriptionEn: "Crafted with pure coconut milk and indigenous wild vetiver roots. Provides gentle natural micro-exfoliation while leaving an earthy, calming fragrance that lingers throughout the day.",
    specs: {
      chemicalFree: "100% Natural Handcrafted",
      fragrance: "Earthy Woody Vetiver",
      shelfLife: "24 Months"
    }
  },

  // ==========================================
  // CATEGORY: HAIR OIL (250ml & 500ml)
  // ==========================================
  {
    id: "oil-1",
    category: "oils",
    categoryNameEn: "Hair Oil",
    nameEn: "Traditional Herbal Hair Growth Ayurvedic Oil",
    tagline: "Slow simmered in copper vessels with 18 forest herbs, bhringraj, hibiscus & amla",
    variants: [
      { size: "250 ml", price: 240, originalPrice: 320, discount: "25% OFF" },
      { size: "500 ml", price: 450, originalPrice: 600, discount: "25% OFF" }
    ],
    selectedVariantIndex: 1, // Default 500ml
    price: 450,
    originalPrice: 600,
    discount: "25% OFF",
    rating: 5.0,
    reviewsCount: 380,
    badge: "Hairfall Solution",
    image: "https://images.unsplash.com/photo-1608248597359-54830155b93d?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    brand: "Rajas Garden Herbal Botanicals",
    extraction: "Traditional Ayurvedic Slow Copper Vessel Infusion",
    descriptionEn: "Infused with Bhringraj, fresh Hibiscus flowers, Indian Gooseberry (Amla), Curry leaves, Fenugreek, and Brahmi simmered in cold-pressed coconut oil. Strengthens hair roots, eliminates stubborn dandruff, prevents premature graying, and promotes dense, thick growth.",
    specs: {
      purity: "100% Ayurvedic Handmade Formula",
      usage: "Daily Hair Tonic & Deep Scalp Massage",
      shelfLife: "18 Months"
    }
  },
  {
    id: "oil-2",
    category: "oils",
    categoryNameEn: "Hair Oil",
    nameEn: "Pure Vaagai Wood-Pressed Virgin Coconut Hair Oil",
    tagline: "Cold pressed from sun-dried sulphur-free copra in native wood mills",
    variants: [
      { size: "250 ml", price: 160, originalPrice: 210, discount: "24% OFF" },
      { size: "500 ml", price: 300, originalPrice: 400, discount: "25% OFF" }
    ],
    selectedVariantIndex: 1, // Default 500ml
    price: 300,
    originalPrice: 400,
    discount: "25% OFF",
    rating: 5.0,
    reviewsCount: 320,
    badge: "100% Pure & Raw",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    brand: "Rajas Garden Pure Organics",
    extraction: "Traditional Vaagai Wooden Cold Press (Chekku)",
    descriptionEn: "Extracted slowly without applying any heat from selected sun-dried, chemical-free coconut copra. Retains natural lauric acid and crystal-clear aroma for deep conditioning, silky smooth hair strands, and baby scalp care.",
    specs: {
      purity: "Zero Preservatives / Sulphur Free",
      usage: "Deep Conditioning, Hair Growth, Scalp Care",
      shelfLife: "12 Months"
    }
  },
  {
    id: "oil-3",
    category: "oils",
    categoryNameEn: "Hair Oil",
    nameEn: "Pure Cold-Pressed Castor Scalp Thickening Oil",
    tagline: "Thick unrefined castor oil for scalp nourishment, eyebrow & eyelash growth",
    variants: [
      { size: "250 ml", price: 150, originalPrice: 190, discount: "21% OFF" },
      { size: "500 ml", price: 270, originalPrice: 350, discount: "23% OFF" }
    ],
    selectedVariantIndex: 0, // Default 250ml
    price: 150,
    originalPrice: 190,
    discount: "21% OFF",
    rating: 4.8,
    reviewsCount: 162,
    badge: "100% Pure Castor",
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    brand: "Rajas Garden Pure Organics",
    extraction: "Cold Wood Pressed Ricinus Seeds",
    descriptionEn: "Thick, golden, unrefined castor oil. Renowned for natural body cooling when applied to the navel and scalp, conditioning dry roots, and thickening eyebrows and eyelashes.",
    specs: {
      purity: "Hexane Free / Unrefined / No Chemicals",
      usage: "Scalp Cooling, Hair Thickening, Eyebrow Density",
      shelfLife: "18 Months"
    }
  },
  {
    id: "oil-4",
    category: "oils",
    categoryNameEn: "Hair Oil",
    nameEn: "Sesame & Bringadi Cooling Scalp Oil",
    tagline: "Black sesame seeds pressed with palm jaggery & bhringraj for cooling sleep and root strength",
    variants: [
      { size: "250 ml", price: 180, originalPrice: 230, discount: "22% OFF" },
      { size: "500 ml", price: 340, originalPrice: 440, discount: "23% OFF" }
    ],
    selectedVariantIndex: 1, // Default 500ml
    price: 340,
    originalPrice: 440,
    discount: "23% OFF",
    rating: 4.9,
    reviewsCount: 245,
    badge: "Cooling Therapy",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    brand: "Rajas Garden Pure Organics",
    extraction: "Slow Wooden Churn with Organic Palm Jaggery",
    descriptionEn: "Selected black sesame seeds pressed slowly in native wood mills with palm jaggery and Bringadi herbs. Relieves scalp heat, encourages sound sleep, eliminates dry scalp itch, and deeply nourishes follicles.",
    specs: {
      purity: "Cold Pressed / Unrefined / Single Press",
      usage: "Weekly Scalp Massage, Hair Growth, Deep Rest",
      shelfLife: "12 Months"
    }
  }
];

// Business details configuration (100% English)
const STORE_INFO = {
  name: "Rajas Garden",
  logo: "logo.png",
  tagline: "Fresh Nursery Plants • Handmade Herbal Soaps • Herbal Hair Oil",
  address: "No. 9A, North Venugopalapuram, Manjakuppam, Cuddalore - 607001",
  phone: "+91 94455 20133",
  whatsappNumber: "919445520133",
  email: "rajasgarden.nursery@gmail.com",
  timing: "Monday - Sunday: 7:00 AM - 8:30 PM (Open All Days)",
  deliveryNote: "Free Express Delivery on orders above ₹499"
};
