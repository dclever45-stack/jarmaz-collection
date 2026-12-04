import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { CartProvider } from "@/components/cart/CartProvider";
import CartDrawer from "@/components/cart/CartDrawer";
import Toaster from "@/components/cart/Toaster";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL("https://jarmazcollection.com"),
  title: {
    default: `${site.name} — Abaya, Jalamia & Prayer Mats`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "abaya Nigeria",
    "jalamia",
    "kaftan",
    "prayer mat",
    "modest fashion Kano",
    "Jarmaz Collection",
  ],
  openGraph: {
    title: `${site.name} — Modest wear, made with intention`,
    description: site.description,
    type: "website",
    images: ["/images/hero.jpg"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Marcellus&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@200;300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <link
          rel="icon"
          href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%230c1915'/%3E%3Ctext x='16' y='22' font-family='Georgia,serif' font-size='17' fill='%23c8a45c' text-anchor='middle'%3EJ%3C/text%3E%3C/svg%3E"
        />
      </head>
      <body className="bg-cream text-ink antialiased">
        <CartProvider>
          <div className="grain" aria-hidden />
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
          <Toaster />
        </CartProvider>
      </body>
    </html>
  );
}
