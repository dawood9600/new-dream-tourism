"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, AlertCircle, Send } from "lucide-react";
import { submitInquiry } from "@/lib/data";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{ demo: boolean } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError("Please fill in your name, phone/WhatsApp number, and message.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitInquiry({
        type: "contact",
        name,
        email,
        phone,
        subject: subject || "General Website Inquiry",
        message,
      });
      setSubmitted({ demo: res.demo });
      setName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
    } catch {
      setError(
        "Unable to send your message right now. Please try again or email info@dunedesertsafari.com."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-sand-200 bg-white p-8 shadow-card">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-display text-2xl font-bold text-charcoal">
          Message Sent
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
          Thank you for contacting New Dream Tourism LLC. A desert tour specialist
          will respond to your inquiry shortly.
        </p>
        {submitted.demo && (
          <p className="mt-3 rounded-xl bg-amberx-soft px-3 py-2 text-xs font-medium text-amberx-dark">
            Preview mode: add your Firebase env vars to save contact inquiries to
            Firestore.
          </p>
        )}
        <button
          type="button"
          onClick={() => setSubmitted(null)}
          className="btn-secondary mt-6"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-sand-200 bg-white p-6 shadow-card sm:p-8"
    >
      <h2 className="font-display text-2xl font-bold text-charcoal">
        Send Us a Message
      </h2>
      <p className="mt-1.5 text-sm text-charcoal/65">
        Planning a private family celebration, corporate group outing, or custom
        safari itinerary? Tell us below.
      </p>

      {error && (
        <div className="mt-5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="c-name" className="label-field">
              Full Name *
            </label>
            <input
              id="c-name"
              type="text"
              required
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label htmlFor="c-phone" className="label-field">
              Phone / WhatsApp *
            </label>
            <input
              id="c-phone"
              type="tel"
              required
              placeholder="+971 50 ..."
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="input-field"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="c-email" className="label-field">
              Email Address
            </label>
            <input
              id="c-email"
              type="email"
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label htmlFor="c-subject" className="label-field">
              Subject
            </label>
            <input
              id="c-subject"
              type="text"
              placeholder="Group safari, private camp, custom timing..."
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="input-field"
            />
          </div>
        </div>

        <div>
          <label htmlFor="c-message" className="label-field">
            Your Message *
          </label>
          <textarea
            id="c-message"
            required
            rows={5}
            placeholder="Share your preferred dates, number of guests, and any questions..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="input-field resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="btn-primary w-full py-3.5 sm:w-auto sm:px-8"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Send Inquiry
            </>
          )}
        </button>
      </div>
    </form>
  );
}
