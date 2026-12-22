import type { Currency } from "./types";

export const DEFAULT_AED_TO_USD_RATE = 0.2723; // ~3.6725 AED per 1 USD

export function formatPrice(
  amountAed: number,
  currency: Currency,
  aedToUsdRate: number = DEFAULT_AED_TO_USD_RATE
): string {
  const safeAed = Number.isFinite(amountAed) ? amountAed : 0;
  if (currency === "USD") {
    const usd = Math.round(safeAed * (aedToUsdRate || DEFAULT_AED_TO_USD_RATE));
    return `$${usd.toLocaleString("en-US")}`;
  }
  return `AED ${Math.round(safeAed).toLocaleString("en-US")}`;
}

export function cleanWhatsAppDigits(raw: string): string {
  if (!raw || raw.includes("INSERT")) return "";
  return raw.replace(/[^\d]/g, "");
}

export function buildWhatsAppUrl(phoneOrPlaceholder: string, text: string): string {
  const digits = cleanWhatsAppDigits(phoneOrPlaceholder);
  const encoded = encodeURIComponent(text);
  if (!digits) {
    return `https://wa.me/?text=${encoded}`;
  }
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function formatDateDisplay(value?: string | { seconds: number } | null): string {
  if (!value) return "—";
  if (typeof value === "object" && "seconds" in value) {
    return new Date(value.seconds * 1000).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatDateTimeDisplay(value?: string | { seconds: number } | null): string {
  if (!value) return "—";
  const d =
    typeof value === "object" && "seconds" in value
      ? new Date(value.seconds * 1000)
      : new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function calculateDiscountPercent(originalAed: number, priceAed: number): number {
  if (!originalAed || originalAed <= priceAed) return 0;
  return Math.round(((originalAed - priceAed) / originalAed) * 100);
}
