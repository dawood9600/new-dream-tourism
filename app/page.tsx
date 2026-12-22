import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Star,
  Car,
  Zap,
  ShieldCheck,
  Award,
  Clock,
  CreditCard,
  Headphones,
  ArrowRight,
  Compass,
  Flame,
  Sun,
} from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { QuickSearchWidget } from "@/components/QuickSearchWidget";
import { HomeTourGrid } from "@/components/HomeTourGrid";
import { GalleryGrid } from "@/components/GalleryGrid";
import { ReviewCarousel } from "@/components/ReviewCarousel";
import {
  fetchActiveTours,
  fetchBlogs,
  fetchGallery,
  fetchReviews,
  fetchSiteSettings,
} from "@/lib/data";

export const revalidate = 60;

const USP_ITEMS = [
  {
    icon: Award,
    title: "Licensed Direct Operator",
    description:
      "Book straight with our Dubai desert operations team—own fleet, own marshals, and zero third-party markup.",
  },
  {
    icon: Car,
    title: "Private 4x4 Land Cruiser Fleet",
    description:
      "Clean, late-model air-conditioned SUVs with roll-cage compliance, GPS tracking, and experienced desert drivers.",
  },
  {
    icon: CreditCard,
    title: "Zero Advance Payment",
    description:
      "Lock in your date online or via WhatsApp with no online card charge. Pay cash or card directly to your driver.",
  },
  {
    icon: ShieldCheck,
    title: "Family-Friendly & Insured",
    description:
      "Flexible dune-bashing intensity, child seat options on request, and full safety briefings for buggy & ATV riders.",
  },
  {
    icon: Clock,
    title: "Punctual Hotel Pickup",
    description:
      "Complimentary door-to-door transfers across Dubai hotels, residences, Downtown, Marina, and cruise terminals.",
  },
  {
    icon: Headphones,
    title: "24/7 Concierge WhatsApp Desk",
    description:
      "Instant pickup time confirmation, live marshal location pin, and rapid rescheduling up to 24 hours before departure.",
  },
];

const JOURNEY_STEPS = [
  {
    icon: Car,
    step: "01",
    title: "Hotel Pickup",
    text: "Your licensed marshal collects you directly from your Dubai hotel or residence in a chilled 4x4 SUV.",
  },
  {
    icon: Compass,
    step: "02",
    title: "Lahbab Red Dunes",
    text: "Guided dune bashing across tall terracotta slopes followed by sandboarding and ridge photography.",
  },
  {
    icon: Sun,
    step: "03",
    title: "Sunset & Camels",
    text: "Pause on an elevated dune crest for golden-hour views, short camel trekking, and Arabic coffee.",
  },
  {
    icon: Flame,
    step: "04",
    title: "BBQ & Live Shows",
    text: "Unwind in our lantern-lit Majlis camp with grilled dinner, Tanoura spinning, fire show, and Belly Dance.",
  },
];

