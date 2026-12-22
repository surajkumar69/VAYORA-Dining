"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, Send, Sparkles, X, RotateCcw } from "lucide-react";
import { RESTAURANT } from "@/data/restaurant";
import { LUXURY_EASE } from "./MotionPrimitives";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const QUICK_PROMPTS = [
  "Recommend signature dishes & prices",
  "Which dishes have Jain or vegan options?",
  "Check allergens for desserts & mains",
  "What are your hours & location?",
  "How do I reserve a private dining salon?",
];

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content: `Namaste, and welcome to **${RESTAURANT.brandName}**. I am **VAYORA AI**, your digital concierge.\n\nI can guide you through our verified menu & INR prices, ingredients and allergens, Jain or vegan options, tasting rituals, hours, catering, and table reservations. How may I assist your evening?`,
};

/** Safe lightweight inline markdown rendering without raw HTML injection */
function renderMessageContent(text: string) {
  const lines = text.split("\n");
  return lines.map((line, i) => {
    const trimmed = line.trim();
    if (!trimmed) return <div key={i} className="h-2" />;

    const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, j) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={j} className="font-semibold text-[#f5efe4]">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith("`") && part.endsWith("`")) {
        return (
          <code
            key={j}
            className="rounded bg-[#c9a45c]/15 px-1.5 py-0.5 font-mono text-[12px] text-[#e6cb91]"
          >
            {part.slice(1, -1)}
          </code>
        );
      }
      return <span key={j}>{part}</span>;
    });

    const isBullet = /^[-•*]\s+/.test(trimmed);
    return (
      <p key={i} className={isBullet ? "pl-3 leading-[1.6]" : "leading-[1.6]"}>
        {parts}
      </p>
    );
  });
}

