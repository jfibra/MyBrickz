"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShoppingBag, Check, Plus, Minus } from "lucide-react";
import type { ProductItem } from "@/data/brickz";
import { useCart } from "./CartContext";

export function AddToCartButton({ product }: { product: ProductItem }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="mt-7 flex flex-wrap items-center gap-4">
      <div className="flex items-center rounded-md border border-[#E5E5E7] bg-[#F6F6F6]">
        <button
          type="button"
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          aria-label="Decrease quantity"
          className="px-3.5 py-3 text-[#1C1C1D] hover:bg-[#E5E5E7]"
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="w-10 text-center text-sm font-bold text-[#1C1C1D]">
          {qty}
        </span>
        <button
          type="button"
          onClick={() => setQty((q) => q + 1)}
          aria-label="Increase quantity"
          className="px-3.5 py-3 text-[#1C1C1D] hover:bg-[#E5E5E7]"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      <button type="button" onClick={handleAdd} className="btn-brickz px-7 py-3.5">
        {added ? (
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

      {added && (
        <Link
          href="/cart"
          className="text-sm font-semibold text-[#1C1C1D] underline decoration-[#FED403] decoration-2 underline-offset-4"
        >
          View Cart →
        </Link>
      )}
    </div>
  );
}
