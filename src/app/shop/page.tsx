import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { ShopGridClient } from "@/components/ShopGridClient";

export const metadata: Metadata = {
  title: "Equipment Shop",
};

export default function ShopPage() {
  return (
    <>
      <PageBanner
        title="Construction Equipment Shop"
        breadcrumb="Shop"
        background="/images/brickz/inner_banner_10.jpg"
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ShopGridClient />
        </div>
      </section>
    </>
  );
}
