"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone,
  Mail,
  Clock,
  ChevronDown,
  ShoppingBag,
  Menu,
  X,
  ArrowUpRight,
  MapPin,
} from "lucide-react";
import { SITE_INFO } from "@/data/brickz";
import { useCart } from "./CartContext";

interface NavChild {
  label: string;
  href: string;
}

interface NavGroup {
  label: string;
  href: string;
  children?: NavChild[];
}

const NAV_ITEMS: NavGroup[] = [
  {
    label: "Home",
    href: "/",
    children: [
      { label: "Smart Construction (Main)", href: "/" },
      { label: "About Our Company", href: "/about-us" },
      { label: "Mission & Vision", href: "/mission-vision" },
      { label: "Work Process", href: "/work-process" },
    ],
  },
  {
    label: "About Us",
    href: "/about-us",
    children: [
      { label: "About Us", href: "/about-us" },
      { label: "Mission & Vision", href: "/mission-vision" },
      { label: "Our Team", href: "/our-team" },
      { label: "Clients & Partners", href: "/client-reviews-partners" },
      { label: "Pricing Plan", href: "/pricing-plan" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All Services", href: "/services" },
      { label: "General Contracting", href: "/services/general-contracting" },
      { label: "Planning, Design & Build", href: "/services/planning-design-build" },
      { label: "Renovation & Remodeling", href: "/services/renovation-remodeling" },
      { label: "Project Management", href: "/services/project-management" },
      { label: "Structural & Civil Works", href: "/services/structural-civil-works" },
      { label: "Finishing Services", href: "/services/finishing-services" },
    ],
  },
  {
    label: "Pages",
    href: "/projects",
    children: [
      { label: "Projects Portfolio", href: "/projects" },
      { label: "Project Details", href: "/projects/urban-nest-project" },
      { label: "Industries We Serve", href: "/industries-we-serve" },
      { label: "Work Process", href: "/work-process" },
      { label: "Appointment", href: "/appointment" },
      { label: "Shop Equipment", href: "/shop" },
      { label: "Cart", href: "/cart" },
      { label: "Checkout", href: "/checkout" },
    ],
  },
  {
    label: "Blog",
    href: "/blog",
    children: [
      { label: "Blog Classic", href: "/blog" },
      {
        label: "Featured Article",
        href: "/blog/how-quality-construction-impacts-long-term-durability",
      },
    ],
  },
  {
    label: "Contact Us",
    href: "/contact-us",
  },
];

export function Header() {
  const pathname = usePathname();
  const { totalItems } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileOpenGroup, setMobileOpenGroup] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Top Info Bar */}
      <div className="hidden border-b border-white/10 bg-[#1C1C1D] text-xs text-neutral-300 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <a
              href={`tel:${SITE_INFO.phone}`}
              className="flex items-center gap-2 transition hover:text-[#FED403]"
            >
              <Phone className="h-3.5 w-3.5 text-[#FED403]" />
              <span>{SITE_INFO.phone}</span>
            </a>
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="flex items-center gap-2 transition hover:text-[#FED403]"
            >
              <Mail className="h-3.5 w-3.5 text-[#FED403]" />
              <span>{SITE_INFO.email}</span>
            </a>
            <span className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-[#FED403]" />
              <span>{SITE_INFO.hours}</span>
            </span>
          </div>
          <div className="flex items-center gap-5">
            <Link href="/appointment" className="transition hover:text-[#FED403]">
              Book Appointment
            </Link>
            <Link href="/shop" className="transition hover:text-[#FED403]">
              Equipment Shop
            </Link>
            <Link href="/faq" className="transition hover:text-[#FED403]">
              Help & FAQ
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-[#E5E5E7] bg-white/95 shadow-sm backdrop-blur-md"
            : "border-b border-[#E5E5E7]/70 bg-white"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <img
              src={SITE_INFO.logoDark}
              alt="MyBricz Construction"
              className="h-11 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    item.children?.some((c) => c.href === pathname);

              return (
                <div key={item.label} className="group relative">
                  <Link
                    href={item.href}
                    className={`flex items-center gap-1 px-4 py-2.5 text-[15px] font-semibold transition ${
                      isActive
                        ? "text-[#1C1C1D]"
                        : "text-[#313131] hover:text-[#1C1C1D]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.children && (
                      <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" />
                    )}
                    {isActive && (
                      <span className="absolute right-4 bottom-0 left-4 h-0.5 rounded-full bg-[#FED403]" />
                    )}
                  </Link>

                  {item.children && (
                    <div className="invisible absolute top-full left-0 z-50 w-60 translate-y-2 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                      <div className="overflow-hidden rounded-lg border border-[#E5E5E7] bg-white py-2 shadow-xl">
                        {item.children.map((child) => (
                          <Link
                            key={child.href + child.label}
                            href={child.href}
                            className={`flex items-center justify-between px-5 py-2.5 text-sm font-medium transition ${
                              pathname === child.href
                                ? "bg-[#FED403]/15 font-semibold text-[#1C1C1D]"
                                : "text-[#59585D] hover:bg-[#F6F6F6] hover:text-[#1C1C1D]"
                            }`}
                          >
                            <span>{child.label}</span>
                            {pathname === child.href && (
                              <span className="h-1.5 w-1.5 rounded-full bg-[#FED403]" />
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <Link
              href="/cart"
              aria-label="Shopping Cart"
              className="relative flex h-10 w-10 items-center justify-center rounded-md border border-[#E5E5E7] text-[#1C1C1D] transition hover:border-[#FED403] hover:bg-[#FED403]/15"
            >
              <ShoppingBag className="h-4.5 w-4.5" />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FED403] px-1 text-[11px] font-bold text-[#1C1C1D]">
                  {totalItems}
                </span>
              )}
            </Link>

            <Link href="/appointment" className="btn-brickz hidden sm:inline-flex">
              Get Free Quote
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-md bg-[#1C1C1D] text-white transition hover:bg-[#FED403] hover:text-[#1C1C1D]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Offcanvas Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-full max-w-sm flex-col overflow-y-auto bg-[#1C1C1D] p-6 text-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <img
                src={SITE_INFO.footerLogo}
                alt="MyBricz Construction"
                className="h-10 w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-white transition hover:bg-[#FED403] hover:text-[#1C1C1D]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Mobile Nav Accordion */}
            <nav className="mt-6 space-y-1 lg:hidden">
              {NAV_ITEMS.map((item) => {
                const open = mobileOpenGroup === item.label;
                return (
                  <div key={item.label} className="border-b border-white/10 pb-1">
                    {item.children ? (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setMobileOpenGroup(open ? null : item.label)
                          }
                          className="flex w-full items-center justify-between py-3 text-left text-base font-semibold text-white"
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={`h-4 w-4 text-[#FED403] transition-transform ${
                              open ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {open && (
                          <div className="mb-2 space-y-1 pl-4">
                            {item.children.map((child) => (
                              <Link
                                key={child.href + child.label}
                                href={child.href}
                                className="block py-2 text-sm text-neutral-300 transition hover:text-[#FED403]"
                              >
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        className="block py-3 text-base font-semibold text-white hover:text-[#FED403]"
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Company Info (visible on desktop offcanvas & below mobile nav) */}
            <div className="mt-8 space-y-6">
              <div>
                <h4 className="font-display text-lg font-bold text-white">
                  Smart Construction Partner
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  Brickz delivers modern commercial, residential, industrial, and
                  civil construction built with structural strength and precision.
                </p>
              </div>

              <div className="space-y-3 text-sm text-neutral-300">
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FED403]" />
                  <span>{SITE_INFO.address}</span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#FED403]" />
                  <a href={`tel:${SITE_INFO.phone}`} className="hover:text-[#FED403]">
                    {SITE_INFO.phone}
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#FED403]" />
                  <a href={`mailto:${SITE_INFO.email}`} className="hover:text-[#FED403]">
                    {SITE_INFO.email}
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-[#FED403]" />
                  <span>{SITE_INFO.hours}</span>
                </p>
              </div>

              <div className="pt-2">
                <Link href="/appointment" className="btn-brickz w-full">
                  Request Free Estimate
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
