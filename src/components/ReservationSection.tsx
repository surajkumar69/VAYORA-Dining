"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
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
import { LuxuryReveal, SectionHeading } from "./MotionPrimitives";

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

export function ReservationSection() {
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
  const [seatingPreference, setSeatingPreference] = useState<string>(
    RESTAURANT.seatingOptions[0]
  );
  const [occasion, setOccasion] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [website, setWebsite] = useState("");

  // Synchronize aria-invalid & aria-describedby with native :user-invalid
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
      const hintId = el.dataset.hint;
      const ids: string[] = [];
      if (hintId) ids.push(hintId);
      if (isUserInvalid) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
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
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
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
      setServerError(
        `Network error while submitting. Please call our concierge at ${RESTAURANT.contact.phoneDisplay}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setResult(null);
    setServerError(null);
    setGuestName("");
    setPhone("");
    setEmail("");
    setOccasion("");
    setSpecialRequests("");
  };

  const whatsappText = result
    ? encodeURIComponent(
        `Hello ${RESTAURANT.brandName}, I submitted reservation request ${result.confirmationCode} for ${result.summary.guests} guest(s) on ${result.summary.date} at ${result.summary.time} (${result.summary.seatingPreference}). Name: ${result.summary.guestName}.`
      )
    : "";

  return (
    <section
      id="reservations"
      aria-labelledby="reservations-heading"
      className="relative overflow-hidden border-t border-[#c9a45c]/16 bg-[#080808] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[480px] w-[480px] rounded-full bg-[#c9a45c]/[0.04] blur-[140px]"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Summary */}
          <div className="lg:col-span-5">
            <SectionHeading
              align="left"
              eyebrow="Online Table Reservations"
              title="Reserve Your Table"
              description="Submit your preferred date, evening seating, and dietary notes. Our concierge desk reviews every reservation personally to choreograph a seamless welcome."
            />
            <span id="reservations-heading" className="sr-only">
              Table Reservation Form
            </span>

            <LuxuryReveal delay={0.18} className="mt-10 space-y-5 border-t border-[#c9a45c]/18 pt-8">
              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#c9a45c]" aria-hidden="true" />
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.2em] text-[#e6cb91] uppercase">
                    Seating Hours
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-sm text-[#b6ada0]">
                    {RESTAURANT.hours.map((h) => (
                      <li key={h.days}>
                        <span className="text-[#f5efe4]">{h.days}:</span>{" "}
                        {h.lunch === "Closed" ? h.dinner : `${h.lunch} · ${h.dinner}`}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Users className="mt-0.5 h-5 w-5 shrink-0 text-[#c9a45c]" aria-hidden="true" />
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.2em] text-[#e6cb91] uppercase">
                    Larger Celebrations
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#b6ada0]">
                    For parties of 12 to 36 guests or full venue buyouts, explore our{" "}
                    <a
                      href="#events"
                      className="border-b border-[#c9a45c]/50 text-[#e6cb91] hover:border-[#e6cb91]"
                    >
                      Private Dining Salons
                    </a>
                    .
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#c9a45c]" aria-hidden="true" />
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.2em] text-[#e6cb91] uppercase">
                    Reservation Etiquette
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#a79e90]">
                    {RESTAURANT.policies.reservationNote} {RESTAURANT.policies.dressCode}
                  </p>
                </div>
              </div>
            </LuxuryReveal>
          </div>

          {/* Right Form Card / Confirmation Card */}
          <LuxuryReveal delay={0.12} className="lg:col-span-7">
            <div className="rounded-sm border border-[#c9a45c]/28 bg-[#0f0e0d] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.55)] sm:p-10">
              {result ? (
                <div
                  ref={statusRef}
                  tabIndex={-1}
                  role="status"
                  aria-live="polite"
                  className="py-4 text-center outline-none"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#c9a45c]/50 bg-[#c9a45c]/12">
                    <CheckCircle2 className="h-8 w-8 text-[#e6cb91]" aria-hidden="true" />
                  </div>
                  <p className="mt-5 text-[11px] font-medium tracking-[0.28em] text-[#c9a45c] uppercase">
                    Reservation Request Received
                  </p>
                  <h3 className="mt-2 font-display text-4xl text-[#f5efe4]">
                    We Await Your Arrival
                  </h3>
                  <p className="mt-3 inline-block rounded-sm border border-[#c9a45c]/40 bg-[#181612] px-5 py-2 font-mono text-lg tracking-[0.18em] text-[#e6cb91]">
                    {result.confirmationCode}
                  </p>

                  <dl className="mx-auto mt-7 grid max-w-md grid-cols-2 gap-4 rounded-sm border border-white/8 bg-[#141311] p-5 text-left text-sm">
                    <div>
                      <dt className="text-[10px] tracking-[0.2em] text-[#8b8275] uppercase">Guest</dt>
                      <dd className="mt-1 text-[#f5efe4]">{result.summary.guestName}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] tracking-[0.2em] text-[#8b8275] uppercase">Party Size</dt>
                      <dd className="mt-1 text-[#f5efe4]">{result.summary.guests} Guest(s)</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] tracking-[0.2em] text-[#8b8275] uppercase">Date</dt>
                      <dd className="mt-1 text-[#f5efe4]">{result.summary.date}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] tracking-[0.2em] text-[#8b8275] uppercase">Time</dt>
                      <dd className="mt-1 text-[#f5efe4]">{result.summary.time}</dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="text-[10px] tracking-[0.2em] text-[#8b8275] uppercase">Seating</dt>
                      <dd className="mt-1 text-[#e6cb91]">{result.summary.seatingPreference}</dd>
                    </div>
                  </dl>

                  <p className="mx-auto mt-5 max-w-md text-xs leading-relaxed text-[#a79e90]">
                    {result.message}
                  </p>

                  <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                    <a
                      href={`https://wa.me/${RESTAURANT.contact.whatsappNumber}?text=${whatsappText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#c9a45c] px-6 py-3 text-xs font-semibold tracking-[0.2em] text-[#080808] uppercase transition-colors hover:bg-[#e6cb91]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Confirm via WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex min-h-[48px] items-center justify-center rounded-sm border border-[#c9a45c]/35 px-6 py-3 text-xs font-medium tracking-[0.2em] text-[#e2d9c8] uppercase transition-colors hover:border-[#e6cb91]"
                    >
                      Make Another Booking
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  action="/api/reservations"
                  method="POST"
                  aria-label="Table reservation form"
                  className="space-y-5"
                >
                  {/* Anti-spam honeypot */}
                  <div className="visually-hidden" aria-hidden="true">
                    <label htmlFor="res-website">Leave blank</label>
                    <input
                      id="res-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="res-name"
                        className="mb-2 block text-[11px] font-medium tracking-[0.2em] text-[#d5ccbe] uppercase"
                      >
                        Full Name <span className="text-[#c9a45c]" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="res-name"
                        name="guestName"
                        type="text"
                        required
                        minLength={2}
                        autoComplete="name"
                        placeholder="Your full name"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        data-error="res-name-error"
                        className="vayora-input"
                      />
                      <span id="res-name-error" className="vayora-field-error">
                        Please enter your full name.
                      </span>
                    </div>

                    <div>
                      <label
                        htmlFor="res-phone"
                        className="mb-2 block text-[11px] font-medium tracking-[0.2em] text-[#d5ccbe] uppercase"
                      >
                        Phone Number <span className="text-[#c9a45c]" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="res-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        inputMode="tel"
                        pattern="[+]?[\d\s\-()]{7,22}"
                        placeholder="+91 98XXX XXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        data-error="res-phone-error"
                        className="vayora-input"
                      />
                      <span id="res-phone-error" className="vayora-field-error">
                        Enter a valid contact number (at least 7 digits).
                      </span>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="res-email"
                      className="mb-2 block text-[11px] font-medium tracking-[0.2em] text-[#d5ccbe] uppercase"
                    >
                      Email Address <span className="text-[#c9a45c]" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="res-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      data-error="res-email-error"
                      className="vayora-input"
                    />
                    <span id="res-email-error" className="vayora-field-error">
                      Enter a valid email address in the format you@example.com.
                    </span>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="res-date"
                        className="mb-2 block text-[11px] font-medium tracking-[0.2em] text-[#d5ccbe] uppercase"
                      >
                        Date <span className="text-[#c9a45c]" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="res-date"
                        name="reservationDate"
                        type="date"
                        required
                        min={minDate || undefined}
                        value={reservationDate}
                        onChange={(e) => setReservationDate(e.target.value)}
                        data-error="res-date-error"
                        className="vayora-input"
                      />
                      <span id="res-date-error" className="vayora-field-error">
                        Select today or a future date.
                      </span>
                    </div>

                    <div>
                      <label
                        htmlFor="res-time"
                        className="mb-2 block text-[11px] font-medium tracking-[0.2em] text-[#d5ccbe] uppercase"
                      >
                        Preferred Time <span className="text-[#c9a45c]" aria-hidden="true">*</span>
                      </label>
                      <select
                        id="res-time"
                        name="reservationTime"
                        required
                        value={reservationTime}
                        onChange={(e) => setReservationTime(e.target.value)}
                        className="vayora-input"
                      >
                        {RESTAURANT.timeSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="res-guests"
                        className="mb-2 block text-[11px] font-medium tracking-[0.2em] text-[#d5ccbe] uppercase"
                      >
                        Guests <span className="text-[#c9a45c]" aria-hidden="true">*</span>
                      </label>
                      <select
                        id="res-guests"
                        name="guests"
                        required
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="vayora-input"
                      >
                        {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                          <option key={n} value={String(n)}>
                            {n} {n === 1 ? "Guest" : "Guests"}
                          </option>
                        ))}
                        <option value="14">14 Guests (Salon)</option>
                        <option value="16">16 Guests (Salon)</option>
                        <option value="20">20 Guests (Private)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="res-seating"
                        className="mb-2 block text-[11px] font-medium tracking-[0.2em] text-[#d5ccbe] uppercase"
                      >
                        Seating Preference
                      </label>
                      <select
                        id="res-seating"
                        name="seatingPreference"
                        value={seatingPreference}
                        onChange={(e) => setSeatingPreference(e.target.value)}
                        className="vayora-input"
                      >
                        {RESTAURANT.seatingOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="res-occasion"
                        className="mb-2 block text-[11px] font-medium tracking-[0.2em] text-[#d5ccbe] uppercase"
                      >
                        Occasion (Optional)
                      </label>
                      <input
                        id="res-occasion"
                        name="occasion"
                        type="text"
                        placeholder="Anniversary, Birthday, Business..."
                        value={occasion}
                        onChange={(e) => setOccasion(e.target.value)}
                        className="vayora-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="res-requests"
                      className="mb-2 block text-[11px] font-medium tracking-[0.2em] text-[#d5ccbe] uppercase"
                    >
                      Special Requests &amp; Dietary Notes
                    </label>
                    <textarea
                      id="res-requests"
                      name="specialRequests"
                      rows={3}
                      maxLength={800}
                      placeholder="Jain preparation, vegan tasting, severe allergies, high chair, floral table request..."
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      className="vayora-input resize-y"
                    />
                  </div>

                  {serverError && (
                    <div
                      role="alert"
                      className="rounded-sm border border-[#e3877d]/50 bg-[#e3877d]/10 px-4 py-3 text-sm text-[#f3b6af]"
                    >
                      {serverError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-sm bg-[#c9a45c] px-6 py-3.5 text-xs font-semibold tracking-[0.24em] text-[#080808] uppercase transition-all duration-300 hover:bg-[#e6cb91] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Recording Reservation...</span>
                      </>
                    ) : (
                      <>
                        <CalendarDays className="h-4 w-4" aria-hidden="true" />
                        <span>Confirm Reservation Request</span>
                      </>
                    )}
                  </button>

                  <p className="text-center text-[11.5px] text-[#8b8275]">
                    Instant reference number issued. Final table confirmation is provided by our concierge desk.
                  </p>
                </form>
              )}
            </div>
          </LuxuryReveal>
        </div>
      </div>
    </section>
  );
}
