import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ShieldCheck, Users, Award, Compass, ArrowRight } from "lucide-react";
import { PublicShell } from "@/components/PublicShell";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about New Dream Tourism LLC — our licensed Dubai desert marshals, private 4x4 fleet, and hospitality-first Arabian desert camps.",
};

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Safety-First Fleet",
    text: "Every 4x4 Land Cruiser, Can-Am buggy, and quad bike undergoes daily mechanical inspection and safety briefing.",
  },
  {
    icon: Users,
    title: "Unhurried Hospitality",
    text: "We focus on clean camps, attentive table service, and well-paced golden-hour stops rather than rushed tourist convoys.",
  },
  {
    icon: Award,
    title: "Direct Local Operator",
    text: "Transparent pricing with zero broker markups and flexible pay-on-arrival reservations confirmed directly from Dubai.",
  },
  {
    icon: Compass,
    title: "True Lahbab Red Dunes",
    text: "We drive straight into the towering terracotta ridges of Lahbab for deeper sand, dramatic sunsets, and wide open buggy terrain.",
  },
];

export default function AboutPage() {
  return (
    <PublicShell>
      <section className="border-b border-sand-200 bg-white py-14 sm:py-16">
        <div className="container-luxury">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-amberx-dark">
                About New Dream Tourism LLC
              </p>
              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-charcoal sm:text-5xl">
                Built on Arabian Hospitality and Real Desert Knowledge
              </h1>
              <p className="mt-4 text-base leading-relaxed text-charcoal/75">
                Based in Dubai, UAE, New Dream Tourism LLC operates morning, evening,
                overnight, and private VIP desert safaris along with Can-Am dune buggy
                and open-desert quad biking expeditions. Every trip is coordinated by
                our in-house dispatch desk and led by licensed desert marshals who know
                every ridge and light angle of the Lahbab dunes.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/tours" className="btn-primary">
                  Explore Packages
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Speak With Our Team
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
                <Image
                  src="/images/evening-camp.jpg"
                  alt="New Dream Tourism LLC lantern-lit desert camp in Dubai"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-luxury">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-2xl border border-sand-200 bg-white p-6 shadow-card"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amberx-soft text-amberx-dark">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="mt-4 font-display text-lg font-bold text-charcoal">
                  {title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
