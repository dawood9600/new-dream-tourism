import React from "react";
import type { Metadata } from "next";
import { PublicShell } from "@/components/PublicShell";
import { ContactForm } from "@/components/ContactForm";
import { ContactInfoPanel } from "@/components/ContactInfoPanel";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact New Dream Tourism LLC in Dubai for desert safari reservations, private VIP setups, group events, and instant WhatsApp support.",
};

export default function ContactPage() {
  return (
    <PublicShell>
      <section className="border-b border-sand-200 bg-white py-14 sm:py-16">
        <div className="container-luxury">
          <p className="text-xs font-semibold uppercase tracking-wider text-amberx-dark">
            Get in Touch
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-charcoal sm:text-5xl">
            Contact New Dream Tourism LLC
          </h1>
          <p className="mt-3 max-w-2xl text-base text-charcoal/70">
            Have questions about hotel pickup zones, child seats, corporate desert
            events, or custom itineraries? Send us a message or chat on WhatsApp.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container-luxury">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
            <div className="lg:col-span-5">
              <ContactInfoPanel />
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
