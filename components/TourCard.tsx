"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock, Star, CheckCircle2, ArrowRight } from "lucide-react";
import type { Tour } from "@/lib/types";
import { useSite } from "./SiteProvider";
import { calculateDiscountPercent, formatPrice } from "@/lib/format";

export function TourCard({ tour }: { tour: Tour }) {
  const { currency, settings } = useSite();
  const discountPct = calculateDiscountPercent(tour.originalPriceAed, tour.priceAed);
  const cover = tour.images?.[0] || "/images/camel-sunset.jpg";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sand-200/90 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
      {/* Photo */}
      <Link
        href={`/tours/${tour.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-sand-100"
      >
        <Image
          src={cover}
          alt={tour.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-transparent to-transparent" />

        {/* Top badges */}
        <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
          {tour.badge && (
            <span className="rounded-full bg-charcoal/90 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
              {tour.badge}
            </span>
          )}
          {discountPct > 0 && (
            <span className="rounded-full bg-amberx px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
              Save {discountPct}%
            </span>
          )}
        </div>

        {/* Bottom metadata on photo */}
        <div className="absolute inset-x-3.5 bottom-3 flex items-center justify-between text-xs font-medium text-white">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-charcoal/65 px-2.5 py-1 backdrop-blur-sm">
            <Clock className="h-3.5 w-3.5 text-amberx-light" />
            {tour.duration}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-charcoal/65 px-2.5 py-1 backdrop-blur-sm">
            <Star className="h-3.5 w-3.5 fill-amberx-light text-amberx-light" />
            {tour.rating.toFixed(1)}
            <span className="text-white/75">({tour.reviewCount})</span>
          </span>
        </div>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-amberx-dark">
          {tour.category}
        </p>

        <Link href={`/tours/${tour.slug}`} className="mt-1.5 block">
          <h3 className="font-display text-lg font-bold leading-snug text-charcoal transition group-hover:text-amberx-dark">
            {tour.title}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-charcoal/70">
          {tour.summary}
        </p>

        {/* Highlight Icons */}
        <ul className="mt-4 grid grid-cols-1 gap-1.5 border-t border-sand-100 pt-4 text-xs text-charcoal/80">
          {tour.highlights.slice(0, 4).map((item) => (
            <li key={item} className="flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-amberx" />
              <span className="truncate">{item}</span>
            </li>
          ))}
        </ul>

        {/* Price + Actions */}
        <div className="mt-auto pt-5">
          <div className="flex items-end justify-between border-t border-sand-100 pt-4">
            <div>
              <p className="text-[11px] font-medium text-charcoal/55">
                {tour.priceUnit}
              </p>
              <div className="mt-0.5 flex items-baseline gap-2">
                <span className="font-display text-2xl font-extrabold text-charcoal">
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
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <Link
              href={`/tours/${tour.slug}`}
              className="inline-flex items-center justify-center rounded-full border border-charcoal/15 bg-sand-50 px-4 py-2.5 text-xs font-semibold text-charcoal transition hover:border-charcoal/30 hover:bg-sand-100"
            >
              View Details
            </Link>
            <Link
              href={`/tours/${tour.slug}#booking-form`}
              className="inline-flex items-center justify-center gap-1 rounded-full bg-amberx px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-amberx-dark"
            >
              Book Now
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
