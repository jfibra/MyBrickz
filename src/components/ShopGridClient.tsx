"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShoppingBag, Star, Search, Check } from "lucide-react";
import { PRODUCTS, type ProductItem } from "@/data/brickz";
import { useCart } from "./CartContext";

const CATEGORIES = [
  "All",
  "Power Tools",
  "Hand Tools",
  "Site Power",
  "Site Equipment",
  "Lighting",
  "Surface Prep",
  "Safety Gear",
];

export function ShopGridClient() {
  const { addItem } = useCart();
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [addedId, setAddedId] = useState<string | null>(null);

  const filtered = PRODUCTS.filter((p) => {
    const matchCat = category === "All" || p.category === category;
    const matchQ =
      !query.trim() ||
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  const handleAdd = (product: ProductItem) => {
    addItem(product, 1);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <div>
      {/* Search + Category Bar */}
      <div className="mb-10 flex flex-col justify-between gap-4 rounded-2xl border border-[#E5E5E7] bg-[#F6F6F6] p-5 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-md px-3.5 py-2 text-xs font-semibold transition ${
                category === cat
                  ? "bg-[#1C1C1D] text-[#FED403]"
                  : "bg-white text-[#313131] hover:bg-[#FED403] hover:text-[#1C1C1D]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-64">
          <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#59585D]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools..."
            className="w-full rounded-md border border-[#E5E5E7] bg-white py-2.5 pr-4 pl-10 text-sm text-[#1C1C1D] outline-none focus:border-[#1C1C1D]"
          />
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => {
          const justAdded = addedId === product.id;
          return (
            <div
              key={product.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E5E7] bg-white transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div>
                <Link
                  href={`/shop/${product.slug}`}
                  className="relative block h-64 overflow-hidden bg-[#F6F6F6]"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  {product.oldPrice && (
                    <span className="absolute top-4 left-4 rounded bg-[#FED403] px-2.5 py-1 text-xs font-bold text-[#1C1C1D]">
                      SALE
                    </span>
                  )}
                </Link>

                <div className="p-6">
                  <div className="flex items-center justify-between text-xs text-[#59585D]">
                    <span className="font-semibold uppercase tracking-wider">
                      {product.category}
                    </span>
                    <span className="flex items-center gap-1 font-semibold text-[#1C1C1D]">
                      <Star className="h-3.5 w-3.5 fill-[#FED403] text-[#FED403]" />
                      {product.rating} ({product.reviews})
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-[#1C1C1D]">
                    <Link
                      href={`/shop/${product.slug}`}
                      className="transition hover:text-[#59585D]"
                    >
                      {product.name}
                    </Link>
                  </h3>

                  <div className="mt-3 flex items-baseline gap-2.5">
                    <span className="font-display text-2xl font-bold text-[#1C1C1D]">
                      ${product.price.toFixed(2)}
                    </span>
                    {product.oldPrice && (
                      <span className="text-sm text-[#59585D] line-through">
                        ${product.oldPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={() => handleAdd(product)}
                  className={`flex w-full items-center justify-center gap-2 rounded-md py-3 text-sm font-semibold transition ${
                    justAdded
                      ? "bg-[#FED403] text-[#1C1C1D]"
                      : "bg-[#1C1C1D] text-white hover:bg-[#FED403] hover:text-[#1C1C1D]"
                  }`}
                >
                  {justAdded ? (
                    <>
                      <Check className="h-4 w-4" />
                      Added to Cart
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" />
                      Add to Cart
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
