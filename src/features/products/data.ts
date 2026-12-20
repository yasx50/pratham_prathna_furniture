export const productCategories = [
  "Beds",
  "Sofas",
  "Dining Tables",
  "Chairs",
  "Wardrobes",
  "Coffee Tables",
  "TV Units",
] as const;

export type ProductCategory = (typeof productCategories)[number];

export type Product = {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  description: string;
  price: number;
  images: string[];
  material: string;
  dimensions: string;
  featured: boolean;
};

export const products: Product[] = [
  {
    id: "tara-bed",
    name: "Tara Sculpted Bed",
    slug: "tara-sculpted-bed",
    category: "Beds",
    description:
      "A quiet statement piece with a softly sculpted headboard and the warm character of solid Sagwan wood.",
    price: 184000,
    images: ["/images/products/teak-bed.webp"],
    material: "Sagwan wood",
    dimensions: "King · 198 × 213 × 120 cm",
    featured: true,
  },
  {
    id: "aranya-sofa",
    name: "Aranya Lounge Sofa",
    slug: "aranya-lounge-sofa",
    category: "Sofas",
    description:
      "A generous, low-slung silhouette made for slow afternoons and long conversations.",
    price: 128000,
    images: ["/images/products/lounge-sofa.webp"],
    material: "Sagwan wood frame · velvet upholstery",
    dimensions: "3 seater · 218 × 92 × 78 cm",
    featured: true,
  },
  {
    id: "veda-dining-table",
    name: "Veda Dining Table",
    slug: "veda-dining-table",
    category: "Dining Tables",
    description:
      "A considered centrepiece for gathering, finished to let the natural grain take the lead.",
    price: 156000,
    images: ["/images/products/dining-table.webp"],
    material: "Solid Sagwan wood",
    dimensions: "6 seater · 180 × 90 × 76 cm",
    featured: true,
  },
  {
    id: "nila-chair",
    name: "Nila Accent Chair",
    slug: "nila-accent-chair",
    category: "Chairs",
    description:
      "A sculptural accent chair that brings a calm, crafted presence to a favourite corner.",
    price: 42000,
    images: ["/images/products/accent-chair.webp"],
    material: "Sagwan wood · woven seat",
    dimensions: "68 × 72 × 78 cm",
    featured: true,
  },
  {
    id: "avani-wardrobe",
    name: "Avani Wardrobe",
    slug: "avani-wardrobe",
    category: "Wardrobes",
    description:
      "Thoughtful storage with clean proportions and a tactile, natural wood finish.",
    price: 112000,
    images: ["/images/products/wardrobe.webp"],
    material: "Sagwan wood",
    dimensions: "3 door · 150 × 60 × 210 cm",
    featured: true,
  },
  {
    id: "surya-coffee-table",
    name: "Surya Coffee Table",
    slug: "surya-coffee-table",
    category: "Coffee Tables",
    description:
      "An easy gathering point with a grounded form and a beautiful, honest wood grain.",
    price: 38500,
    images: ["/images/products/coffee-table.webp"],
    material: "Solid Sagwan wood",
    dimensions: "120 × 65 × 42 cm",
    featured: true,
  },
  {
    id: "rekha-tv-console",
    name: "Rekha Media Console",
    slug: "rekha-media-console",
    category: "TV Units",
    description:
      "A streamlined console that pairs everyday function with warm, considered detailing.",
    price: 57000,
    images: ["/images/products/tv-console.webp"],
    material: "Sagwan wood",
    dimensions: "180 × 42 × 55 cm",
    featured: true,
  },
  {
    id: "meera-dining-chair",
    name: "Meera Dining Chair",
    slug: "meera-dining-chair",
    category: "Chairs",
    description:
      "A graceful dining companion, shaped for everyday comfort and made to sit beautifully at the table.",
    price: 22000,
    images: ["/images/products/dining-chair.webp"],
    material: "Sagwan wood · upholstered seat",
    dimensions: "48 × 54 × 82 cm",
    featured: false,
  },
];

export const categories = [
  {
    name: "Beds",
    image: "/images/products/teak-bed.webp",
    description: "Rest, beautifully.",
  },
  {
    name: "Sofas",
    image: "/images/products/lounge-sofa.webp",
    description: "Room to settle in.",
  },
  {
    name: "Dining Tables",
    image: "/images/products/dining-table.webp",
    description: "Made for gathering.",
  },
  {
    name: "Chairs",
    image: "/images/products/accent-chair.webp",
    description: "A seat with character.",
  },
  {
    name: "Wardrobes",
    image: "/images/products/wardrobe.webp",
    description: "Storage, considered.",
  },
  {
    name: "Coffee Tables",
    image: "/images/products/coffee-table.webp",
    description: "The centre of it all.",
  },
  {
    name: "TV Units",
    image: "/images/products/tv-console.webp",
    description: "A calmer living room.",
  },
  {
    name: "Customized Furniture",
    image: "/images/hero/living-room.webp",
    description: "Made for your home.",
  },
] as const;

export const productById = new Map(products.map((product) => [product.id, product]));

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}
