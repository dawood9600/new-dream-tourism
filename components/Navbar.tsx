"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useSite } from "./SiteProvider";
import { cleanWhatsAppDigits } from "@/lib/format";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Safari Packages", href: "/tours" },
  { label: "Dune Buggy & Quad Bike", href: "/tours?category=Dune+Buggy" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { currency, setCurrency, settings } = useSite();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isHome = pathname === "/";
  const useLightText = isHome && !scrolled && !open;
  const hasPhone = Boolean(cleanWhatsAppDigits(settings.phone));

  return (
    <>
      {settings.announcement && (
        <div className="bg-charcoal text-sand-100">
          <div className="container-luxury flex h-9 items-center justify-between text-xs">
            <p className="truncate font-medium text-sand-100/90">
              {settings.announcement}
            </p>
            {hasPhone ? (
              <a
                href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                className="ml-4 hidden shrink-0 items-center gap-1.5 font-medium text-amberx-light hover:text-white sm:inline-flex"
              >
                <Phone className="h-3.5 w-3.5" />
                {settings.phone}
              </a>
            ) : (
              <span className="ml-4 hidden shrink-0 items-center gap-1.5 font-medium text-amberx-light/90 sm:inline-flex">
                <Phone className="h-3.5 w-3.5" />
                {settings.phone}
              </span>
            )}
          </div>
        </div>
      )}

      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled || open || !isHome
            ? "border-b border-sand-200/80 bg-sand-50/95 backdrop-blur-md shadow-sm"
            : "border-b border-white/10 bg-charcoal-deep/45 backdrop-blur-md"
        }`}
      >
        <div className="container-luxury flex h-[72px] items-center justify-between gap-4">
          <Link href="/" className="shrink-0 focus:outline-none">
            <BrandLogo dark={useLightText} />
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 xl:flex"
          >
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href.split("?")[0]);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium transition ${
                    useLightText
                      ? active
                        ? "bg-white/15 text-white"
                        : "text-white/85 hover:bg-white/10 hover:text-white"
                      : active
                      ? "bg-sand-100 text-charcoal"
                      : "text-charcoal/75 hover:bg-sand-100/70 hover:text-charcoal"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            {/* AED / USD Currency Switcher */}
            <div
              role="group"
              aria-label="Currency selector"
              className={`hidden items-center rounded-full border p-0.5 text-xs font-semibold sm:inline-flex ${
                useLightText
                  ? "border-white/25 bg-white/10"
                  : "border-sand-200 bg-white"
              }`}
            >
              {(["AED", "USD"] as const).map((code) => {
                const selected = currency === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setCurrency(code)}
                    className={`rounded-full px-2.5 py-1 transition ${
                      selected
                        ? "bg-amberx text-white shadow-sm"
                        : useLightText
                        ? "text-white/80 hover:text-white"
                        : "text-charcoal/65 hover:text-charcoal"
                    }`}
                  >
                    {code}
                  </button>
                );
              })}
            </div>

            <Link
              href="/tours"
              className="hidden whitespace-nowrap rounded-full bg-amberx px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-amberx-dark sm:inline-flex"
            >
              Book Now
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition xl:hidden ${
                useLightText
                  ? "border-white/25 bg-white/10 text-white"
                  : "border-sand-200 bg-white text-charcoal"
              }`}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {open && (
          <div className="border-t border-sand-200 bg-white px-4 pb-6 pt-3 shadow-lg xl:hidden">
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-charcoal transition hover:bg-sand-100"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="mt-4 flex items-center justify-between border-t border-sand-200 pt-4">
              <div className="inline-flex items-center rounded-full border border-sand-200 bg-sand-50 p-0.5 text-xs font-semibold">
                {(["AED", "USD"] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setCurrency(code)}
                    className={`rounded-full px-3.5 py-1.5 transition ${
                      currency === code
                        ? "bg-amberx text-white"
                        : "text-charcoal/70"
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>

              <Link href="/tours" className="btn-primary py-2.5">
                Book Now
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
