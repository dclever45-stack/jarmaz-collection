export type Product = {
  id: number;
  name: string;
  category: "female-abaya" | "male-jalamia" | "prayer-mat";
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  badge?: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Classic Noir Gold Abaya",
    category: "female-abaya",
    price: 35000,
    originalPrice: 45000,
    image: "/images/female-abaya-1.jpg",
    description:
      "Timeless black premium nida abaya with intricate hand-embroidered gold detailing on cuffs and hem.",
    badge: "Bestseller",
  },
  {
    id: 2,
    name: "Emerald Majesty Abaya",
    category: "female-abaya",
    price: 42000,
    image: "/images/female-abaya-2.jpg",
    description:
      "Rich emerald green abaya with delicate gold threadwork and a flowing, elegant silhouette.",
    badge: "New",
  },
  {
    id: 3,
    name: "Champagne Pearl Kaftan",
    category: "female-abaya",
    price: 48000,
    image: "/images/female-abaya-3.jpg",
    description:
      "Luxurious champagne-hued chiffon abaya with lace sleeves and hand-sewn pearl embellishments.",
  },
  {
    id: 4,
    name: "Classic White Thobe",
    category: "male-jalamia",
    price: 22000,
    image: "/images/male-jalamia-1.jpg",
    description:
      "Crisp, breathable white cotton jalamiya with fine embroidery on the collar and placket.",
    badge: "Bestseller",
  },
  {
    id: 5,
    name: "Desert Sand Kandura",
    category: "male-jalamia",
    price: 24000,
    image: "/images/male-jalamia-2.jpg",
    description:
      "Warm beige premium cotton jalabiya with subtle brown embroidery, perfect for any occasion.",
  },
  {
    id: 6,
    name: "Navy Moroccan Jubba",
    category: "male-jalamia",
    price: 28000,
    image: "/images/male-jalamia-3.jpg",
    description:
      "Bold navy blue Moroccan-style thobe with elaborate white chest embroidery and tassel detail.",
    badge: "Premium",
  },
  {
    id: 7,
    name: "Royal Mihrab Prayer Mat",
    category: "prayer-mat",
    price: 12000,
    originalPrice: 15000,
    image: "/images/prayer-mat-1.jpg",
    description:
      "Plush velvet prayer mat with classic red-and-gold mihrab design, geometric patterns and soft fringes.",
    badge: "Bestseller",
  },
  {
    id: 8,
    name: "Turquoise Garden Sajjadah",
    category: "prayer-mat",
    price: 13500,
    image: "/images/prayer-mat-2.jpg",
    description:
      "Luxurious turquoise and gold prayer rug with intricate floral motifs inspired by paradise gardens.",
  },
  {
    id: 9,
    name: "Kaaba Gate Premium Mat",
    category: "prayer-mat",
    price: 18000,
    image: "/images/prayer-mat-3.jpg",
    description:
      "Padded black-and-gold prayer mat featuring detailed embroidery of the Kaaba's golden door.",
    badge: "Premium",
  },
];

export const formatPrice = (n: number) =>
  "₦" + n.toLocaleString("en-NG", { maximumFractionDigits: 0 });
