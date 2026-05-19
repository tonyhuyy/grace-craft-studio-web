/* ============================================
   GRACE CRAFT STUDIO LLC — Product Catalog
   Men's sunglasses · Each folder (1-6) = one product
   ============================================ */

const SITE = {
  name: "GRACE CRAFT STUDIO LLC",
  shortName: "Grace Craft Studio",
  domain: "GraceCraftStudio.com",
  email: "contact@gracecraftstudio.com",
  phone: "+1 682-563-2781",
  phoneRaw: "+16825632781",
  address: "30 N Gould St Ste N, Sheridan, WY 82801 United States",
  hours: "9 AM – 5 PM",
  currency: "USD",
  currencySymbol: "$"
};

const PRODUCTS = [
  {
    id: 1,
    name: "Atlas Polarized Aviator",
    slug: "atlas-polarized-aviator",
    folder: "1",
    images: [
      "variant-image-1.jpeg",
      "variant-image-2.jpeg",
      "variant-image-3.jpeg",
      "variant-image-4.jpeg"
    ],
    price: 129.00,
    salePrice: 89.00,
    rating: 4.9,
    reviewCount: 168,
    badge: "Bestseller",
    short: "Classic aviator silhouette with polarized lenses and lightweight metal frame — built for the everyday icon.",
    description: "The Atlas Aviator pairs a timeless teardrop silhouette with high-clarity polarized lenses that reduce glare on the road, water, and snow. Adjustable silicone nose pads and reinforced hinges deliver all-day comfort, while the matte metal frame keeps the profile sharp and modern.",
    variants: {
      Color: ["Gunmetal", "Matte Black", "Brown Tortoise", "Gold"],
      Size: ["58mm", "62mm"]
    },
    features: [
      "Polarized TAC lenses · 100% UV400 protection",
      "Lightweight metal frame with reinforced spring hinges",
      "Adjustable silicone nose pads for all-day comfort",
      "Includes hard case, microfiber pouch & cleaning cloth"
    ]
  },
  {
    id: 2,
    name: "Rover Sport Wrap Shades",
    slug: "rover-sport-wrap-shades",
    folder: "2",
    images: [
      "variant-image-1.jpeg",
      "variant-image-2.jpeg",
      "variant-image-3.jpeg",
      "variant-image-4.jpeg",
      "variant-image-5.jpeg"
    ],
    price: 149.00,
    salePrice: 99.00,
    rating: 4.8,
    reviewCount: 124,
    badge: "Best for Driving",
    short: "Wraparound sport frame engineered for driving, cycling, and outdoor adventure.",
    description: "The Rover wraps to your contour for a glare-blocking, slip-free fit. TR90 frame absorbs impact without weight, and the mirrored polarized lens cuts road glare in half. The perfect daily-driver from commute to coastline.",
    variants: {
      Color: ["Matte Black", "Carbon Grey", "Olive"],
      Size: ["Standard"]
    },
    features: [
      "TR90 flexible memory frame",
      "Polarized mirror lens · UV400",
      "Non-slip rubber nose & temple grips",
      "Lightweight: only 24g"
    ]
  },
  {
    id: 3,
    name: "Bishop Square Acetate Shades",
    slug: "bishop-square-acetate-shades",
    folder: "3",
    images: [
      "variant-image-1.jpeg",
      "variant-image-2.jpeg",
      "variant-image-3.jpeg",
      "variant-image-4.jpeg",
      "variant-image-5.jpeg",
      "variant-image-6.jpeg",
      "variant-image-7.jpeg"
    ],
    price: 169.00,
    salePrice: 119.00,
    rating: 4.9,
    reviewCount: 287,
    badge: "Editor's Pick",
    short: "Hand-polished Italian acetate frame with a confident square cut — modern menswear, refined.",
    description: "Crafted from premium cellulose acetate and hand-polished to a glassy finish, the Bishop is built around a clean square silhouette that flatters most face shapes. Polarized lenses cut harsh reflections; titanium-core hinges promise a lifetime of opens and closes.",
    variants: {
      Color: ["Black", "Havana", "Crystal Grey", "Tobacco", "Forest", "Smoke", "Cognac"],
      Size: ["52mm", "56mm"]
    },
    features: [
      "Italian cellulose acetate · hand-polished",
      "CR-39 polarized lenses with anti-reflective coating",
      "Titanium-core 5-barrel hinges",
      "100% UV400 protection"
    ]
  },
  {
    id: 4,
    name: "Mercer Retro Round Frame",
    slug: "mercer-retro-round-frame",
    folder: "4",
    images: [
      "variant-image-1.jpeg",
      "variant-image-2.jpeg",
      "variant-image-3.jpeg",
      "variant-image-4.jpeg",
      "variant-image-5.jpeg",
      "variant-image-6.jpeg",
      "variant-image-7.jpeg"
    ],
    price: 139.00,
    salePrice: 95.00,
    rating: 4.7,
    reviewCount: 142,
    badge: "Trending",
    short: "Vintage-inspired round frame with a modern twist — character-driven, easy to style.",
    description: "Designed for the man who chooses his accessories carefully, the Mercer borrows from 70s heritage and re-engineers it with modern materials. Sharp keyhole bridge, tapered temples, and polarized gradient lenses for a softer everyday read.",
    variants: {
      Color: ["Gold/Brown", "Silver/Grey", "Black/Smoke", "Bronze/Amber", "Matte Black", "Tortoise/Olive", "Gunmetal/Blue"],
      Size: ["50mm", "53mm"]
    },
    features: [
      "Stainless steel round frame",
      "Polarized gradient lenses",
      "Adjustable silicone nose pads",
      "Keyhole bridge detail"
    ]
  },
  {
    id: 5,
    name: "Hudson Classic Clubmaster",
    slug: "hudson-classic-clubmaster",
    folder: "5",
    images: [
      "variant-image-1.jpeg",
      "variant-image-2.jpeg",
      "variant-image-3.jpeg",
      "variant-image-4.jpeg"
    ],
    price: 154.00,
    salePrice: 105.00,
    rating: 4.8,
    reviewCount: 196,
    badge: "Top Rated",
    short: "Iconic browline silhouette in acetate + metal — equal parts intellect and edge.",
    description: "The Hudson reinvents the browline classic with a slimmer profile and warmer tones. Acetate brow meets stainless-steel rim and temples, giving you the boardroom polish without the dated bulk. Polarized lenses included as standard.",
    variants: {
      Color: ["Black/Gold", "Tortoise/Bronze", "Navy/Silver", "Burgundy/Gold"],
      Size: ["51mm", "55mm"]
    },
    features: [
      "Acetate brow with stainless steel rim",
      "Polarized CR-39 lenses",
      "Adjustable nose pads",
      "Reinforced barrel hinges"
    ]
  },
  {
    id: 6,
    name: "Vanguard Signature Collection",
    slug: "vanguard-signature-collection",
    folder: "6",
    images: [
      "variant-image-1.jpeg",
      "variant-image-2.jpeg",
      "variant-image-3.jpeg",
      "variant-image-4.jpeg",
      "variant-image-5.jpeg",
      "variant-image-6.jpeg",
      "variant-image-7.jpeg",
      "variant-image-8.jpeg",
      "variant-image-9.jpeg",
      "variant-image-10.jpeg",
      "variant-image-11.jpeg",
      "variant-image-12.jpeg",
      "variant-image-13.jpeg",
      "variant-image-14.jpeg",
      "variant-image-15.jpeg"
    ],
    price: 199.00,
    salePrice: 139.00,
    rating: 4.9,
    reviewCount: 412,
    badge: "Signature",
    short: "Our flagship modern aviator — engineered for the long haul, dressed for everything.",
    description: "The Vanguard is our most refined sunglass to date. Sculpted lightweight titanium-alloy frame, hand-polished acetate temple tips, and our highest-clarity polarized prescription-ready lens. Tested for impact, finished with a hydrophobic coating, packaged in our signature leather case.",
    variants: {
      Color: ["Onyx", "Gunmetal", "Cognac", "Tortoise", "Charcoal", "Olive", "Sand", "Walnut"],
      Size: ["56mm", "60mm"]
    },
    features: [
      "Titanium-alloy frame (only 18g)",
      "Hand-polished acetate temple tips",
      "Premium polarized lens with hydrophobic coating",
      "Prescription-ready · includes leather case"
    ]
  }
];

function findProduct(id) { return PRODUCTS.find(p => String(p.id) === String(id)); }
function getProductImagePath(product, imageIndex = 0) { return `${product.folder}/${product.images[imageIndex]}`; }
function money(n) { return SITE.currencySymbol + Number(n).toFixed(2); }
function calcSavings(p) { if (!p.salePrice) return 0; return Math.round(((p.price - p.salePrice) / p.price) * 100); }
