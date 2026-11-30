"use client";

import Link from "next/link";
import { Trash2, Plus, Minus, ShoppingBag, ArrowUpRight } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { useCart } from "@/components/CartContext";

export default function CartPage() {
  const { items, updateQty, removeItem, subtotal } = useCart();
  const shipping = items.length > 0 ? 25 : 0;
  const total = subtotal + shipping;

  return (
    <>
      <PageBanner
        title="Shopping Cart"
        breadcrumb="Cart"
        parentLabel="Shop"
        parentHref="/shop"
        background="/images/brickz/inner_banner_01.jpg"
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {items.length === 0 ? (
            <div className="mx-auto max-w-lg rounded-2xl border border-[#E5E5E7] bg-[#F6F6F6] p-12 text-center">
              <ShoppingBag className="mx-auto h-12 w-12 text-[#1C1C1D]" />
              <h2 className="mt-4 font-display text-2xl font-bold text-[#1C1C1D]">
                Your Cart Is Empty
              </h2>
              <p className="mt-2 text-sm text-[#59585D]">
                Browse our commercial-grade power tools, site generators, and
                safety equipment.
              </p>
              <Link href="/shop" className="btn-brickz mt-6">
                Browse Equipment Shop
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-8">
                {items.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E5E5E7] bg-white p-5 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-20 w-20 rounded-xl object-cover"
                      />
                      <div>
                        <span className="text-xs font-semibold uppercase text-[#59585D]">
                          {product.category}
                        </span>
                        <Link
                          href={`/shop/${product.slug}`}
                          className="block font-display text-lg font-bold text-[#1C1C1D] hover:text-[#59585D]"
                        >
                          {product.name}
                        </Link>
                        <div className="mt-1 text-sm font-semibold text-[#1C1C1D]">
                          ${product.price.toFixed(2)}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center rounded-md border border-[#E5E5E7] bg-[#F6F6F6]">
                        <button
                          type="button"
                          onClick={() => updateQty(product.id, quantity - 1)}
                          aria-label="Decrease"
                          className="px-3 py-2 text-[#1C1C1D] hover:bg-[#E5E5E7]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-bold text-[#1C1C1D]">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(product.id, quantity + 1)}
                          aria-label="Increase"
                          className="px-3 py-2 text-[#1C1C1D] hover:bg-[#E5E5E7]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="w-24 text-right font-display text-lg font-bold text-[#1C1C1D]">
                        ${(product.price * quantity).toFixed(2)}
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        aria-label="Remove item"
                        className="rounded-md p-2 text-[#59585D] transition hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4.5 w-4.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-4">
                <div className="rounded-2xl bg-[#1C1C1D] p-7 text-white">
                  <h2 className="font-display text-2xl font-bold">
                    Order Summary
                  </h2>
                  <dl className="mt-6 space-y-3 border-b border-white/10 pb-5 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-neutral-400">Subtotal</dt>
                      <dd className="font-semibold">${subtotal.toFixed(2)}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-neutral-400">Jobsite Shipping</dt>
                      <dd className="font-semibold">${shipping.toFixed(2)}</dd>
                    </div>
                  </dl>
                  <div className="mt-5 flex justify-between font-display text-xl font-bold">
                    <span>Total</span>
                    <span className="text-[#FED403]">${total.toFixed(2)}</span>
                  </div>
                  <Link href="/checkout" className="btn-brickz mt-7 w-full">
                    Proceed to Checkout
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
