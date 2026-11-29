import React, { useId } from "react";

interface BrandLogoProps {
  variant?: "horizontal" | "stacked";
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * Medical Concierge NY (MC CONCIERGE) official brand mark:
 * Deep forest rounded-square badge with metallic gold border and
 * interlocking serif MC monogram, paired with the stacked wordmark.
 */
export function BrandLogo({
  variant = "horizontal",
  size = "md",
  className = "",
}: BrandLogoProps) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, "");
  const badgeBgId = `mcBadgeBg-${uid}`;
  const goldStrokeId = `mcGoldStroke-${uid}`;
  const goldFillId = `mcGoldFill-${uid}`;

  const badgeDims =
    size === "sm"
      ? "h-9 w-9"
      : size === "lg"
        ? "h-14 w-14"
        : "h-10 w-10";

  const wordmarkTitle =
    size === "sm"
      ? "text-[10px] leading-[1.08]"
      : size === "lg"
        ? "text-[15px] leading-[1.08]"
        : "text-[11px] leading-[1.08]";

  const wordmarkSub =
    size === "sm"
      ? "text-[6.5px] tracking-[0.2em]"
      : size === "lg"
        ? "text-[8px] tracking-[0.24em]"
        : "text-[7px] tracking-[0.22em]";

  return (
    <div
      className={`inline-flex items-center gap-2.5 select-none ${
        variant === "stacked" ? "gap-3" : ""
      } ${className}`}
      aria-label="MC Concierge — Medical Concierge New York"
    >
      {/* MC Gold-Bordered Monogram Badge */}
      <svg
        viewBox="0 0 120 120"
        className={`${badgeDims} shrink-0 drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={badgeBgId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#142C27" />
            <stop offset="65%" stopColor="#0D221D" />
            <stop offset="100%" stopColor="#071511" />
          </linearGradient>
          <linearGradient id={goldStrokeId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FADD9C" />
            <stop offset="45%" stopColor="#E8D3A6" />
            <stop offset="75%" stopColor="#CDAF4E" />
            <stop offset="100%" stopColor="#B08B3F" />
          </linearGradient>
          <linearGradient id={goldFillId} x1="0%" y1="15%" x2="100%" y2="85%">
            <stop offset="0%" stopColor="#F5DA8D" />
            <stop offset="48%" stopColor="#D4B153" />
            <stop offset="100%" stopColor="#B8903B" />
          </linearGradient>
        </defs>
        <rect
          x="2"
          y="2"
          width="116"
          height="116"
          rx="22"
          fill={`url(#${badgeBgId})`}
          stroke={`url(#${goldStrokeId})`}
          strokeWidth="2.5"
        />
        {/* Interlocking MC Monogram */}
        <path
          d="M15 33 H25.5 L42.5 72 C53 49 69 32 90 32 C98 32 104 34.5 109 38 V49 H107 C103 40 96 36 88 36 C71 36 55 52 44.5 76 L41 79 L23.5 39.5 V85 H30 V88 H14 V85 H19.5 V36 H15 Z"
          fill={`url(#${goldFillId})`}
        />
        <path
          d="M76 44.5 C67 51.5 63.5 61 65 71 C66.8 81.5 75.5 88.5 87.5 88.5 C96.5 88.5 104 84 109 76.5 L110.5 77.5 C106 87 96.5 91.5 86 91.5 C71 91.5 59.5 81 59.5 67.5 C59.5 55.5 66 47 75.5 43.5 Z"
          fill={`url(#${goldFillId})`}
        />
      </svg>

      {/* Wordmark */}
      <div className="flex flex-col">
        <span
          className={`font-serif-display uppercase tracking-[0.08em] text-[#E8D3A6] ${wordmarkTitle}`}
        >
          Medical
          <br />
          Concierge
        </span>
        <div className="mt-1 flex items-center gap-1.5">
          <span className="h-px w-3 bg-[#E8D3A6]/55" />
          <span
            className={`uppercase text-[#DDD7CA]/85 font-medium ${wordmarkSub}`}
          >
            New York
          </span>
          <span className="h-px w-3 bg-[#E8D3A6]/55" />
        </div>
        <span className="sr-only">MC CONCIERGE</span>
      </div>
    </div>
  );
}
