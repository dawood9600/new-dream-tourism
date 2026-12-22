import React from "react";

export function BrandLogo({
  dark = false,
  compact = false,
}: {
  dark?: boolean;
  compact?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
          dark
            ? "border-amberx-light/30 bg-amberx/15 text-amberx-light"
            : "border-amberx/25 bg-charcoal text-amberx-light"
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path
            d="M3 16.5C6.5 11.5 10 10.5 13 13C15.5 15 18 14 21 9.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M4 19.5C8 16.5 12 16 15.5 17.8C17.5 18.8 19.3 18.5 21 17.2"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            opacity="0.7"
          />
          <circle cx="17.5" cy="6.5" r="2.1" fill="currentColor" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-sm font-bold tracking-tight sm:text-base ${
            dark ? "text-white" : "text-charcoal"
          }`}
        >
          New Dream Tourism
        </span>
        {!compact && (
          <span
            className={`mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em] ${
              dark ? "text-white/60" : "text-charcoal/55"
            }`}
          >
            LLC · Dubai Desert
          </span>
        )}
      </span>
    </span>
  );
}
