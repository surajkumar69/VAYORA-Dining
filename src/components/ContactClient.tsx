"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { FAQS, RESTAURANT } from "@/data/restaurant";
import { SectionHeading } from "./MotionPrimitives";

export function ContactClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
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
      setError(`Network issue. Please email ${RESTAURANT.contact.email}.`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="bg-[#faf6ef] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Address, Hours, Phone & Map */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-sm border border-[#d4b572]/35 bg-[#161310] p-7 text-[#d8cfc0] shadow-[0_18px_42px_rgba(18,16,14,0.18)]">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#dfc282]" aria-hidden="true" />
                  <div>
                    <h2 className="text-[11px] font-semibold tracking-[0.22em] text-[#dfc282] uppercase">
                      Address
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#f8f2e7]">
                      <span className="font-semibold text-[#ebd298]">{RESTAURANT.contact.locationName}</span>
                      <br />
                      {RESTAURANT.contact.addressLine1}
                      <br />
                      {RESTAURANT.contact.city}, {RESTAURANT.contact.country}
                    </p>
                    <a
                      href={RESTAURANT.contact.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 border-b border-[#d4b572] pb-0.5 text-[11px] font-semibold tracking-[0.16em] text-[#ebd298] uppercase"
                    >
                      Get Directions
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="my-6 h-px bg-[#d4b572]/20" aria-hidden="true" />

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#dfc282]" aria-hidden="true" />
                  <div className="w-full">
                    <h2 className="text-[11px] font-semibold tracking-[0.22em] text-[#dfc282] uppercase">
                      Opening Hours
                    </h2>
                    <div className="mt-2.5 space-y-2.5 text-sm">
                      {RESTAURANT.hours.map((h) => (
                        <div key={h.days} className="flex flex-col justify-between gap-0.5 sm:flex-row">
                          <span className="font-medium text-[#f8f2e7]">{h.days}</span>
                          <span className="text-xs text-[#bcb1a1]">
                            {h.lunch === "Closed" ? h.dinner : `${h.lunch} · ${h.dinner}`}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="my-6 h-px bg-[#d4b572]/20" aria-hidden="true" />

                <div className="space-y-3 text-sm">
                  <a href={RESTAURANT.contact.phoneHref} className="flex items-center gap-3 text-[#f5efe4] hover:text-[#e5cc99]">
                    <Phone className="h-4 w-4 text-[#dfc38e]" aria-hidden="true" />
                    <span>
                      {RESTAURANT.contact.phoneDisplay}{" "}
                      <span className="text-[11px] text-[#b4a897]">(Voice Calling Only)</span>
                    </span>
                  </a>
                  <a href={`mailto:${RESTAURANT.contact.email}`} className="flex items-center gap-3 text-[#f5efe4] hover:text-[#e5cc99]">
                    <Mail className="h-4 w-4 text-[#dfc38e]" aria-hidden="true" />
                    {RESTAURANT.contact.email}
                  </a>
                  <div className="pt-2">
                    <a
                      href={RESTAURANT.contact.phoneHref}
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-[#c9a96e] px-5 text-xs font-semibold tracking-[0.2em] text-[#171411] uppercase transition-colors hover:bg-[#e5cc99]"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      Call Now
                    </a>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-sm border border-[#e4d9c9] bg-[#fffdf9] p-2 shadow-[0_10px_30px_rgba(35,29,23,0.05)]">
                <iframe
                  title={`${RESTAURANT.brandName} Location Map`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(
                    RESTAURANT.contact.mapEmbedQuery
                  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-64 w-full rounded-sm border-0"
                />
              </div>
            </div>

            {/* Direct Contact Form */}
            <div className="lg:col-span-7">
              <div className="flex h-full flex-col justify-center rounded-sm border border-[#e4d9c9] bg-[#fffdf9] p-7 shadow-[0_18px_48px_rgba(35,29,23,0.07)] sm:p-10">
                <span className="text-[11px] font-semibold tracking-[0.26em] text-[#9a742e] uppercase">
                  Direct Message
                </span>
                <h2 className="mt-2 font-display text-3xl text-[#231d17] sm:text-4xl">
                  Write to Our Concierge
                </h2>
                <p className="mt-2 text-sm text-[#5e564c]">
                  Questions regarding reservations, dietary adaptations, private events, or press? We reply personally.
                </p>

                {successMsg ? (
                  <div role="status" className="mt-8 rounded-sm border border-[#d4b572] bg-[#f7f1e7] p-8 text-center">
                    <CheckCircle2 className="mx-auto h-11 w-11 text-[#8f6b28]" aria-hidden="true" />
                    <h3 className="mt-4 font-display text-3xl text-[#231d17]">Message Sent</h3>
                    <p className="mt-2 text-sm text-[#5e564c]">{successMsg}</p>
                    <button
                      type="button"
                      onClick={() => setSuccessMsg(null)}
                      className="mt-5 border-b border-[#b68d40] pb-0.5 text-xs font-semibold tracking-[0.18em] text-[#8f6b28] uppercase"
                    >
                      Send Another Note
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="c-name" className="mb-2 block text-[11px] font-semibold tracking-[0.18em] text-[#373028] uppercase">
                          Your Name *
                        </label>
                        <input id="c-name" type="text" required minLength={2} autoComplete="name" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} className="vayora-input" />
                      </div>
                      <div>
                        <label htmlFor="c-phone" className="mb-2 block text-[11px] font-semibold tracking-[0.18em] text-[#373028] uppercase">
                          Phone (Optional)
                        </label>
                        <input id="c-phone" type="tel" autoComplete="tel" placeholder="+61 8766 62810" value={phone} onChange={(e) => setPhone(e.target.value)} className="vayora-input" />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="c-email" className="mb-2 block text-[11px] font-semibold tracking-[0.18em] text-[#373028] uppercase">
                        Email Address *
                      </label>
                      <input id="c-email" type="email" required autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="vayora-input" />
                    </div>

                    <div>
                      <label htmlFor="c-message" className="mb-2 block text-[11px] font-semibold tracking-[0.18em] text-[#373028] uppercase">
                        Message *
                      </label>
                      <textarea id="c-message" rows={5} required minLength={10} maxLength={2000} placeholder="How may our concierge assist you?" value={message} onChange={(e) => setMessage(e.target.value)} className="vayora-input resize-y" />
                    </div>

                    {error && <p role="alert" className="rounded-sm bg-[#fcf2f1] px-4 py-3 text-sm text-[#9f2f2b]">{error}</p>}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-sm bg-[#b68d40] px-10 text-xs font-semibold tracking-[0.22em] text-[#fffdf9] uppercase hover:bg-[#9a742e] disabled:opacity-70 sm:w-auto"
                    >
                      {submitting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
                      <span>{submitting ? "Sending..." : "Send Message"}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="border-t border-[#e4d9c9] bg-[#f4ede2] py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <SectionHeading eyebrow="Guest Guidance" title="Frequently Asked Questions" />
          <div className="mt-12 divide-y divide-[#d8cbb7] border-y border-[#d8cbb7]">
            {FAQS.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-2xl text-[#231d17] transition-colors hover:text-[#8f6b28] [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <ChevronDown className="h-5 w-5 shrink-0 text-[#b68d40] transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="mt-3 pr-8 text-sm leading-[1.82] text-[#5e564c]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
