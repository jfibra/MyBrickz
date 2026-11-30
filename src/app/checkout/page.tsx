"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowUpRight } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { useCart } from "@/components/CartContext";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [placed, setPlaced] = useState(false);

  const shipping = items.length > 0 ? 25 : 0;
  const total = subtotal + shipping;

  const handleOrder = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPlaced(true);
    clearCart();
  };

  return (
    <>
      <PageBanner
        title="Checkout"
        breadcrumb="Checkout"
        parentLabel="Shop"
        parentHref="/shop"
        background="/images/brickz/inner_banner_03.jpg"
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {placed ? (
            <div className="mx-auto max-w-xl rounded-2xl border border-[#FED403] bg-[#F6F6F6] p-12 text-center">
              <CheckCircle2 className="mx-auto h-14 w-14 text-[#1C1C1D]" />
              <h2 className="mt-4 font-display text-3xl font-bold text-[#1C1C1D]">
                Order Confirmed!
              </h2>
              <p className="mt-2.5 text-sm text-[#59585D]">
                Thank you for ordering from Brickz Equipment Supply. Your
                dispatch confirmation and tracking details have been emailed to
                you.
              </p>
              <Link href="/shop" className="btn-brickz mt-7">
                Continue Shopping
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <form
              onSubmit={handleOrder}
              className="grid gap-10 lg:grid-cols-12"
            >
              <div className="space-y-6 rounded-2xl border border-[#E5E5E7] bg-[#F6F6F6] p-8 lg:col-span-7">
                <h2 className="font-display text-2xl font-bold text-[#1C1C1D]">
                  Billing &amp; Delivery Details
                </h2>

                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    placeholder="First Name *"
                    className="w-full rounded-md border border-[#E5E5E7] bg-white px-4 py-3 text-sm text-[#1C1C1D] outline-none focus:border-[#1C1C1D]"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Last Name *"
                    className="w-full rounded-md border border-[#E5E5E7] bg-white px-4 py-3 text-sm text-[#1C1C1D] outline-none focus:border-[#1C1C1D]"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Company / Contractor Name"
                  className="w-full rounded-md border border-[#E5E5E7] bg-white px-4 py-3 text-sm text-[#1C1C1D] outline-none focus:border-[#1C1C1D]"
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    className="w-full rounded-md border border-[#E5E5E7] bg-white px-4 py-3 text-sm text-[#1C1C1D] outline-none focus:border-[#1C1C1D]"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone Number *"
                    className="w-full rounded-md border border-[#E5E5E7] bg-white px-4 py-3 text-sm text-[#1C1C1D] outline-none focus:border-[#1C1C1D]"
                  />
                </div>
                <input
                  type="text"
                  required
                  placeholder="Street / Jobsite Address *"
                  className="w-full rounded-md border border-[#E5E5E7] bg-white px-4 py-3 text-sm text-[#1C1C1D] outline-none focus:border-[#1C1C1D]"
                />
                <div className="grid gap-4 sm:grid-cols-3">
                  <input
                    type="text"
                    required
                    placeholder="City *"
                    className="w-full rounded-md border border-[#E5E5E7] bg-white px-4 py-3 text-sm text-[#1C1C1D] outline-none focus:border-[#1C1C1D]"
                  />
                  <input
                    type="text"
                    required
                    placeholder="State *"
                    className="w-full rounded-md border border-[#E5E5E7] bg-white px-4 py-3 text-sm text-[#1C1C1D] outline-none focus:border-[#1C1C1D]"
                  />
                  <input
                    type="text"
                    required
                    placeholder="ZIP Code *"
                    className="w-full rounded-md border border-[#E5E5E7] bg-white px-4 py-3 text-sm text-[#1C1C1D] outline-none focus:border-[#1C1C1D]"
                  />
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl bg-[#1C1C1D] p-8 text-white">
                  <h2 className="font-display text-2xl font-bold">Your Order</h2>
                  <div className="mt-6 space-y-3 border-b border-white/10 pb-5 text-sm">
                    {items.length === 0 ? (
                      <p className="text-neutral-400">
                        No items in cart. You can still test submitting an
                        order or add items from the Shop.
                      </p>
                    ) : (
                      items.map(({ product, quantity }) => (
                        <div
                          key={product.id}
                          className="flex justify-between gap-4"
                        >
                          <span className="text-neutral-300">
                            {product.name} × {quantity}
                          </span>
                          <span className="font-semibold">
                            ${(product.price * quantity).toFixed(2)}
                          </span>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="mt-5 space-y-2 text-sm">
                    <div className="flex justify-between text-neutral-400">
                      <span>Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-neutral-400">
                      <span>Shipping</span>
                      <span>${shipping.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between pt-3 font-display text-2xl font-bold">
                      <span>Total</span>
                      <span className="text-[#FED403]">${total.toFixed(2)}</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn-brickz mt-8 w-full py-4 text-base"
                  >
                    Place Order
                    <ArrowUpRight className="h-4.5 w-4.5" />
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
