import React, { Suspense } from "react";
import type { Metadata } from "next";
import { PublicShell } from "@/components/PublicShell";
import { ToursCatalogClient } from "@/components/ToursCatalogClient";
import { fetchActiveTours } from "@/lib/data";

export const metadata: Metadata = {
  title: "Safari Packages, Dune Buggy & Quad Bike Tours",
  description:
    "Explore Morning, Evening, Overnight, Private VIP desert safaris, Can-Am dune buggies, and open-desert quad biking in Dubai with free hotel pickup.",
};

export const revalidate = 60;

export default async function ToursPage() {
  const tours = await fetchActiveTours();

  return (
    <PublicShell>
      <section className="border-b border-sand-200 bg-white py-14 sm:py-16">
        <div className="container-luxury">
          <p className="text-xs font-semibold uppercase tracking-wider text-amberx-dark">
            Direct Operator Catalog
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-charcoal sm:text-5xl">
            Dubai Safari & Desert Adventure Packages
          </h1>
          <p className="mt-3 max-w-2xl text-base text-charcoal/70">
            Every package includes direct Lahbab red dune access, licensed marshals,
            and flexible pay-on-arrival booking with free hotel pickup across Dubai.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container-luxury">
          <Suspense
            fallback={
              <div className="rounded-2xl border border-sand-200 bg-white p-10 text-center text-sm text-charcoal/60">
                Loading safari packages...
              </div>
            }
          >
            <ToursCatalogClient tours={tours} />
          </Suspense>
        </div>
      </section>
    </PublicShell>
  );
}
