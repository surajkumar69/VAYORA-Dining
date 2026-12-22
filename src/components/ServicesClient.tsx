"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { Check, CheckCircle2, Loader2, Sparkles, Users, X } from "lucide-react";
import {
  CATERING_PACKAGES,
  EXPERIENCES_AND_OFFERS,
  PRIVATE_SPACES,
  RESTAURANT,
} from "@/data/restaurant";
import { LuxuryReveal, SectionHeading } from "./MotionPrimitives";

export function ServicesClient() {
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
        setError(data.error || "Unable to submit inquiry.");
        return;
      }
      setSubmittedMsg(data.message);
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      setError(`Network issue. Please write to ${RESTAURANT.contact.eventsEmail}.`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Tasting & Dining Experiences */}
      <section id="tasting" className="bg-[#faf6ef] py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Curated Dining"
            title="Signature Experiences & Offers"
            description="From multi-course evening tasting journeys to composed weekday luncheons and milestone celebrations."
          />

          <div className="mt-14 grid gap-7 lg:grid-cols-3">
            {EXPERIENCES_AND_OFFERS.map((offer, idx) => (
              <LuxuryReveal
                key={offer.id}
                delay={idx * 0.08}
                className={`flex flex-col justify-between rounded-sm border p-8 transition-all ${
                  idx === 0
                    ? "border-[#b68d40] bg-[#fffdf9] shadow-[0_20px_50px_rgba(35,29,23,0.09)]"
                    : "border-[#e4d9c9] bg-[#fffdf9]"
                }`}
              >
                <div>
                  <span className="text-[10.5px] font-semibold tracking-[0.24em] text-[#9a742e] uppercase">
                    {offer.eyebrow}
                  </span>
                  <h3 className="mt-3 font-display text-3xl text-[#231d17]">{offer.title}</h3>
                  <p className="mt-2 font-display text-xl font-semibold text-[#9a742e]">
                    {offer.priceNote}
                  </p>
                  <p className="mt-4 text-sm leading-[1.78] text-[#5e564c]">{offer.description}</p>
                  <ul className="mt-6 space-y-2.5 border-t border-[#ece2d4] pt-5">
                    {offer.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-[13.5px] text-[#373028]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#b68d40]" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/reservations"
                  className={`mt-8 inline-flex min-h-[46px] w-full items-center justify-center rounded-sm text-xs font-semibold tracking-[0.2em] uppercase transition-colors ${
                    idx === 0
                      ? "bg-[#b68d40] text-[#fffdf9] hover:bg-[#9a742e]"
                      : "border border-[#b68d40]/55 text-[#8f6b28] hover:bg-[#f4ede2]"
                  }`}
                >
                  {offer.ctaLabel}
                </Link>
              </LuxuryReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Private Dining Salons — Deep Espresso Band */}
      <section id="private-dining" className="border-y border-[#d4b572]/25 bg-[#161310] py-20 sm:py-26">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-4 flex items-center justify-center gap-3">
              <span className="gold-rule w-10" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.28em] text-[#dfc282] uppercase">
                Private Hosting
              </span>
              <span className="gold-rule w-10" aria-hidden="true" />
            </div>
            <h2 className="font-display text-4xl font-medium text-[#f8f2e7] sm:text-5xl">
              Private Dining Salons
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.78] text-[#bcb1a1]">
              Dedicated rooms for intimate milestones, family gatherings, engagements, and executive dinners.
            </p>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-12">
            <div className="relative overflow-hidden rounded-sm border border-[#d4b572]/35 bg-[#211c17] p-3 shadow-[0_22px_54px_rgba(0,0,0,0.45)] lg:col-span-5">
              <div className="relative aspect-[4/3] h-full min-h-[300px] w-full overflow-hidden rounded-sm">
                <Image
                  src="/images/gallery-catering.jpg"
                  alt="Luxury banquet hall styled with hammered brass vessels, orchids, and candlelight"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="grid gap-6 lg:col-span-7">
              {PRIVATE_SPACES.map((space) => (
                <div
                  key={space.id}
                  className="rounded-sm border border-[#d4b572]/28 bg-[#201b16] p-7 shadow-[0_12px_32px_rgba(0,0,0,0.3)] sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10.5px] font-semibold tracking-[0.22em] text-[#dfc282] uppercase">
                      {space.setting}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#d4b572]/45 bg-[#161310] px-3 py-1 text-[10.5px] font-medium tracking-[0.14em] text-[#ebd298] uppercase">
                      <Users className="h-3 w-3" aria-hidden="true" />
                      {space.capacity}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-3xl text-[#f8f2e7]">{space.name}</h3>
                  <p className="mt-3 text-sm leading-[1.78] text-[#bcb1a1]">{space.description}</p>
                  <div className="mt-5 grid gap-2 sm:grid-cols-2">
                    {space.features.map((feat) => (
                      <div key={feat} className="flex items-center gap-2 text-xs text-[#e5dccd]">
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#d4b572]" aria-hidden="true" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => openModal("private_dining", space.name)}
                    className="mt-6 inline-flex min-h-[44px] items-center rounded-sm bg-[#c9a45c] px-6 text-xs font-semibold tracking-[0.18em] text-[#14110e] uppercase transition-colors hover:bg-[#e7cc90]"
                  >
                    Inquire About {space.name}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Catering Services */}
      <section id="catering" className="border-t border-[#e4d9c9] bg-[#faf6ef] py-20 sm:py-26">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Catering Services"
            title="VAYORA at Your Venue or Ours"
            description={RESTAURANT.policies.cateringLeadTime}
          />

          <div className="mt-14 grid gap-7 lg:grid-cols-3">
            {CATERING_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col justify-between rounded-sm border p-8 ${
                  pkg.featured
                    ? "border-[#b68d40] bg-[#fffdf9] shadow-[0_22px_54px_rgba(35,29,23,0.09)]"
                    : "border-[#e4d9c9] bg-[#fffdf9]"
                }`}
              >
                <div>
                  <span className="text-[10.5px] font-semibold tracking-[0.24em] text-[#9a742e] uppercase">
                    {pkg.tier}
                  </span>
                  <h3 className="mt-3 font-display text-3xl text-[#231d17]">{pkg.title}</h3>
                  <p className="mt-1 text-xs font-medium tracking-[0.14em] text-[#8f6b28]">
                    Minimum {pkg.minGuests} guests · {pkg.pricePerGuestNote}
                  </p>
                  <p className="mt-4 text-sm leading-[1.78] text-[#5e564c]">{pkg.summary}</p>
                  <ul className="mt-6 space-y-2.5 border-t border-[#ece2d4] pt-5">
                    {pkg.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5 text-[13.5px] text-[#373028]">
                        <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b68d40]" aria-hidden="true" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => openModal("catering", pkg.title)}
                  className={`mt-8 inline-flex min-h-[46px] w-full items-center justify-center rounded-sm text-xs font-semibold tracking-[0.2em] uppercase transition-colors ${
                    pkg.featured
                      ? "bg-[#b68d40] text-[#fffdf9] hover:bg-[#9a742e]"
                      : "border border-[#b68d40]/55 text-[#8f6b28] hover:bg-[#f4ede2]"
                  }`}
                >
                  Request Custom Quote
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Modal */}
      <dialog
        ref={modalRef}
        aria-labelledby="event-modal-title"
        onClick={(e) => {
          if (e.target === modalRef.current) modalRef.current?.close();
        }}
        className="w-[min(94vw,560px)] overflow-hidden rounded-sm border border-[#d4b572]/60 !bg-[#fffdf9] p-6 shadow-2xl sm:p-8"
      >
        <div className="max-h-[86svh] overflow-y-auto">
          <div className="flex items-start justify-between gap-4 border-b border-[#e4d9c9] pb-4">
            <div>
              <span className="text-[10px] font-semibold tracking-[0.26em] text-[#9a742e] uppercase">
                {inquiryType === "catering" ? "Catering Proposal" : "Private Dining Inquiry"}
              </span>
              <h1 id="event-modal-title" className="mt-1 font-display text-3xl text-[#231d17]">
                {packageInterest || "Plan Your Event"}
              </h1>
            </div>
            <button
              type="button"
              onClick={() => modalRef.current?.close()}
              autoFocus
              aria-label="Close inquiry modal"
              className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#d8cbb7] text-[#231d17] hover:bg-[#f3ece0]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {submittedMsg ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#b68d40]" aria-hidden="true" />
              <h2 className="mt-4 font-display text-3xl text-[#231d17]">Inquiry Received</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5e564c]">{submittedMsg}</p>
              <button
                type="button"
                onClick={() => modalRef.current?.close()}
                className="mt-6 inline-flex min-h-[44px] items-center rounded-sm bg-[#b68d40] px-7 text-xs font-semibold tracking-[0.2em] text-[#fffdf9] uppercase"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="ev-name" className="mb-1.5 block text-[11px] font-semibold tracking-[0.16em] text-[#373028] uppercase">
                    Name *
                  </label>
                  <input id="ev-name" type="text" required value={name} onChange={(e) => setName(e.target.value)} className="vayora-input" placeholder="Full name" />
                </div>
                <div>
                  <label htmlFor="ev-phone" className="mb-1.5 block text-[11px] font-semibold tracking-[0.16em] text-[#373028] uppercase">
                    Phone
                  </label>
                  <input id="ev-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="vayora-input" placeholder="+91 98XXX XXXXX" />
                </div>
              </div>
              <div>
                <label htmlFor="ev-email" className="mb-1.5 block text-[11px] font-semibold tracking-[0.16em] text-[#373028] uppercase">
                  Email *
                </label>
                <input id="ev-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="vayora-input" placeholder="you@example.com" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="ev-date" className="mb-1.5 block text-[11px] font-semibold tracking-[0.16em] text-[#373028] uppercase">
                    Event Date
                  </label>
                  <input id="ev-date" type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} className="vayora-input" />
                </div>
                <div>
                  <label htmlFor="ev-guests" className="mb-1.5 block text-[11px] font-semibold tracking-[0.16em] text-[#373028] uppercase">
                    Estimated Guests
                  </label>
                  <input id="ev-guests" type="number" min={8} max={2000} value={guestCount} onChange={(e) => setGuestCount(e.target.value)} className="vayora-input" />
                </div>
              </div>
              <div>
                <label htmlFor="ev-msg" className="mb-1.5 block text-[11px] font-semibold tracking-[0.16em] text-[#373028] uppercase">
                  Event Vision &amp; Notes *
                </label>
                <textarea id="ev-msg" rows={3} required minLength={10} value={message} onChange={(e) => setMessage(e.target.value)} className="vayora-input" placeholder="Occasion, preferred venue, Jain/vegan requests..." />
              </div>
              {error && <p role="alert" className="rounded-sm bg-[#fcf2f1] px-3 py-2 text-xs text-[#9f2f2b]">{error}</p>}
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#b68d40] px-5 text-xs font-semibold tracking-[0.2em] text-[#fffdf9] uppercase hover:bg-[#9a742e] disabled:opacity-70"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                Submit Event Inquiry
              </button>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
