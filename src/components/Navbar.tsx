"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X, CalendarDays, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { RESTAURANT } from "@/data/restaurant";
import { VayoraLogo } from "./VayoraLogo";
import { LUXURY_EASE } from "./MotionPrimitives";

const NAV_LINKS = [
  { label: "Story", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Experiences", href: "#experiences" },
  { label: "Gallery", href: "#gallery" },
  { label: "Events & Catering", href: "#events" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ onOpenConcierge }: { onOpenConcierge?: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const drawerRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 44);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openDrawer = () => {
    setMobileOpen(true);
    drawerRef.current?.showModal();
  };

  const closeDrawer = () => {
    setMobileOpen(false);
    drawerRef.current?.close();
  };

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-50 flex flex-col">
        {/* 1. Premium Announcement Bar */}
        <AnimatePresence initial={false}>
          {showAnnouncement && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              className="overflow-hidden border-b border-[#c9a45c]/20 bg-[#0d0c0a]/95 backdrop-blur-md"
            >
              <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-4 py-2 text-center sm:px-6">
                <Sparkles className="hidden h-3 w-3 shrink-0 text-[#c9a45c] sm:block" aria-hidden="true" />
                <p className="text-[11px] font-medium tracking-[0.16em] text-[#e2d9c8] uppercase sm:text-[11.5px]">
                  {RESTAURANT.announcement}
                </p>
                <a
                  href="#reservations"
                  className="hidden shrink-0 border-b border-[#c9a45c]/60 text-[10.5px] font-medium tracking-[0.2em] text-[#e6cb91] uppercase transition-colors hover:border-[#e6cb91] hover:text-[#f5efe4] md:inline-block"
                >
                  Book Now
                </a>
                <button
                  type="button"
                  onClick={() => setShowAnnouncement(false)}
                  aria-label="Dismiss announcement"
                  className="ml-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[#8b8275] transition-colors hover:text-[#e6cb91]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 2. Elegant Navigation Header */}
        <header
          className={`transition-all duration-500 ${
            scrolled
              ? "border-b border-[#c9a45c]/18 bg-[#080808]/92 py-2.5 shadow-[0_18px_50px_rgba(0,0,0,0.65)] backdrop-blur-xl"
              : "bg-gradient-to-b from-[#080808]/88 via-[#080808]/45 to-transparent py-4"
          }`}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <a
              href="#top"
              aria-label={`${RESTAURANT.brandName} Home`}
              className="group flex items-center gap-2 focus-visible:outline-offset-4"
            >
              <VayoraLogo
                size={scrolled ? "sm" : "md"}
                priority
                className="transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </a>

            <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex xl:gap-9">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="group relative py-1 text-[11.5px] font-medium tracking-[0.2em] text-[#e2d9c8] uppercase transition-colors duration-300 hover:text-[#e6cb91]"
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[1px] origin-left scale-x-0 bg-[#c9a45c] transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              {onOpenConcierge && (
                <button
                  type="button"
                  onClick={onOpenConcierge}
                  className="hidden items-center gap-2 rounded-sm border border-[#c9a45c]/30 px-3.5 py-2.5 text-[11px] font-medium tracking-[0.18em] text-[#e6cb91] uppercase transition-all duration-300 hover:border-[#e6cb91]/70 hover:bg-[#c9a45c]/10 sm:inline-flex"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ask AI</span>
                </button>
              )}

              <a
                href="#reservations"
                className="hidden items-center gap-2 rounded-sm bg-[#c9a45c] px-5 py-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#080808] uppercase transition-all duration-300 hover:bg-[#e6cb91] sm:inline-flex"
              >
                <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reserve</span>
              </a>

              <button
                type="button"
                onClick={openDrawer}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-drawer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#c9a45c]/30 bg-[#0f0e0d]/70 text-[#e6cb91] transition-colors hover:border-[#e6cb91] lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* Mobile Navigation Drawer (<dialog> modal for native focus trap & Esc dismissal) */}
      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation menu"
        onClose={() => setMobileOpen(false)}
        onClick={(e) => {
          if (e.target === drawerRef.current) closeDrawer();
        }}
        className="!fixed !inset-y-0 !right-0 !left-auto !m-0 !h-[100svh] !max-h-none !w-[min(86vw,360px)] !max-w-none !rounded-none border-l border-[#c9a45c]/22 !bg-[#0b0a09] p-0 shadow-2xl"
      >
        <div className="flex h-full flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between border-b border-[#c9a45c]/18 pb-5">
              <VayoraLogo size="sm" />
              <button
                type="button"
                onClick={closeDrawer}
                autoFocus
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#c9a45c]/30 text-[#e6cb91] transition-colors hover:bg-[#c9a45c]/10"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile links" className="mt-8 flex flex-col">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeDrawer}
                  className="border-b border-white/6 py-4 font-display text-2xl tracking-[0.04em] text-[#f5efe4] transition-colors hover:text-[#e6cb91]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-3 pt-6">
            <a
              href="#reservations"
              onClick={closeDrawer}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#c9a45c] px-5 py-3 text-xs font-semibold tracking-[0.22em] text-[#080808] uppercase transition-colors hover:bg-[#e6cb91]"
            >
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              Reserve a Table
            </a>
            {onOpenConcierge && (
              <button
                type="button"
                onClick={() => {
                  closeDrawer();
                  onOpenConcierge();
                }}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm border border-[#c9a45c]/40 px-5 py-3 text-xs font-medium tracking-[0.2em] text-[#e6cb91] uppercase transition-colors hover:bg-[#c9a45c]/10"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Speak with VAYORA AI
              </button>
            )}
            <p className="pt-2 text-center text-xs tracking-[0.08em] text-[#8b8275]">
              {RESTAURANT.contact.phoneDisplay}
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
