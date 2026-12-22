"use client";

import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, MessageCircle, Clock } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useSite } from "./SiteProvider";
import { buildWhatsAppUrl, cleanWhatsAppDigits } from "@/lib/format";

export function Footer() {
  const { settings } = useSite();
  const hasPhone = Boolean(cleanWhatsAppDigits(settings.phone));
  const waHref = buildWhatsAppUrl(
    settings.whatsapp,
    `Hello ${settings.brandName}, I would like to inquire about a Dubai desert safari package.`
  );

  return (
    <footer className="bg-charcoal text-sand-100">
      <div className="container-luxury py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <BrandLogo dark />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-sand-200/75">
              Licensed desert tour operator based in Dubai, UAE. Private 4x4 red
              dune safaris, Arabian camp dining, overnight glamping, and open-dune
              buggy expeditions—direct from the dunes with no middlemen.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-amberx px-4 py-2 text-xs font-semibold text-white transition hover:bg-amberx-dark"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
              <Link
                href="/admin/login"
                className="text-xs font-medium text-sand-200/50 transition hover:text-sand-100"
              >
                Admin CMS
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-sand-200/75">
              <li>
                <Link href="/" className="transition hover:text-amberx-light">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/tours" className="transition hover:text-amberx-light">
                  Safari Packages
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-amberx-light">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="transition hover:text-amberx-light">
                  Photo Gallery
                </Link>
              </li>
              <li>
                <Link href="/blog" className="transition hover:text-amberx-light">
                  Desert Guide Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-amberx-light">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Tours */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">
              Signature Tours
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-sand-200/75">
              <li>
                <Link
                  href="/tours/evening-red-dunes-safari"
                  className="transition hover:text-amberx-light"
                >
                  Evening Red Dunes Safari
                </Link>
              </li>
              <li>
                <Link
                  href="/tours/morning-sunrise-desert-safari"
                  className="transition hover:text-amberx-light"
                >
                  Morning Sunrise Safari
                </Link>
              </li>
              <li>
                <Link
                  href="/tours/overnight-desert-glamping-safari"
                  className="transition hover:text-amberx-light"
                >
                  Overnight Glamping Safari
                </Link>
              </li>
              <li>
                <Link
                  href="/tours/private-vip-luxury-safari"
                  className="transition hover:text-amberx-light"
                >
                  Private VIP Candlelit Safari
                </Link>
              </li>
              <li>
                <Link
                  href="/tours/can-am-dune-buggy-adventure"
                  className="transition hover:text-amberx-light"
                >
                  Can-Am Dune Buggy Tour
                </Link>
              </li>
              <li>
                <Link
                  href="/tours/quad-bike-open-desert-ride"
                  className="transition hover:text-amberx-light"
                >
                  Open Desert Quad Biking
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">
              Contact & Desk
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-sand-200/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amberx-light" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amberx-light" />
                {hasPhone ? (
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                    className="transition hover:text-amberx-light"
                  >
                    {settings.phone}
                  </a>
                ) : (
                  <span>{settings.phone}</span>
                )}
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-amberx-light" />
                <a
                  href={`mailto:${settings.email}`}
                  className="transition hover:text-amberx-light"
                >
                  {settings.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amberx-light" />
                <span>{settings.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-sand-200/60 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {settings.brandName}. All rights reserved. ·{" "}
            <a
              href={settings.domain}
              className="text-sand-200/80 hover:text-amberx-light"
            >
              dunedesertsafari.com
            </a>
          </p>
          <p>Pay on arrival · AED · USD · EUR · GBP · Visa & Mastercard</p>
        </div>
      </div>
    </footer>
  );
}
