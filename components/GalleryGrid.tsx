"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, Expand } from "lucide-react";
import type { GalleryItem } from "@/lib/types";

export function GalleryGrid({
  items,
  showFilter = false,
}: {
  items: GalleryItem[];
  showFilter?: boolean;
}) {
  const categories = ["All", ...Array.from(new Set(items.map((i) => i.category)))];
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const visible =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <div>
      {showFilter && (
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                activeCategory === cat
                  ? "bg-charcoal text-white"
                  : "border border-sand-200 bg-white text-charcoal/75 hover:bg-sand-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Masonry Columns */}
      <div className="columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3">
        {visible.map((item) => {
          const heightClass =
            item.aspect === "tall"
              ? "aspect-[3/4]"
              : item.aspect === "wide"
              ? "aspect-[16/10]"
              : "aspect-square";
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightbox(item)}
              className={`group relative block w-full break-inside-avoid overflow-hidden rounded-2xl bg-sand-100 text-left shadow-card transition hover:shadow-card-hover ${heightClass}`}
            >
              <Image
                src={item.imageUrl}
                alt={item.alt || item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-amberx-light">
                    {item.category}
                  </p>
                  <p className="mt-0.5 font-display text-sm font-semibold text-white">
                    {item.title}
                  </p>
                </div>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm">
                  <Expand className="h-4 w-4" />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-deep/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl bg-charcoal shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-charcoal/80 text-white transition hover:bg-amberx"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={lightbox.imageUrl}
                alt={lightbox.alt || lightbox.title}
                fill
                sizes="100vw"
                className="object-contain bg-charcoal-deep"
              />
            </div>
            <div className="flex items-center justify-between px-6 py-4 text-white">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-amberx-light">
                  {lightbox.category}
                </p>
                <p className="font-display text-base font-bold">{lightbox.title}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
