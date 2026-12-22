"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  ShieldCheck,
  MessageCircle,
  Loader2,
  AlertCircle,
} from "lucide-react";
import type { Tour } from "@/lib/types";
import { useSite } from "./SiteProvider";
import { buildWhatsAppUrl, formatPrice } from "@/lib/format";
import { submitInquiry } from "@/lib/data";

export function BookingForm({ tour }: { tour: Tour }) {
  const { currency, settings } = useSite();
  const searchParams = useSearchParams();

  const [date, setDate] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [pickupLocation, setPickupLocation] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    id: string;
    demo: boolean;
  } | null>(null);

  useEffect(() => {
    const qpDate = searchParams.get("date");
    const qpAdults = searchParams.get("adults");
    if (qpDate) setDate(qpDate);
    if (qpAdults) {
      const parsed = Number.parseInt(qpAdults, 10);
      if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 50) {
        setAdults(parsed);
      }
    }
  }, [searchParams]);

  const isVehiclePricing =
    tour.priceUnit.toLowerCase().includes("4x4") ||
    tour.priceUnit.toLowerCase().includes("buggy");

  const estimatedTotalAed = isVehiclePricing
    ? tour.priceAed
    : tour.priceAed * adults + Math.round(tour.priceAed * 0.75 * children);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!phone.trim() || phone.trim().length < 6) {
      setError("Please enter a valid phone or WhatsApp number.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitInquiry({
        type: "booking",
        name,
        email,
        phone,
        tourId: tour.id,
        tourTitle: tour.title,
        tourSlug: tour.slug,
        date: date || undefined,
        adults,
        children,
        pickupLocation,
        specialRequests,
        estimatedTotalAed,
        currency,
      });
      setSubmitted(res);
    } catch {
      setError(
        "We could not submit your request right now. Please try again or reach us directly on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappQuickUrl = buildWhatsAppUrl(
    settings.whatsapp,
    `Hello ${settings.brandName}, I'd like to book:\n• Tour: ${tour.title}\n• Date: ${
      date || "Flexible"
    }\n• Guests: ${adults} Adults${children > 0 ? `, ${children} Children` : ""}\n• Pickup: ${
      pickupLocation || "Dubai Hotel"
    }\n• Name: ${name || "Guest"}`
  );

  if (submitted) {
    return (
      <div
        id="booking-form"
        className="rounded-3xl border border-sand-200 bg-white p-6 shadow-card sm:p-7"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-display text-xl font-bold text-charcoal">
          Booking Request Received
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
          Thank you, <span className="font-semibold text-charcoal">{name}</span>. Our
          Dubai reservations team will confirm your pickup window shortly via
          WhatsApp or email.
        </p>

        <div className="mt-5 space-y-2 rounded-2xl bg-sand-50 p-4 text-xs text-charcoal/80">
          <div className="flex justify-between gap-2">
            <span className="text-charcoal/55">Tour</span>
            <span className="text-right font-semibold">{tour.shortTitle}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-charcoal/55">Date</span>
            <span className="font-semibold">{date || "To be confirmed"}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-charcoal/55">Guests</span>
            <span className="font-semibold">
              {adults} Adults{children > 0 ? `, ${children} Children` : ""}
            </span>
          </div>
          <div className="flex justify-between gap-2 border-t border-sand-200 pt-2">
            <span className="text-charcoal/55">Est. Total (Pay on arrival)</span>
            <span className="font-bold text-amberx-dark">
              {formatPrice(estimatedTotalAed, currency, settings.aedToUsdRate)}
            </span>
          </div>
        </div>

        {submitted.demo && (
          <p className="mt-3 rounded-xl bg-amberx-soft px-3 py-2 text-[11px] font-medium text-amberx-dark">
            Preview mode: connect Firebase keys in <code>.env.local</code> to store
            live inquiries in Firestore.
          </p>
        )}

        <div className="mt-5 flex flex-col gap-2.5">
          <a
            href={whatsappQuickUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1F9D55] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#198747]"
          >
            <MessageCircle className="h-4 w-4" />
            Confirm Faster on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(null)}
            className="btn-secondary w-full py-2.5 text-xs"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      id="booking-form"
      className="rounded-3xl border border-sand-200 bg-white p-6 shadow-card sm:p-7"
    >
      {/* Price Header */}
      <div className="border-b border-sand-100 pb-5">
        <div className="flex items-baseline justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-charcoal/55">Starting from</p>
            <div className="mt-0.5 flex items-baseline gap-2">
              <span className="font-display text-3xl font-extrabold text-charcoal">
                {formatPrice(tour.priceAed, currency, settings.aedToUsdRate)}
              </span>
              {tour.originalPriceAed > tour.priceAed && (
                <span className="text-sm font-medium text-charcoal/40 line-through">
                  {formatPrice(
                    tour.originalPriceAed,
                    currency,
                    settings.aedToUsdRate
                  )}
                </span>
              )}
            </div>
            <p className="mt-0.5 text-xs text-charcoal/60">{tour.priceUnit}</p>
          </div>
          <span className="rounded-full bg-amberx-soft px-3 py-1 text-[11px] font-semibold text-amberx-dark">
            Pay on Arrival
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        {error && (
          <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div>
          <label htmlFor="bk-date" className="label-field">
            Preferred Tour Date
          </label>
          <input
            id="bk-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={new Date().toISOString().split("T")[0]}
            className="input-field"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="bk-adults" className="label-field">
              Adults
            </label>
            <input
              id="bk-adults"
              type="number"
              min={1}
              max={50}
              value={adults}
              onChange={(e) =>
                setAdults(Math.max(1, Math.min(50, Number(e.target.value) || 1)))
              }
              className="input-field"
            />
          </div>
          <div>
            <label htmlFor="bk-children" className="label-field">
              Children (3–10)
            </label>
            <input
              id="bk-children"
              type="number"
              min={0}
              max={50}
              value={children}
              onChange={(e) =>
                setChildren(Math.max(0, Math.min(50, Number(e.target.value) || 0)))
              }
              className="input-field"
            />
          </div>
        </div>

        <div>
          <label htmlFor="bk-pickup" className="label-field">
            Pickup Location / Hotel
          </label>
          <input
            id="bk-pickup"
            type="text"
            placeholder="e.g., Address Downtown, Dubai Marina"
            value={pickupLocation}
            onChange={(e) => setPickupLocation(e.target.value)}
            className="input-field"
          />
        </div>

        <div>
          <label htmlFor="bk-name" className="label-field">
            Full Name *
          </label>
          <input
            id="bk-name"
            type="text"
            required
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input-field"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="bk-email" className="label-field">
              Email
            </label>
            <input
              id="bk-email"
              type="email"
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label htmlFor="bk-phone" className="label-field">
              Phone / WhatsApp *
            </label>
            <input
              id="bk-phone"
              type="tel"
              required
              placeholder="+971 50 ..."
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="input-field"
            />
          </div>
        </div>

        <div>
          <label htmlFor="bk-notes" className="label-field">
            Special Requests
          </label>
          <textarea
            id="bk-notes"
            rows={3}
            placeholder="Child seat, vegetarian meals, birthday setup, quad bike add-on..."
            value={specialRequests}
            onChange={(e) => setSpecialRequests(e.target.value)}
            className="input-field resize-none"
          />
        </div>

        {/* Estimate bar */}
        <div className="flex items-center justify-between rounded-xl bg-sand-50 px-4 py-3 text-sm">
          <span className="font-medium text-charcoal/70">Estimated Total</span>
          <span className="font-display text-lg font-extrabold text-charcoal">
            {formatPrice(estimatedTotalAed, currency, settings.aedToUsdRate)}
          </span>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="btn-primary w-full py-3.5 text-sm"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending Request...
            </>
          ) : (
            "Reserve Now — Pay on Arrival"
          )}
        </button>

        <a
          href={whatsappQuickUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#1F9D55]/30 bg-[#1F9D55]/5 px-5 py-2.5 text-xs font-semibold text-[#166534] transition hover:bg-[#1F9D55]/10"
        >
          <MessageCircle className="h-4 w-4" />
          Quick Book via WhatsApp
        </a>

        <p className="flex items-center justify-center gap-1.5 pt-1 text-[11px] text-charcoal/55">
          <ShieldCheck className="h-3.5 w-3.5 text-amberx" />
          No credit card charged online · Free cancellation up to 24 hrs
        </p>
      </form>
    </div>
  );
}
