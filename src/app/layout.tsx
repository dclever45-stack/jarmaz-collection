import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "JARMAZ COLLECTION | Premium Abayas, Jalamias & Prayer Mats",
  description:
    "JARMAZ COLLECTION offers premium quality male and female Abayas, Jalamias, and luxury prayer mats. Elegant Islamic fashion for the modern believer.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-[#fdfaf5] text-stone-900 antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
