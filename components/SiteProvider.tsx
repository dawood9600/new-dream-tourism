"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { Currency, SiteSettings } from "@/lib/types";
import { DEFAULT_SITE_SETTINGS } from "@/lib/default-data";
import { fetchSiteSettings } from "@/lib/data";

interface SiteContextValue {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  settings: SiteSettings;
  refreshSettings: () => Promise<void>;
}

const SiteContext = createContext<SiteContextValue>({
  currency: "AED",
  setCurrency: () => {},
  settings: DEFAULT_SITE_SETTINGS,
  refreshSettings: async () => {},
});

export function SiteProvider({
  children,
  initialSettings,
}: {
  children: React.ReactNode;
  initialSettings?: SiteSettings;
}) {
  const [currency, setCurrencyState] = useState<Currency>("AED");
  const [settings, setSettings] = useState<SiteSettings>(
    initialSettings ?? DEFAULT_SITE_SETTINGS
  );

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("ndt_currency");
      if (saved === "AED" || saved === "USD") {
        setCurrencyState(saved);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetchSiteSettings().then((remote) => {
      if (active) setSettings(remote);
    });
    return () => {
      active = false;
    };
  }, []);

  const setCurrency = (next: Currency) => {
    setCurrencyState(next);
    try {
      window.localStorage.setItem("ndt_currency", next);
    } catch {
      // Ignore storage access errors
    }
  };

  const refreshSettings = async () => {
    const remote = await fetchSiteSettings();
    setSettings(remote);
  };

  return (
    <SiteContext.Provider value={{ currency, setCurrency, settings, refreshSettings }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  return useContext(SiteContext);
}
