"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  collection,
  doc,
  onSnapshot,
  setDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Upload,
  Loader2,
  Star,
  CheckCircle2,
  EyeOff,
} from "lucide-react";
import { getFirebaseDb, getFirebaseStorage } from "@/lib/firebase";
import type { Tour, TourCategory } from "@/lib/types";
import { slugify } from "@/lib/format";

const CATEGORIES: TourCategory[] = [
  "Evening Safari",
  "Morning Safari",
  "Overnight Safari",
  "Private VIP",
  "Dune Buggy",
  "Quad Bike",
];

interface TourFormState {
  id?: string;
  title: string;
  shortTitle: string;
  slug: string;
  category: TourCategory;
  duration: string;
  pickupWindow: string;
  dropoffWindow: string;
  rating: number;
  reviewCount: number;
  originalPriceAed: number;
  priceAed: number;
  priceUnit: string;
  badge: string;
  summary: string;
  description: string;
  highlightsText: string;
  inclusionsText: string;
  exclusionsText: string;
  imagesText: string;
  featured: boolean;
  active: boolean;
  sortOrder: number;
}

const EMPTY_FORM: TourFormState = {
  title: "",
  shortTitle: "",
  slug: "",
  category: "Evening Safari",
  duration: "6 Hours",
  pickupWindow: "02:30 PM – 03:15 PM",
  dropoffWindow: "09:00 PM – 09:30 PM",
  rating: 4.9,
  reviewCount: 50,
  originalPriceAed: 220,
  priceAed: 149,
  priceUnit: "per person",
  badge: "",
  summary: "",
  description: "",
  highlightsText: "",
  inclusionsText: "",
  exclusionsText: "",
  imagesText: "/images/evening-camp.jpg",
  featured: true,
  active: true,
  sortOrder: 10,
};

function linesToArray(text: string): string[] {
  return text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
}

