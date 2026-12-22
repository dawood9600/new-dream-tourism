"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signInWithEmailAndPassword, onAuthStateChanged } from "firebase/auth";
import { Lock, Mail, Loader2, AlertCircle, ArrowLeft } from "lucide-react";
import { getFirebaseAuth, isFirebaseConfigured } from "@/lib/firebase";
import { BrandLogo } from "@/components/BrandLogo";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) {
      setChecking(false);
      return;
    }
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        router.replace("/admin/inquiries");
      } else {
        setChecking(false);
      }
    });
    return () => unsub();
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const auth = getFirebaseAuth();
    if (!auth || !isFirebaseConfigured) {
      setError(
        "Firebase is not configured yet. Add NEXT_PUBLIC_FIREBASE_* values to .env.local and restart the dev server."
      );
      return;
    }

    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      router.replace("/admin/inquiries");
    } catch {
      setError("Invalid email or password. Access is restricted to authorized admins.");
      setLoading(false);
    }
  };

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-charcoal-deep">
        <Loader2 className="h-6 w-6 animate-spin text-amberx-light" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-charcoal-deep px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <BrandLogo dark />
        </div>

        <div className="rounded-3xl border border-white/10 bg-white p-8 shadow-2xl">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amberx-soft text-amberx-dark">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-extrabold text-charcoal">
            Admin CMS Sign In
          </h1>
          <p className="mt-1.5 text-sm text-charcoal/65">
            Authorized staff access only for New Dream Tourism LLC. Public signup is
            disabled.
          </p>

          {!isFirebaseConfigured && (
            <div className="mt-5 rounded-xl border border-amberx/30 bg-amberx-soft p-3 text-xs text-amberx-dark">
              Firebase credentials are not configured yet. Copy{" "}
              <code>.env.local.example</code> to <code>.env.local</code> and add your
              Firebase project keys.
            </div>
          )}

          {error && (
            <div className="mt-5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-email" className="label-field">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40" />
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="info@dunedesertsafari.com"
                  className="input-field pl-10"
                />
              </div>
            </div>

            <div>
              <label htmlFor="admin-password" className="label-field">
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40" />
                <input
                  id="admin-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input-field pl-10"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3.5"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign In to Dashboard"
              )}
            </button>
          </form>
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-sand-200/70 transition hover:text-amberx-light"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to public website
          </Link>
        </div>
      </div>
    </div>
  );
}
