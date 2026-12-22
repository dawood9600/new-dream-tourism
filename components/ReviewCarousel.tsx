"use client";

import React, { useState } from "react";
import { Star, ChevronLeft, ChevronRight, BadgeCheck } from "lucide-react";
import type { Review } from "@/lib/types";

export function ReviewCarousel({ reviews }: { reviews: Review[] }) {
  const [index, setIndex] = useState(0);
  if (!reviews.length) return null;

  const visibleCount = Math.min(3, reviews.length);

  const prev = () => setIndex((i) => (i - 1 + reviews.length) % reviews.length);
  const next = () => setIndex((i) => (i + 1) % reviews.length);

  const displayed: Review[] = [];
  for (let i = 0; i < visibleCount; i++) {
    displayed.push(reviews[(index + i) % reviews.length]);
  }

  return (
    <div>
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-amberx-dark">
            Guest Stories
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">
            Trusted by Travelers Worldwide
          </h2>
        </div>

        <div className="hidden items-center gap-2 sm:flex">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous reviews"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-sand-200 bg-white text-charcoal transition hover:border-amberx hover:text-amberx"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next reviews"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-sand-200 bg-white text-charcoal transition hover:border-amberx hover:text-amberx"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {displayed.map((review) => (
          <article
            key={review.id}
            className="flex h-full flex-col rounded-2xl border border-sand-200 bg-white p-6 shadow-card"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < review.rating
                        ? "fill-amberx-light text-amberx-light"
                        : "text-sand-200"
                    }`}
                  />
                ))}
              </div>
              <span className="rounded-full bg-sand-100 px-2.5 py-1 text-[11px] font-semibold text-charcoal/70">
                {review.platform}
              </span>
            </div>

            <p className="mt-4 flex-1 text-sm leading-relaxed text-charcoal/80">
              “{review.comment}”
            </p>

            <div className="mt-6 border-t border-sand-100 pt-4">
              <div className="flex items-center gap-1.5">
                <p className="font-display text-sm font-bold text-charcoal">
                  {review.author}
                </p>
                {review.verified && (
                  <BadgeCheck className="h-4 w-4 text-amberx" aria-label="Verified guest" />
                )}
              </div>
              <p className="mt-0.5 text-xs text-charcoal/55">
                {review.country} · {review.tourTitle}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Mobile controls */}
      <div className="mt-6 flex items-center justify-center gap-3 sm:hidden">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous reviews"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-sand-200 bg-white text-charcoal"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="text-xs font-medium text-charcoal/60">
          {index + 1} / {reviews.length}
        </span>
        <button
          type="button"
          onClick={next}
          aria-label="Next reviews"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-sand-200 bg-white text-charcoal"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
