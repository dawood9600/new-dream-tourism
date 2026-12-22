"use client";

import React from "react";
import { Mail, MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { useSite } from "./SiteProvider";
import { buildWhatsAppUrl, cleanWhatsAppDigits } from "@/lib/format";

export function ContactInfoPanel() {
  const { settings } = useSite();
  const hasPhone = Boolean(cleanWhatsAppDigits(settings.phone));
  const waHref = buildWhatsAppUrl(
    settings.whatsapp,
    `Hello ${settings.brandName}, I have a question about booking a desert safari in Dubai.`
  );

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-sand-200 bg-white p-6 shadow-card sm:p-8">
        <h2 className="font-display text-2xl font-bold text-charcoal">
          Direct Reservations Desk
        </h2>
        <p className="mt-1.5 text-sm text-charcoal/65">
          Speak straight with our operations team in Dubai for same-day pickups,
          private SUVs, or custom camp requests.
        </p>

        <div className="mt-6 space-y-4">
          <div className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amberx-soft text-amberx-dark">
              <Phone className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/55">
                Phone & WhatsApp
              </p>
              {hasPhone ? (
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="text-sm font-bold text-charcoal hover:text-amberx-dark"
                >
                  {settings.phone}
                </a>
              ) : (
                <p className="text-sm font-bold text-charcoal">{settings.phone}</p>
              )}
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amberx-soft text-amberx-dark">
              <Mail className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/55">
                Email
              </p>
              <a
                href={`mailto:${settings.email}`}
                className="text-sm font-bold text-charcoal hover:text-amberx-dark"
              >
                {settings.email}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amberx-soft text-amberx-dark">
              <MapPin className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/55">
                Location
              </p>
              <p className="text-sm font-semibold text-charcoal">{settings.address}</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amberx-soft text-amberx-dark">
              <Clock className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/55">
                Operating Hours
              </p>
              <p className="text-sm font-semibold text-charcoal">{settings.hours}</p>
            </div>
          </div>
        </div>

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1F9D55] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#198747]"
        >
          <MessageCircle className="h-5 w-5" />
          Chat Instantly on WhatsApp
        </a>
      </div>

      {/* Styled Map Placeholder */}
      <div className="overflow-hidden rounded-3xl border border-sand-200 bg-charcoal shadow-card">
        <div className="relative flex aspect-[16/10] flex-col items-center justify-center bg-[radial-gradient(circle_at_30%_30%,#273244,#0F141F)] p-6 text-center text-white">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-amberx/20 text-amberx-light">
            <MapPin className="h-6 w-6" />
          </span>
          <h3 className="mt-3 font-display text-lg font-bold">
            Lahbab Red Dunes · Dubai, UAE
          </h3>
          <p className="mt-1 max-w-xs text-xs text-sand-200/75">
            Free door-to-door 4x4 pickup across Downtown, Dubai Marina, Palm Jumeirah,
            JBR, Deira & Cruise Terminals.
          </p>
          <span className="mt-4 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium text-sand-100/80">
            24.9796° N, 55.5653° E · Map embed ready
          </span>
        </div>
      </div>
    </div>
  );
}
