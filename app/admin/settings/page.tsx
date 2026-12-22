"use client";

import React, { useEffect, useState } from "react";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { Save, Loader2, CheckCircle2 } from "lucide-react";
import { getFirebaseDb } from "@/lib/firebase";
import { DEFAULT_SITE_SETTINGS } from "@/lib/default-data";
import type { SiteSettings } from "@/lib/types";

export default function AdminSettingsPage() {
  const [form, setForm] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    const db = getFirebaseDb();
    if (!db) {
      setLoading(false);
      return;
    }

    getDoc(doc(db, "site_settings", "general"))
      .then((snap) => {
        if (snap.exists()) {
          const data = snap.data() as Partial<SiteSettings>;
          setForm({
            ...DEFAULT_SITE_SETTINGS,
            ...data,
            social: {
              ...DEFAULT_SITE_SETTINGS.social,
              ...(data.social || {}),
            },
          });
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const db = getFirebaseDb();
    if (!db) return;

    setSaving(true);
    setSavedNotice(false);
    try {
      await setDoc(
        doc(db, "site_settings", "general"),
        {
          ...form,
          aedToUsdRate: Number(form.aedToUsdRate) || DEFAULT_SITE_SETTINGS.aedToUsdRate,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 3500);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 p-12 text-sm text-charcoal/60">
        <Loader2 className="h-4 w-4 animate-spin text-amberx" />
        Loading site settings...
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="max-w-3xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-charcoal sm:text-3xl">
            Site Settings
          </h1>
          <p className="mt-1 text-sm text-charcoal/65">
            Update contact info, WhatsApp number, social links, and AED→USD exchange
            rate dynamically.
          </p>
        </div>

        <button type="submit" disabled={saving} className="btn-primary">
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          Save Settings
        </button>
      </div>

      {savedNotice && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
          <CheckCircle2 className="h-4 w-4" />
          Settings saved to Firestore (`site_settings/general`).
        </div>
      )}

      {/* Brand & Contact */}
      <div className="rounded-2xl border border-sand-200 bg-white p-6 shadow-card">
        <h2 className="font-display text-base font-bold text-charcoal">
          Brand & Contact Information
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label-field">Brand Name</label>
            <input
              value={form.brandName}
              onChange={(e) => setForm((p) => ({ ...p, brandName: e.target.value }))}
              className="input-field"
            />
          </div>
          <div>
            <label className="label-field">Domain</label>
            <input
              value={form.domain}
              onChange={(e) => setForm((p) => ({ ...p, domain: e.target.value }))}
              className="input-field"
            />
          </div>
          <div>
            <label className="label-field">Phone Number</label>
            <input
              value={form.phone}
              placeholder="+971 50 123 4567"
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
              className="input-field"
            />
          </div>
          <div>
            <label className="label-field">WhatsApp Number</label>
            <input
              value={form.whatsapp}
              placeholder="+971501234567"
              onChange={(e) => setForm((p) => ({ ...p, whatsapp: e.target.value }))}
              className="input-field"
            />
          </div>
          <div>
            <label className="label-field">Email Address</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              className="input-field"
            />
          </div>
          <div>
            <label className="label-field">Location</label>
            <input
              value={form.location}
              onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
              className="input-field"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="label-field">Full Address</label>
            <input
              value={form.address}
              onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
              className="input-field"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="label-field">Operating Hours</label>
            <input
              value={form.hours}
              onChange={(e) => setForm((p) => ({ ...p, hours: e.target.value }))}
              className="input-field"
            />
          </div>
        </div>
      </div>

      {/* Currency Conversion */}
      <div className="rounded-2xl border border-sand-200 bg-white p-6 shadow-card">
        <h2 className="font-display text-base font-bold text-charcoal">
          Dynamic Currency Conversion
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label-field">1 AED = X USD Rate</label>
            <input
              type="number"
              step="0.0001"
              min="0.01"
              max="5"
              value={form.aedToUsdRate}
              onChange={(e) =>
                setForm((p) => ({ ...p, aedToUsdRate: Number(e.target.value) }))
              }
              className="input-field"
            />
            <p className="mt-1.5 text-xs text-charcoal/55">
              Example: AED 150 displays as ≈ $
              {Math.round(150 * (form.aedToUsdRate || 0.2723))} USD
            </p>
          </div>
        </div>
      </div>

      {/* Hero Copy */}
      <div className="rounded-2xl border border-sand-200 bg-white p-6 shadow-card">
        <h2 className="font-display text-base font-bold text-charcoal">
          Home Page Copy
        </h2>
        <div className="mt-4 space-y-4">
          <div>
            <label className="label-field">Top Announcement Bar</label>
            <input
              value={form.announcement}
              onChange={(e) => setForm((p) => ({ ...p, announcement: e.target.value }))}
              className="input-field"
            />
          </div>
          <div>
            <label className="label-field">Hero Headline</label>
            <input
              value={form.heroHeadline}
              onChange={(e) => setForm((p) => ({ ...p, heroHeadline: e.target.value }))}
              className="input-field"
            />
          </div>
          <div>
            <label className="label-field">Hero Subheadline</label>
            <textarea
              rows={2}
              value={form.heroSubheadline}
              onChange={(e) =>
                setForm((p) => ({ ...p, heroSubheadline: e.target.value }))
              }
              className="input-field resize-none"
            />
          </div>
        </div>
      </div>

      {/* Social Links */}
      <div className="rounded-2xl border border-sand-200 bg-white p-6 shadow-card">
        <h2 className="font-display text-base font-bold text-charcoal">Social Links</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {(
            ["instagram", "facebook", "tiktok", "youtube", "tripadvisor"] as const
          ).map((key) => (
            <div key={key}>
              <label className="label-field">{key}</label>
              <input
                value={form.social[key]}
                onChange={(e) =>
                  setForm((p) => ({
                    ...p,
                    social: { ...p.social, [key]: e.target.value },
                  }))
                }
                className="input-field"
              />
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}
