import React from "react";
import type { Metadata } from "next";
import { PublicShell } from "@/components/PublicShell";
import { GalleryGrid } from "@/components/GalleryGrid";
import { fetchGallery } from "@/lib/data";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description:
    "Browse real scenes from New Dream Tourism LLC desert safaris, Lahbab red dunes, lantern-lit Majlis camps, dune buggies, and sunset camel rides.",
};

export const revalidate = 60;

export default async function GalleryPage() {
  const gallery = await fetchGallery();

  return (
    <PublicShell>
      <section className="border-b border-sand-200 bg-white py-14 sm:py-16">
        <div className="container-luxury">
          <p className="text-xs font-semibold uppercase tracking-wider text-amberx-dark">
            Visual Journal
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-charcoal sm:text-5xl">
            Dubai Desert Safari Gallery
          </h1>
          <p className="mt-3 max-w-2xl text-base text-charcoal/70">
            Filter by red dunes, evening camp dining, dune buggies, quad biking, or
            camel sunsets. Click any photo to inspect full size.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container-luxury">
          <GalleryGrid items={gallery} showFilter />
        </div>
      </section>
    </PublicShell>
  );
}
