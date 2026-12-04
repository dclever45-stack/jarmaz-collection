export const site = {
  name: "JARMAZ COLLECTION",
  shortName: "Jarmaz",
  tagline: "Modest wear, made with intention.",
  description:
    "JARMAZ COLLECTION is a family-run modest fashion house in Kano crafting premium abayas for women, jalamias for men, and hand-finished prayer mats for the home and masjid.",
  currency: "NGN",
  currencySymbol: "₦",
  whatsapp: "2348031234567",
  whatsappDisplay: "+234 803 123 4567",
  email: "hello@jarmazcollection.com",
  phone: "+234 803 123 4567",
  address: "14 Ahmadu Bello Way, Farm Centre, Kano, Nigeria",
  hours: [
    { day: "Monday – Thursday", time: "9:00am – 7:00pm" },
    { day: "Friday", time: "2:00pm – 7:00pm" },
    { day: "Saturday", time: "10:00am – 8:00pm" },
    { day: "Sunday", time: "By appointment" },
  ],
  instagram: "https://instagram.com/jarmazcollection",
  tiktok: "https://tiktok.com/@jarmazcollection",
  facebook: "https://facebook.com/jarmazcollection",
  deliveryNote:
    "Nationwide delivery in 2–5 working days. Same-day dispatch inside Kano. Free delivery on orders above ₦150,000.",
  freeDeliveryThreshold: 150000,
  deliveryFee: 3500,
} as const;

export function waLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
