"use client";

import React from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { useSite } from "./SiteProvider";
import { buildWhatsAppUrl } from "@/lib/format";

export function WhatsAppFloat() {
  const { settings } = useSite();
  const waHref = buildWhatsAppUrl(
    settings.whatsapp,
    `Hi ${settings.brandName}, I'd like to check availability for a Dubai desert safari.`
  );

  return (
    <>
      {/* Floating WhatsApp Button */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-20 right-4 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#1F9D55] px-4 py-3 text-sm font-semibold text-white shadow-float transition hover:scale-105 hover:bg-[#198747] md:bottom-6 md:right-6"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      {/* Sticky Mobile CTA Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-sand-200 bg-white/95 px-4 py-3 backdrop-blur-md md:hidden">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-charcoal">
              No advance payment
            </p>
            <p className="truncate text-[11px] text-charcoal/60">
              Free Dubai pickup · Instant confirmation
            </p>
          </div>
          <Link href="/tours" className="btn-primary shrink-0 px-5 py-2.5 text-xs">
            Book Now
          </Link>
        </div>
      </div>
    </>
  );
}
