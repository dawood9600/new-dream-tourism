"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import {
  Inbox,
  Compass,
  Star,
  ImageIcon,
  ArrowRight,
  Clock,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { getFirebaseDb } from "@/lib/firebase";
import type { Inquiry } from "@/lib/types";
import { formatDateTimeDisplay } from "@/lib/format";

export default function AdminOverviewPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [counts, setCounts] = useState({ tours: 0, reviews: 0, gallery: 0 });

  useEffect(() => {
    const db = getFirebaseDb();
    if (!db) return;

    const u1 = onSnapshot(
      query(collection(db, "inquiries"), orderBy("createdAt", "desc")),
      (snap) => {
        setInquiries(
          snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Inquiry, "id">) }))
        );
      }
    );
    const u2 = onSnapshot(collection(db, "tours"), (snap) =>
      setCounts((c) => ({ ...c, tours: snap.size }))
    );
    const u3 = onSnapshot(collection(db, "reviews"), (snap) =>
      setCounts((c) => ({ ...c, reviews: snap.size }))
    );
    const u4 = onSnapshot(collection(db, "gallery"), (snap) =>
      setCounts((c) => ({ ...c, gallery: snap.size }))
    );

    return () => {
      u1();
      u2();
      u3();
      u4();
    };
  }, []);

  const newCount = inquiries.filter((i) => i.status === "New").length;
  const confirmedCount = inquiries.filter((i) => i.status === "Confirmed").length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-charcoal sm:text-3xl">
          Dashboard Overview
        </h1>
        <p className="mt-1 text-sm text-charcoal/65">
          Live snapshot of bookings, guest messages, and content for New Dream Tourism
          LLC.
        </p>
      </div>

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-charcoal/55">
              Total Inquiries
            </span>
            <Inbox className="h-4 w-4 text-amberx" />
          </div>
          <p className="mt-2 font-display text-3xl font-extrabold text-charcoal">
            {inquiries.length}
          </p>
        </div>

        <div className="rounded-2xl border border-amberx/30 bg-amberx-soft/40 p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-amberx-dark">
              New (Needs Reply)
            </span>
            <Sparkles className="h-4 w-4 text-amberx-dark" />
          </div>
          <p className="mt-2 font-display text-3xl font-extrabold text-charcoal">
            {newCount}
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
              Confirmed Bookings
            </span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 font-display text-3xl font-extrabold text-charcoal">
            {confirmedCount}
          </p>
        </div>

        <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-charcoal/55">
              Active Tour Packages
            </span>
            <Compass className="h-4 w-4 text-amberx" />
          </div>
          <p className="mt-2 font-display text-3xl font-extrabold text-charcoal">
            {counts.tours}
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Link
          href="/admin/inquiries"
          className="group flex items-center justify-between rounded-2xl border border-sand-200 bg-white p-5 shadow-card transition hover:border-amberx"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amberx-soft text-amberx-dark">
              <Inbox className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-charcoal">
                Manage Inquiries
              </p>
              <p className="text-xs text-charcoal/60">WhatsApp & Email replies</p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-charcoal/40 transition group-hover:translate-x-1 group-hover:text-amberx" />
        </Link>

        <Link
          href="/admin/reviews"
          className="group flex items-center justify-between rounded-2xl border border-sand-200 bg-white p-5 shadow-card transition hover:border-amberx"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amberx-soft text-amberx-dark">
              <Star className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-charcoal">
                Customer Reviews
              </p>
              <p className="text-xs text-charcoal/60">{counts.reviews} published</p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-charcoal/40 transition group-hover:translate-x-1 group-hover:text-amberx" />
        </Link>

        <Link
          href="/admin/gallery"
          className="group flex items-center justify-between rounded-2xl border border-sand-200 bg-white p-5 shadow-card transition hover:border-amberx"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amberx-soft text-amberx-dark">
              <ImageIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-charcoal">
                Media Gallery
              </p>
              <p className="text-xs text-charcoal/60">{counts.gallery} photos</p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-charcoal/40 transition group-hover:translate-x-1 group-hover:text-amberx" />
        </Link>
      </div>

      {/* Recent Inquiries */}
      <div className="rounded-2xl border border-sand-200 bg-white shadow-card">
        <div className="flex items-center justify-between border-b border-sand-100 px-6 py-4">
          <h2 className="font-display text-base font-bold text-charcoal">
            Latest Guest Inquiries
          </h2>
          <Link
            href="/admin/inquiries"
            className="text-xs font-semibold text-amberx-dark hover:underline"
          >
            View all
          </Link>
        </div>

        {inquiries.length === 0 ? (
          <div className="p-8 text-center text-sm text-charcoal/55">
            No inquiries yet. Run <code>npm run seed</code> or submit a booking form on
            the website.
          </div>
        ) : (
          <div className="divide-y divide-sand-100">
            {inquiries.slice(0, 5).map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 px-6 py-4"
              >
                <div>
                  <p className="font-display text-sm font-bold text-charcoal">
                    {item.name}
                    <span className="ml-2 text-xs font-normal text-charcoal/55">
                      · {item.tourTitle || item.subject || "Contact Message"}
                    </span>
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-charcoal/55">
                    <Clock className="h-3.5 w-3.5" />
                    {formatDateTimeDisplay(item.createdAt)} · {item.phone}
                  </p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    item.status === "New"
                      ? "bg-amberx-soft text-amberx-dark"
                      : item.status === "Confirmed"
                      ? "bg-emerald-100 text-emerald-700"
                      : item.status === "Contacted"
                      ? "bg-sky-100 text-sky-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
