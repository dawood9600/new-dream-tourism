"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from "firebase/firestore";
import {
  Search,
  MessageCircle,
  Mail,
  Eye,
  X,
  Save,
  Trash2,
  Loader2,
  Calendar,
  Users,
  MapPin,
} from "lucide-react";
import { getFirebaseDb } from "@/lib/firebase";
import type { Inquiry, InquiryStatus } from "@/lib/types";
import {
  buildWhatsAppUrl,
  formatDateDisplay,
  formatDateTimeDisplay,
  formatPrice,
} from "@/lib/format";

const STATUS_OPTIONS: InquiryStatus[] = [
  "New",
  "Contacted",
  "Confirmed",
  "Cancelled",
];

const STATUS_FILTERS: Array<"All" | InquiryStatus> = [
  "All",
  "New",
  "Contacted",
  "Confirmed",
  "Cancelled",
];

const STATUS_BADGE: Record<InquiryStatus, string> = {
  New: "bg-amberx-soft text-amberx-dark border-amberx/25",
  Contacted: "bg-sky-50 text-sky-700 border-sky-200",
  Confirmed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Cancelled: "bg-red-50 text-red-700 border-red-200",
};

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | InquiryStatus>("All");
  const [selected, setSelected] = useState<Inquiry | null>(null);
  const [notesDraft, setNotesDraft] = useState("");
  const [savingNotes, setSavingNotes] = useState(false);

  useEffect(() => {
    const db = getFirebaseDb();
    if (!db) {
      setLoading(false);
      return;
    }

    const q = query(collection(db, "inquiries"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const list = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<Inquiry, "id">),
        }));
        setInquiries(list);
        setLoading(false);
      },
      () => {
        setLoading(false);
      }
    );

    return () => unsub();
  }, []);

  const kpis = useMemo(() => {
    return {
      total: inquiries.length,
      newCount: inquiries.filter((i) => i.status === "New").length,
      contacted: inquiries.filter((i) => i.status === "Contacted").length,
      confirmed: inquiries.filter((i) => i.status === "Confirmed").length,
    };
  }, [inquiries]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return inquiries.filter((i) => {
      const statusOk = statusFilter === "All" || i.status === statusFilter;
      const textOk =
        !q ||
        i.name.toLowerCase().includes(q) ||
        i.phone.toLowerCase().includes(q) ||
        (i.email || "").toLowerCase().includes(q) ||
        (i.tourTitle || "").toLowerCase().includes(q) ||
        (i.subject || "").toLowerCase().includes(q) ||
        (i.pickupLocation || "").toLowerCase().includes(q);
      return statusOk && textOk;
    });
  }, [inquiries, search, statusFilter]);

  const handleStatusChange = async (id: string, nextStatus: InquiryStatus) => {
    const db = getFirebaseDb();
    if (!db) return;
    await updateDoc(doc(db, "inquiries", id), {
      status: nextStatus,
      updatedAt: serverTimestamp(),
    });
    if (selected?.id === id) {
      setSelected((prev) => (prev ? { ...prev, status: nextStatus } : null));
    }
  };

  const openDetail = (item: Inquiry) => {
    setSelected(item);
    setNotesDraft(item.adminNotes || "");
  };

  const handleSaveNotes = async () => {
    if (!selected) return;
    const db = getFirebaseDb();
    if (!db) return;
    setSavingNotes(true);
    try {
      await updateDoc(doc(db, "inquiries", selected.id), {
        adminNotes: notesDraft,
        updatedAt: serverTimestamp(),
      });
      setSelected((prev) => (prev ? { ...prev, adminNotes: notesDraft } : null));
    } finally {
      setSavingNotes(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this inquiry permanently?")) return;
    const db = getFirebaseDb();
    if (!db) return;
    await deleteDoc(doc(db, "inquiries", id));
    if (selected?.id === id) setSelected(null);
  };

  const buildGuestWhatsApp = (item: Inquiry) => {
    const topic = item.tourTitle || item.subject || "your Dubai desert safari inquiry";
    const msg = `Hello ${item.name}, thank you for reaching out to New Dream Tourism LLC regarding ${topic}.${
      item.date ? ` Preferred date: ${item.date}.` : ""
    } Our team is ready to confirm your booking details—how would you like to proceed?`;
    return buildWhatsAppUrl(item.phone, msg);
  };

  const buildGuestMailto = (item: Inquiry) => {
    const subject = encodeURIComponent(
      `New Dream Tourism LLC — Re: ${item.tourTitle || item.subject || "Desert Safari Inquiry"}`
    );
    const body = encodeURIComponent(
      `Hello ${item.name},\n\nThank you for contacting New Dream Tourism LLC regarding ${
        item.tourTitle || item.subject || "our Dubai desert tours"
      }.\n${item.date ? `Preferred Date: ${item.date}\n` : ""}${
        item.pickupLocation ? `Pickup Location: ${item.pickupLocation}\n` : ""
      }\nWe are happy to confirm availability and pickup timing for you.\n\nWarm regards,\nNew Dream Tourism LLC\nhttps://dunedesertsafari.com`
    );
    return `mailto:${item.email || ""}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-charcoal sm:text-3xl">
          Guest Inquiries
        </h1>
        <p className="mt-1 text-sm text-charcoal/65">
          Real-time bookings and contact messages synced directly from Firestore.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-card">
          <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/55">
            Total
          </p>
          <p className="mt-1.5 font-display text-3xl font-extrabold text-charcoal">
            {kpis.total}
          </p>
        </div>
        <div className="rounded-2xl border border-amberx/30 bg-amberx-soft/45 p-5 shadow-card">
          <p className="text-xs font-semibold uppercase tracking-wide text-amberx-dark">
            New
          </p>
          <p className="mt-1.5 font-display text-3xl font-extrabold text-charcoal">
            {kpis.newCount}
          </p>
        </div>
        <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-5 shadow-card">
          <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">
            Contacted
          </p>
          <p className="mt-1.5 font-display text-3xl font-extrabold text-charcoal">
            {kpis.contacted}
          </p>
        </div>
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 shadow-card">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
            Confirmed
          </p>
          <p className="mt-1.5 font-display text-3xl font-extrabold text-charcoal">
            {kpis.confirmed}
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-sand-200 bg-white p-4 shadow-card lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {STATUS_FILTERS.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                statusFilter === st
                  ? "bg-charcoal text-white"
                  : "bg-sand-100 text-charcoal/75 hover:bg-sand-200"
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40" />
          <input
            type="search"
            placeholder="Search name, phone, tour..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-full border border-sand-200 bg-sand-50 py-2 pl-10 pr-4 text-xs text-charcoal focus:border-amberx focus:bg-white focus:outline-none lg:w-64"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-card">
        {loading ? (
          <div className="flex items-center justify-center gap-2 p-12 text-sm text-charcoal/60">
            <Loader2 className="h-4 w-4 animate-spin text-amberx" />
            Loading live inquiries...
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center text-sm text-charcoal/60">
            No inquiries match your current filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="border-b border-sand-200 bg-sand-50 text-[11px] font-semibold uppercase tracking-wider text-charcoal/60">
                <tr>
                  <th className="px-5 py-3.5">Guest</th>
                  <th className="px-5 py-3.5">Tour / Subject</th>
                  <th className="px-5 py-3.5">Date & Guests</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Received</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sand-100">
                {filtered.map((item) => (
                  <tr key={item.id} className="transition hover:bg-sand-50/60">
                    <td className="px-5 py-4">
                      <p className="font-display text-sm font-bold text-charcoal">
                        {item.name}
                      </p>
                      <p className="text-xs text-charcoal/60">{item.phone}</p>
                      {item.email && (
                        <p className="text-[11px] text-charcoal/45">{item.email}</p>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`mb-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${
                          item.type === "booking"
                            ? "bg-amberx-soft text-amberx-dark"
                            : "bg-sand-100 text-charcoal/70"
                        }`}
                      >
                        {item.type}
                      </span>
                      <p className="max-w-[220px] truncate text-xs font-semibold text-charcoal">
                        {item.tourTitle || item.subject || "General Inquiry"}
                      </p>
                      {item.pickupLocation && (
                        <p className="max-w-[220px] truncate text-[11px] text-charcoal/55">
                          {item.pickupLocation}
                        </p>
                      )}
                    </td>
                    <td className="px-5 py-4 text-xs text-charcoal/75">
                      {item.date ? (
                        <p className="font-semibold">{formatDateDisplay(item.date)}</p>
                      ) : (
                        <p className="text-charcoal/40">—</p>
                      )}
                      {(item.adults || item.children) ? (
                        <p className="mt-0.5 text-[11px] text-charcoal/60">
                          {item.adults ?? 0}A
                          {item.children ? `, ${item.children}C` : ""}
                        </p>
                      ) : null}
                    </td>
                    <td className="px-5 py-4">
                      <select
                        value={item.status}
                        onChange={(e) =>
                          handleStatusChange(item.id, e.target.value as InquiryStatus)
                        }
                        aria-label={`Status for ${item.name}`}
                        className={`rounded-full border px-3 py-1 text-xs font-semibold focus:outline-none ${STATUS_BADGE[item.status]}`}
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-5 py-4 text-xs text-charcoal/60">
                      {formatDateTimeDisplay(item.createdAt)}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <a
                          href={buildGuestWhatsApp(item)}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Reply on WhatsApp"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#1F9D55]/10 text-[#1F9D55] transition hover:bg-[#1F9D55] hover:text-white"
                        >
                          <MessageCircle className="h-4 w-4" />
                        </a>
                        {item.email && (
                          <a
                            href={buildGuestMailto(item)}
                            title="Reply via Email"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-sky-50 text-sky-700 transition hover:bg-sky-600 hover:text-white"
                          >
                            <Mail className="h-4 w-4" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => openDetail(item)}
                          title="View Details & Notes"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-sand-100 text-charcoal transition hover:bg-charcoal hover:text-white"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-deep/70 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-sand-100 pb-4">
              <div>
                <span
                  className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${STATUS_BADGE[selected.status]}`}
                >
                  {selected.status}
                </span>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-charcoal">
                  {selected.name}
                </h2>
                <p className="text-xs text-charcoal/55">
                  Received {formatDateTimeDisplay(selected.createdAt)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-sand-100 text-charcoal hover:bg-sand-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 grid gap-4 rounded-2xl bg-sand-50 p-4 text-sm sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-semibold uppercase text-charcoal/50">
                  Phone / WhatsApp
                </p>
                <p className="font-semibold text-charcoal">{selected.phone}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase text-charcoal/50">
                  Email
                </p>
                <p className="font-semibold text-charcoal">
                  {selected.email || "—"}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase text-charcoal/50">
                  Experience / Subject
                </p>
                <p className="font-semibold text-charcoal">
                  {selected.tourTitle || selected.subject || "General Inquiry"}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase text-charcoal/50">
                  Est. Total
                </p>
                <p className="font-semibold text-amberx-dark">
                  {selected.estimatedTotalAed
                    ? formatPrice(selected.estimatedTotalAed, "AED")
                    : "—"}
                </p>
              </div>
              {selected.date && (
                <div className="flex items-center gap-2 text-xs font-semibold text-charcoal">
                  <Calendar className="h-4 w-4 text-amberx" />
                  {formatDateDisplay(selected.date)}
                </div>
              )}
              {(selected.adults || selected.children) ? (
                <div className="flex items-center gap-2 text-xs font-semibold text-charcoal">
                  <Users className="h-4 w-4 text-amberx" />
                  {selected.adults ?? 0} Adults, {selected.children ?? 0} Children
                </div>
              ) : null}
              {selected.pickupLocation && (
                <div className="flex items-center gap-2 text-xs font-semibold text-charcoal sm:col-span-2">
                  <MapPin className="h-4 w-4 text-amberx" />
                  {selected.pickupLocation}
                </div>
              )}
            </div>

            {(selected.specialRequests || selected.message) && (
              <div className="mt-5">
                <p className="label-field">Guest Notes / Message</p>
                <p className="rounded-xl border border-sand-200 bg-white p-4 text-sm leading-relaxed text-charcoal/80">
                  {selected.specialRequests || selected.message}
                </p>
              </div>
            )}

            {/* Quick Reply Buttons */}
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={buildGuestWhatsApp(selected)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#1F9D55] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#198747]"
              >
                <MessageCircle className="h-4 w-4" />
                Reply on WhatsApp
              </a>
              {selected.email && (
                <a
                  href={buildGuestMailto(selected)}
                  className="inline-flex items-center gap-2 rounded-full bg-charcoal px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-charcoal-soft"
                >
                  <Mail className="h-4 w-4" />
                  Reply via Email
                </a>
              )}
            </div>

            {/* Internal Admin Notes */}
            <div className="mt-6 border-t border-sand-100 pt-5">
              <label htmlFor="admin-notes" className="label-field">
                Internal Admin Notes
              </label>
              <textarea
                id="admin-notes"
                rows={3}
                value={notesDraft}
                onChange={(e) => setNotesDraft(e.target.value)}
                placeholder="Assigned driver, vehicle number, pickup time confirmed..."
                className="input-field resize-none"
              />
              <div className="mt-3 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => handleDelete(selected.id)}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete Inquiry
                </button>
                <button
                  type="button"
                  onClick={handleSaveNotes}
                  disabled={savingNotes}
                  className="btn-primary px-5 py-2.5 text-xs"
                >
                  {savingNotes ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Save className="h-3.5 w-3.5" />
                  )}
                  Save Notes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
