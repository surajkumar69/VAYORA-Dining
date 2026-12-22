import Image from "next/image";

interface VayoraLogoProps {
  size?: "sm" | "md" | "lg" | "hero";
  className?: string;
  priority?: boolean;
}

const SIZE_MAP = {
  sm: { width: 88, height: 58, container: "w-[88px] h-[58px]" },
  md: { width: 124, height: 82, container: "w-[124px] h-[82px]" },
  lg: { width: 184, height: 122, container: "w-[184px] h-[122px]" },
  hero: { width: 290, height: 192, container: "w-[220px] sm:w-[265px] lg:w-[295px] aspect-[3/2]" },
};

export function VayoraLogo({ size = "md", className = "", priority = false }: VayoraLogoProps) {
  const dims = SIZE_MAP[size];

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden ${dims.container} ${className}`}
    >
      <Image
        src="/images/vayora-logo.png"
        alt="VAYORA DINING Official Logo"
        width={dims.width}
        height={dims.height}
        priority={priority}
        fetchPriority={priority ? "high" : undefined}
        className="vayora-logo-blend h-full w-full object-contain select-none"
      />
    </span>
  );
}
