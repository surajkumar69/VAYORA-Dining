"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  Info,
  Loader2,
  MessageCircle,
  Users,
} from "lucide-react";
import { RESTAURANT } from "@/data/restaurant";

interface ReservationResult {
  confirmationCode: string;
  persisted: boolean;
  message: string;
  summary: {
    guestName: string;
    date: string;
    time: string;
    guests: number;
    seatingPreference: string;
  };
}

function getTodayISO(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
    now.getDate()
  ).padStart(2, "0")}`;
}

export function ReservationForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const [minDate] = useState<string>(() => getTodayISO());
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [result, setResult] = useState<ReservationResult | null>(null);

  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [reservationDate, setReservationDate] = useState<string>(() => getTodayISO());
  const [reservationTime, setReservationTime] = useState<string>("7:30 PM");
  const [guests, setGuests] = useState("2");
  const [seatingPreference, setSeatingPreference] = useState<string>(RESTAURANT.seatingOptions[0]);
  const [occasion, setOccasion] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [website, setWebsite] = useState("");

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const syncAria = (el: Element) => {
      if (!(el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement)) {
        return;
      }
      const isUserInvalid = el.matches(":user-invalid");
      el.setAttribute("aria-invalid", isUserInvalid ? "true" : "false");
      const errorId = el.dataset.error;
      if (!errorId) return;
      if (isUserInvalid) el.setAttribute("aria-describedby", errorId);
      else el.removeAttribute("aria-describedby");
    };

    form.querySelectorAll("input, select, textarea").forEach((el) => {
      if (!el.hasAttribute("aria-invalid")) el.setAttribute("aria-invalid", "false");
    });

    const onBlur = (e: Event) => syncAria(e.target as Element);
    const onInput = (e: Event) => syncAria(e.target as Element);
    const onInvalid = (e: Event) => syncAria(e.target as Element);

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput, true);
    form.addEventListener("invalid", onInvalid, true);

    return () => {
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput, true);
      form.removeEventListener("invalid", onInvalid, true);
    };
  }, [result]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);

    const form = formRef.current;
    if (form && !form.checkValidity()) {
      form.querySelector<HTMLElement>(":invalid")?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guestName,
          phone,
          email,
          reservationDate,
          reservationTime,
          guests: Number(guests),
          seatingPreference,
          occasion,
          specialRequests,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setServerError(data.error || "Unable to complete reservation right now.");
        return;
      }
      setResult({
        confirmationCode: data.confirmationCode,
        persisted: Boolean(data.persisted),
        message: data.message,
        summary: data.summary,
      });
      setTimeout(() => statusRef.current?.focus(), 60);
    } catch {
      setServerError(`Network error. Please call ${RESTAURANT.contact.phoneDisplay}.`);
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappText = result
    ? encodeURIComponent(
        `Hello ${RESTAURANT.brandName}, reservation request ${result.confirmationCode} for ${result.summary.guests} guest(s) on ${result.summary.date} at ${result.summary.time} (${result.summary.seatingPreference}). Name: ${result.summary.guestName}.`
      )
    : "";

  return (
    <section className="bg-[#faf6ef] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Dark Obsidian Concierge Sidebar */}
          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-sm border border-[#d4b572]/35 bg-[#161310] p-7 text-[#d8cfc0] shadow-[0_16px_40px_rgba(18,16,14,0.16)]">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#dfc282]" aria-hidden="true" />
                <div>
                  <h2 className="text-xs font-semibold tracking-[0.2em] text-[#dfc282] uppercase">
                    Seating Hours
                  </h2>
                  <ul className="mt-3 space-y-2 text-sm text-[#cbc1b1]">
                    {RESTAURANT.hours.map((h) => (
                      <li key={h.days}>
                        <span className="block font-medium text-[#f8f2e7]">{h.days}</span>
                        <span className="text-xs">
                          {h.lunch === "Closed" ? h.dinner : `${h.lunch} · ${h.dinner}`}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="rounded-sm border border-[#e4d9c9] bg-[#fffdf9] p-7">
              <div className="flex items-start gap-3">
                <Users className="mt-0.5 h-5 w-5 shrink-0 text-[#b68d40]" aria-hidden="true" />
                <div>
                  <h2 className="text-xs font-semibold tracking-[0.2em] text-[#8f6b28] uppercase">
                    Private Dining &amp; Groups
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#5e564c]">
                    For groups of 12 to 36 guests, explore our{" "}
                    <Link
                      href="/services#private-dining"
                      className="border-b border-[#b68d40] font-medium text-[#8f6b28]"
                    >
                      Private Dining Salons
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-sm border border-[#e4d9c9] bg-[#f4ede2] p-7">
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#8f6b28]" aria-hidden="true" />
                <div>
                  <h2 className="text-xs font-semibold tracking-[0.2em] text-[#8f6b28] uppercase">
                    Dining Etiquette
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#5e564c]">
                    {RESTAURANT.policies.reservationNote} {RESTAURANT.policies.dressCode}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form / Confirmation Card */}
          <div className="lg:col-span-8">
            <div className="rounded-sm border border-[#dfd3c2] bg-[#fffdf9] p-6 shadow-[0_22px_60px_rgba(35,29,23,0.08)] sm:p-10">
              {result ? (
                <div ref={statusRef} tabIndex={-1} role="status" aria-live="polite" className="py-4 text-center outline-none">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#b68d40]/50 bg-[#f6efe3]">
                    <CheckCircle2 className="h-8 w-8 text-[#8f6b28]" aria-hidden="true" />
                  </div>
                  <p className="mt-5 text-[11px] font-semibold tracking-[0.26em] text-[#9a742e] uppercase">
                    Reservation Request Received
                  </p>
                  <h2 className="mt-2 font-display text-4xl text-[#231d17]">We Await Your Arrival</h2>
                  <p className="mt-3 inline-block rounded-sm border border-[#d4b572] bg-[#faf6ef] px-5 py-2 font-mono text-lg tracking-[0.18em] text-[#8f6b28]">
                    {result.confirmationCode}
                  </p>

                  <dl className="mx-auto mt-7 grid max-w-md grid-cols-2 gap-4 rounded-sm border border-[#e4d9c9] bg-[#faf6ef] p-5 text-left text-sm">
                    <div>
                      <dt className="text-[10px] font-semibold tracking-[0.18em] text-[#7c7368] uppercase">Guest</dt>
                      <dd className="mt-1 font-medium text-[#231d17]">{result.summary.guestName}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] font-semibold tracking-[0.18em] text-[#7c7368] uppercase">Party Size</dt>
                      <dd className="mt-1 font-medium text-[#231d17]">{result.summary.guests} Guest(s)</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] font-semibold tracking-[0.18em] text-[#7c7368] uppercase">Date</dt>
                      <dd className="mt-1 font-medium text-[#231d17]">{result.summary.date}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] font-semibold tracking-[0.18em] text-[#7c7368] uppercase">Time</dt>
                      <dd className="mt-1 font-medium text-[#231d17]">{result.summary.time}</dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="text-[10px] font-semibold tracking-[0.18em] text-[#7c7368] uppercase">Seating</dt>
                      <dd className="mt-1 font-medium text-[#8f6b28]">{result.summary.seatingPreference}</dd>
                    </div>
                  </dl>

                  <p className="mx-auto mt-5 max-w-md text-xs leading-relaxed text-[#5e564c]">
                    {result.message}
                  </p>

                  <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                    <a
                      href={`https://wa.me/${RESTAURANT.contact.whatsappNumber}?text=${whatsappText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#b68d40] px-6 text-xs font-semibold tracking-[0.2em] text-[#fffdf9] uppercase hover:bg-[#9a742e]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Confirm via WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setResult(null);
                        setGuestName("");
                        setPhone("");
                        setEmail("");
                        setOccasion("");
                        setSpecialRequests("");
                      }}
                      className="inline-flex min-h-[48px] items-center justify-center rounded-sm border border-[#d8cbb7] px-6 text-xs font-semibold tracking-[0.18em] text-[#373028] uppercase hover:bg-[#f4ede2]"
                    >
                      Book Another Table
                    </button>
                  </div>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-5" aria-label="Table reservation form">
                  <div className="visually-hidden" aria-hidden="true">
                    <label htmlFor="res-website">Leave blank</label>
                    <input id="res-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="res-name" className="mb-2 block text-[11px] font-semibold tracking-[0.18em] text-[#373028] uppercase">
                        Full Name <span className="text-[#b68d40]" aria-hidden="true">*</span>
                      </label>
                      <input id="res-name" type="text" required minLength={2} autoComplete="name" placeholder="Your full name" value={guestName} onChange={(e) => setGuestName(e.target.value)} data-error="res-name-error" className="vayora-input" />
                      <span id="res-name-error" className="vayora-field-error">Please enter your full name.</span>
                    </div>

                    <div>
                      <label htmlFor="res-phone" className="mb-2 block text-[11px] font-semibold tracking-[0.18em] text-[#373028] uppercase">
                        Phone Number <span className="text-[#b68d40]" aria-hidden="true">*</span>
                      </label>
                      <input id="res-phone" type="tel" required autoComplete="tel" inputMode="tel" pattern="[+]?[\d\s\-()]{7,22}" placeholder="+91 98XXX XXXXX" value={phone} onChange={(e) => setPhone(e.target.value)} data-error="res-phone-error" className="vayora-input" />
                      <span id="res-phone-error" className="vayora-field-error">Enter a valid contact number.</span>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="res-email" className="mb-2 block text-[11px] font-semibold tracking-[0.18em] text-[#373028] uppercase">
                      Email Address <span className="text-[#b68d40]" aria-hidden="true">*</span>
                    </label>
                    <input id="res-email" type="email" required autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} data-error="res-email-error" className="vayora-input" />
                    <span id="res-email-error" className="vayora-field-error">Enter a valid email address.</span>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-3">
                    <div>
                      <label htmlFor="res-date" className="mb-2 block text-[11px] font-semibold tracking-[0.18em] text-[#373028] uppercase">
                        Date <span className="text-[#b68d40]" aria-hidden="true">*</span>
                      </label>
                      <input id="res-date" type="date" required min={minDate || undefined} value={reservationDate} onChange={(e) => setReservationDate(e.target.value)} className="vayora-input" />
                    </div>

                    <div>
                      <label htmlFor="res-time" className="mb-2 block text-[11px] font-semibold tracking-[0.18em] text-[#373028] uppercase">
                        Time <span className="text-[#b68d40]" aria-hidden="true">*</span>
                      </label>
                      <select id="res-time" required value={reservationTime} onChange={(e) => setReservationTime(e.target.value)} className="vayora-input">
                        {RESTAURANT.timeSlots.map((slot) => (
                          <option key={slot} value={slot}>{slot}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="res-guests" className="mb-2 block text-[11px] font-semibold tracking-[0.18em] text-[#373028] uppercase">
                        Guests <span className="text-[#b68d40]" aria-hidden="true">*</span>
                      </label>
                      <select id="res-guests" required value={guests} onChange={(e) => setGuests(e.target.value)} className="vayora-input">
                        {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                          <option key={n} value={String(n)}>{n} {n === 1 ? "Guest" : "Guests"}</option>
                        ))}
                        <option value="14">14 Guests (Salon)</option>
                        <option value="16">16 Guests (Salon)</option>
                        <option value="20">20 Guests (Private)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="res-seating" className="mb-2 block text-[11px] font-semibold tracking-[0.18em] text-[#373028] uppercase">
                        Seating Preference
                      </label>
                      <select id="res-seating" value={seatingPreference} onChange={(e) => setSeatingPreference(e.target.value)} className="vayora-input">
                        {RESTAURANT.seatingOptions.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="res-occasion" className="mb-2 block text-[11px] font-semibold tracking-[0.18em] text-[#373028] uppercase">
                        Occasion (Optional)
                      </label>
                      <input id="res-occasion" type="text" placeholder="Anniversary, Birthday, Business..." value={occasion} onChange={(e) => setOccasion(e.target.value)} className="vayora-input" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="res-requests" className="mb-2 block text-[11px] font-semibold tracking-[0.18em] text-[#373028] uppercase">
                      Special Requests &amp; Dietary Notes
                    </label>
                    <textarea id="res-requests" rows={3} maxLength={800} placeholder="Jain preparation, vegan tasting, severe allergies, high chair, celebratory setup..." value={specialRequests} onChange={(e) => setSpecialRequests(e.target.value)} className="vayora-input resize-y" />
                  </div>

                  {serverError && (
                    <div role="alert" className="rounded-sm border border-[#9f2f2b]/35 bg-[#fcf2f1] px-4 py-3 text-sm text-[#9f2f2b]">
                      {serverError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-sm bg-[#b68d40] px-6 text-xs font-semibold tracking-[0.22em] text-[#fffdf9] uppercase transition-colors hover:bg-[#9a742e] disabled:opacity-70"
                  >
                    {submitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <CalendarDays className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>{submitting ? "Recording Reservation..." : "Confirm Reservation Request"}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
