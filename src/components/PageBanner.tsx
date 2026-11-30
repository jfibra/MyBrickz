import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageBannerProps {
  title: string;
  breadcrumb: string;
  parentLabel?: string;
  parentHref?: string;
  background?: string;
}

export function PageBanner({
  title,
  breadcrumb,
  parentLabel,
  parentHref,
  background = "/images/brickz/inner_banner_01.jpg",
}: PageBannerProps) {
  return (
    <section
      className="relative overflow-hidden bg-[#1C1C1D] py-24 md:py-32"
      style={{
        backgroundImage: `url('${background}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-[#1C1C1D]/92 via-[#1C1C1D]/80 to-[#1C1C1D]/65" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#FED403]/40 bg-[#FED403]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#FED403]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FED403]" />
            MyBricz Construction
          </div>
          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <nav
            aria-label="Breadcrumb"
            className="mt-5 flex flex-wrap items-center gap-2 text-sm text-neutral-300"
          >
            <Link href="/" className="transition hover:text-[#FED403]">
              Home
            </Link>
            {parentLabel && parentHref && (
              <>
                <ChevronRight className="h-4 w-4 text-[#FED403]" />
                <Link href={parentHref} className="transition hover:text-[#FED403]">
                  {parentLabel}
                </Link>
              </>
            )}
            <ChevronRight className="h-4 w-4 text-[#FED403]" />
            <span className="font-medium text-[#FED403]">{breadcrumb}</span>
          </nav>
        </div>
      </div>
    </section>
  );
}