interface VayoraAIChatProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function VayoraAIChat({ open, onOpenChange }: VayoraAIChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<"unknown" | "live_gemini" | "knowledge_preview">("unknown");
  const [interactionId, setInteractionId] = useState<string | null>(null);
  const sessionId = useId();
  const msgCounterRef = useRef(0);

  const scrollEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 180);
    }
  }, [open]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Escape closes chat panel cleanly
  useEffect(() => {
    if (!open) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setError(null);
    msgCounterRef.current += 1;
    const userMsg: ChatMessage = {
      id: `u-${msgCounterRef.current}`,
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({ role: m.role, content: m.content })),
          previousInteractionId: interactionId,
          sessionId,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to reach VAYORA AI right now.");
        return;
      }

      if (data.mode === "live_gemini") setMode("live_gemini");
      else setMode("knowledge_preview");

      if (data.interactionId) setInteractionId(data.interactionId);

      msgCounterRef.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${msgCounterRef.current}`,
          role: "assistant",
          content: data.reply,
        },
      ]);
    } catch {
      setError(`Connection interrupted. Reach our concierge at ${RESTAURANT.contact.phoneDisplay}.`);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    // IME-safe Enter submit
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      void sendMessage(input);
    }
  };

  const resetChat = () => {
    setMessages([WELCOME_MESSAGE]);
    setInteractionId(null);
    setError(null);
  };

  return (
    <>
      {/* Floating Gold Chatbot Trigger Button */}
      <AnimatePresence>
        {!open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 16 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            className="fixed right-5 bottom-5 z-50 sm:right-7 sm:bottom-7"
          >
            <span
              aria-hidden="true"
              className="animate-gold-pulse pointer-events-none absolute inset-0 rounded-full border border-[#e6cb91]/60"
            />
            <button
              type="button"
              onClick={() => onOpenChange(true)}
              aria-label="Open VAYORA AI Concierge"
              aria-expanded={open}
              aria-controls="vayora-ai-panel"
              className="group relative flex h-14 items-center gap-2.5 rounded-full border border-[#e6cb91]/60 bg-gradient-to-br from-[#d9b66c] via-[#c9a45c] to-[#9b7735] px-5 text-[#080808] shadow-[0_14px_38px_rgba(201,164,92,0.32)] transition-transform duration-300 hover:scale-[1.04] focus-visible:outline-offset-4"
            >
              <Sparkles className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" aria-hidden="true" />
              <span className="text-[11.5px] font-semibold tracking-[0.2em] uppercase">
                VAYORA AI
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Luxury Conversational Drawer */}
      <AnimatePresence>
        {open && (
          <motion.aside
            id="vayora-ai-panel"
            role="region"
            aria-label="VAYORA AI Concierge Chat"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.32, ease: LUXURY_EASE }}
            className="fixed inset-x-3 bottom-3 z-50 flex h-[min(600px,84svh)] flex-col overflow-hidden rounded-sm border border-[#c9a45c]/45 bg-[#0c0b0a]/98 shadow-[0_32px_90px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[410px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#c9a45c]/22 bg-[#12100e] px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c9a45c]/50 bg-[#c9a45c]/14 text-[#e6cb91]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-xl leading-none font-semibold tracking-[0.04em] text-[#f5efe4]">
                    VAYORA AI
                  </h2>
                  <p className="mt-1 text-[10px] tracking-[0.18em] text-[#c9a45c] uppercase">
                    {mode === "live_gemini"
                      ? "Live Gemini Concierge"
                      : mode === "knowledge_preview"
                      ? "Verified Knowledge Preview"
                      : "Digital Maitre d'"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={resetChat}
                  aria-label="Reset conversation"
                  title="Reset conversation"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-[#9c9386] transition-colors hover:bg-white/6 hover:text-[#e6cb91]"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  aria-label="Close VAYORA AI"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-[#e6cb91] transition-colors hover:bg-[#c9a45c]/14"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Message Thread */}
            <div className="flex-1 space-y-4 overflow-y-auto px-4 py-5">
              {messages.map((msg) => {
                const isUser = msg.role === "user";
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[86%] space-y-1.5 rounded-sm px-4 py-3 text-[13.5px] ${
                        isUser
                          ? "bg-[#c9a45c] text-[#080808] font-medium"
                          : "border border-[#c9a45c]/20 bg-[#151412] text-[#dfd6c8]"
                      }`}
                    >
                      {isUser ? msg.content : renderMessageContent(msg.content)}
                    </div>
                  </div>
                );
              })}

              {loading && (
                <div className="flex justify-start">
                  <div className="inline-flex items-center gap-2 rounded-sm border border-[#c9a45c]/20 bg-[#151412] px-4 py-2.5 text-xs tracking-[0.12em] text-[#c9a45c] uppercase">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    <span>Consulting the cellar &amp; kitchen...</span>
                  </div>
                </div>
              )}

              {error && (
                <p role="alert" className="rounded-sm border border-[#e3877d]/45 bg-[#e3877d]/10 px-3 py-2 text-xs text-[#f3b6af]">
                  {error}
                </p>
              )}

              {/* Quick Suggestions shown before first user message */}
              {messages.length === 1 && (
                <div className="pt-2">
                  <p className="mb-2 text-[10px] font-medium tracking-[0.2em] text-[#8b8275] uppercase">
                    Suggested Inquiries
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => void sendMessage(prompt)}
                        className="rounded-sm border border-[#c9a45c]/26 bg-[#141311] px-2.5 py-1.5 text-left text-[11.5px] text-[#e2d9c8] transition-colors hover:border-[#c9a45c]/65 hover:bg-[#c9a45c]/12"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSubmit}
              className="border-t border-[#c9a45c]/20 bg-[#11100e] p-3"
            >
              <div className="flex items-end gap-2">
                <label htmlFor="vayora-chat-input" className="sr-only">
                  Ask VAYORA AI a question
                </label>
                <textarea
                  ref={inputRef}
                  id="vayora-chat-input"
                  rows={1}
                  maxLength={1500}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about menu, allergens, hours, or bookings..."
                  className="max-h-28 min-h-[44px] flex-1 resize-none rounded-sm border border-[#c9a45c]/28 bg-[#0b0a09] px-3 py-2.5 text-[15px] text-[#f5efe4] placeholder-[#7c7468] focus:border-[#e6cb91] focus:outline-none sm:text-[13.5px]"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || loading}
                  aria-label="Send message"
                  className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-sm bg-[#c9a45c] text-[#080808] transition-colors hover:bg-[#e6cb91] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-1.5 text-center text-[10px] tracking-[0.06em] text-[#7c7468]">
                Grounded strictly in verified restaurant data · Confirm severe allergies with staff
              </p>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
