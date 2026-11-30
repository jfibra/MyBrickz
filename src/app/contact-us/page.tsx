import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { HomeContactSection } from "@/components/home/HomeContactSection";
import { OfficesStrip } from "@/components/OfficesStrip";

export const metadata: Metadata = {
  title: "Contact Us",
};

export default function ContactUsPage() {
  return (
    <>
      <PageBanner
        title="Contact Us"
        breadcrumb="Contact Us"
        background="/images/brickz/inner_banner_09.jpg"
      />
      <OfficesStrip />
      <HomeContactSection />
    </>
  );
}
