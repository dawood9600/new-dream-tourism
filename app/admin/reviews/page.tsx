"use client";

import React, { useEffect, useState } from "react";
import {
  collection,
  doc,
  onSnapshot,
  setDoc,
  deleteDoc,
} from "firebase/firestore";
import { Plus, Trash2, Star, BadgeCheck, X, Loader2 } from "lucide-react";
import { getFirebaseDb } from "@/lib/firebase";
import type { Review } from "@/lib/types";

const EMPTY_REVIEW: Omit<Review, "id"> = {
  author: "",
  country: "",
  rating: 5,
  tourTitle: "Evening Red Dunes Desert Safari",
  platform: "Google",
  date: new Date().toISOString().split("T")[0],
  comment: "",
  verified: true,
  featured: true,
};

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<Omit<Review, "id">>(EMPTY_REVIEW);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const db = getFirebaseDb();
    if (!db) {
      setLoading(false);
      return;
    }

    const unsub = onSnapshot(collection(db, "reviews"), (snap) => {
      const list = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<Review, "id">),
      }));
      list.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
      setReviews(list);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const db = getFirebaseDb();
    if (!db) return;
    setSaving(true);
    try {
      const id = `rev-${Date.now()}`;
      await setDoc(doc(db, "reviews", id), form);
      setForm(EMPTY_REVIEW);
      setOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this customer review?")) return;
    const db = getFirebaseDb();
    if (!db) return;
    await deleteDoc(doc(db, "reviews", id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-charcoal sm:text-3xl">
            Customer Reviews
          </h1>
          <p className="mt-1 text-sm text-charcoal/65">
            Curate verified guest testimonials displayed on the home page carousel.
          </p>
        </div>
        <button type="button" onClick={() => setOpen(true)} className="btn-primary">
          <Plus className="h-4 w-4" />
          Add Review
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center gap-2 rounded-2xl border border-sand-200 bg-white p-12 text-sm text-charcoal/60">
          <Loader2 className="h-4 w-4 animate-spin text-amberx" />
          Loading reviews...
        </div>
      ) : reviews.length === 0 ? (
        <div className="rounded-2xl border border-sand-200 bg-white p-12 text-center text-sm text-charcoal/60">
          No reviews yet. Add one above or run <code>npm run seed</code>.
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="flex flex-col rounded-2xl border border-sand-200 bg-white p-6 shadow-card"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < rev.rating
                          ? "fill-amberx-light text-amberx-light"
                          : "text-sand-200"
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(rev.id)}
                  aria-label="Delete review"
                  className="rounded-lg p-1.5 text-red-500 transition hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/80">
                “{rev.comment}”
              </p>
              <div className="mt-4 border-t border-sand-100 pt-3">
                <p className="flex items-center gap-1.5 font-display text-sm font-bold text-charcoal">
                  {rev.author}
                  {rev.verified && <BadgeCheck className="h-4 w-4 text-amberx" />}
                </p>
                <p className="text-xs text-charcoal/55">
                  {rev.country} · {rev.platform} · {rev.date}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-amberx-dark">
                  {rev.tourTitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-deep/75 p-4 backdrop-blur-sm"
        >
          <form
            onSubmit={handleCreate}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-7"
          >
            <div className="flex items-center justify-between border-b border-sand-100 pb-4">
              <h2 className="font-display text-xl font-bold text-charcoal">
                Add Customer Review
              </h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-sand-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label-field">Guest Name *</label>
                  <input
                    required
                    value={form.author}
                    onChange={(e) => setForm((p) => ({ ...p, author: e.target.value }))}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="label-field">Country</label>
                  <input
                    value={form.country}
                    onChange={(e) => setForm((p) => ({ ...p, country: e.target.value }))}
                    className="input-field"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="label-field">Rating</label>
                  <select
                    value={form.rating}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, rating: Number(e.target.value) }))
                    }
                    className="input-field"
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} Stars
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label-field">Platform</label>
                  <select
                    value={form.platform}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        platform: e.target.value as Review["platform"],
                      }))
                    }
                    className="input-field"
                  >
                    <option value="Google">Google</option>
                    <option value="TripAdvisor">TripAdvisor</option>
                    <option value="Trustpilot">Trustpilot</option>
                    <option value="Direct">Direct</option>
                  </select>
                </div>
                <div>
                  <label className="label-field">Date</label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
                    className="input-field"
                  />
                </div>
              </div>

              <div>
                <label className="label-field">Tour Title</label>
                <input
                  value={form.tourTitle}
                  onChange={(e) => setForm((p) => ({ ...p, tourTitle: e.target.value }))}
                  className="input-field"
                />
              </div>

              <div>
                <label className="label-field">Review Text *</label>
                <textarea
                  required
                  rows={4}
                  value={form.comment}
                  onChange={(e) => setForm((p) => ({ ...p, comment: e.target.value }))}
                  className="input-field resize-none"
                />
              </div>

              <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-charcoal">
                <input
                  type="checkbox"
                  checked={form.verified}
                  onChange={(e) => setForm((p) => ({ ...p, verified: e.target.checked }))}
                  className="h-4 w-4 accent-amberx"
                />
                Verified Guest Badge
              </label>
            </div>

            <div className="mt-6 flex justify-end gap-2.5 border-t border-sand-100 pt-4">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button type="submit" disabled={saving} className="btn-primary">
                {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                Publish Review
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
