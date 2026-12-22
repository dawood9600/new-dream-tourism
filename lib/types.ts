export type Currency = "AED" | "USD";

export type TourCategory =
  | "Evening Safari"
  | "Morning Safari"
  | "Overnight Safari"
  | "Private VIP"
  | "Dune Buggy"
  | "Quad Bike";

export interface ItineraryStep {
  time: string;
  title: string;
  description: string;
}

export interface TourFaq {
  question: string;
  answer: string;
}

export interface Tour {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: TourCategory;
  duration: string;
  pickupWindow: string;
  dropoffWindow: string;
  rating: number;
  reviewCount: number;
  originalPriceAed: number;
  priceAed: number;
  priceUnit: string; // e.g., "per person" or "per 4x4 (up to 6 guests)"
  summary: string;
  description: string;
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  itinerary: ItineraryStep[];
  faqs: TourFaq[];
  images: string[];
  featured: boolean;
  active: boolean;
  badge?: string;
  sortOrder?: number;
}

export interface Review {
  id: string;
  author: string;
  country: string;
  rating: number;
  tourTitle: string;
  platform: "Google" | "TripAdvisor" | "Trustpilot" | "Direct";
  date: string;
  comment: string;
  verified: boolean;
  featured: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Red Dunes" | "Camp & Dining" | "Dune Buggy" | "Quad Bike" | "Sunset & Camels";
  imageUrl: string;
  alt: string;
  aspect: "tall" | "wide" | "square";
  sortOrder?: number;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  publishedAt: string;
  readTime: string;
  coverImage: string;
  content: string[];
}

export type InquiryStatus = "New" | "Contacted" | "Confirmed" | "Cancelled";

export interface Inquiry {
  id: string;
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
  status: InquiryStatus;
  adminNotes?: string;
  createdAt?: string | { seconds: number; nanoseconds: number } | null;
  updatedAt?: string | { seconds: number; nanoseconds: number } | null;
}

export interface SiteSettings {
  brandName: string;
  domain: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  location: string;
  address: string;
  hours: string;
  aedToUsdRate: number; // 1 AED = X USD (e.g. 0.2723 -> ~3.67 AED per 1 USD)
  heroHeadline: string;
  heroSubheadline: string;
  announcement: string;
  social: {
    instagram: string;
    facebook: string;
    tiktok: string;
    youtube: string;
    tripadvisor: string;
  };
}
