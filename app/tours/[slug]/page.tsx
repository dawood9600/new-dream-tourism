import React, { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  Clock,
  Star,
  MapPin,
  Check,
  X,
  CalendarClock,
} from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { TourGallery } from "@/components/TourGallery";
import { FaqAccordion } from "@/components/FaqAccordion";
import { BookingForm } from "@/components/BookingForm";
import { TourCard } from "@/components/TourCard";
import { fetchActiveTours, fetchTourBySlug } from "@/lib/data";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tour = await fetchTourBySlug(slug);
  if (!tour) {
    return { title: "Tour Not Found" };
  }
  return {
    title: tour.title,
    description: tour.summary,
    openGraph: {
      title: `${tour.title} | New Dream Tourism LLC`,
      description: tour.summary,
      images: tour.images?.[0] ? [{ url: tour.images[0] }] : undefined,
    },
  };
}

export default async function TourDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [tour, allTours] = await Promise.all([
    fetchTourBySlug(slug),
    fetchActiveTours(),
  ]);

  if (!tour) {
    notFound();
  }

  const related = allTours.filter((t) => t.slug !== tour.slug).slice(0, 3);

  return (
    <PublicShell>
      {/* Breadcrumb header */}
      <div className="border-b border-sand-200 bg-white">
        <div className="container-luxury py-4">
          <Link
            href="/tours"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal/70 transition hover:text-amberx-dark"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to all safari packages
          </Link>
        </div>
      </div>

      <section className="py-10 sm:py-14">
        <div className="container-luxury">
          {/* Title Block */}
          <div className="mb-8 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-amberx-soft px-3 py-1 text-xs font-semibold text-amberx-dark">
                {tour.category}
              </span>
              {tour.badge && (
                <span className="rounded-full bg-charcoal px-3 py-1 text-xs font-semibold text-white">
                  {tour.badge}
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-charcoal">
                <Star className="h-4 w-4 fill-amberx-light text-amberx-light" />
                {tour.rating.toFixed(1)} ({tour.reviewCount} reviews)
              </span>
            </div>

            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl lg:text-5xl">
              {tour.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-charcoal/75">
              {tour.summary}
            </p>
          </div>

          {/* 2-Column Main Layout */}
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Content */}
            <div className="space-y-10 lg:col-span-7 xl:col-span-8">
              <TourGallery images={tour.images} title={tour.title} />

              {/* Timing Strip */}
              <div className="grid gap-4 rounded-2xl border border-sand-200 bg-white p-5 sm:grid-cols-3">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sand-100 text-amberx-dark">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-charcoal/55">
                      Duration
                    </p>
                    <p className="text-sm font-bold text-charcoal">{tour.duration}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sand-100 text-amberx-dark">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-charcoal/55">
                      Pickup Window
                    </p>
                    <p className="text-sm font-bold text-charcoal">
                      {tour.pickupWindow}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sand-100 text-amberx-dark">
                    <CalendarClock className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-charcoal/55">
                      Drop-off Window
                    </p>
                    <p className="text-sm font-bold text-charcoal">
                      {tour.dropoffWindow}
                    </p>
                  </div>
                </div>
              </div>

              {/* Overview */}
              <div>
                <h2 className="font-display text-2xl font-bold text-charcoal">
                  Experience Overview
                </h2>
                <p className="mt-3 text-base leading-relaxed text-charcoal/75">
                  {tour.description}
                </p>
              </div>

              {/* Inclusions & Exclusions */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-emerald-200/70 bg-white p-6">
                  <h2 className="font-display text-lg font-bold text-charcoal">
                    What&apos;s Included
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm text-charcoal/80">
                    {tour.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-sand-200 bg-white p-6">
                  <h2 className="font-display text-lg font-bold text-charcoal">
                    Not Included
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm text-charcoal/75">
                    {tour.exclusions.map((exc) => (
                      <li key={exc} className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sand-100 text-charcoal/50">
                          <X className="h-3.5 w-3.5" />
                        </span>
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Itinerary Timeline */}
              <div>
                <h2 className="font-display text-2xl font-bold text-charcoal">
                  Full Itinerary
                </h2>
                <div className="mt-5 space-y-4">
                  {tour.itinerary.map((step, idx) => (
                    <div
                      key={`${step.title}-${idx}`}
                      className="flex gap-4 rounded-2xl border border-sand-200 bg-white p-5"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-charcoal text-xs font-bold text-amberx-light">
                        {String(idx + 1).padStart(2, "0")}
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-amberx-dark">
                          {step.time}
                        </p>
                        <h3 className="mt-0.5 font-display text-base font-bold text-charcoal">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-charcoal/70">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQs */}
              {tour.faqs?.length > 0 && (
                <div>
                  <h2 className="mb-4 font-display text-2xl font-bold text-charcoal">
                    Frequently Asked Questions
                  </h2>
                  <FaqAccordion faqs={tour.faqs} />
                </div>
              )}
            </div>

            {/* Right Sticky Booking Form */}
            <aside className="lg:col-span-5 xl:col-span-4">
              <div className="lg:sticky lg:top-24">
                <Suspense
                  fallback={
                    <div className="rounded-3xl border border-sand-200 bg-white p-8 text-center text-sm text-charcoal/60">
                      Loading booking form...
                    </div>
                  }
                >
                  <BookingForm tour={tour} />
                </Suspense>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Tours */}
      {related.length > 0 && (
        <section className="border-t border-sand-200 bg-sand-100/60 py-16">
          <div className="container-luxury">
            <h2 className="mb-8 font-display text-2xl font-extrabold text-charcoal sm:text-3xl">
              Other Popular Desert Experiences
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((item) => (
                <TourCard key={item.id} tour={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </PublicShell>
  );
}
