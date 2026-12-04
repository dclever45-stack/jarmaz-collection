"use client";

import type { Product } from "@/lib/products";
import { formatPrice } from "@/lib/products";
import { useState } from "react";

export default function ProductCard({ product }: { product: Product }) {
  const [imgErr, setImgErr] = useState(false);

  const categoryEmoji =
    product.category === "female-abaya"
      ? "🧕"
      : product.category === "male-jalamia"
        ? "👳"
        : "🕌";

  const categoryLabel =
    product.category === "female-abaya"
      ? "Women's Abaya"
      : product.category === "male-jalamia"
        ? "Men's Jalamia"
        : "Prayer Mat";

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-gold-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-gold-50 to-stone-100">
        {!imgErr ? (
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImgErr(true)}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-7xl">
            {categoryEmoji}
          </div>
        )}
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-stone-900 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold-300">
            {product.badge}
          </span>
        )}
        <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-medium text-stone-700 shadow-sm">
          {categoryLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-lg font-semibold text-stone-900">
          {product.name}
        </h3>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-stone-600">
          {product.description}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-gold-700">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-stone-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          <a
            href="#contact"
            className="rounded-full bg-stone-900 px-4 py-2 text-xs font-medium text-white transition hover:bg-gold-600"
          >
            Order
          </a>
        </div>
      </div>
    </div>
  );
}
