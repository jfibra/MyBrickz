import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { PricingSection } from "@/components/home/PricingSection";
import { HomeContactSection } from "@/components/home/HomeContactSection";

export const metadata: Metadata = {
  title: "Pricing Plan",
};

export default function PricingPlanPage() {
  return (
    <>
      <PageBanner
        title="Pricing Plan"
        breadcrumb="Pricing Plan"
        parentLabel="About Us"
        parentHref="/about-us"
        background="/images/brickz/inner_banner_06.jpg"
      />
      <PricingSection />
      <HomeContactSection />
    </>
  );
}
