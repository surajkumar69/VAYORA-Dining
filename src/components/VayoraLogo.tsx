import Image from "next/image";

interface VayoraLogoProps {
  variant?: "navbar" | "footer" | "crest";
  showWordmark?: boolean;
  tone?: "dark" | "light";
  className?: string;
  priority?: boolean;
}

/**
 * Renders the official uploaded VAYORA DINING logo.
 * On dark obsidian surfaces it blends seamlessly; on light ivory surfaces
 * it sits framed inside an embossed espresso-and-gold medallion crest.
 */
export function VayoraLogo({
  variant = "navbar",
  showWordmark = true,
  tone = "dark",
  className = "",
  priority = false,
}: VayoraLogoProps) {
  if (variant === "crest") {
    return (
      <span
        className={`inline-flex items-center justify-center overflow-hidden rounded-full border border-[#d4b572]/55 bg-[#12100e] p-2 shadow-[0_14px_38px_rgba(0,0,0,0.45)] ${className}`}
      >
        <Image
          src="/images/vayora-logo.png"
          alt="VAYORA DINING Official Logo"
          width={220}
          height={146}
          priority={priority}
          fetchPriority={priority ? "high" : undefined}
          className="h-24 w-36 rounded-full object-cover object-center sm:h-28 sm:w-44"
        />
      </span>
    );
  }

  const isFooter = variant === "footer";
  const isDark = tone === "dark";

  return (
    <span className={`inline-flex shrink-0 items-center gap-3 ${className}`}>
      <span
        className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#d4b572]/55 bg-[#12100e] shadow-[0_4px_18px_rgba(0,0,0,0.28)] ${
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
            className={`font-display font-semibold tracking-[0.22em] uppercase ${
              isDark ? "text-[#faf4e8]" : "text-[#231d17]"
            } ${isFooter ? "text-xl" : "text-[17px] sm:text-[19px]"}`}
          >
            VAYORA
          </span>
          <span
            className={`mt-1 text-[9px] font-medium tracking-[0.38em] uppercase ${
              isDark ? "text-[#dfc282]" : "text-[#9a742e]"
            }`}
          >
            DINING
          </span>
        </span>
      )}
    </span>
  );
}
