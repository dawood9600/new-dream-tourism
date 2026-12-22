import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  where,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { getFirebaseDb, isFirebaseConfigured } from "./firebase";
import {
  DEFAULT_BLOGS,
  DEFAULT_GALLERY,
  DEFAULT_REVIEWS,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_TOURS,
} from "./default-data";
import type {
  BlogPost,
  Currency,
  GalleryItem,
  Review,
  SiteSettings,
  Tour,
} from "./types";

export async function fetchSiteSettings(): Promise<SiteSettings> {
  if (!isFirebaseConfigured) return DEFAULT_SITE_SETTINGS;
  try {
    const db = getFirebaseDb();
    if (!db) return DEFAULT_SITE_SETTINGS;
    const snap = await getDoc(doc(db, "site_settings", "general"));
    if (!snap.exists()) return DEFAULT_SITE_SETTINGS;
    return { ...DEFAULT_SITE_SETTINGS, ...(snap.data() as Partial<SiteSettings>) };
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

export async function fetchActiveTours(): Promise<Tour[]> {
  if (!isFirebaseConfigured) return DEFAULT_TOURS;
  try {
    const db = getFirebaseDb();
    if (!db) return DEFAULT_TOURS;
    const q = query(collection(db, "tours"), where("active", "==", true));
    const snap = await getDocs(q);
    if (snap.empty) return DEFAULT_TOURS;
    const tours = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Tour, "id">) }));
    return tours.sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));
  } catch {
    return DEFAULT_TOURS;
  }
}

export async function fetchTourBySlug(slug: string): Promise<Tour | null> {
  if (!isFirebaseConfigured) {
    return DEFAULT_TOURS.find((t) => t.slug === slug) ?? null;
  }
  try {
    const db = getFirebaseDb();
    if (!db) return DEFAULT_TOURS.find((t) => t.slug === slug) ?? null;
    const q = query(collection(db, "tours"), where("slug", "==", slug));
    const snap = await getDocs(q);
    if (snap.empty) {
      return DEFAULT_TOURS.find((t) => t.slug === slug) ?? null;
    }
    const d = snap.docs[0];
    return { id: d.id, ...(d.data() as Omit<Tour, "id">) };
  } catch {
    return DEFAULT_TOURS.find((t) => t.slug === slug) ?? null;
  }
}

export async function fetchReviews(): Promise<Review[]> {
  if (!isFirebaseConfigured) return DEFAULT_REVIEWS;
  try {
    const db = getFirebaseDb();
    if (!db) return DEFAULT_REVIEWS;
    const q = query(collection(db, "reviews"), orderBy("date", "desc"));
    const snap = await getDocs(q);
    if (snap.empty) return DEFAULT_REVIEWS;
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Review, "id">) }));
  } catch {
    return DEFAULT_REVIEWS;
  }
}

export async function fetchGallery(): Promise<GalleryItem[]> {
  if (!isFirebaseConfigured) return DEFAULT_GALLERY;
  try {
    const db = getFirebaseDb();
    if (!db) return DEFAULT_GALLERY;
    const snap = await getDocs(collection(db, "gallery"));
    if (snap.empty) return DEFAULT_GALLERY;
    const items = snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<GalleryItem, "id">),
    }));
    return items.sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));
  } catch {
    return DEFAULT_GALLERY;
  }
}

export async function fetchBlogs(): Promise<BlogPost[]> {
  if (!isFirebaseConfigured) return DEFAULT_BLOGS;
  try {
    const db = getFirebaseDb();
    if (!db) return DEFAULT_BLOGS;
    const snap = await getDocs(collection(db, "blogs"));
    if (snap.empty) return DEFAULT_BLOGS;
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<BlogPost, "id">) }));
  } catch {
    return DEFAULT_BLOGS;
  }
}

export async function fetchBlogBySlug(slug: string): Promise<BlogPost | null> {
  if (!isFirebaseConfigured) {
    return DEFAULT_BLOGS.find((b) => b.slug === slug) ?? null;
  }
  try {
    const db = getFirebaseDb();
    if (!db) return DEFAULT_BLOGS.find((b) => b.slug === slug) ?? null;
    const q = query(collection(db, "blogs"), where("slug", "==", slug));
    const snap = await getDocs(q);
    if (snap.empty) {
      return DEFAULT_BLOGS.find((b) => b.slug === slug) ?? null;
    }
    const d = snap.docs[0];
    return { id: d.id, ...(d.data() as Omit<BlogPost, "id">) };
  } catch {
    return DEFAULT_BLOGS.find((b) => b.slug === slug) ?? null;
  }
}

export interface SubmitInquiryPayload {
  type: "booking" | "contact";
  name: string;
  email?: string;
  phone: string;
  tourId?: string;
  tourTitle?: string;
  tourSlug?: string;
  date?: string;
  adults?: number;
  children?: number;
  pickupLocation?: string;
  subject?: string;
  message?: string;
  specialRequests?: string;
  estimatedTotalAed?: number;
  currency?: Currency;
}

export async function submitInquiry(
  payload: SubmitInquiryPayload
): Promise<{ id: string; demo: boolean }> {
  const cleanPayload: Record<string, unknown> = {
    type: payload.type,
    name: payload.name.trim(),
    phone: payload.phone.trim(),
    status: "New",
    createdAt: serverTimestamp(),
  };

  if (payload.email?.trim()) cleanPayload.email = payload.email.trim();
  if (payload.tourId) cleanPayload.tourId = payload.tourId;
  if (payload.tourTitle) cleanPayload.tourTitle = payload.tourTitle;
  if (payload.tourSlug) cleanPayload.tourSlug = payload.tourSlug;
  if (payload.date) cleanPayload.date = payload.date;
  if (typeof payload.adults === "number") cleanPayload.adults = payload.adults;
  if (typeof payload.children === "number") cleanPayload.children = payload.children;
  if (payload.pickupLocation?.trim()) cleanPayload.pickupLocation = payload.pickupLocation.trim();
  if (payload.subject?.trim()) cleanPayload.subject = payload.subject.trim();
  if (payload.message?.trim()) cleanPayload.message = payload.message.trim();
  if (payload.specialRequests?.trim()) cleanPayload.specialRequests = payload.specialRequests.trim();
  if (typeof payload.estimatedTotalAed === "number") {
    cleanPayload.estimatedTotalAed = Math.max(0, Math.round(payload.estimatedTotalAed));
  }
  if (payload.currency) cleanPayload.currency = payload.currency;

  const db = getFirebaseDb();
  if (!isFirebaseConfigured || !db) {
    // Graceful local preview fallback when env vars aren't configured yet
    return { id: `demo-${Date.now()}`, demo: true };
  }

  const ref = await addDoc(collection(db, "inquiries"), cleanPayload);
  return { id: ref.id, demo: false };
}
