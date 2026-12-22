"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Check,
  ChevronDown,
  Copy,
  Gift,
  Info,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { GIFT_VOUCHER_CONFIG, RESTAURANT } from "@/data/restaurant";
import { VayoraLogo } from "./VayoraLogo";
import { LuxuryReveal, SectionHeading, LUXURY_EASE } from "./MotionPrimitives";

type CardFinish = "ivory" | "obsidian";

export function GiftVoucherClient() {
  const [selectedPreset, setSelectedPreset] = useState<number | "custom">(200);
  const [customAmount, setCustomAmount] = useState<string>("150");
  const [cardFinish, setCardFinish] = useState<CardFinish>("ivory");

  const [senderName, setSenderName] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [giftMessage, setGiftMessage] = useState("");
  const [formNotice, setFormNotice] = useState<string | null>(null);
  const [enquiryReady, setEnquiryReady] = useState(false);
  const [copied, setCopied] = useState(false);

  const numericAmount = useMemo(() => {
    if (selectedPreset === "custom") {
      const parsed = Number(customAmount.replace(/[^\d]/g, ""));
      return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    }
    return selectedPreset;
  }, [selectedPreset, customAmount]);

  const formattedAmount =
    numericAmount > 0
      ? `${RESTAURANT.currency.symbol}${numericAmount.toLocaleString(
          RESTAURANT.currency.locale
        )}`
      : `${RESTAURANT.currency.symbol}—`;

  const enquiryMessage = useMemo(() => {
    const lines = [
      `Hello ${RESTAURANT.brandName},`,
      ``,
      `I would like to enquire about a Gift Voucher (enquiry only — please share confirmation, payment & delivery details).`,
      ``,
      `• Voucher Amount: ${formattedAmount} USD`,
      `• Preferred Card Finish: ${
        cardFinish === "ivory" ? "Ivory & Champagne Gold" : "Obsidian & Champagne Gold"
      }`,
      `• Sender Name: ${senderName.trim() || "(To be shared)"}`,
      `• Recipient Name: ${recipientName.trim() || "(To be shared)"}`,
      `• Recipient Email: ${recipientEmail.trim() || "(To be shared)"}`,
      `• Gift Message: ${giftMessage.trim() || "(None added yet)"}`,
      ``,
      `Thank you.`,
    ];
    return lines.join("\n");
  }, [formattedAmount, cardFinish, senderName, recipientName, recipientEmail, giftMessage]);

  const emailHref = useMemo(
    () =>
      `mailto:${RESTAURANT.contact.email}?subject=${encodeURIComponent(
        `Gift Voucher Enquiry — ${formattedAmount} USD`
      )}&body=${encodeURIComponent(enquiryMessage)}`,
    [formattedAmount, enquiryMessage]
  );

  const handlePrepareEnquiry = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormNotice(null);
    setEnquiryReady(false);

    if (
      selectedPreset === "custom" &&
      (numericAmount < GIFT_VOUCHER_CONFIG.minCustomAmount ||
        numericAmount > GIFT_VOUCHER_CONFIG.maxCustomAmount)
    ) {
      setFormNotice(
        `Please enter a custom amount between $${GIFT_VOUCHER_CONFIG.minCustomAmount} and $${GIFT_VOUCHER_CONFIG.maxCustomAmount.toLocaleString(
          "en-US"
        )} USD.`
      );
      return;
    }

    if (!senderName.trim() || !recipientName.trim()) {
      setFormNotice("Please enter both Sender Name and Recipient Name to prepare your enquiry.");
      return;
    }

    if (recipientEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipientEmail.trim())) {
      setFormNotice("Please enter a valid Recipient Email address.");
      return;
    }

    setEnquiryReady(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(enquiryMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setFormNotice("Could not copy automatically. Please call our team on +61 8766 62810.");
    }
  };

  const isIvory = cardFinish === "ivory";

  return (
    <>
      {/* 1. Denomination Selection */}
      <section className="bg-[#f7f2e9] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Choose a Denomination (USD)"
            title="Select Your Gift Voucher"
            description="Sample USD denominations below are configurable to match final restaurant offerings. Choose a tier or enter a custom amount."
          />

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {GIFT_VOUCHER_CONFIG.amounts.map((opt) => {
              const active = selectedPreset === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    setSelectedPreset(opt.value);
                    setFormNotice(null);
                    setEnquiryReady(false);
                  }}
                  aria-pressed={active}
                  className={`group relative flex flex-col justify-between rounded-sm border p-6 text-left transition-all duration-300 ${
                    active
                      ? "border-[#c9a96e] bg-[#fcf9f3] shadow-[0_18px_40px_rgba(201,169,110,0.2)] ring-1 ring-[#c9a96e]"
                      : "border-[#dfd3c0] bg-[#fcf9f3] hover:-translate-y-0.5 hover:border-[#c9a96e]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-semibold tracking-[0.22em] text-[#967236] uppercase">
                        {opt.featured ? "Popular" : "USD Tier"}
                      </span>
                      <span
                        className={`inline-flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${
                          active
                            ? "border-[#c9a96e] bg-[#c9a96e] text-[#171411]"
                            : "border-[#d8cbb7] bg-transparent"
                        }`}
                        aria-hidden="true"
                      >
                        {active && <Check className="h-3 w-3" />}
                      </span>
                    </div>
                    <p className="mt-3 font-display text-4xl font-semibold text-[#171411]">
                      {opt.label}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#4e453b]">
                      {opt.tagline}
                    </p>
                  </div>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => {
                setSelectedPreset("custom");
                setFormNotice(null);
                setEnquiryReady(false);
              }}
              aria-pressed={selectedPreset === "custom"}
              className={`group relative flex flex-col justify-between rounded-sm border p-6 text-left transition-all duration-300 ${
                selectedPreset === "custom"
                  ? "border-[#c9a96e] bg-[#fcf9f3] shadow-[0_18px_40px_rgba(201,169,110,0.2)] ring-1 ring-[#c9a96e]"
                  : "border-[#dfd3c0] bg-[#e8ddcc]/70 hover:-translate-y-0.5 hover:border-[#c9a96e]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold tracking-[0.22em] text-[#967236] uppercase">
                    Bespoke
                  </span>
                  <span
                    className={`inline-flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${
                      selectedPreset === "custom"
                        ? "border-[#c9a96e] bg-[#c9a96e] text-[#171411]"
                        : "border-[#c3b297] bg-transparent"
                    }`}
                    aria-hidden="true"
                  >
                    {selectedPreset === "custom" && <Check className="h-3 w-3" />}
                  </span>
                </div>
                <p className="mt-3 font-display text-3xl font-semibold text-[#171411]">
                  Custom Amount
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#4e453b]">
                  Enter any preferred USD value (${GIFT_VOUCHER_CONFIG.minCustomAmount} – ${GIFT_VOUCHER_CONFIG.maxCustomAmount.toLocaleString("en-US")}).
                </p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* 2. Live Preview + Personalization Form */}
      <section className="border-y border-[#dfd3c0] bg-[#e8ddcc]/60 py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Live Card Preview */}
            <div className="lg:sticky lg:top-28 lg:col-span-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[10.5px] font-semibold tracking-[0.26em] text-[#967236] uppercase">
                    Live Digital Preview
                  </span>
                  <h2 className="font-display text-3xl text-[#171411]">Your Keepsake Card</h2>
                </div>

                <div
                  role="group"
                  aria-label="Voucher card design finish"
                  className="inline-flex rounded-sm border border-[#c9a96e]/60 bg-[#fcf9f3] p-1"
                >
                  <button
                    type="button"
                    onClick={() => setCardFinish("ivory")}
                    className={`rounded-sm px-3 py-1.5 text-[10.5px] font-semibold tracking-[0.14em] uppercase transition-colors ${
                      isIvory ? "bg-[#c9a96e] text-[#171411]" : "text-[#4e453b] hover:text-[#171411]"
                    }`}
                  >
                    Ivory Gold
                  </button>
                  <button
                    type="button"
                    onClick={() => setCardFinish("obsidian")}
                    className={`rounded-sm px-3 py-1.5 text-[10.5px] font-semibold tracking-[0.14em] uppercase transition-colors ${
                      !isIvory ? "bg-[#171411] text-[#e5cc99]" : "text-[#4e453b] hover:text-[#171411]"
                    }`}
                  >
                    Obsidian Gold
                  </button>
                </div>
              </div>

              <motion.div
                key={`${cardFinish}-${selectedPreset}`}
                initial={{ opacity: 0.8, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: LUXURY_EASE }}
                className={`relative overflow-hidden rounded-md border p-6 shadow-[0_30px_70px_rgba(23,20,17,0.18)] sm:p-9 ${
                  isIvory
                    ? "border-[#c9a96e]/70 bg-gradient-to-br from-[#fcf9f3] via-[#f7f2e9] to-[#e8ddcc] text-[#171411]"
                    : "border-[#c9a96e]/55 bg-gradient-to-br from-[#29231d] via-[#171411] to-[#100d0b] text-[#f7f2e9]"
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-3 rounded-sm border sm:inset-4 ${
                    isIvory ? "border-[#c9a96e]/40" : "border-[#c9a96e]/32"
                  }`}
                />
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full blur-[70px] ${
                    isIvory ? "bg-[#c9a96e]/26" : "bg-[#c9a96e]/20"
                  }`}
                />

                <div className="relative z-10 flex min-h-[300px] flex-col justify-between gap-7 sm:min-h-[340px]">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <VayoraLogo variant="card" tone={isIvory ? "light" : "dark"} />
                    <div className="text-right">
                      <span
                        className={`inline-block rounded-sm border px-2.5 py-1 text-[9.5px] font-semibold tracking-[0.22em] uppercase ${
                          isIvory
                            ? "border-[#c9a96e]/55 bg-[#fcf9f3]/90 text-[#967236]"
                            : "border-[#c9a96e]/45 bg-white/[0.05] text-[#e5cc99]"
                        }`}
                      >
                        Gift Voucher · USD
                      </span>
                      <p
                        className={`mt-2 font-display text-4xl leading-none font-semibold sm:text-5xl ${
                          isIvory ? "text-[#967236]" : "text-[#e5cc99]"
                        }`}
                      >
                        {formattedAmount}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2.5 py-2">
                    <p
                      className={`text-[10px] font-semibold tracking-[0.28em] uppercase ${
                        isIvory ? "text-[#72675a]" : "text-[#b4a897]"
                      }`}
                    >
                      Presented Exclusively To
                    </p>
                    <p className="font-display text-3xl leading-tight font-medium italic sm:text-4xl">
                      {recipientName.trim() || "Honored Guest"}
                    </p>
                    <p
                      className={`max-w-md pt-1 text-[13.5px] leading-relaxed ${
                        isIvory ? "text-[#4e453b]" : "text-[#cec4b6]"
                      }`}
                    >
                      &ldquo;
                      {giftMessage.trim() ||
                        "May this evening bring warmth, unhurried conversation, and unforgettable flavours."}
                      &rdquo;
                    </p>
                  </div>

                  <div
                    className={`flex flex-wrap items-end justify-between gap-4 border-t pt-4 ${
                      isIvory ? "border-[#c9a96e]/40" : "border-[#c9a96e]/26"
                    }`}
                  >
                    <div>
                      <p
                        className={`text-[9.5px] font-semibold tracking-[0.24em] uppercase ${
                          isIvory ? "text-[#72675a]" : "text-[#b4a897]"
                        }`}
                      >
                        With Warm Regards From
                      </p>
                      <p className="mt-0.5 font-display text-xl font-medium">
                        {senderName.trim() || "Your Name"}
                      </p>
                    </div>
                    <div className="text-right">
                      <p
                        className={`font-mono text-[10px] tracking-[0.18em] uppercase ${
                          isIvory ? "text-[#967236]" : "text-[#dfc38e]"
                        }`}
                      >
                        Preview Only
                      </p>
                      <p className={`text-[10px] ${isIvory ? "text-[#72675a]" : "text-[#a59989]"}`}>
                        Issued upon confirmation
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-[#4e453b]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#967236]" aria-hidden="true" />
                <span>
                  This preview is static and illustrative only. No payment is processed online and
                  no voucher is issued until confirmed directly by our restaurant team.
                </span>
              </p>
            </div>

            {/* Personalization & Voice/Email Enquiry Form */}
            <div className="lg:col-span-6">
              <div className="rounded-sm border border-[#dfd3c0] bg-[#fcf9f3] p-6 shadow-[0_20px_54px_rgba(23,20,17,0.08)] sm:p-9">
                <div className="flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.26em] text-[#967236] uppercase">
                  <Gift className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Personalize Your Gift</span>
                </div>
                <h2 className="mt-2 font-display text-3xl text-[#171411] sm:text-4xl">
                  Voucher Enquiry Details
                </h2>
                <p className="mt-2 text-sm text-[#4e453b]">
                  Complete the details below, then call our concierge directly on{" "}
                  <strong>{RESTAURANT.contact.phoneDisplay}</strong> or send the prepared email enquiry.
                </p>

                <form onSubmit={handlePrepareEnquiry} className="mt-7 space-y-5" noValidate>
                  <div>
                    <label htmlFor="gv-amount" className="mb-2 block text-[11px] font-semibold tracking-[0.18em] text-[#29231d] uppercase">
                      Voucher Amount (USD) <span className="text-[#c9a96e]">*</span>
                    </label>
                    {selectedPreset === "custom" ? (
                      <input
                        id="gv-amount"
                        type="number"
                        inputMode="numeric"
                        min={GIFT_VOUCHER_CONFIG.minCustomAmount}
                        max={GIFT_VOUCHER_CONFIG.maxCustomAmount}
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        placeholder="e.g. 150"
                        className="vayora-input"
                      />
                    ) : (
                      <div className="flex items-center justify-between rounded-sm border border-[#d7cbb8] bg-[#f7f2e9] px-4 py-3">
                        <span className="font-display text-2xl font-semibold text-[#967236]">
                          {formattedAmount} USD
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedPreset("custom")}
                          className="text-[11px] font-semibold tracking-[0.14em] text-[#967236] uppercase underline underline-offset-4 hover:text-[#171411]"
                        >
                          Custom Amount
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="gv-sender" className="mb-2 block text-[11px] font-semibold tracking-[0.18em] text-[#29231d] uppercase">
                        Sender Name <span className="text-[#c9a96e]">*</span>
                      </label>
                      <input
                        id="gv-sender"
                        type="text"
                        required
                        maxLength={80}
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Your full name"
                        className="vayora-input"
                      />
                    </div>
                    <div>
                      <label htmlFor="gv-recipient" className="mb-2 block text-[11px] font-semibold tracking-[0.18em] text-[#29231d] uppercase">
                        Recipient Name <span className="text-[#c9a96e]">*</span>
                      </label>
                      <input
                        id="gv-recipient"
                        type="text"
                        required
                        maxLength={80}
                        value={recipientName}
                        onChange={(e) => setRecipientName(e.target.value)}
                        placeholder="Recipient's full name"
                        className="vayora-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="gv-email" className="mb-2 block text-[11px] font-semibold tracking-[0.18em] text-[#29231d] uppercase">
                      Recipient Email
                    </label>
                    <input
                      id="gv-email"
                      type="email"
                      autoComplete="email"
                      value={recipientEmail}
                      onChange={(e) => setRecipientEmail(e.target.value)}
                      placeholder="recipient@example.com"
                      className="vayora-input"
                    />
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <label htmlFor="gv-message" className="block text-[11px] font-semibold tracking-[0.18em] text-[#29231d] uppercase">
                        Personal Message
                      </label>
                      <span className="text-[11px] text-[#72675a]">
                        {giftMessage.length} / 180
                      </span>
                    </div>
                    <textarea
                      id="gv-message"
                      rows={3}
                      maxLength={180}
                      value={giftMessage}
                      onChange={(e) => setGiftMessage(e.target.value)}
                      placeholder="Write a warm note for the recipient..."
                      className="vayora-input resize-y"
                    />
                  </div>

                  {formNotice && (
                    <div role="alert" className="rounded-sm border border-[#9f2f2b]/35 bg-[#fcf2f1] px-4 py-3 text-xs text-[#9f2f2b]">
                      {formNotice}
                    </div>
                  )}

                  {enquiryReady && (
                    <div role="status" className="rounded-sm border border-[#c9a96e] bg-[#f7f2e9] p-4 text-xs text-[#29231d]">
                      <p className="font-semibold text-[#967236]">Enquiry summary prepared (not purchased or issued).</p>
                      <p className="mt-1 leading-relaxed text-[#4e453b]">
                        Call us directly on{" "}
                        <a href={RESTAURANT.contact.phoneHref} className="font-semibold text-[#171411] underline">
                          {RESTAURANT.contact.phoneDisplay}
                        </a>{" "}
                        or use Email / Copy Summary below to share your details with our concierge.
                      </p>
                    </div>
                  )}

                  <div className="grid gap-3 pt-1 sm:grid-cols-2">
                    <a
                      href={RESTAURANT.contact.phoneHref}
                      className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-sm bg-[#c9a96e] px-5 text-xs font-semibold tracking-[0.18em] text-[#171411] uppercase shadow-[0_10px_24px_rgba(201,169,110,0.28)] transition-colors hover:bg-[#e5cc99]"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Call Now</span>
                    </a>
                    <a
                      href={emailHref}
                      className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-sm bg-[#171411] px-5 text-xs font-semibold tracking-[0.18em] text-[#e5cc99] uppercase transition-colors hover:bg-[#29231d]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Email Enquiry</span>
                    </a>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-sm border border-[#c9a96e] bg-[#f7f2e9] px-5 text-[11px] font-semibold tracking-[0.16em] text-[#967236] uppercase transition-colors hover:bg-[#e8ddcc]"
                    >
                      Prepare Enquiry Summary
                    </button>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-[#d7cbb8] bg-[#fcf9f3] px-5 text-[11px] font-semibold tracking-[0.16em] text-[#29231d] uppercase transition-colors hover:border-[#c9a96e]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#967236]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy Details</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-center text-[11.5px] leading-relaxed text-[#72675a]">
                    Voice calling only: <strong>{RESTAURANT.contact.phoneDisplay}</strong>. No online
                    payment is taken and no voucher is issued until confirmed by our concierge.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. How It Works */}
      <section className="bg-[#fcf9f3] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Simple Concierge Flow" title="How Gift Vouchers Work" />
          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {GIFT_VOUCHER_CONFIG.howItWorks.map((item, idx) => (
              <LuxuryReveal key={item.step} delay={idx * 0.08} className="rounded-sm border border-[#e3d7c4] bg-[#f7f2e9] p-8">
                <span className="font-display text-4xl font-medium text-[#c9a96e]">{item.step}</span>
                <div className="gold-rule-left my-4 w-12" aria-hidden="true" />
                <h3 className="font-display text-2xl text-[#171411]">{item.title}</h3>
                <p className="mt-3 text-sm leading-[1.78] text-[#4e453b]">{item.description}</p>
              </LuxuryReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Gift Vouchers Make Perfect Gifts */}
      <section className="border-y border-[#c9a96e]/26 bg-[#171411] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading tone="dark" eyebrow="The Art of Gifting" title="Why Gift Vouchers Make Perfect Gifts" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {GIFT_VOUCHER_CONFIG.whyPerfectGifts.map((item, idx) => (
              <LuxuryReveal key={item.number} delay={idx * 0.08} className="rounded-sm border border-[#c9a96e]/26 bg-[#29231d] p-7">
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl text-[#dfc38e]">{item.number}</span>
                  <Sparkles className="h-4 w-4 text-[#c9a96e]/75" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-2xl text-[#f7f2e9]">{item.title}</h3>
                <p className="mt-3 text-sm leading-[1.78] text-[#c8bdb0]">{item.description}</p>
              </LuxuryReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQs & Terms */}
      <section className="bg-[#f7f2e9] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="text-[11px] font-semibold tracking-[0.26em] text-[#967236] uppercase">
              Questions Answered
            </span>
            <h2 className="mt-2 font-display text-4xl font-medium text-[#171411]">
              Frequently Asked Questions
            </h2>
            <div className="mt-8 divide-y divide-[#d7cbb8] border-y border-[#d7cbb8]">
              {GIFT_VOUCHER_CONFIG.faqs.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-2xl text-[#171411] transition-colors hover:text-[#967236] [&::-webkit-details-marker]:hidden">
                    <span>{faq.question}</span>
                    <ChevronDown className="h-5 w-5 shrink-0 text-[#c9a96e] transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="mt-3 pr-6 text-sm leading-[1.82] text-[#4e453b]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-sm border border-[#dfd3c0] bg-[#fcf9f3] p-7 shadow-[0_14px_38px_rgba(23,20,17,0.05)] sm:p-8">
              <div className="flex items-center gap-2.5 text-[#967236]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                <span className="text-[11px] font-semibold tracking-[0.22em] uppercase">
                  Policies &amp; Disclosures
                </span>
              </div>
              <h2 className="mt-3 font-display text-3xl text-[#171411]">
                Gift Voucher Terms &amp; Conditions
              </h2>
              <ul className="mt-6 space-y-3.5 text-sm leading-[1.72] text-[#4e453b]">
                {GIFT_VOUCHER_CONFIG.terms.map((term, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c9a96e]" />
                    <span>{term}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 border-t border-[#e8dfd0] pt-5">
                <Link
                  href="/contact"
                  className="text-xs font-semibold tracking-[0.18em] text-[#967236] uppercase underline underline-offset-4 hover:text-[#171411]"
                >
                  Have a Question? Contact Concierge
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
