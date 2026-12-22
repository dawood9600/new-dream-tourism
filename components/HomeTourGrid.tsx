"use client";

import React, { useState } from "react";
import type { Tour } from "@/lib/types";
import { TourCard } from "./TourCard";

const FILTER_TABS = [
  { label: "All Experiences", value: "all" },
  { label: "Desert Safaris", value: "safari" },
  { label: "Private VIP", value: "vip" },
  { label: "Dune Buggy & Quad", value: "motors" },
];

export function HomeTourGrid({ tours }: { tours: Tour[] }) {
  const [tab, setTab] = useState("all");

  const filtered = tours.filter((t) => {
    if (tab === "all") return true;
    if (tab === "safari") {
      return (
        t.category === "Evening Safari" ||
        t.category === "Morning Safari" ||
        t.category === "Overnight Safari"
      );
    }
    if (tab === "vip") return t.category === "Private VIP";
    if (tab === "motors") {
      return t.category === "Dune Buggy" || t.category === "Quad Bike";
    }
    return true;
  });

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {FILTER_TABS.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => setTab(item.value)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
              tab === item.value
                ? "bg-charcoal text-white shadow-sm"
                : "border border-sand-200 bg-white text-charcoal/75 hover:border-charcoal/25 hover:text-charcoal"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((tour) => (
          <TourCard key={tour.id} tour={tour} />
        ))}
      </div>
    </div>
  );
}
