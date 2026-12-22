"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, MessageCircle, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { MENU_CATEGORIES, RESTAURANT } from "@/data/restaurant";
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
    children: MENU_CATEGORIES.map((c) => ({
      label: c.label,
      href: `/menu?category=${c.id}`,
      description: c.courseNumber,
    })),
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
  { label: "Reservations", href: "/reservations" },
  { label: "Contact Us", href: "/contact" },
];

export function Navbar({ onOpenConcierge }: { onOpenConcierge?: () => void }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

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
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-400 ${
          scrolled
            ? "border-b border-[#d4b572]/38 bg-[#fffdf9]/95 py-2 shadow-[0_12px_36px_rgba(35,29,23,0.08)] backdrop-blur-xl"
            : "border-b border-[#e4d9c9] bg-[#faf6ef]/95 py-3.5 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label={`${RESTAURANT.brandName} Home`}
            className="shrink-0 transition-opacity hover:opacity-90"
          >
            <VayoraLogo variant="navbar" priority />
          </Link>

          {/* Desktop 8-Item Navigation with Dropdowns */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-4 xl:flex 2xl:gap-6"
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
                    className={`group relative py-2 text-[11px] font-medium tracking-[0.15em] whitespace-nowrap uppercase transition-colors ${
                      active ? "text-[#8f6b28]" : "text-[#373028] hover:text-[#9a742e]"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-[#b68d40] transition-transform duration-300 ${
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
                    className={`group relative inline-flex items-center gap-1 py-2 text-[11px] font-medium tracking-[0.15em] whitespace-nowrap uppercase transition-colors ${
                      active ? "text-[#8f6b28]" : "text-[#373028] hover:text-[#9a742e]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3 w-3 text-[#b68d40] transition-transform duration-200 ${
                        openDropdown === item.label ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-[#b68d40] transition-transform duration-300 ${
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
                        transition={{ duration: 0.2, ease: LUXURY_EASE }}
                        className="absolute top-full left-0 w-60 pt-2"
                      >
                        <div className="overflow-hidden rounded-sm border border-[#d4b572]/45 bg-[#fffdf9] p-1.5 shadow-[0_20px_50px_rgba(35,29,23,0.12)]">
                          {item.children?.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              onClick={() => setOpenDropdown(null)}
                              className="flex items-center justify-between rounded-sm px-3.5 py-2.5 transition-colors hover:bg-[#f6efe3]"
                            >
                              <span className="text-[12px] font-medium tracking-[0.06em] text-[#231d17]">
                                {sub.label}
                              </span>
                              <span className="text-[10px] tracking-[0.12em] text-[#9a742e] uppercase">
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

          {/* Compact Right Actions */}
          <div className="flex shrink-0 items-center gap-2.5">
            {onOpenConcierge && (
              <button
                type="button"
                onClick={onOpenConcierge}
                className="hidden items-center gap-1.5 rounded-sm border border-[#b68d40]/45 bg-[#fffdf9] px-3.5 py-2.5 text-[10.5px] font-semibold tracking-[0.16em] text-[#8f6b28] uppercase transition-all hover:border-[#8f6b28] hover:bg-[#f3ece0] sm:inline-flex"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="whitespace-nowrap">Assistant</span>
              </button>
            )}

            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#d4b572]/60 bg-[#fffdf9] text-[#231d17] transition-colors hover:bg-[#f3ece0] xl:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile Navigation Drawer (<dialog>) */}
      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation menu"
        onClose={() => setMobileOpen(false)}
        onClick={(e) => {
          if (e.target === drawerRef.current) closeDrawer();
        }}
        className="!fixed !inset-y-0 !right-0 !left-auto !m-0 !h-[100svh] !max-h-none !w-[min(86vw,370px)] !max-w-none !rounded-none border-l border-[#d4b572]/45 !bg-[#fffdf9] p-0 shadow-2xl"
      >
        <div className="flex h-full flex-col justify-between overflow-y-auto p-6">
          <div>
            <div className="flex items-center justify-between border-b border-[#e4d9c9] pb-5">
              <VayoraLogo variant="navbar" />
              <button
                type="button"
                onClick={closeDrawer}
                autoFocus
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#d4b572]/50 text-[#231d17] hover:bg-[#f3ece0]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation links" className="mt-5 flex flex-col">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeDrawer}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between border-b border-[#eee5d8] py-3.5 font-display text-2xl transition-colors ${
                      active ? "font-semibold text-[#8f6b28]" : "text-[#231d17] hover:text-[#9a742e]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-[#b68d40]" aria-hidden="true" />}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="space-y-3 pt-6">
            <Link
              href="/reservations"
              onClick={closeDrawer}
              className="flex min-h-[48px] w-full items-center justify-center rounded-sm bg-[#b68d40] px-5 text-xs font-semibold tracking-[0.22em] text-[#fffdf9] uppercase transition-colors hover:bg-[#9a742e]"
            >
              Reserve a Table
            </Link>
            {onOpenConcierge && (
              <button
                type="button"
                onClick={() => {
                  closeDrawer();
                  onOpenConcierge();
                }}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm border border-[#b68d40]/50 bg-[#faf6ef] px-5 text-xs font-semibold tracking-[0.2em] text-[#8f6b28] uppercase transition-colors hover:bg-[#f1eae0]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                VAYORA Assistant
              </button>
            )}
            <p className="pt-1 text-center text-xs tracking-[0.08em] text-[#7c7368]">
              {RESTAURANT.contact.phoneDisplay}
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
