import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Star, ShieldCheck, Truck, ArrowLeft } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { AddToCartButton } from "@/components/AddToCartButton";
import { PRODUCTS } from "@/data/brickz";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  return { title: product ? product.name : "Product Details" };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  const related = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <>
      <PageBanner
        title={product.name}
        breadcrumb={product.name}
        parentLabel="Shop"
        parentHref="/shop"
        background="/images/brickz/inner_banner_10.jpg"
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/shop"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#59585D] hover:text-[#1C1C1D]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Equipment Shop
          </Link>

          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="overflow-hidden rounded-2xl border border-[#E5E5E7] bg-[#F6F6F6] lg:col-span-6">
              <img
                src={product.image}
                alt={product.name}
                className="h-[460px] w-full object-cover"
              />
            </div>

            <div className="lg:col-span-6">
              <span className="inline-block rounded bg-[#FED403] px-3 py-1 text-xs font-bold uppercase text-[#1C1C1D]">
                {product.category}
              </span>
              <h1 className="mt-3 font-display text-3xl font-bold text-[#1C1C1D] sm:text-4xl">
                {product.name}
              </h1>

              <div className="mt-3 flex items-center gap-4 text-sm text-[#59585D]">
                <span className="flex items-center gap-1 font-semibold text-[#1C1C1D]">
                  <Star className="h-4 w-4 fill-[#FED403] text-[#FED403]" />
                  {product.rating} ({product.reviews} reviews)
                </span>
                <span>SKU: {product.sku}</span>
                <span className="font-semibold text-emerald-700">In Stock</span>
              </div>

              <div className="mt-6 flex items-baseline gap-3">
                <span className="font-display text-4xl font-bold text-[#1C1C1D]">
                  ${product.price.toFixed(2)}
                </span>
                {product.oldPrice && (
                  <span className="text-lg text-[#59585D] line-through">
                    ${product.oldPrice.toFixed(2)}
                  </span>
                )}
              </div>

              <p className="mt-5 text-base leading-relaxed text-[#59585D]">
                {product.description}
              </p>

              <AddToCartButton product={product} />

              {/* Specs Table */}
              <div className="mt-9 rounded-xl border border-[#E5E5E7] bg-[#F6F6F6] p-6">
                <h2 className="font-display text-lg font-bold text-[#1C1C1D]">
                  Technical Specifications
                </h2>
                <dl className="mt-4 divide-y divide-[#E5E5E7] text-sm">
                  {product.specs.map((s) => (
                    <div
                      key={s.label}
                      className="flex items-center justify-between py-2.5"
                    >
                      <dt className="text-[#59585D]">{s.label}</dt>
                      <dd className="font-semibold text-[#1C1C1D]">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-lg border border-[#E5E5E7] p-4 text-xs font-semibold text-[#1C1C1D]">
                  <Truck className="h-5 w-5 text-[#1C1C1D]" />
                  <span>Direct Jobsite Delivery Available</span>
                </div>
                <div className="flex items-center gap-3 rounded-lg border border-[#E5E5E7] p-4 text-xs font-semibold text-[#1C1C1D]">
                  <ShieldCheck className="h-5 w-5 text-[#1C1C1D]" />
                  <span>Commercial Contractor Warranty</span>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          <div className="mt-20 border-t border-[#E5E5E7] pt-16">
            <h2 className="font-display text-3xl font-bold text-[#1C1C1D]">
              Related Equipment
            </h2>
            <div className="mt-8 grid gap-7 sm:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/shop/${r.slug}`}
                  className="group overflow-hidden rounded-2xl border border-[#E5E5E7] bg-white transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="h-56 overflow-hidden">
                    <img
                      src={r.image}
                      alt={r.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <div className="text-xs font-semibold uppercase text-[#59585D]">
                      {r.category}
                    </div>
                    <h3 className="mt-1 font-display text-xl font-bold text-[#1C1C1D]">
                      {r.name}
                    </h3>
                    <div className="mt-2 font-display text-lg font-bold text-[#1C1C1D]">
                      ${r.price.toFixed(2)}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
