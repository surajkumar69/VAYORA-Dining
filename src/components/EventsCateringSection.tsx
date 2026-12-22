"use client";

import { useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { Check, CheckCircle2, Loader2, Sparkles, Users, X } from "lucide-react";
import { CATERING_PACKAGES, PRIVATE_SPACES, RESTAURANT } from "@/data/restaurant";
import { LuxuryReveal, SectionHeading } from "./MotionPrimitives";

export function EventsCateringSection() {
  const modalRef = useRef<HTMLDialogElement>(null);
  const [inquiryType, setInquiryType] = useState<"private_dining" | "catering">("catering");
  const [packageInterest, setPackageInterest] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [guestCount, setGuestCount] = useState("40");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);

  const openModal = (type: "private_dining" | "catering", pkgTitle: string) => {
    setInquiryType(type);
    setPackageInterest(pkgTitle);
    setError(null);
    setSubmittedMsg(null);
    modalRef.current?.showModal();
  };

  const closeModal = () => {
    modalRef.current?.close();
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryType,
          name,
          email,
          phone,
          eventDate,
          guestCount: guestCount ? Number(guestCount) : null,
          packageInterest,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to send inquiry right now.");
        return;
      }
      setSubmittedMsg(data.message);
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      setError(`Network issue. Please email ${RESTAURANT.contact.eventsEmail} directly.`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      className="relative border-t border-[#c9a45c]/14 bg-[#0b0a09] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* 14. Private Dining and Events */}
        <SectionHeading
          eyebrow="Private Dining & Celebrations"
          title="Intimate Salons & Bespoke Hosting"
          description="Host milestone anniversaries, engagements, family pujas, and executive dinners in architectural calm with tailored vegetarian tasting menus."
        />
        <span id="events-heading" className="sr-only">
          Private Dining, Events, and Catering Services
        </span>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-sm border border-[#c9a45c]/22 bg-[#121110] lg:col-span-5">
            <div className="relative aspect-[4/3] h-full min-h-[300px] w-full">
              <Image
                src="/images/gallery-catering.jpg"
                alt="Luxury private event table styled with hammered brass chafing vessels, orchids, and candlelight"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0b0a09]/92 via-[#0b0a09]/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <span className="text-[10.5px] font-medium tracking-[0.26em] text-[#c9a45c] uppercase">
                  Tailored Hospitality
                </span>
                <p className="mt-2 font-display text-3xl text-[#f5efe4]">
                  Every Gathering, Quietly Extraordinary
                </p>
                <p className="mt-2 text-xs text-[#b6ada0]">
                  {RESTAURANT.policies.cateringLeadTime}
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:col-span-7">
            {PRIVATE_SPACES.map((space, idx) => (
              <LuxuryReveal
                key={space.id}
                delay={idx * 0.1}
                className="flex flex-col justify-between rounded-sm border border-[#c9a45c]/22 bg-[#11100f] p-7 transition-colors hover:border-[#c9a45c]/50 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10.5px] font-medium tracking-[0.24em] text-[#c9a45c] uppercase">
                      {space.setting}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#c9a45c]/30 px-2.5 py-1 text-[10.5px] tracking-[0.14em] text-[#e6cb91] uppercase">
                      <Users className="h-3 w-3" aria-hidden="true" />
                      {space.capacity}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-3xl text-[#f5efe4]">{space.name}</h3>
                  <p className="mt-3 text-sm leading-[1.78] text-[#a79e90]">{space.description}</p>
                  <div className="mt-5 grid gap-2 sm:grid-cols-2">
                    {space.features.map((feat) => (
                      <div key={feat} className="flex items-center gap-2 text-xs text-[#d5ccbe]">
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#c9a45c]" aria-hidden="true" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => openModal("private_dining", space.name)}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#c9a45c]/45 px-6 text-xs font-medium tracking-[0.2em] text-[#e6cb91] uppercase transition-colors hover:border-[#e6cb91] hover:bg-[#c9a45c]/12"
                  >
                    Inquire About {space.name}
                  </button>
                </div>
              </LuxuryReveal>
            ))}
          </div>
        </div>

        {/* 15. Catering Services */}
        <div className="gold-rule my-20 sm:my-24" aria-hidden="true" />

        <SectionHeading
          eyebrow="Catering Services"
          title="VAYORA at Your Venue or Ours"
          description="Inspired by full-spectrum Indian celebration hosting — choose seamless on-site banquet delivery with brass serviceware or an exclusive in-house dining buyout."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {CATERING_PACKAGES.map((pkg, idx) => (
            <LuxuryReveal
              key={pkg.id}
              delay={idx * 0.08}
              className={`flex flex-col justify-between rounded-sm border p-7 transition-all duration-300 ${
                pkg.featured
                  ? "border-[#c9a45c]/55 bg-gradient-to-b from-[#1a1610] to-[#11100e]"
                  : "border-[#c9a45c]/18 bg-[#11100e] hover:border-[#c9a45c]/45"
              }`}
            >
              <div>
                <span className="text-[10.5px] font-medium tracking-[0.24em] text-[#c9a45c] uppercase">
                  {pkg.tier}
                </span>
                <h3 className="mt-3 font-display text-3xl text-[#f5efe4]">{pkg.title}</h3>
                <p className="mt-1 text-xs tracking-[0.14em] text-[#e6cb91]">
                  Minimum {pkg.minGuests} guests · {pkg.pricePerGuestNote}
                </p>
                <p className="mt-4 text-sm leading-[1.75] text-[#b6ada0]">{pkg.summary}</p>
                <ul className="mt-6 space-y-2.5 border-t border-[#c9a45c]/14 pt-5">
                  {pkg.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5 text-[13.5px] text-[#d5ccbe]">
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#c9a45c]" aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => openModal("catering", pkg.title)}
                className={`mt-7 inline-flex min-h-[46px] w-full items-center justify-center rounded-sm px-5 text-xs font-semibold tracking-[0.2em] uppercase transition-colors ${
                  pkg.featured
                    ? "bg-[#c9a45c] text-[#080808] hover:bg-[#e6cb91]"
                    : "border border-[#c9a45c]/40 text-[#e6cb91] hover:border-[#e6cb91] hover:bg-[#c9a45c]/10"
                }`}
              >
                Request Custom Quote
              </button>
            </LuxuryReveal>
          ))}
        </div>
      </div>

      {/* Private Dining & Catering Inquiry <dialog> */}
      <dialog
        ref={modalRef}
        aria-labelledby="event-modal-title"
        onClick={(e) => {
          if (e.target === modalRef.current) closeModal();
        }}
        className="w-[min(94vw,560px)] overflow-hidden rounded-sm border border-[#c9a45c]/35 !bg-[#0f0e0d] p-6 shadow-2xl sm:p-8"
      >
        <div className="max-h-[86svh] overflow-y-auto">
          <div className="flex items-start justify-between gap-4 border-b border-[#c9a45c]/18 pb-4">
            <div>
              <span className="text-[10px] font-medium tracking-[0.26em] text-[#c9a45c] uppercase">
                {inquiryType === "catering" ? "Catering Proposal" : "Private Dining Inquiry"}
              </span>
              <h1 id="event-modal-title" className="mt-1 font-display text-3xl text-[#f5efe4]">
                {packageInterest || "Plan Your Event"}
              </h1>
            </div>
            <button
              type="button"
              onClick={closeModal}
              autoFocus
              aria-label="Close inquiry modal"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#c9a45c]/30 text-[#e6cb91] hover:bg-[#c9a45c]/12"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {submittedMsg ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#e6cb91]" aria-hidden="true" />
              <h2 className="mt-4 font-display text-3xl text-[#f5efe4]">Inquiry Received</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#b6ada0]">{submittedMsg}</p>
              <button
                type="button"
                onClick={closeModal}
                className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#c9a45c] px-6 text-xs font-semibold tracking-[0.2em] text-[#080808] uppercase"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="ev-name" className="mb-1.5 block text-[11px] tracking-[0.18em] text-[#d5ccbe] uppercase">
                    Name *
                  </label>
                  <input
                    id="ev-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="vayora-input"
                    placeholder="Full name"
                  />
                </div>
                <div>
                  <label htmlFor="ev-phone" className="mb-1.5 block text-[11px] tracking-[0.18em] text-[#d5ccbe] uppercase">
                    Phone
                  </label>
                  <input
                    id="ev-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="vayora-input"
                    placeholder="+91 98XXX XXXXX"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="ev-email" className="mb-1.5 block text-[11px] tracking-[0.18em] text-[#d5ccbe] uppercase">
                  Email *
                </label>
                <input
                  id="ev-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="vayora-input"
                  placeholder="you@example.com"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="ev-date" className="mb-1.5 block text-[11px] tracking-[0.18em] text-[#d5ccbe] uppercase">
                    Preferred Date
                  </label>
                  <input
                    id="ev-date"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="vayora-input"
                  />
                </div>
                <div>
                  <label htmlFor="ev-guests" className="mb-1.5 block text-[11px] tracking-[0.18em] text-[#d5ccbe] uppercase">
                    Estimated Guests
                  </label>
                  <input
                    id="ev-guests"
                    type="number"
                    min={8}
                    max={2000}
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="vayora-input"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="ev-msg" className="mb-1.5 block text-[11px] tracking-[0.18em] text-[#d5ccbe] uppercase">
                  Event Vision &amp; Notes *
                </label>
                <textarea
                  id="ev-msg"
                  rows={3}
                  required
                  minLength={10}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="vayora-input"
                  placeholder="Occasion, preferred venue, Jain/vegan requirements, desired ambiance..."
                />
              </div>

              {error && (
                <p role="alert" className="rounded-sm border border-[#e3877d]/50 bg-[#e3877d]/10 px-3 py-2 text-xs text-[#f3b6af]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#c9a45c] px-5 text-xs font-semibold tracking-[0.22em] text-[#080808] uppercase transition-colors hover:bg-[#e6cb91] disabled:opacity-70"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                <span>Submit Event Inquiry</span>
              </button>
            </form>
          )}
        </div>
      </dialog>
    </section>
  );
}
