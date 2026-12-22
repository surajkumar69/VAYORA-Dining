import Image from "next/image";

interface VayoraLogoProps {
  variant?: "navbar" | "footer" | "crest";
  showWordmark?: boolean;
  className?: string;
  priority?: boolean;
}

/**
 * Renders the official uploaded VAYORA DINING logo framed as a refined
 * obsidian-and-champagne-gold crest seal so it integrates seamlessly onto
 * light ivory, cream, and beige luxury surfaces.
 */
export function VayoraLogo({
  variant = "navbar",
  showWordmark = true,
  className = "",
  priority = false,
}: VayoraLogoProps) {
  if (variant === "crest") {
    return (
      <span
        className={`vayora-crest inline-flex items-center justify-center overflow-hidden rounded-full border border-[#d4b572]/60 p-2 ${className}`}
      >
        <Image
          src="/images/vayora-logo.png"
          alt="VAYORA DINING Official Logo"
          width={210}
          height={140}
          priority={priority}
          fetchPriority={priority ? "high" : undefined}
          className="h-24 w-36 rounded-full object-cover object-center sm:h-28 sm:w-44"
        />
      </span>
    );
  }

  const isFooter = variant === "footer";

  return (
    <span className={`inline-flex shrink-0 items-center gap-3 ${className}`}>
      <span
        className={`vayora-crest relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#d4b572]/55 ${
          isFooter ? "h-14 w-14" : "h-11 w-11 sm:h-12 sm:w-12"
        }`}
      >
        <Image
          src="/images/vayora-logo.png"
          alt="VAYORA DINING Emblem"
          width={112}
          height={112}
          priority={priority}
          className="h-full w-full scale-[1.28] object-cover object-center"
        />
      </span>
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display font-semibold tracking-[0.22em] text-[#231d17] uppercase ${
              isFooter ? "text-xl" : "text-[17px] sm:text-[19px]"
            }`}
          >
            VAYORA
          </span>
          <span className="mt-1 text-[9px] font-medium tracking-[0.38em] text-[#9a742e] uppercase">
            DINING
          </span>
        </span>
      )}
    </span>
  );
}
