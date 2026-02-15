export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  ingredients: string;
  benefits: string[];
  emoji: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Lavender Dream",
    price: 12.99,
    description:
      "A soothing blend of lavender essential oil and natural botanicals. Perfect for evening relaxation and unwinding after a long day.",
    ingredients:
      "Organic olive oil, coconut oil, lavender essential oil, shea butter, natural glycerin",
    benefits: [
      "Promotes relaxation and better sleep",
      "Soothes dry and sensitive skin",
      "Natural antibacterial properties",
    ],
    emoji: "🪻",
  },
  {
    id: 2,
    name: "Eucalyptus Mint",
    price: 13.99,
    description:
      "Invigorating eucalyptus and mint blend that awakens your senses. Ideal for morning showers to start your day refreshed.",
    ingredients:
      "Organic olive oil, coconut oil, eucalyptus essential oil, peppermint essential oil, shea butter",
    benefits: [
      "Energizing and refreshing",
      "Helps clear sinuses",
      "Antimicrobial properties",
    ],
    emoji: "🌿",
  },
  {
    id: 3,
    name: "Honey Oat",
    price: 11.99,
    description:
      "Gentle exfoliating soap with raw honey and colloidal oatmeal. Perfect for sensitive skin and daily use.",
    ingredients:
      "Organic olive oil, coconut oil, raw honey, colloidal oatmeal, shea butter",
    benefits: [
      "Gentle exfoliation",
      "Moisturizes and soothes",
      "Suitable for sensitive skin",
    ],
    emoji: "🍯",
  },
  {
    id: 4,
    name: "Rose Petal",
    price: 14.99,
    description:
      "Luxurious rose-scented soap with real rose petals. A romantic and elegant addition to your skincare routine.",
    ingredients:
      "Organic olive oil, coconut oil, rose essential oil, dried rose petals, shea butter",
    benefits: [
      "Hydrating and nourishing",
      "Antioxidant properties",
      "Promotes healthy skin",
    ],
    emoji: "🌹",
  },
  {
    id: 5,
    name: "Charcoal Detox",
    price: 13.99,
    description:
      "Deep cleansing activated charcoal soap that draws out impurities. Great for oily and acne-prone skin.",
    ingredients:
      "Organic olive oil, coconut oil, activated charcoal, tea tree oil, shea butter",
    benefits: [
      "Deep pore cleansing",
      "Reduces excess oil",
      "Helps with acne",
    ],
    emoji: "🖤",
  },
  {
    id: 6,
    name: "Citrus Burst",
    price: 12.99,
    description:
      "Bright and energizing blend of lemon, orange, and grapefruit essential oils. Uplifts your mood and invigorates your skin.",
    ingredients:
      "Organic olive oil, coconut oil, lemon essential oil, orange essential oil, grapefruit essential oil",
    benefits: [
      "Brightens skin tone",
      "Energizing scent",
      "Rich in vitamin C",
    ],
    emoji: "🍊",
  },
  {
    id: 7,
    name: "Vanilla Bean",
    price: 12.99,
    description:
      "Warm and comforting vanilla bean soap with a creamy lather. Perfect for those who love sweet, cozy scents.",
    ingredients:
      "Organic olive oil, coconut oil, vanilla extract, shea butter, natural glycerin",
    benefits: [
      "Moisturizing and creamy",
      "Calming scent",
      "Suitable for all skin types",
    ],
    emoji: "🤎",
  },
  {
    id: 8,
    name: "Tea Tree & Aloe",
    price: 13.99,
    description:
      "Healing combination of tea tree oil and aloe vera. Ideal for irritated or problem skin.",
    ingredients:
      "Organic olive oil, coconut oil, tea tree essential oil, aloe vera gel, shea butter",
    benefits: [
      "Antibacterial and antifungal",
      "Soothes irritation",
      "Helps with skin conditions",
    ],
    emoji: "🌱",
  },
  {
    id: 9,
    name: "Coconut Milk",
    price: 11.99,
    description:
      "Ultra-moisturizing soap with coconut milk and coconut oil. Provides intense hydration for dry skin.",
    ingredients:
      "Organic coconut oil, coconut milk, organic olive oil, shea butter, natural glycerin",
    benefits: [
      "Deep moisturization",
      "Softens skin",
      "Rich in fatty acids",
    ],
    emoji: "🥥",
  },
  {
    id: 10,
    name: "Jasmine Garden",
    price: 14.99,
    description:
      "Exotic and floral jasmine-scented soap that transports you to a blooming garden. A luxurious treat for your skin.",
    ingredients:
      "Organic olive oil, coconut oil, jasmine essential oil, shea butter, natural botanicals",
    benefits: [
      "Calming and relaxing",
      "Antioxidant rich",
      "Promotes healthy skin",
    ],
    emoji: "🌸",
  },
  {
    id: 11,
    name: "Oatmeal & Honey",
    price: 12.99,
    description:
      "Soothing combination of colloidal oatmeal and raw honey. Perfect for eczema and dry, itchy skin.",
    ingredients:
      "Organic olive oil, coconut oil, colloidal oatmeal, raw honey, shea butter",
    benefits: [
      "Relieves itching and irritation",
      "Moisturizes deeply",
      "Gentle for sensitive skin",
    ],
    emoji: "🌾",
  },
  {
    id: 12,
    name: "Peppermint Twist",
    price: 12.99,
    description:
      "Cooling peppermint soap that refreshes and invigorates. Great for hot summer days and post-workout showers.",
    ingredients:
      "Organic olive oil, coconut oil, peppermint essential oil, shea butter, natural glycerin",
    benefits: [
      "Cooling sensation",
      "Refreshing and energizing",
      "Helps with muscle soreness",
    ],
    emoji: "🌿",
  },
];
