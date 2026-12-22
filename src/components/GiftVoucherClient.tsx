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
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { GIFT_VOUCHER_CONFIG, RESTAURANT } from "@/data/restaurant";
import { VayoraLogo } from "./VayoraLogo";
import { LuxuryReveal, SectionHeading, LUXURY_EASE } from "./MotionPrimitives";

type CardFinish = "ivory" | "obsidian";

export function GiftVoucherClient() {
  const [selectedPreset, setSelectedPreset] = useState<number | "custom">(2000);
  const [customAmount, setCustomAmount] = useState<string>("3500");
  const [cardFinish, setCardFinish] = useState<CardFinish>("ivory");

  const [senderName, setSenderName] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [giftMessage, setGiftMessage] = useState("");
  const [formNotice, setFormNotice] = useState<string | null>(null);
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
      `• Voucher Amount: ${formattedAmount}`,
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

  const whatsappHref = useMemo(
    () =>
      `https://wa.me/${RESTAURANT.contact.whatsappNumber}?text=${encodeURIComponent(
        enquiryMessage
      )}`,
    [enquiryMessage]
  );

  const handleEnquireSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormNotice(null);

    if (
      selectedPreset === "custom" &&
      (numericAmount < GIFT_VOUCHER_CONFIG.minCustomAmount ||
        numericAmount > GIFT_VOUCHER_CONFIG.maxCustomAmount)
    ) {
      setFormNotice(
        `Please enter a custom amount between ₹${GIFT_VOUCHER_CONFIG.minCustomAmount.toLocaleString(
          "en-IN"
        )} and ₹${GIFT_VOUCHER_CONFIG.maxCustomAmount.toLocaleString("en-IN")}.`
      );
      return;
    }

    if (!senderName.trim() || !recipientName.trim()) {
      setFormNotice("Please enter both Sender Name and Recipient Name before enquiring.");
      return;
    }

    if (recipientEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipientEmail.trim())) {
      setFormNotice("Please enter a valid Recipient Email address.");
      return;
    }

    window.open(whatsappHref, "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(enquiryMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setFormNotice("Could not copy automatically. Please use the WhatsApp button below.");
    }
  };

  const isIvory = cardFinish === "ivory";

  return (
    <>
      {/* 1. Light Luxury Voucher Selection Band */}
      <section className="bg-[#faf6ef] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Choose a Denomination"
            title="Select Your Gift Voucher"
            description="Sample amounts below are configurable to match final restaurant offerings. Choose a value or customize your own."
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
                  }}
                  aria-pressed={active}
                  className={`group relative flex flex-col justify-between rounded-sm border p-6 text-left transition-all duration-300 ${
                    active
                      ? "border-[#b68d40] bg-[#fffdf9] shadow-[0_18px_40px_rgba(182,141,64,0.18)] ring-1 ring-[#d4b572]"
                      : "border-[#e2d6c4] bg-[#fffdf9] hover:-translate-y-0.5 hover:border-[#c9a45c]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-semibold tracking-[0.22em] text-[#9a742e] uppercase">
                        {opt.featured ? "Popular" : "Sample Tier"}
                      </span>
                      <span
                        className={`inline-flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${
                          active
                            ? "border-[#b68d40] bg-[#b68d40] text-[#fffdf9]"
                            : "border-[#d8cbb7] bg-transparent"
                        }`}
                        aria-hidden="true"
                      >
                        {active && <Check className="h-3 w-3" />}
                      </span>
                    </div>
                    <p className="mt-3 font-display text-4xl font-semibold text-[#231d17]">
                      {opt.label}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#5e564c]">
                      {opt.tagline}
                    </p>
                  </div>
                </button>
              );
            })}

            {/* Custom Amount Card */}
            <button
              type="button"
              onClick={() => {
                setSelectedPreset("custom");
                setFormNotice(null);
              }}
              aria-pressed={selectedPreset === "custom"}
              className={`group relative flex flex-col justify-between rounded-sm border p-6 text-left transition-all duration-300 ${
                selectedPreset === "custom"
                  ? "border-[#b68d40] bg-[#fffdf9] shadow-[0_18px_40px_rgba(182,141,64,0.18)] ring-1 ring-[#d4b572]"
                  : "border-[#e2d6c4] bg-[#f4ede2] hover:-translate-y-0.5 hover:border-[#c9a45c]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold tracking-[0.22em] text-[#8f6b28] uppercase">
                    Bespoke
                  </span>
                  <span
                    className={`inline-flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${
                      selectedPreset === "custom"
                        ? "border-[#b68d40] bg-[#b68d40] text-[#fffdf9]"
                        : "border-[#c8baa3] bg-transparent"
                    }`}
                    aria-hidden="true"
                  >
                    {selectedPreset === "custom" && <Check className="h-3 w-3" />}
                  </span>
                </div>
                <p className="mt-3 font-display text-3xl font-semibold text-[#231d17]">
                  Custom
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#5e564c]">
                  Enter any preferred value (₹{GIFT_VOUCHER_CONFIG.minCustomAmount.toLocaleString("en-IN")} – ₹{GIFT_VOUCHER_CONFIG.maxCustomAmount.toLocaleString("en-IN")}).
                </p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* 2. Interactive Live Voucher Preview + Personalization Form */}
      <section className="border-y border-[#e4d9c9] bg-[#f4ede2] py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Live Digital Voucher Preview Column */}
            <div className="lg:sticky lg:top-28 lg:col-span-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[10.5px] font-semibold tracking-[0.26em] text-[#9a742e] uppercase">
                    Live Digital Preview
                  </span>
                  <h2 className="font-display text-3xl text-[#231d17]">
                    Your Keepsake Card
                  </h2>
                </div>

                {/* Card Finish Switcher */}
                <div
                  role="group"
                  aria-label="Voucher card design finish"
                  className="inline-flex rounded-sm border border-[#d4b572]/55 bg-[#fffdf9] p-1"
                >
                  <button
                    type="button"
                    onClick={() => setCardFinish("ivory")}
                    className={`rounded-sm px-3 py-1.5 text-[10.5px] font-semibold tracking-[0.14em] uppercase transition-colors ${
                      isIvory
                        ? "bg-[#b68d40] text-[#fffdf9]"
                        : "text-[#5e564c] hover:text-[#231d17]"
                    }`}
                  >
                    Ivory Gold
                  </button>
                  <button
                    type="button"
                    onClick={() => setCardFinish("obsidian")}
                    className={`rounded-sm px-3 py-1.5 text-[10.5px] font-semibold tracking-[0.14em] uppercase transition-colors ${
                      !isIvory
                        ? "bg-[#161310] text-[#ebd298]"
                        : "text-[#5e564c] hover:text-[#231d17]"
                    }`}
                  >
                    Obsidian Gold
                  </button>
                </div>
              </div>

              {/* Luxury Animated Voucher Card */}
              <motion.div
                key={`${cardFinish}-${selectedPreset}`}
                initial={{ opacity: 0.75, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: LUXURY_EASE }}
                className={`relative overflow-hidden rounded-md border p-6 shadow-[0_30px_70px_rgba(35,29,23,0.18)] sm:p-9 ${
                  isIvory
                    ? "border-[#d4b572]/70 bg-gradient-to-br from-[#fffdf9] via-[#f8f1e4] to-[#ede2ce] text-[#231d17]"
                    : "border-[#d4b572]/55 bg-gradient-to-br from-[#1f1a15] via-[#14110e] to-[#0e0c0a] text-[#f8f2e7]"
                }`}
              >
                {/* Decorative Double Hairline Frame */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-3 rounded-sm border sm:inset-4 ${
                    isIvory ? "border-[#b68d40]/38" : "border-[#d4b572]/32"
                  }`}
                />
                {/* Soft Foil Radial Sheen */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full blur-[70px] ${
                    isIvory ? "bg-[#d4b572]/28" : "bg-[#c9a45c]/22"
                  }`}
                />

                <div className="relative z-10 flex min-h-[300px] flex-col justify-between gap-7 sm:min-h-[340px]">
                  {/* Card Top Row */}
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <VayoraLogo
                      variant="navbar"
                      tone={isIvory ? "light" : "dark"}
                    />
                    <div className="text-right">
                      <span
                        className={`inline-block rounded-sm border px-2.5 py-1 text-[9.5px] font-semibold tracking-[0.22em] uppercase ${
                          isIvory
                            ? "border-[#b68d40]/45 bg-[#fffdf9]/80 text-[#8f6b28]"
                            : "border-[#d4b572]/45 bg-white/[0.05] text-[#ebd298]"
                        }`}
                      >
                        Gift Voucher
                      </span>
                      <p
                        className={`mt-2 font-display text-4xl leading-none font-semibold sm:text-5xl ${
                          isIvory ? "text-[#8f6b28]" : "text-[#e7cc90]"
                        }`}
                      >
                        {formattedAmount}
                      </p>
                    </div>
                  </div>

                  {/* Card Middle: Recipient & Personal Message */}
                  <div className="space-y-2.5 py-2">
                    <p
                      className={`text-[10px] font-semibold tracking-[0.28em] uppercase ${
                        isIvory ? "text-[#8b7f6e]" : "text-[#b2a797]"
                      }`}
                    >
                      Presented Exclusively To
                    </p>
                    <p className="font-display text-3xl leading-tight font-medium italic sm:text-4xl">
                      {recipientName.trim() || "Honored Guest"}
                    </p>
                    <p
                      className={`max-w-md pt-1 text-[13.5px] leading-relaxed ${
                        isIvory ? "text-[#5e564c]" : "text-[#cbc1b1]"
                      }`}
                    >
                      &ldquo;
                      {giftMessage.trim() ||
                        "May this evening bring warmth, unhurried conversation, and unforgettable flavours."}
                      &rdquo;
                    </p>
                  </div>

                  {/* Card Bottom Row */}
                  <div
                    className={`flex flex-wrap items-end justify-between gap-4 border-t pt-4 ${
                      isIvory ? "border-[#d4b572]/38" : "border-[#d4b572]/26"
                    }`}
                  >
                    <div>
                      <p
                        className={`text-[9.5px] font-semibold tracking-[0.24em] uppercase ${
                          isIvory ? "text-[#8b7f6e]" : "text-[#b2a797]"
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
                          isIvory ? "text-[#8f6b28]" : "text-[#dfc282]"
                        }`}
                      >
                        Preview Only
                      </p>
                      <p
                        className={`text-[10px] ${
                          isIvory ? "text-[#7c7368]" : "text-[#a79c8d]"
                        }`}
                      >
                        Issued upon confirmation
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-[#6b6257]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9a742e]" aria-hidden="true" />
                <span>
                  This preview illustrates your personalized gift voucher design. No payment is
                  processed online and no voucher code is issued until confirmed by our concierge.
                </span>
              </p>
            </div>

            {/* Personalization Form Column */}
            <div className="lg:col-span-6">
              <div className="rounded-sm border border-[#dfd3c2] bg-[#fffdf9] p-6 shadow-[0_20px_54px_rgba(35,29,23,0.07)] sm:p-9">
                <div className="flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.26em] text-[#9a742e] uppercase">
                  <Gift className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Personalize Your Gift</span>
                </div>
                <h2 className="mt-2 font-display text-3xl text-[#231d17] sm:text-4xl">
                  Voucher Enquiry Details
                </h2>
                <p className="mt-2 text-sm text-[#5e564c]">
                  Complete the details below to generate your formatted WhatsApp enquiry for{" "}
                  <strong>{RESTAURANT.brandName}</strong>.
                </p>

                <form onSubmit={handleEnquireSubmit} className="mt-7 space-y-5" noValidate>
                  {/* Amount Field */}
                  <div>
                    <label
                      htmlFor="gv-amount"
                      className="mb-2 block text-[11px] font-semibold tracking-[0.18em] text-[#373028] uppercase"
                    >
                      Voucher Amount (INR) <span className="text-[#b68d40]">*</span>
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
                        placeholder="e.g. 3500"
                        className="vayora-input"
                      />
                    ) : (
                      <div className="flex items-center justify-between rounded-sm border border-[#d7cbb8] bg-[#faf6ef] px-4 py-3">
                        <span className="font-display text-2xl font-semibold text-[#8f6b28]">
                          {formattedAmount}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedPreset("custom")}
                          className="text-[11px] font-semibold tracking-[0.14em] text-[#8f6b28] uppercase underline underline-offset-4 hover:text-[#231d17]"
                        >
                          Enter Custom Amount
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="gv-sender"
                        className="mb-2 block text-[11px] font-semibold tracking-[0.18em] text-[#373028] uppercase"
                      >
                        Sender Name <span className="text-[#b68d40]">*</span>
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
                      <label
                        htmlFor="gv-recipient"
                        className="mb-2 block text-[11px] font-semibold tracking-[0.18em] text-[#373028] uppercase"
                      >
                        Recipient Name <span className="text-[#b68d40]">*</span>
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
                    <label
                      htmlFor="gv-email"
                      className="mb-2 block text-[11px] font-semibold tracking-[0.18em] text-[#373028] uppercase"
                    >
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
                      <label
                        htmlFor="gv-message"
                        className="block text-[11px] font-semibold tracking-[0.18em] text-[#373028] uppercase"
                      >
                        Gift Message
                      </label>
                      <span className="text-[11px] text-[#867d70]">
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
                    <div
                      role="alert"
                      className="rounded-sm border border-[#9f2f2b]/35 bg-[#fcf2f1] px-4 py-3 text-xs text-[#9f2f2b]"
                    >
                      {formNotice}
                    </div>
                  )}

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                    <button
                      type="submit"
                      className="inline-flex min-h-[54px] flex-1 items-center justify-center gap-2.5 rounded-sm bg-[#b68d40] px-6 text-xs font-semibold tracking-[0.2em] text-[#fffdf9] uppercase shadow-[0_12px_28px_rgba(182,141,64,0.28)] transition-colors hover:bg-[#9a742e]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Enquire on WhatsApp</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-sm border border-[#d8cbb7] bg-[#faf6ef] px-5 text-xs font-semibold tracking-[0.16em] text-[#373028] uppercase transition-colors hover:border-[#b68d40] hover:bg-[#f1e7d7]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#8f6b28]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-center text-[11.5px] leading-relaxed text-[#7c7368]">
                    Enquiry only: Clicking above opens WhatsApp ({RESTAURANT.contact.phoneDisplay})
                    with your pre-filled details. No voucher has been purchased or issued.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. How Gift Vouchers Work (Light Ivory Band) */}
      <section className="bg-[#fffdf9] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Simple Concierge Flow"
            title="How Gift Vouchers Work"
          />

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {GIFT_VOUCHER_CONFIG.howItWorks.map((item, idx) => (
              <LuxuryReveal
                key={item.step}
                delay={idx * 0.08}
                className="relative rounded-sm border border-[#e4d9c9] bg-[#faf6ef] p-8"
              >
                <span className="font-display text-4xl font-medium text-[#b68d40]">
                  {item.step}
                </span>
                <div className="gold-rule-left my-4 w-12" aria-hidden="true" />
                <h3 className="font-display text-2xl text-[#231d17]">{item.title}</h3>
                <p className="mt-3 text-sm leading-[1.78] text-[#5e564c]">
                  {item.description}
                </p>
              </LuxuryReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Gift Vouchers Make Perfect Gifts (Dark Obsidian Band) */}
      <section className="border-y border-[#d4b572]/25 bg-[#161310] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-4 flex items-center justify-center gap-3">
              <span className="gold-rule w-10" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.28em] text-[#dfc282] uppercase">
                The Art of Gifting
              </span>
              <span className="gold-rule w-10" aria-hidden="true" />
            </div>
            <h2 className="font-display text-4xl font-medium text-[#f8f2e7] sm:text-5xl">
              Why Gift Vouchers Make Perfect Gifts
            </h2>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {GIFT_VOUCHER_CONFIG.whyPerfectGifts.map((item, idx) => (
              <LuxuryReveal
                key={item.number}
                delay={idx * 0.08}
                className="rounded-sm border border-[#d4b572]/28 bg-[#201b16] p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl text-[#dfc282]">{item.number}</span>
                  <Sparkles className="h-4 w-4 text-[#d4b572]/70" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-2xl text-[#f8f2e7]">{item.title}</h3>
                <p className="mt-3 text-sm leading-[1.78] text-[#bcb1a1]">
                  {item.description}
                </p>
              </LuxuryReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQs & Terms (Warm Ivory / Soft Beige) */}
      <section className="bg-[#faf6ef] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12 lg:px-8">
          {/* FAQs */}
          <div className="lg:col-span-7">
            <span className="text-[11px] font-semibold tracking-[0.26em] text-[#9a742e] uppercase">
              Questions Answered
            </span>
            <h2 className="mt-2 font-display text-4xl font-medium text-[#231d17]">
              Frequently Asked Questions
            </h2>
            <div className="mt-8 divide-y divide-[#d8cbb7] border-y border-[#d8cbb7]">
              {GIFT_VOUCHER_CONFIG.faqs.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-2xl text-[#231d17] transition-colors hover:text-[#8f6b28] [&::-webkit-details-marker]:hidden">
                    <span>{faq.question}</span>
                    <ChevronDown
                      className="h-5 w-5 shrink-0 text-[#b68d40] transition-transform duration-300 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 pr-6 text-sm leading-[1.82] text-[#5e564c]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>

          {/* Terms & Conditions */}
          <div className="lg:col-span-5">
            <div className="rounded-sm border border-[#e0d3c0] bg-[#fffdf9] p-7 shadow-[0_14px_38px_rgba(35,29,23,0.05)] sm:p-8">
              <div className="flex items-center gap-2.5 text-[#8f6b28]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                <span className="text-[11px] font-semibold tracking-[0.22em] uppercase">
                  Policies &amp; Disclosures
                </span>
              </div>
              <h2 className="mt-3 font-display text-3xl text-[#231d17]">
                Gift Voucher Terms &amp; Conditions
              </h2>
              <ul className="mt-6 space-y-3.5 text-sm leading-[1.72] text-[#5e564c]">
                {GIFT_VOUCHER_CONFIG.terms.map((term, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b68d40]"
                    />
                    <span>{term}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 border-t border-[#e8dfd0] pt-5">
                <Link
                  href="/contact"
                  className="text-xs font-semibold tracking-[0.18em] text-[#8f6b28] uppercase underline underline-offset-4 hover:text-[#231d17]"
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
