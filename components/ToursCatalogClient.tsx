"use client";

import React, { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import type { Tour } from "@/lib/types";
import { TourCard } from "./TourCard";

const CATEGORIES = [
  "All",
  "Evening Safari",
  "Morning Safari",
  "Overnight Safari",
  "Private VIP",
  "Dune Buggy",
  "Quad Bike",
];

export function ToursCatalogClient({ tours }: { tours: Tour[] }) {
  const searchParams = useSearchParams();
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "rating">(
    "featured"
  );

  useEffect(() => {
    const qp = searchParams.get("category");
    if (qp && CATEGORIES.includes(qp)) {
      setCategory(qp);
    }
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = tours.filter((t) => {
      const catOk = category === "All" || t.category === category;
      const textOk =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q);
      return catOk && textOk;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price-asc") return a.priceAed - b.priceAed;
      if (sortBy === "price-desc") return b.priceAed - a.priceAed;
      if (sortBy === "rating") return b.rating - a.rating;
      return (a.sortOrder ?? 99) - (b.sortOrder ?? 99);
    });
  }, [tours, category, query, sortBy]);

  return (
    <div>
      {/* Controls */}
      <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-sand-200 bg-white p-4 shadow-card lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                category === cat
                  ? "bg-charcoal text-white"
                  : "bg-sand-100 text-charcoal/75 hover:bg-sand-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40" />
            <input
              type="search"
              placeholder="Search packages..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-full border border-sand-200 bg-sand-50 py-2 pl-10 pr-4 text-xs text-charcoal focus:border-amberx focus:bg-white focus:outline-none sm:w-52"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as "featured" | "price-asc" | "price-desc" | "rating")
            }
            aria-label="Sort tours"
            className="rounded-full border border-sand-200 bg-sand-50 px-4 py-2 text-xs font-semibold text-charcoal focus:border-amberx focus:bg-white focus:outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-sand-200 bg-white p-12 text-center">
          <p className="font-display text-lg font-bold text-charcoal">
            No matching packages found
          </p>
          <p className="mt-1 text-sm text-charcoal/65">
            Try clearing your search or selecting another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className="btn-secondary mt-5"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      )}
    </div>
  );
}
