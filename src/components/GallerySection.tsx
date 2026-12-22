"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/restaurant";
import { SectionHeading, LUXURY_EASE } from "./MotionPrimitives";

const FILTERS = ["All", "Cuisine", "Craft", "Ambience", "Private Dining"] as const;
type GalleryFilter = (typeof FILTERS)[number];

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryFilter>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visibleItems = useMemo(() => {
    if (filter === "All") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  const openLightbox = (index: number) => {
    setActiveIndex(index);
    dialogRef.current?.showModal();
  };

  const closeLightbox = () => {
    dialogRef.current?.close();
    setActiveIndex(null);
  };

  const showPrev = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
    );
  };

  const showNext = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleItems.length
    );
  };

  const currentItem: GalleryItem | null =
    activeIndex !== null ? visibleItems[activeIndex] ?? null : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative border-t border-[#c9a45c]/14 bg-[#080808] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Visual Archive"
          title="Atmosphere & Culinary Craft"
          description="Moments from our candlelit table, plated courses, hand-hammered brassware, and bespoke celebrations."
        />
        <span id="gallery-heading" className="sr-only">
          Restaurant Gallery
        </span>

        {/* Filter buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {FILTERS.map((label) => {
            const active = filter === label;
            return (
              <button
                key={label}
                type="button"
                onClick={() => {
                  setFilter(label);
                  setActiveIndex(null);
                }}
                className={`min-h-[38px] rounded-sm border px-4 text-[11px] font-medium tracking-[0.2em] uppercase transition-all ${
                  active
                    ? "border-[#c9a45c] bg-[#c9a45c] text-[#080808]"
                    : "border-[#c9a45c]/22 text-[#b6ada0] hover:border-[#c9a45c]/60 hover:text-[#f5efe4]"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Luxury Masonry Grid */}
        <motion.div
          layout
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, idx) => (
              <motion.button
                key={item.id}
                layout
                type="button"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, ease: LUXURY_EASE }}
                onClick={() => openLightbox(idx)}
                className={`group relative overflow-hidden rounded-sm border border-[#c9a45c]/18 bg-[#121110] text-left focus-visible:outline-offset-4 ${
                  item.span === "wide" ? "lg:col-span-2" : ""
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden ${
                    item.span === "wide" ? "aspect-[16/9] lg:aspect-[21/10]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    loading="lazy"
                    sizes={
                      item.span === "wide"
                        ? "(max-width: 1024px) 100vw, 66vw"
                        : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    }
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/15 to-transparent opacity-75 transition-opacity duration-500 group-hover:opacity-95"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                    <div>
                      <span className="text-[10px] font-medium tracking-[0.24em] text-[#c9a45c] uppercase">
                        {item.category}
                      </span>
                      <p className="mt-1 font-display text-xl text-[#f5efe4] sm:text-2xl">
                        {item.title}
                      </p>
                    </div>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#c9a45c]/45 bg-[#080808]/70 text-[#e6cb91] opacity-0 transition-all duration-300 group-hover:opacity-100">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Native Accessible Lightbox <dialog> */}
      <dialog
        ref={dialogRef}
        aria-label={currentItem ? `Gallery view: ${currentItem.title}` : "Gallery lightbox"}
        onClose={() => setActiveIndex(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeLightbox();
        }}
        className="w-[min(95vw,960px)] overflow-hidden rounded-sm border border-[#c9a45c]/35 !bg-[#0a0a09] shadow-2xl"
      >
        {currentItem && (
          <div className="relative flex flex-col">
            <div className="relative aspect-[16/10] w-full bg-[#080808]">
              <Image
                src={currentItem.image}
                alt={currentItem.alt}
                fill
                sizes="(max-width: 1024px) 95vw, 960px"
                className="object-contain"
              />

              <button
                type="button"
                onClick={closeLightbox}
                autoFocus
                aria-label="Close gallery view"
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#c9a45c]/45 bg-[#080808]/80 text-[#e6cb91] transition-colors hover:bg-[#c9a45c]/20"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photograph"
                    className="absolute top-1/2 left-4 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#c9a45c]/35 bg-[#080808]/75 text-[#e6cb91] transition-colors hover:bg-[#c9a45c]/20"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photograph"
                    className="absolute top-1/2 right-4 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#c9a45c]/35 bg-[#080808]/75 text-[#e6cb91] transition-colors hover:bg-[#c9a45c]/20"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#c9a45c]/18 px-6 py-4">
              <div>
                <p className="text-[10px] font-medium tracking-[0.26em] text-[#c9a45c] uppercase">
                  {currentItem.category}
                </p>
                <p className="font-display text-2xl text-[#f5efe4]">{currentItem.title}</p>
              </div>
              <span className="text-xs tracking-[0.18em] text-[#8b8275]">
                {(activeIndex ?? 0) + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
