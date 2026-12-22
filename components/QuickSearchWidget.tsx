"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar, Users, Compass, ArrowRight } from "lucide-react";
import type { Tour } from "@/lib/types";

export function QuickSearchWidget({ tours }: { tours: Tour[] }) {
  const router = useRouter();
  const [slug, setSlug] = useState(tours[0]?.slug || "evening-red-dunes-safari");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("2");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (date) params.set("date", date);
    if (guests) params.set("adults", guests);
    const qs = params.toString();
    router.push(`/tours/${slug}${qs ? `?${qs}` : ""}#booking-form`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full rounded-2xl border border-white/15 bg-white p-3 shadow-float sm:rounded-3xl sm:p-4"
    >
      <div className="grid gap-3 md:grid-cols-12 md:items-end">
        <div className="md:col-span-5">
          <label
            htmlFor="hero-tour"
            className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-charcoal/60"
          >
            <Compass className="h-3.5 w-3.5 text-amberx" />
            Select Experience
          </label>
          <select
            id="hero-tour"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="w-full rounded-xl border border-sand-200 bg-sand-50 px-3.5 py-3 text-sm font-medium text-charcoal focus:border-amberx focus:bg-white focus:outline-none focus:ring-2 focus:ring-amberx/20"
          >
            {tours.map((t) => (
              <option key={t.id} value={t.slug}>
                {t.title}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="hero-date"
            className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-charcoal/60"
          >
            <Calendar className="h-3.5 w-3.5 text-amberx" />
            Preferred Date
          </label>
          <input
            id="hero-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={new Date().toISOString().split("T")[0]}
            className="w-full rounded-xl border border-sand-200 bg-sand-50 px-3.5 py-3 text-sm font-medium text-charcoal focus:border-amberx focus:bg-white focus:outline-none focus:ring-2 focus:ring-amberx/20"
          />
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="hero-guests"
            className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-charcoal/60"
          >
            <Users className="h-3.5 w-3.5 text-amberx" />
            Guests
          </label>
          <select
            id="hero-guests"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="w-full rounded-xl border border-sand-200 bg-sand-50 px-3.5 py-3 text-sm font-medium text-charcoal focus:border-amberx focus:bg-white focus:outline-none focus:ring-2 focus:ring-amberx/20"
          >
            {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "Guest" : "Guests"}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <button
            type="submit"
            className="inline-flex h-[46px] w-full items-center justify-center gap-1.5 rounded-xl bg-amberx px-4 text-sm font-semibold text-white transition hover:bg-amberx-dark"
          >
            Check Date
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </form>
  );
}
