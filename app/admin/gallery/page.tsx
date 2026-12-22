"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { collection, doc, onSnapshot, setDoc, deleteDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { Plus, Trash2, Upload, Loader2, X } from "lucide-react";
import { getFirebaseDb, getFirebaseStorage } from "@/lib/firebase";
import type { GalleryItem } from "@/lib/types";

const CATEGORIES: GalleryItem["category"][] = [
  "Red Dunes",
  "Camp & Dining",
  "Dune Buggy",
  "Quad Bike",
  "Sunset & Camels",
];

export default function AdminGalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<GalleryItem["category"]>("Red Dunes");
  const [aspect, setAspect] = useState<GalleryItem["aspect"]>("square");
  const [imageUrl, setImageUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const db = getFirebaseDb();
    if (!db) {
      setLoading(false);
      return;
    }
    const unsub = onSnapshot(collection(db, "gallery"), (snap) => {
      const list = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<GalleryItem, "id">),
      }));
      list.sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));
      setItems(list);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    if (file.size >= 5 * 1024 * 1024) {
      setError("Image must be smaller than 5 MB.");
      return;
    }
    const storage = getFirebaseStorage();
    if (!storage) {
      setError("Firebase Storage not configured.");
      return;
    }
    setUploading(true);
    try {
      const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
      const r = ref(storage, `gallery/${safeName}`);
      await uploadBytes(r, file, { contentType: file.type });
      setImageUrl(await getDownloadURL(r));
    } catch {
      setError("Upload failed. Verify Storage rules and authentication.");
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageUrl.trim()) {
      setError("Upload an image or paste an image URL.");
      return;
    }
    const db = getFirebaseDb();
    if (!db) return;
    setSaving(true);
    try {
      const id = `gal-${Date.now()}`;
      await setDoc(doc(db, "gallery", id), {
        title: title.trim(),
        category,
        aspect,
        imageUrl: imageUrl.trim(),
        alt: title.trim(),
        sortOrder: items.length + 1,
      });
      setTitle("");
      setImageUrl("");
      setOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Remove this photo from the gallery?")) return;
    const db = getFirebaseDb();
    if (!db) return;
    await deleteDoc(doc(db, "gallery", id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-charcoal sm:text-3xl">
            Gallery Photos
          </h1>
          <p className="mt-1 text-sm text-charcoal/65">
            Upload desert safari photos directly to Firebase Storage (under 5 MB).
          </p>
        </div>
        <button type="button" onClick={() => setOpen(true)} className="btn-primary">
          <Plus className="h-4 w-4" />
          Add Photo
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center gap-2 rounded-2xl border border-sand-200 bg-white p-12 text-sm text-charcoal/60">
          <Loader2 className="h-4 w-4 animate-spin text-amberx" />
          Loading gallery...
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-sand-200 bg-white p-12 text-center text-sm text-charcoal/60">
          No gallery items yet. Add one above or run <code>npm run seed</code>.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-card"
            >
              <div className="relative aspect-[4/3] bg-sand-100">
                <Image
                  src={item.imageUrl}
                  alt={item.alt || item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  aria-label="Delete photo"
                  className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-charcoal/80 text-white opacity-90 transition hover:bg-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-amberx-dark">
                  {item.category}
                </p>
                <p className="mt-0.5 truncate font-display text-sm font-bold text-charcoal">
                  {item.title}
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
            onSubmit={handleSave}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-sand-100 pb-4">
              <h2 className="font-display text-xl font-bold text-charcoal">
                Add Gallery Photo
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
              {error && (
                <p className="rounded-xl bg-red-50 p-3 text-xs text-red-700">{error}</p>
              )}

              <div>
                <label className="label-field">Photo Title *</label>
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="input-field"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label-field">Category</label>
                  <select
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as GalleryItem["category"])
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
                  <label className="label-field">Masonry Aspect</label>
                  <select
                    value={aspect}
                    onChange={(e) =>
                      setAspect(e.target.value as GalleryItem["aspect"])
                    }
                    className="input-field"
                  >
                    <option value="square">Square</option>
                    <option value="wide">Wide (16:10)</option>
                    <option value="tall">Tall (3:4)</option>
                  </select>
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="label-field mb-0">Image URL</label>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-amberx-soft px-3 py-1 text-xs font-semibold text-amberx-dark">
                    {uploading ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Upload className="h-3.5 w-3.5" />
                    )}
                    Upload Image
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      onChange={handleUpload}
                      className="hidden"
                      disabled={uploading}
                    />
                  </label>
                </div>
                <input
                  type="text"
                  placeholder="https://firebasestorage.googleapis.com/..."
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="input-field font-mono text-xs"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2.5 border-t border-sand-100 pt-4">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button type="submit" disabled={saving || uploading} className="btn-primary">
                {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                Save Photo
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
