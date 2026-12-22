"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/restaurant";
import { LUXURY_EASE } from "./MotionPrimitives";

const FILTERS = ["All", "Cuisine", "Craft", "Ambience", "Private Dining"] as const;
type GalleryFilter = (typeof FILTERS)[number];

export function GalleryGrid() {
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

  const currentItem: GalleryItem | null =
    activeIndex !== null ? visibleItems[activeIndex] ?? null : null;

  return (
    <section className="bg-[#faf6ef] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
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
                className={`min-h-[40px] rounded-sm border px-5 text-[11px] font-semibold tracking-[0.2em] uppercase transition-all ${
                  active
                    ? "border-[#b68d40] bg-[#b68d40] text-[#fffdf9]"
                    : "border-[#d8cbb7] bg-[#fffdf9] text-[#5e564c] hover:border-[#b68d40] hover:text-[#231d17]"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Light Luxury Editorial Gallery Grid */}
        <motion.div
          layout
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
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
                transition={{ duration: 0.42, ease: LUXURY_EASE }}
                onClick={() => openLightbox(idx)}
                className={`group flex flex-col overflow-hidden rounded-sm border border-[#e4d9c9] bg-[#fffdf9] p-3 text-left shadow-[0_12px_34px_rgba(35,29,23,0.06)] transition-all duration-400 hover:-translate-y-1 hover:border-[#b68d40]/65 hover:shadow-[0_22px_50px_rgba(35,29,23,0.12)] ${
                  item.span === "wide" ? "lg:col-span-2" : ""
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden rounded-sm bg-[#ebe2d5] ${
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
                  <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#fffdf9]/90 text-[#8f6b28] opacity-0 shadow-md transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-3 px-2 pt-4 pb-1">
                  <h2 className="font-display text-2xl text-[#231d17]">{item.title}</h2>
                  <span className="shrink-0 text-[10px] font-semibold tracking-[0.22em] text-[#9a742e] uppercase">
                    {item.category}
                  </span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <dialog
        ref={dialogRef}
        aria-label={currentItem ? `Gallery view: ${currentItem.title}` : "Gallery lightbox"}
        onClose={() => setActiveIndex(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeLightbox();
        }}
        className="w-[min(95vw,960px)] overflow-hidden rounded-sm border border-[#d4b572]/60 !bg-[#fffdf9] shadow-2xl"
      >
        {currentItem && (
          <div className="relative flex flex-col">
            <div className="relative aspect-[16/10] w-full bg-[#211c17]">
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
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#fffdf9]/92 text-[#231d17] shadow-md hover:bg-[#fffdf9]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    aria-label="Previous photograph"
                    className="absolute top-1/2 left-4 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#fffdf9]/90 text-[#231d17] shadow-md hover:bg-[#fffdf9]"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === null ? null : (prev + 1) % visibleItems.length
                      )
                    }
                    aria-label="Next photograph"
                    className="absolute top-1/2 right-4 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#fffdf9]/90 text-[#231d17] shadow-md hover:bg-[#fffdf9]"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#e4d9c9] bg-[#fffdf9] px-6 py-4">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.24em] text-[#9a742e] uppercase">
                  {currentItem.category}
                </p>
                <p className="font-display text-2xl text-[#231d17]">{currentItem.title}</p>
              </div>
              <span className="text-xs tracking-[0.18em] text-[#7c7368]">
                {(activeIndex ?? 0) + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
