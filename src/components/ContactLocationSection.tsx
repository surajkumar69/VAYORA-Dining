"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { RESTAURANT } from "@/data/restaurant";
import { LuxuryReveal, SectionHeading } from "./MotionPrimitives";

export function ContactLocationSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleContactSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryType: "general",
          name,
          email,
          phone,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to deliver your message right now.");
        return;
      }
      setSuccessMsg(data.message);
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      setError(`Network issue. Please write directly to ${RESTAURANT.contact.email}.`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative border-t border-[#c9a45c]/16 bg-[#0b0a09] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Visit & Connect"
          title="Location, Hours & Concierge"
          description="Reach our hospitality desk for bespoke table requests, dietary consultations, press inquiries, or private event walkthroughs."
        />
        <span id="contact-heading" className="sr-only">
          Restaurant Location, Opening Hours, and Contact Section
        </span>

        {/* 17. Location & Opening Hours + 18. Contact Form */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <LuxuryReveal className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-sm border border-[#c9a45c]/22 bg-[#11100f] p-7">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#c9a45c]" aria-hidden="true" />
                <div>
                  <h3 className="text-[11px] font-semibold tracking-[0.22em] text-[#e6cb91] uppercase">
                    Address
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#f5efe4]">
                    {RESTAURANT.contact.addressLine1}
                    <br />
                    {RESTAURANT.contact.city}, {RESTAURANT.contact.country}
                  </p>
                  <a
                    href={RESTAURANT.contact.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 border-b border-[#c9a45c]/50 pb-0.5 text-[11px] font-medium tracking-[0.18em] text-[#c9a45c] uppercase transition-colors hover:border-[#e6cb91] hover:text-[#e6cb91]"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="my-6 h-px bg-[#c9a45c]/14" aria-hidden="true" />

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#c9a45c]" aria-hidden="true" />
                <div className="w-full">
                  <h3 className="text-[11px] font-semibold tracking-[0.22em] text-[#e6cb91] uppercase">
                    Opening Hours
                  </h3>
                  <div className="mt-2.5 space-y-2.5 text-sm">
                    {RESTAURANT.hours.map((h) => (
                      <div key={h.days} className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                        <span className="font-medium text-[#f5efe4]">{h.days}</span>
                        <span className="text-xs text-[#a79e90]">
                          {h.lunch === "Closed" ? h.dinner : `${h.lunch} · ${h.dinner}`}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="my-6 h-px bg-[#c9a45c]/14" aria-hidden="true" />

              <div className="space-y-3 text-sm">
                <a
                  href={RESTAURANT.contact.phoneHref}
                  className="flex items-center gap-3 text-[#d5ccbe] transition-colors hover:text-[#e6cb91]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#c9a45c]" aria-hidden="true" />
                  <span>{RESTAURANT.contact.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${RESTAURANT.contact.email}`}
                  className="flex items-center gap-3 text-[#d5ccbe] transition-colors hover:text-[#e6cb91]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#c9a45c]" aria-hidden="true" />
                  <span>{RESTAURANT.contact.email}</span>
                </a>
              </div>
            </div>

            {/* Dark-styled Google Maps iframe */}
            <div className="overflow-hidden rounded-sm border border-[#c9a45c]/22 bg-[#11100f]">
              <iframe
                title={`${RESTAURANT.brandName} Location Map`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  RESTAURANT.contact.mapEmbedQuery
                )}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-56 w-full border-0 grayscale invert-[90%] contrast-[92%] opacity-85 transition-opacity hover:opacity-100"
              />
            </div>
          </LuxuryReveal>

          {/* Direct Contact Form */}
          <LuxuryReveal delay={0.12} className="lg:col-span-7">
            <div className="flex h-full flex-col justify-center rounded-sm border border-[#c9a45c]/24 bg-[#10100f] p-7 sm:p-10">
              <span className="text-[11px] font-medium tracking-[0.26em] text-[#c9a45c] uppercase">
                Write to Us
              </span>
              <h3 className="mt-2 font-display text-3xl text-[#f5efe4] sm:text-4xl">
                Concierge Message
              </h3>
              <p className="mt-2 text-sm text-[#a79e90]">
                Questions regarding private celebrations, allergies, collaborations, or feedback? Our team replies personally.
              </p>

              {successMsg ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-8 rounded-sm border border-[#c9a45c]/35 bg-[#c9a45c]/10 p-8 text-center"
                >
                  <CheckCircle2 className="mx-auto h-11 w-11 text-[#e6cb91]" aria-hidden="true" />
                  <h4 className="mt-4 font-display text-2xl text-[#f5efe4]">Message Sent</h4>
                  <p className="mt-2 text-sm text-[#d5ccbe]">{successMsg}</p>
                  <button
                    type="button"
                    onClick={() => setSuccessMsg(null)}
                    className="mt-5 border-b border-[#c9a45c] pb-0.5 text-xs tracking-[0.2em] text-[#e6cb91] uppercase"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="mt-7 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-name" className="mb-2 block text-[11px] font-medium tracking-[0.2em] text-[#d5ccbe] uppercase">
                        Your Name *
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        minLength={2}
                        autoComplete="name"
                        placeholder="Full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="vayora-input"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-phone" className="mb-2 block text-[11px] font-medium tracking-[0.2em] text-[#d5ccbe] uppercase">
                        Phone (Optional)
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+91 98XXX XXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="vayora-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-email" className="mb-2 block text-[11px] font-medium tracking-[0.2em] text-[#d5ccbe] uppercase">
                      Email Address *
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="vayora-input"
                    />
                  </div>

                  <div>
                    <label htmlFor="c-message" className="mb-2 block text-[11px] font-medium tracking-[0.2em] text-[#d5ccbe] uppercase">
                      Message *
                    </label>
                    <textarea
                      id="c-message"
                      rows={5}
                      required
                      minLength={10}
                      maxLength={2000}
                      placeholder="How may our concierge team assist you?"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="vayora-input resize-y"
                    />
                  </div>

                  {error && (
                    <div role="alert" className="rounded-sm border border-[#e3877d]/50 bg-[#e3877d]/10 px-4 py-3 text-sm text-[#f3b6af]">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-sm bg-[#c9a45c] px-6 py-3 text-xs font-semibold tracking-[0.22em] text-[#080808] uppercase transition-colors hover:bg-[#e6cb91] disabled:opacity-70 sm:w-auto sm:px-10"
                  >
                    {submitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <Send className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>{submitting ? "Sending..." : "Send Message"}</span>
                  </button>
                </form>
              )}
            </div>
          </LuxuryReveal>
        </div>
      </div>
    </section>
  );
}
