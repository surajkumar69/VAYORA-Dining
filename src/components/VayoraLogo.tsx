import Image from "next/image";

interface VayoraLogoProps {
  variant?: "navbar" | "footer" | "crest" | "card";
  tone?: "dark" | "light";
  className?: string;
  priority?: boolean;
}

/**
 * Displays the authentic uploaded VAYORA DINING logo (`vayora-logo-transparent.png`,
 * 808x628, natural ratio 1.29:1) using `object-contain` with zero cropping,
 * distortion, or corner artifacts.
 *
 * - On dark obsidian backgrounds (`tone="dark"`), the transparent gold artwork
 *   sits cleanly and directly on the surface.
 * - On light ivory backgrounds (`tone="light"`), it sits inside a refined
 *   Deep Obsidian pill seal so every gold highlight stays crisp and luminous.
 */
export function VayoraLogo({
  variant = "navbar",
  tone = "dark",
  className = "",
  priority = false,
}: VayoraLogoProps) {
  const isLight = tone === "light";

  if (variant === "crest") {
    return (
      <div
        className={`relative inline-flex shrink-0 items-center justify-center ${
          isLight
            ? "rounded-xl border border-[#c9a96e]/45 bg-[#171411] px-5 py-3 shadow-[0_14px_34px_rgba(23,20,17,0.18)]"
            : ""
        } ${className}`}
      >
        <Image
          src="/images/vayora-logo-transparent.png"
          alt="VAYORA DINING Official Logo"
          width={808}
          height={628}
          priority={priority}
          fetchPriority={priority ? "high" : undefined}
          className="h-24 w-auto object-contain select-none sm:h-28 lg:h-32"
        />
      </div>
    );
  }

  if (variant === "footer") {
    return (
      <div className={`inline-flex shrink-0 items-center ${className}`}>
        <Image
          src="/images/vayora-logo-transparent.png"
          alt="VAYORA DINING Official Logo"
          width={808}
          height={628}
          className="h-24 w-auto object-contain select-none sm:h-28"
        />
      </div>
    );
  }

  if (variant === "card") {
    return (
      <div
        className={`inline-flex shrink-0 items-center justify-center ${
          isLight
            ? "rounded-lg border border-[#c9a96e]/45 bg-[#171411] px-3.5 py-2 shadow-[0_8px_22px_rgba(23,20,17,0.14)]"
            : ""
        } ${className}`}
      >
        <Image
          src="/images/vayora-logo-transparent.png"
          alt="VAYORA DINING Official Logo"
          width={808}
          height={628}
          className="h-14 w-auto object-contain select-none sm:h-16"
        />
      </div>
    );
  }

  // Default: "navbar" — generous, razor-sharp, uncropped, clearly recognizable
  return (
    <div
      className={`inline-flex shrink-0 items-center ${
        isLight
          ? "rounded-lg border border-[#c9a96e]/45 bg-[#171411] px-3 py-1.5"
          : ""
      } ${className}`}
    >
      <Image
        src="/images/vayora-logo-transparent.png"
        alt="VAYORA DINING"
        width={808}
        height={628}
        priority={priority}
        fetchPriority={priority ? "high" : undefined}
        className="h-11 w-auto object-contain select-none sm:h-[52px] lg:h-[56px]"
      />
    </div>
  );
}