export default function AdminToursPage() {
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<TourFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  useEffect(() => {
    const db = getFirebaseDb();
    if (!db) {
      setLoading(false);
      return;
    }

    const unsub = onSnapshot(collection(db, "tours"), (snap) => {
      const list = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<Tour, "id">),
      }));
      list.sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));
      setTours(list);
      setLoading(false);
    });

    return () => unsub();
  }, []);

  const openCreate = () => {
    setForm(EMPTY_FORM);
    setUploadError(null);
    setModalOpen(true);
  };

  const openEdit = (tour: Tour) => {
    setForm({
      id: tour.id,
      title: tour.title,
      shortTitle: tour.shortTitle || tour.title,
      slug: tour.slug,
      category: tour.category,
      duration: tour.duration,
      pickupWindow: tour.pickupWindow,
      dropoffWindow: tour.dropoffWindow,
      rating: tour.rating,
      reviewCount: tour.reviewCount,
      originalPriceAed: tour.originalPriceAed,
      priceAed: tour.priceAed,
      priceUnit: tour.priceUnit,
      badge: tour.badge || "",
      summary: tour.summary,
      description: tour.description,
      highlightsText: (tour.highlights || []).join("\n"),
      inclusionsText: (tour.inclusions || []).join("\n"),
      exclusionsText: (tour.exclusions || []).join("\n"),
      imagesText: (tour.images || []).join("\n"),
      featured: Boolean(tour.featured),
      active: Boolean(tour.active),
      sortOrder: tour.sortOrder ?? 10,
    });
    setUploadError(null);
    setModalOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);

    if (file.size >= 5 * 1024 * 1024) {
      setUploadError("Image must be under 5 MB.");
      return;
    }

    const storage = getFirebaseStorage();
    if (!storage) {
      setUploadError("Firebase Storage is not configured.");
      return;
    }

    setUploading(true);
    try {
      const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
      const storageRef = ref(storage, `tours/${safeName}`);
      await uploadBytes(storageRef, file, { contentType: file.type });
      const url = await getDownloadURL(storageRef);
      setForm((prev) => ({
        ...prev,
        imagesText: prev.imagesText.trim()
          ? `${url}\n${prev.imagesText.trim()}`
          : url,
      }));
    } catch {
      setUploadError("Upload failed. Check Storage rules and admin login.");
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const db = getFirebaseDb();
    if (!db) return;

    const finalSlug = form.slug.trim() || slugify(form.title);
    const docId = form.id || finalSlug || `tour-${Date.now()}`;
    const existing = tours.find((t) => t.id === docId);

    setSaving(true);
    try {
      const payload = {
        slug: finalSlug,
        title: form.title.trim(),
        shortTitle: form.shortTitle.trim() || form.title.trim(),
        category: form.category,
        duration: form.duration.trim(),
        pickupWindow: form.pickupWindow.trim(),
        dropoffWindow: form.dropoffWindow.trim(),
        rating: Number(form.rating) || 4.9,
        reviewCount: Number(form.reviewCount) || 1,
        originalPriceAed: Number(form.originalPriceAed) || 0,
        priceAed: Number(form.priceAed) || 0,
        priceUnit: form.priceUnit.trim() || "per person",
        badge: form.badge.trim(),
        summary: form.summary.trim(),
        description: form.description.trim() || form.summary.trim(),
        highlights: linesToArray(form.highlightsText),
        inclusions: linesToArray(form.inclusionsText),
        exclusions: linesToArray(form.exclusionsText),
        images: linesToArray(form.imagesText),
        itinerary: existing?.itinerary || [
          {
            time: form.pickupWindow.trim(),
            title: "Dubai Hotel Pickup",
            description: "Direct collection in an air-conditioned 4x4 SUV.",
          },
          {
            time: "Main Activity",
            title: form.title.trim(),
            description: form.summary.trim(),
          },
          {
            time: form.dropoffWindow.trim(),
            title: "Return Drop-off",
            description: "Smooth drop-off back at your hotel or residence.",
          },
        ],
        faqs: existing?.faqs || [
          {
            question: "Do I need to pay in advance?",
            answer: "No advance payment required—pay cash or card on arrival.",
          },
        ],
        featured: form.featured,
        active: form.active,
        sortOrder: Number(form.sortOrder) || 10,
        updatedAt: serverTimestamp(),
      };

      await setDoc(doc(db, "tours", docId), payload, { merge: true });
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const toggleField = async (tour: Tour, field: "active" | "featured") => {
    const db = getFirebaseDb();
    if (!db) return;
    await updateDoc(doc(db, "tours", tour.id), {
      [field]: !tour[field],
      updatedAt: serverTimestamp(),
    });
  };

  const handleDelete = async (tour: Tour) => {
    if (!window.confirm(`Delete "${tour.title}" permanently?`)) return;
    const db = getFirebaseDb();
    if (!db) return;
    await deleteDoc(doc(db, "tours", tour.id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-charcoal sm:text-3xl">
            Tour Packages
          </h1>
          <p className="mt-1 text-sm text-charcoal/65">
            Create, edit, upload images, and toggle Active or Featured status.
          </p>
        </div>
        <button type="button" onClick={openCreate} className="btn-primary">
          <Plus className="h-4 w-4" />
          Add Tour Package
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center gap-2 rounded-2xl border border-sand-200 bg-white p-12 text-sm text-charcoal/60">
          <Loader2 className="h-4 w-4 animate-spin text-amberx" />
          Loading tour packages...
        </div>
      ) : tours.length === 0 ? (
        <div className="rounded-2xl border border-sand-200 bg-white p-12 text-center">
          <p className="font-display text-lg font-bold text-charcoal">
            No tours found in Firestore
          </p>
          <p className="mt-1 text-sm text-charcoal/60">
            Click &ldquo;Add Tour Package&rdquo; or run <code>npm run seed</code> to
            import the 6 starter packages.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {tours.map((tour) => (
            <div
              key={tour.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-card"
            >
              <div className="relative aspect-[16/10] bg-sand-100">
                <Image
                  src={tour.images?.[0] || "/images/camel-sunset.jpg"}
                  alt={tour.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute left-3 top-3 flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => toggleField(tour, "active")}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm transition ${
                      tour.active
                        ? "bg-emerald-600/90 text-white"
                        : "bg-charcoal/80 text-white/80"
                    }`}
                  >
                    {tour.active ? (
                      <CheckCircle2 className="h-3 w-3" />
                    ) : (
                      <EyeOff className="h-3 w-3" />
                    )}
                    {tour.active ? "Active" : "Hidden"}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleField(tour, "featured")}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm transition ${
                      tour.featured
                        ? "bg-amberx/95 text-white"
                        : "bg-white/85 text-charcoal/70"
                    }`}
                  >
                    <Star className={`h-3 w-3 ${tour.featured ? "fill-white" : ""}`} />
                    {tour.featured ? "Featured" : "Standard"}
                  </button>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-amberx-dark">
                  {tour.category} · {tour.duration}
                </p>
                <h2 className="mt-1 font-display text-base font-bold text-charcoal">
                  {tour.title}
                </h2>
                <p className="mt-1.5 line-clamp-2 text-xs text-charcoal/65">
                  {tour.summary}
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-sand-100 pt-4">
                  <div>
                    <p className="font-display text-lg font-extrabold text-charcoal">
                      AED {tour.priceAed}
                    </p>
                    {tour.originalPriceAed > tour.priceAed && (
                      <p className="text-[11px] text-charcoal/45 line-through">
                        AED {tour.originalPriceAed}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEdit(tour)}
                      aria-label={`Edit ${tour.title}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sand-100 text-charcoal transition hover:bg-charcoal hover:text-white"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(tour)}
                      aria-label={`Delete ${tour.title}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-600 transition hover:bg-red-600 hover:text-white"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-deep/75 p-4 backdrop-blur-sm"
        >
          <form
            onSubmit={handleSave}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-sand-100 pb-4">
              <h2 className="font-display text-xl font-extrabold text-charcoal">
                {form.id ? "Edit Tour Package" : "New Tour Package"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-sand-100 text-charcoal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="label-field">Tour Title *</label>
                <input
                  required
                  value={form.title}
                  onChange={(e) =>
                    setForm((p) => ({
                      ...p,
                      title: e.target.value,
                      slug: p.id ? p.slug : slugify(e.target.value),
                    }))
                  }
                  className="input-field"
                />
              </div>

              <div>
                <label className="label-field">URL Slug *</label>
                <input
                  required
                  value={form.slug}
                  onChange={(e) => setForm((p) => ({ ...p, slug: slugify(e.target.value) }))}
                  className="input-field"
                />
              </div>

              <div>
                <label className="label-field">Category</label>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, category: e.target.value as TourCategory }))
                  }
                  className="input-field"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label-field">Short Title</label>
                <input
                  value={form.shortTitle}
                  onChange={(e) => setForm((p) => ({ ...p, shortTitle: e.target.value }))}
                  className="input-field"
                />
              </div>

              <div>
                <label className="label-field">Badge (optional)</label>
                <input
                  placeholder="Most Popular, VIP Exclusive..."
                  value={form.badge}
                  onChange={(e) => setForm((p) => ({ ...p, badge: e.target.value }))}
                  className="input-field"
                />
              </div>

              <div>
                <label className="label-field">Price (AED) *</label>
                <input
                  type="number"
                  required
                  min={0}
                  value={form.priceAed}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, priceAed: Number(e.target.value) }))
                  }
                  className="input-field"
                />
              </div>

              <div>
                <label className="label-field">Original Price (AED)</label>
                <input
                  type="number"
                  min={0}
                  value={form.originalPriceAed}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, originalPriceAed: Number(e.target.value) }))
                  }
                  className="input-field"
                />
              </div>

              <div>
                <label className="label-field">Price Unit</label>
                <input
                  placeholder="per person / per private 4x4"
                  value={form.priceUnit}
                  onChange={(e) => setForm((p) => ({ ...p, priceUnit: e.target.value }))}
                  className="input-field"
                />
              </div>

              <div>
                <label className="label-field">Duration</label>
                <input
                  value={form.duration}
                  onChange={(e) => setForm((p) => ({ ...p, duration: e.target.value }))}
                  className="input-field"
                />
              </div>

              <div>
                <label className="label-field">Pickup Window</label>
                <input
                  value={form.pickupWindow}
                  onChange={(e) => setForm((p) => ({ ...p, pickupWindow: e.target.value }))}
                  className="input-field"
                />
              </div>

              <div>
                <label className="label-field">Drop-off Window</label>
                <input
                  value={form.dropoffWindow}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, dropoffWindow: e.target.value }))
                  }
                  className="input-field"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="label-field">Short Summary *</label>
                <textarea
                  rows={2}
                  required
                  value={form.summary}
                  onChange={(e) => setForm((p) => ({ ...p, summary: e.target.value }))}
                  className="input-field resize-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="label-field">Full Description</label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                  className="input-field resize-none"
                />
              </div>

              <div>
                <label className="label-field">Highlights (one per line)</label>
                <textarea
                  rows={4}
                  value={form.highlightsText}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, highlightsText: e.target.value }))
                  }
                  className="input-field resize-none text-xs"
                />
              </div>

              <div>
                <label className="label-field">Inclusions (one per line)</label>
                <textarea
                  rows={4}
                  value={form.inclusionsText}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, inclusionsText: e.target.value }))
                  }
                  className="input-field resize-none text-xs"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="label-field">Exclusions (one per line)</label>
                <textarea
                  rows={2}
                  value={form.exclusionsText}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, exclusionsText: e.target.value }))
                  }
                  className="input-field resize-none text-xs"
                />
              </div>

              {/* Image Upload to Firebase Storage */}
              <div className="sm:col-span-2">
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="label-field mb-0">
                    Image URLs (one per line, first is cover)
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-amberx-soft px-3 py-1 text-xs font-semibold text-amberx-dark transition hover:bg-amberx hover:text-white">
                    {uploading ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Upload className="h-3.5 w-3.5" />
                    )}
                    Upload to Storage
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      onChange={handleImageUpload}
                      className="hidden"
                      disabled={uploading}
                    />
                  </label>
                </div>
                {uploadError && (
                  <p className="mb-2 text-xs text-red-600">{uploadError}</p>
                )}
                <textarea
                  rows={3}
                  value={form.imagesText}
                  onChange={(e) => setForm((p) => ({ ...p, imagesText: e.target.value }))}
                  className="input-field resize-none font-mono text-xs"
                />
              </div>

              <div className="flex flex-wrap items-center gap-6 sm:col-span-2">
                <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-charcoal">
                  <input
                    type="checkbox"
                    checked={form.active}
                    onChange={(e) => setForm((p) => ({ ...p, active: e.target.checked }))}
                    className="h-4 w-4 accent-amberx"
                  />
                  Active (visible publicly)
                </label>
                <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-charcoal">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, featured: e.target.checked }))
                    }
                    className="h-4 w-4 accent-amberx"
                  />
                  Featured on Home Page
                </label>
                <div className="ml-auto flex items-center gap-2">
                  <label className="text-xs font-semibold text-charcoal/65">Order</label>
                  <input
                    type="number"
                    value={form.sortOrder}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, sortOrder: Number(e.target.value) }))
                    }
                    className="w-20 rounded-xl border border-sand-200 px-3 py-1.5 text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3 border-t border-sand-100 pt-5">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button type="submit" disabled={saving} className="btn-primary">
                {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                Save Package
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
