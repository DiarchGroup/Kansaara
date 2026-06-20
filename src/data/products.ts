export interface Product {
  id: string;
  name: string;
  category: 'brass' | 'copper' | 'kansa';
  price: number;
  rating: number;
  reviewsCount: number;
  tagline: string;
  description: string;
  benefits: string[];
  specifications: Record<string, string>;
  image: string;
  isBestSeller?: boolean;
  careInstructions: string[];
}

export const products: Product[] = [
  {
    id: "brass-kadhai",
    name: "Hand-Hammered Brass Kadhai with Glass Lid",
    category: "brass",
    price: 3850,
    rating: 4.9,
    reviewsCount: 142,
    tagline: "Tin-lined traditional cooking pan for preserving nutrient value.",
    description: "Our signature Brass Kadhai is crafted by master artisans who have kept the traditional metalcraft alive for generations. Lined with pure tin (Kalai) using ancient fire-tinning methods, this kadhai prevents reactivity with acidic ingredients while ensuring standard heat distribution. Cooking in brass retains up to 93-97% of your food's nutrients.",
    benefits: [
      "Retains 93-97% of nutritional value compared to modern non-stick cookware",
      "Traditional Kalai (tin lining) prevents toxicity and chemical reactions",
      "Saves fuel due to brass's excellent heat conduction and retention",
      "Stunning hand-hammered texture that darkens beautifully with age"
    ],
    specifications: {
      "Material": "Pure Brass (Lead-free) with Tin (Kalai) lining",
      "Weight": "1.45 kg",
      "Capacity": "2.5 Liters",
      "Diameter": "10 inches",
      "Thickness": "2.2 mm"
    },
    image: "/images/products/brass_kadhai.png",
    isBestSeller: true,
    careInstructions: [
      "Wash using soft sponge and mild soap or tamarind/lemon paste.",
      "Avoid metal scrubbers as they will scrape away the tin lining.",
      "Get re-tinned (Kalai) every 8-12 months depending on cooking frequency.",
      "Do not leave empty kadhai on high flame."
    ]
  },
  {
    id: "copper-dispenser",
    name: "Hammered Copper Water Dispenser with Stand",
    category: "copper",
    price: 5400,
    rating: 4.8,
    reviewsCount: 98,
    tagline: "Ayurvedic water storage tank with high-grade brass faucet.",
    description: "Store your water the Ayurvedic way. Our hammered pure copper dispenser naturally alkalizes water and infuses it with oligodynamic properties, making it antibacterial, antioxidant-rich, and immune-strengthening. Equipped with a sleek brass tap and a custom-designed black iron stand, it serves as a stunning and functional statement piece.",
    benefits: [
      "Natural oligodynamic effect purifies water and kills harmful bacteria",
      "Infuses water with natural antioxidants that help neutralize free radicals",
      "Aids in digestion, weight management, and joint health by balancing doshas",
      "Heavy-duty gauge copper ensuring a lifetime of durability"
    ],
    specifications: {
      "Material": "99.9% Pure Copper, Brass Tap",
      "Weight": "1.8 kg (with stand)",
      "Capacity": "8 Liters",
      "Height": "14 inches",
      "Finish": "Hammered Glossy Finish"
    },
    image: "/images/products/copper_dispenser.png",
    isBestSeller: true,
    careInstructions: [
      "Clean the inside weekly with pitambari powder, lemon halves, or salt-tamarind mixture.",
      "Do not use soap on the inside; rinse with warm water.",
      "Wipe the exterior dry immediately after washing to prevent moisture spots.",
      "Use only for storing plain, non-carbonated water."
    ]
  },
  {
    id: "kansa-thali-set",
    name: "Royal Kansa Dinnerware Set (6 Pieces)",
    category: "kansa",
    price: 7800,
    rating: 4.9,
    reviewsCount: 164,
    tagline: "Traditional bell metal dining set for wellness and luxury.",
    description: "Experience royal dining with Kansa (bell metal), an alloy of copper (78%) and tin (22%) revered in Ayurveda for its therapeutic properties. Eating from Kansa plates helps balance the body's pH levels, improves digestion, and boosts immunity. Each set is individually cast, beaten, and polished by hands that have mastered bronze-smithing over decades.",
    benefits: [
      "Balances body pH by alkalizing sour or acidic food rests",
      "Improves gut health, metabolism, and aids in purifying blood",
      "Highly resonance-rich bell metal sound confirms 100% pure alloy mix",
      "Intricate hand-burnished matte and gloss finish details"
    ],
    specifications: {
      "Material": "Kansa (78% Copper, 22% Tin)",
      "Set Contents": "1 Dinner Plate (11\"), 2 Bowls (3.5\"), 1 Dessert Bowl, 1 Tumbler, 1 Spoon",
      "Weight": "1.25 kg total",
      "Coating": "None (Naturally non-reactive bell metal)"
    },
    image: "/images/products/kansa_thali_set.png",
    isBestSeller: true,
    careInstructions: [
      "Clean with standard dishwashing gel and a soft sponge.",
      "Dry with a clean cotton towel immediately to avoid water markings.",
      "Do not microwave, bake, or use in a dishwasher.",
      "Avoid storing highly acidic pickles or vinegar-heavy dishes in Kansa for extended hours."
    ]
  },
  {
    id: "brass-patila",
    name: "Artisan Brass Patila (Tin Lined)",
    category: "brass",
    price: 4200,
    rating: 4.7,
    reviewsCount: 76,
    tagline: "Kalai-lined round pot for boiling milk and brewing chai.",
    description: "Brew your chai or boil milk in our handcrafted Brass Patila (Milk Topia). Fitted with heavy brass walls and coated with shiny tin (Kalai), it ensures even heat distribution, preventing milk from scorching at the bottom. Perfect for simmering traditional stews, slow-cooked lentil curries, and rich broths.",
    benefits: [
      "Thick gauge metal prevents hotspots and heat-scorching",
      "Tin-lining provides a protective barrier, making it safe for milk and curries",
      "Retains heat longer, keeping food warm naturally",
      "Reinforced heavy brass rim for secure handling"
    ],
    specifications: {
      "Material": "Pure Brass with Kalai (Tin) lining",
      "Weight": "1.1 kg",
      "Capacity": "1.8 Liters",
      "Diameter": "7.5 inches",
      "Depth": "4.5 inches"
    },
    image: "/images/products/brass_patila.png",
    careInstructions: [
      "Use soft sponges only. Wipe with a dry cloth after washing.",
      "Wash using natural cleansing agents like tamarind pulp or lime to retain shine.",
      "Do not boil water for long periods without food/milk to prevent tin peeling."
    ]
  },
  {
    id: "copper-sleek-bottle",
    name: "Sleek Hammered Copper Hydration Bottle",
    category: "copper",
    price: 1350,
    rating: 4.8,
    reviewsCount: 220,
    tagline: "Eco-friendly, leakproof water bottle with hand-hammered surface.",
    description: "Ditch plastic and embrace the therapeutic benefits of copper on the go. Our sleek, single-wall hammered copper bottle fits easily into backpack pockets and cup holders. Featuring a threaded cap with a silicone washer for a leakproof seal, it keeps your water cool, pure, and enriched with copper ions.",
    benefits: [
      "100% leakproof design with high-quality silicone washer",
      "Fits standard vehicle and gym bottle slots",
      "Naturally anti-microbial and sanitizing over time",
      "Exquisite hand-hammered texture provides solid grip"
    ],
    specifications: {
      "Material": "99.9% Pure Food-Grade Copper",
      "Weight": "350 grams",
      "Capacity": "1 Liter",
      "Cap Type": "Screw-on Leakproof Cap"
    },
    image: "/images/products/copper_bottle.png",
    careInstructions: [
      "Clean with water and lemon juice or vinegar once a week.",
      "Do not freeze or place in a dishwasher.",
      "Exterior can be cleaned with Pitambari powder to restore original sheen.",
      "Do not use for milk, juices, or tea."
    ]
  },
  {
    id: "kansa-serving-bowls",
    name: "Hand-Beaten Kansa Serving Bowls (Set of 2)",
    category: "kansa",
    price: 3100,
    rating: 4.9,
    reviewsCount: 54,
    tagline: "Stunning bronze bowls for curries, desserts, and salads.",
    description: "Serve your curries, soups, and desserts with class and health benefits. This set of two matching Kansa bowls features a beautiful hammered texture on the exterior and a burnished golden glossy interior. Crafted using traditional bronze casting, they keep cold dishes cold and hot dishes hot longer.",
    benefits: [
      "Maintains temperature of warm curries and cold desserts due to metal properties",
      "Naturally alkalizes food items served within them",
      "100% lead-free, tin-free bronze alloy (completely food-grade)",
      "Gorgeous artisanal accent that complements any dinner table"
    ],
    specifications: {
      "Material": "Kansa (Bronze) - 78% Copper, 22% Tin",
      "Weight": "680 grams (for both)",
      "Quantity": "2 Bowls",
      "Capacity": "450 ml per bowl"
    },
    image: "/images/products/kansa_bowls.png",
    careInstructions: [
      "Clean with soft cloth/sponge and mild dish soap.",
      "Wash immediately after using for salted curries to avoid staining.",
      "Do not use microwave or oven."
    ]
  }
];

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}

export function getProductsByCategory(category: 'brass' | 'copper' | 'kansa'): Product[] {
  return products.filter(p => p.category === category);
}