export default async function HomePage() {
  const [settings, tours, reviews, gallery, blogs] = await Promise.all([
    fetchSiteSettings(),
    fetchActiveTours(),
    fetchReviews(),
    fetchGallery(),
    fetchBlogs(),
  ]);

  const featuredTours = tours.filter((t) => t.featured);
  const heroTours = featuredTours.length > 0 ? featuredTours : tours;

  return (
    <PublicShell>
      {/* 1. Full-Width Luxury Hero */}
      <section className="relative -mt-[72px] flex min-h-[88vh] flex-col justify-end overflow-hidden bg-charcoal-deep pt-28 pb-12 sm:pb-16 lg:min-h-[86vh]">
        <Image
          src="/images/hero-desert.jpg"
          alt="Golden hour red sand dunes in Lahbab, Dubai"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep via-charcoal-deep/55 to-charcoal-deep/40" />

        <div className="container-luxury relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-charcoal/55 px-4 py-1.5 text-xs font-semibold text-amberx-light backdrop-blur-md">
              <Star className="h-3.5 w-3.5 fill-amberx-light" />
              New Dream Tourism LLC · Dubai Desert Experts
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {settings.heroHeadline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-sand-100/90 sm:text-lg">
              {settings.heroSubheadline}
            </p>

            {/* Trust Badges */}
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-white">
              <span className="inline-flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amberx/25 text-amberx-light">
                  <Star className="h-4 w-4 fill-amberx-light" />
                </span>
                5-Star Rated
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amberx/25 text-amberx-light">
                  <Car className="h-4 w-4" />
                </span>
                Free Pickup & Drop-off
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amberx/25 text-amberx-light">
                  <Zap className="h-4 w-4" />
                </span>
                Instant Confirmation
              </span>
            </div>
          </div>

          {/* Quick Booking / Search Widget */}
          <div className="mt-10">
            <QuickSearchWidget tours={heroTours} />
          </div>
        </div>
      </section>

      {/* 2. Featured Tour Packages Grid */}
      <section className="py-20 sm:py-24">
        <div className="container-luxury">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-amberx-dark">
                Curated Desert Experiences
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">
                Signature Safari & Adventure Packages
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-charcoal/70 sm:text-base">
                Transparent direct-operator rates with zero hidden fees. Switch between
                AED and USD anytime in the top menu.
              </p>
            </div>
            <Link
              href="/tours"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-amberx-dark transition hover:text-charcoal"
            >
              View all packages
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <HomeTourGrid tours={heroTours} />
        </div>
      </section>

      {/* 3. Editorial Spotlight: Dune Buggy & Private VIP */}
      <section className="bg-charcoal py-20 text-sand-100 sm:py-24">
        <div className="container-luxury">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
                <Image
                  src="/images/dune-buggy.jpg"
                  alt="Can-Am Maverick dune buggy tearing across red sand dunes"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-amberx-light">
                Open Red Dunes · Self-Drive
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Take the Wheel of a Turbo Can-Am Maverick X3
              </h2>
              <p className="mt-4 text-base leading-relaxed text-sand-200/80">
                Leave flat fenced tracks behind. Our private Lahbab buggy station sends
                you straight into towering open dune bowls with a dedicated chase marshal,
                four-point harnesses, DOT helmets, and panoramic sunset stops.
              </p>

              <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-white/10 py-6">
                <div>
                  <dt className="text-[11px] font-medium uppercase tracking-wider text-sand-200/55">
                    Ride Time
                  </dt>
                  <dd className="mt-1 font-display text-2xl font-bold text-white">
                    60 Min
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium uppercase tracking-wider text-sand-200/55">
                    Options
                  </dt>
                  <dd className="mt-1 font-display text-2xl font-bold text-white">
                    2 & 4 Seat
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium uppercase tracking-wider text-sand-200/55">
                    Gear Included
                  </dt>
                  <dd className="mt-1 font-display text-2xl font-bold text-amberx-light">
                    100%
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/tours/can-am-dune-buggy-adventure"
                  className="btn-primary"
                >
                  Explore Buggy Tour
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/tours/quad-bike-open-desert-ride"
                  className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  View Quad Biking
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us (USP Grid) */}
      <section className="py-20 sm:py-24">
        <div className="container-luxury">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-amberx-dark">
              Why New Dream Tourism LLC
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">
              Crafted for Comfort, Safety, and Unhurried Hospitality
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {USP_ITEMS.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-sand-200 bg-white p-6 shadow-card transition hover:border-amberx/40"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amberx-soft text-amberx-dark">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-charcoal">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. How Your Safari Unfolds */}
      <section className="border-y border-sand-200 bg-white py-20">
        <div className="container-luxury">
          <div className="mb-12 max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-amberx-dark">
              Smooth Door-to-Door Flow
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">
              From City Lobby to Starlit Camp
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_STEPS.map(({ icon: Icon, step, title, text }) => (
              <div key={step} className="relative">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-charcoal text-amberx-light">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-xs font-bold tracking-widest text-amberx-dark">
                    STEP {step}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-charcoal">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Masonry Photo Gallery */}
      <section className="py-20 sm:py-24">
        <div className="container-luxury">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-amberx-dark">
                Inside the Lahbab Dunes
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">
                Moments From Our Desert
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-amberx-dark transition hover:text-charcoal"
            >
              Full gallery
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <GalleryGrid items={gallery.slice(0, 6)} />
        </div>
      </section>

      {/* 7. Verified Customer Reviews Carousel */}
      <section className="border-y border-sand-200 bg-sand-100/70 py-20 sm:py-24">
        <div className="container-luxury">
          <ReviewCarousel reviews={reviews} />
        </div>
      </section>

      {/* 8. Desert Guide & Blog Preview */}
      <section className="py-20 sm:py-24">
        <div className="container-luxury">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-amberx-dark">
                Travel Notes
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">
                Dubai Desert Safari Planning Guides
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-amberx-dark transition hover:text-charcoal"
            >
              All articles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {blogs.slice(0, 3).map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-card-hover"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand-100">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold text-amberx-dark">
                    {post.category} · {post.readTime}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-charcoal transition group-hover:text-amberx-dark">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-charcoal/70">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Final Luxury Conversion Banner */}
      <section className="pb-20 sm:pb-24">
        <div className="container-luxury">
          <div className="relative overflow-hidden rounded-3xl bg-charcoal px-6 py-14 text-center sm:px-12 sm:py-16">
            <Image
              src="/images/vip-dinner.jpg"
              alt="Private candlelit desert dinner in Dubai"
              fill
              sizes="100vw"
              className="object-cover opacity-30"
            />
            <div className="relative z-10 mx-auto max-w-2xl">
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Ready for Golden Hour in the Red Dunes?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-sand-100/85 sm:text-base">
                Reserve your private 4x4, camp table, or dune buggy in under a minute.
                No advance payment required—confirm directly with our Dubai desk.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link href="/tours" className="btn-primary px-8 py-3.5">
                  Browse Safari Packages
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  Request Custom Group Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
