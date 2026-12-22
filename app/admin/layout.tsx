"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { onAuthStateChanged, signOut, type User } from "firebase/auth";
import {
  LayoutDashboard,
  Inbox,
  Compass,
  Star,
  ImageIcon,
  Settings,
  LogOut,
  Menu,
  X,
  ExternalLink,
  Loader2,
} from "lucide-react";
import { getFirebaseAuth, isFirebaseConfigured } from "@/lib/firebase";
import { BrandLogo } from "@/components/BrandLogo";

const SIDEBAR_ITEMS = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Guest Inquiries", href: "/admin/inquiries", icon: Inbox },
  { label: "Tour Packages", href: "/admin/tours", icon: Compass },
  { label: "Reviews", href: "/admin/reviews", icon: Star },
  { label: "Gallery", href: "/admin/gallery", icon: ImageIcon },
  { label: "Site Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === "/admin/login";

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (isLoginPage) {
      setAuthReady(true);
      return;
    }

    const auth = getFirebaseAuth();
    if (!auth || !isFirebaseConfigured) {
      setAuthReady(true);
      router.replace("/admin/login");
      return;
    }

    const unsub = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        setUser(null);
        setAuthReady(true);
        router.replace("/admin/login");
      } else {
        setUser(currentUser);
        setAuthReady(true);
      }
    });

    return () => unsub();
  }, [isLoginPage, router]);

  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  const handleSignOut = async () => {
    const auth = getFirebaseAuth();
    if (auth) {
      await signOut(auth);
    }
    router.replace("/admin/login");
  };

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (!authReady || !user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-sand-50">
        <Loader2 className="h-6 w-6 animate-spin text-amberx" />
        <p className="text-xs font-medium text-charcoal/60">
          Verifying admin session...
        </p>
      </div>
    );
  }

  const sidebarContent = (
    <div className="flex h-full flex-col bg-charcoal text-sand-100">
      <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
        <Link href="/admin/inquiries" className="focus:outline-none">
          <BrandLogo dark compact />
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
          className="rounded-lg p-1.5 text-sand-200/70 hover:bg-white/10 lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 p-4" aria-label="Admin Navigation">
        {SIDEBAR_ITEMS.map(({ label, href, icon: Icon }) => {
          const active =
            href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                active
                  ? "bg-amberx text-white shadow-sm"
                  : "text-sand-200/75 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-3 border-t border-white/10 p-4">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-sand-100/85 transition hover:bg-white/10"
        >
          <span>View Live Site</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>

        <div className="px-1">
          <p className="truncate text-xs font-semibold text-white">
            {user.email}
          </p>
          <p className="text-[11px] text-sand-200/50">Administrator</p>
        </div>

        <button
          type="button"
          onClick={handleSignOut}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs font-semibold text-red-200 transition hover:bg-red-500/20"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-sand-50">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fixed inset-0 bg-charcoal-deep/60 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-64 max-w-[85vw] shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        {/* Top bar (mobile & tablet) */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-sand-200 bg-white px-4 lg:hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-sand-200 text-charcoal"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="font-display text-sm font-bold text-charcoal">
            Admin CMS
          </span>
          <span className="w-10" />
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
