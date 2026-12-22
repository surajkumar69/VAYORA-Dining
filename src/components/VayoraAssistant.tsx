"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  MessageCircle,
  RotateCcw,
  Send,
  Trash2,
  X,
} from "lucide-react";
import {
  CHATBOT_NAME,
  QUICK_REPLY_OPTIONS,
  WELCOME_MESSAGE,
  getPredefinedResponse,
  matchUserMessage,
  type ChatbotLink,
  type ChatbotTopicId,
} from "@/data/chatbot";
import { LUXURY_EASE } from "./MotionPrimitives";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  lines: string[];
  links?: ChatbotLink[];
  showQuickReplies?: boolean;
}

function createWelcomeMessage(id: string): ChatMessage {
  return {
    id,
    role: "assistant",
    lines: [WELCOME_MESSAGE],
    showQuickReplies: true,
  };
}

interface VayoraAssistantProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function VayoraAssistant({ open, onOpenChange }: VayoraAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    createWelcomeMessage("welcome-0"),
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const counterRef = useRef(1);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [open]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [open, onOpenChange]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const pushBotReply = (reply: ReturnType<typeof getPredefinedResponse>) => {
    setIsTyping(true);
    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      counterRef.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${counterRef.current}`,
          role: "assistant",
          lines: reply.lines,
          links: reply.links,
          showQuickReplies: reply.showQuickReplies,
        },
      ]);
      setIsTyping(false);
    }, 420);
  };

  const handleQuickReply = (topic: ChatbotTopicId, label: string) => {
    if (isTyping) return;
    counterRef.current += 1;
    setMessages((prev) => [
      ...prev,
      { id: `user-${counterRef.current}`, role: "user", lines: [label] },
    ]);
    pushBotReply(getPredefinedResponse(topic));
  };

  const handleSendText = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isTyping) return;
    counterRef.current += 1;
    setMessages((prev) => [
      ...prev,
      { id: `user-${counterRef.current}`, role: "user", lines: [trimmed] },
    ]);
    setInput("");
    pushBotReply(matchUserMessage(trimmed));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleSendText(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      e.preventDefault();
      handleSendText(input);
    }
  };

  const handleRestart = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsTyping(false);
    counterRef.current += 1;
    setMessages([createWelcomeMessage(`welcome-${counterRef.current}`)]);
    setInput("");
  };

  const handleClear = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsTyping(false);
    counterRef.current += 1;
    setMessages([
      {
        id: `cleared-${counterRef.current}`,
        role: "assistant",
        lines: ["Chat cleared. Select any option below whenever you're ready."],
        showQuickReplies: true,
      },
    ]);
  };

  return (
    <>
      {/* Champagne Gold Circular Floating Chatbot Button */}
      <AnimatePresence>
        {!open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 16 }}
            transition={{ duration: 0.3, ease: LUXURY_EASE }}
            className="fixed right-5 bottom-5 z-50 sm:right-7 sm:bottom-7"
          >
            <span
              aria-hidden="true"
              className="animate-gold-pulse pointer-events-none absolute inset-0 rounded-full border border-[#b68d40]/60"
            />
            <button
              type="button"
              onClick={() => onOpenChange(true)}
              aria-label={`Open ${CHATBOT_NAME}`}
              aria-expanded={open}
              aria-controls="vayora-assistant-window"
              title={CHATBOT_NAME}
              className="group relative flex h-14 w-14 items-center justify-center rounded-full border border-[#ebd7a8] bg-gradient-to-br from-[#d4b572] via-[#b68d40] to-[#94702d] text-[#fffdf9] shadow-[0_12px_32px_rgba(35,29,23,0.24)] transition-transform duration-300 hover:scale-105 focus-visible:outline-offset-4 sm:h-[60px] sm:w-[60px]"
            >
              <MessageCircle
                className="h-6 w-6 transition-transform duration-300 group-hover:scale-110"
                aria-hidden="true"
              />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Premium Ivory Static Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.aside
            id="vayora-assistant-window"
            role="region"
            aria-label={CHATBOT_NAME}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.28, ease: LUXURY_EASE }}
            className="fixed inset-x-3 bottom-3 z-50 flex h-[min(600px,84svh)] flex-col overflow-hidden rounded-2xl border border-[#d4b572]/65 bg-[#fffdf9] shadow-[0_26px_72px_rgba(35,29,23,0.22)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[395px]"
          >
            {/* Dual-Tone Header: Deep Espresso + Gold above Ivory chat canvas */}
            <div className="flex items-center justify-between border-b border-[#d4b572]/35 bg-[#15120e] px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ebd7a8]/65 bg-gradient-to-br from-[#d4b572] to-[#9a742e] text-[#14110e] shadow-sm">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-xl leading-none font-semibold tracking-[0.02em] text-[#f8f2e7]">
                    {CHATBOT_NAME}
                  </h2>
                  <p className="mt-1 flex items-center gap-1.5 text-[10px] font-medium tracking-[0.16em] text-[#dfc282] uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#d4b572]" aria-hidden="true" />
                    Virtual Dining Assistant
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label="Clear chat"
                  title="Clear chat"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#cbc1b1] transition-colors hover:bg-white/10 hover:text-[#ebd298]"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleRestart}
                  aria-label="Restart conversation"
                  title="Restart conversation"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#cbc1b1] transition-colors hover:bg-white/10 hover:text-[#ebd298]"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  aria-label={`Close ${CHATBOT_NAME}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#f8f2e7] transition-colors hover:bg-white/10"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Messages Thread */}
            <div className="flex-1 space-y-3.5 overflow-y-auto bg-[#faf6ef] px-4 py-4">
              {messages.map((msg) => {
                const isUser = msg.role === "user";
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, ease: LUXURY_EASE }}
                    className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
                  >
                    <div
                      className={`max-w-[88%] space-y-2 rounded-2xl px-4 py-3 text-[13.5px] leading-[1.6] ${
                        isUser
                          ? "rounded-br-sm bg-gradient-to-br from-[#c39b4f] to-[#a27c32] font-medium text-[#fffdf9] shadow-sm"
                          : "rounded-bl-sm border border-[#e5dac9] bg-[#fffdf9] text-[#3a332b] shadow-[0_2px_10px_rgba(35,29,23,0.04)]"
                      }`}
                    >
                      {msg.lines.map((line, i) => (
                        <p key={i} className="whitespace-pre-line">
                          {line}
                        </p>
                      ))}

                      {msg.links && msg.links.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-1.5">
                          {msg.links.map((link) =>
                            link.external ? (
                              <a
                                key={link.label}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-full border border-[#b68d40]/55 bg-[#f7f1e7] px-3 py-1.5 text-[11px] font-semibold tracking-[0.06em] text-[#7f5e21] transition-colors hover:bg-[#b68d40] hover:text-[#fffdf9]"
                              >
                                <span>{link.label}</span>
                                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                              </a>
                            ) : (
                              <Link
                                key={link.label}
                                href={link.href}
                                className="inline-flex items-center gap-1 rounded-full border border-[#b68d40]/55 bg-[#f7f1e7] px-3 py-1.5 text-[11px] font-semibold tracking-[0.06em] text-[#7f5e21] transition-colors hover:bg-[#b68d40] hover:text-[#fffdf9]"
                              >
                                <span>{link.label}</span>
                                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                              </Link>
                            )
                          )}
                        </div>
                      )}
                    </div>

                    {!isUser && msg.showQuickReplies && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {QUICK_REPLY_OPTIONS.map((opt) => (
                          <button
                            key={`${msg.id}-${opt.id}`}
                            type="button"
                            disabled={isTyping}
                            onClick={() => handleQuickReply(opt.id, opt.label)}
                            className="rounded-full border border-[#d6c5a5] bg-[#fffdf9] px-3 py-1.5 text-[11.5px] font-medium text-[#3b332a] shadow-[0_1px_4px_rgba(35,29,23,0.03)] transition-all hover:border-[#b68d40] hover:bg-[#f3ebde] hover:text-[#8f6b28] disabled:opacity-50"
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </motion.div>
                );
              })}

              {/* Animated Typing Indicator */}
              {isTyping && (
                <div className="flex justify-start" aria-live="polite" aria-label="Assistant is typing">
                  <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-[#e5dac9] bg-[#fffdf9] px-4 py-3 shadow-sm">
                    {[0, 0.16, 0.32].map((delay, i) => (
                      <motion.span
                        key={i}
                        className="h-2 w-2 rounded-full bg-[#b68d40]"
                        animate={{ y: [0, -4, 0], opacity: [0.45, 1, 0.45] }}
                        transition={{
                          duration: 0.75,
                          repeat: Infinity,
                          delay,
                          ease: "easeInOut",
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Footer Controls + Composer */}
            <div className="border-t border-[#e6dbc9] bg-[#fffdf9] px-3 pt-2.5 pb-3">
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <label htmlFor="vayora-assistant-input" className="sr-only">
                  Type a message to {CHATBOT_NAME}
                </label>
                <input
                  ref={inputRef}
                  id="vayora-assistant-input"
                  type="text"
                  maxLength={300}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type menu, hours, location, booking..."
                  className="min-h-[42px] flex-1 rounded-full border border-[#d8cbb7] bg-[#faf6ef] px-4 text-[14.5px] text-[#231d17] placeholder-[#968c7e] focus:border-[#b68d40] focus:bg-white focus:outline-none sm:text-[13px]"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  aria-label="Send message"
                  className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-[#b68d40] text-[#fffdf9] transition-colors hover:bg-[#9a742e] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
              <div className="mt-2 flex items-center justify-between px-2 text-[10px] text-[#867d70]">
                <span>Quick rule-based guide · No AI used</span>
                <button
                  type="button"
                  onClick={handleRestart}
                  className="font-medium text-[#8f6b28] hover:underline"
                >
                  Restart
                </button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
