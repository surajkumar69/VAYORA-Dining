"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, MessageCircle, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { RESTAURANT } from "@/data/restaurant";
import { VayoraLogo } from "./VayoraLogo";
import { LUXURY_EASE } from "./MotionPrimitives";

interface NavItem {
  label: string;
  href: string;
  children?: Array<{ label: string; href: string; description: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Our Menu",
    href: "/menu",
    children: [
      { label: "Complete Menu", href: "/menu", description: "All courses" },
      { label: "Vegetarian Cuisine", href: "/menu?type=veg", description: "6 categories" },
      { label: "Non-Vegetarian Cuisine", href: "/menu?type=non-veg", description: "6 categories" },
    ],
  },
  { label: "Signature Dishes", href: "/signature-dishes" },
  { label: "Gallery", href: "/gallery" },
  {
    label: "Our Services",
    href: "/services",
    children: [
      { label: "Tasting Rituals", href: "/services#tasting", description: "Seven-course & lunch" },
      { label: "Private Dining", href: "/services#private-dining", description: "Salons for 8–36 guests" },
      { label: "Catering Services", href: "/services#catering", description: "At your venue or ours" },
    ],
  },
  { label: "Gift Vouchers", href: "/gift-vouchers" },
  { label: "Reservations", href: "/reservations" },
  { label: "Contact Us", href: "/contact" },
];

export function Navbar({ onOpenConcierge }: { onOpenConcierge?: () => void }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock Escape & background inert scroll safely while mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Premium Deep Obsidian Sticky Header */}
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-400 ${
          scrolled
            ? "border-[#c9a96e]/35 bg-[#171411]/95 py-2 shadow-[0_14px_40px_rgba(0,0,0,0.34)] backdrop-blur-xl"
            : "border-[#c9a96e]/22 bg-[#171411] py-2.5 sm:py-3"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Authentic Uncropped VAYORA DINING Logo */}
          <Link
            href="/"
            aria-label={`${RESTAURANT.brandName} Home`}
            className="flex shrink-0 items-center py-0.5 transition-opacity duration-300 hover:opacity-90"
          >
            <VayoraLogo variant="navbar" tone="dark" priority />
          </Link>

          {/* Desktop Navigation — Elegant Spacing & Gold Underline Hover */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-3.5 xl:flex 2xl:gap-5"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              const hasDropdown = Boolean(item.children?.length);

              if (!hasDropdown) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`group relative py-2 text-[10.5px] font-medium tracking-[0.14em] whitespace-nowrap uppercase transition-colors 2xl:text-[11px] 2xl:tracking-[0.16em] ${
                      active ? "text-[#e5cc99]" : "text-[#ede5d8] hover:text-[#e5cc99]"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-[#c9a96e] transition-transform duration-300 ease-out ${
                        active ? "scale-x-100" : "origin-left scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                );
              }

              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    aria-expanded={openDropdown === item.label}
                    className={`group relative inline-flex items-center gap-1 py-2 text-[10.5px] font-medium tracking-[0.14em] whitespace-nowrap uppercase transition-colors 2xl:text-[11px] 2xl:tracking-[0.16em] ${
                      active ? "text-[#e5cc99]" : "text-[#ede5d8] hover:text-[#e5cc99]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3 w-3 text-[#c9a96e] transition-transform duration-200 ${
                        openDropdown === item.label ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-[#c9a96e] transition-transform duration-300 ease-out ${
                        active ? "scale-x-100" : "origin-left scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>

                  <AnimatePresence>
                    {openDropdown === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.22, ease: LUXURY_EASE }}
                        className="absolute top-full left-0 w-64 pt-2.5"
                      >
                        <div className="overflow-hidden rounded-sm border border-[#c9a96e]/40 bg-[#f7f2e9] p-1.5 shadow-[0_22px_54px_rgba(0,0,0,0.34)]">
                          {item.children?.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              onClick={() => setOpenDropdown(null)}
                              className="flex items-center justify-between rounded-sm px-3.5 py-2.5 transition-colors hover:bg-[#e8ddcc]"
                            >
                              <span className="text-[12px] font-medium tracking-[0.04em] text-[#171411]">
                                {sub.label}
                              </span>
                              <span className="text-[10px] font-medium tracking-[0.12em] text-[#967236] uppercase">
                                {sub.description}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Right Actions: Assistant & Mobile Toggle */}
          <div className="flex shrink-0 items-center gap-2.5">
            {onOpenConcierge && (
              <button
                type="button"
                onClick={onOpenConcierge}
                className="hidden items-center gap-1.5 rounded-sm border border-[#c9a96e]/55 bg-[#c9a96e]/12 px-3.5 py-2 text-[10.5px] font-semibold tracking-[0.16em] text-[#e5cc99] uppercase transition-all duration-300 hover:border-[#e5cc99] hover:bg-[#c9a96e] hover:text-[#171411] sm:inline-flex"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="whitespace-nowrap">Assistant</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#c9a96e]/45 bg-[#29231d] text-[#e5cc99] transition-colors hover:bg-[#362e26] xl:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Smooth Animated Mobile Slide-In Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            className="fixed inset-0 z-[70] xl:hidden"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-[#0d0b09]/70 backdrop-blur-sm"
            />

            {/* Sliding Drawer Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.36, ease: LUXURY_EASE }}
              className="absolute inset-y-0 right-0 flex w-[min(86vw,380px)] flex-col justify-between overflow-y-auto border-l border-[#c9a96e]/35 bg-[#171411] p-6 shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#c9a96e]/22 pb-4">
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    aria-label={`${RESTAURANT.brandName} Home`}
                  >
                    <VayoraLogo variant="navbar" tone="dark" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    autoFocus
                    aria-label="Close navigation menu"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#c9a96e]/40 text-[#e5cc99] transition-colors hover:bg-white/10"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="Mobile navigation links" className="mt-4 flex flex-col">
                  {NAV_ITEMS.map((item, idx) => {
                    const active = isActive(item.href);
                    return (
                      <motion.div
                        key={item.href}
                        initial={{ opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.04 + idx * 0.03, duration: 0.28, ease: LUXURY_EASE }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={`flex items-center justify-between border-b border-white/8 py-3.5 font-display text-[1.6rem] transition-colors ${
                            active
                              ? "font-semibold text-[#e5cc99]"
                              : "text-[#f7f2e9] hover:text-[#e5cc99]"
                          }`}
                        >
                          <span>{item.label}</span>
                          {active && (
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-[#c9a96e]"
                              aria-hidden="true"
                            />
                          )}
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-3 pt-6">
                <Link
                  href="/reservations"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] w-full items-center justify-center rounded-sm bg-[#c9a96e] px-5 text-xs font-semibold tracking-[0.22em] text-[#171411] uppercase transition-colors hover:bg-[#e5cc99]"
                >
                  Reserve a Table
                </Link>
                {onOpenConcierge && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenConcierge();
                    }}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm border border-[#c9a96e]/50 px-5 text-xs font-semibold tracking-[0.2em] text-[#e5cc99] uppercase transition-colors hover:bg-white/8"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    VAYORA Assistant
                  </button>
                )}
                <p className="pt-1 text-center text-[11px] tracking-[0.06em] text-[#b4a897]">
                  {RESTAURANT.contact.locationName} · {RESTAURANT.contact.city}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
