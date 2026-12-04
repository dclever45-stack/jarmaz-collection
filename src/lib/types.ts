export type Category = "abaya" | "jalamia" | "prayer-mat";
export type Gender = "female" | "male" | "unisex";

export interface Product {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  category: Category;
  gender: Gender;
  price: number;
  compareAtPrice: number | null;
  description: string;
  details: string[];
  fabric: string;
  care: string;
  image: string;
  gallery: string[];
  colors: string[];
  sizes: string[];
  badge: string | null;
  stock: number;
  isFeatured: boolean;
  sortOrder: number;
}

export interface CartLine {
  slug: string;
  name: string;
  image: string;
  price: number;
  size: string | null;
  color: string | null;
  quantity: number;
}

export interface OrderPayload {
  customerName: string;
  phone: string;
  email?: string | null;
  city: string;
  address: string;
  deliveryType: "delivery" | "pickup";
  note?: string | null;
  lines: CartLine[];
}

export const CATEGORY_META: Record<
  Category,
  { label: string; short: string; audience: string; blurb: string; image: string }
> = {
  abaya: {
    label: "Abaya",
    short: "Abaya",
    audience: "Women & men",
    blurb:
      "Flowing silhouettes in premium crepe, nida and satin — cut for sisters and brothers alike, finished with hand embroidery.",
    image: "/images/category-abaya.jpg",
  },
  jalamia: {
    label: "Jalamia",
    short: "Jalamia",
    audience: "Men & women",
    blurb:
      "Kaftans, jubbahs and gandouras tailored for Jumu'ah, weddings and everyday dignity — for him and for her.",
    image: "/images/category-jalamia.jpg",
  },
  "prayer-mat": {
    label: "Prayer Mats",
    short: "Prayer Mats",
    audience: "Home, masjid & travel",
    blurb:
      "Plush, slip-resistant mats with mihrab embroidery — for the home, the office and the road.",
    image: "/images/category-prayermat.jpg",
  },
};
