import React from "react";
import { BrandLogo } from "./BrandLogo";
import { Button } from "./Button";

/**
 * Full-bleed panoramic luxury clinic lobby hero:
 * Left side features a twilight NYC skyline window backdrop with dark gradient scrim
 * for crisp serif headline legibility; right side displays the warm architectural
 * stone reception wall with backlit "MC MEDICAL CONCIERGE NEW YORK" brand emblem.
 */
export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#0E1920] pt-16 pb-28 sm:pt-20 sm:pb-32 lg:pt-24 lg:pb-36"
    >
      {/* Split Architectural Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-1 lg:grid-cols-12"
      >
        {/* Left: Twilight Manhattan Skyline through Floor-to-Ceiling Glass */}
        <div className="relative lg:col-span-7 overflow-hidden bg-gradient-to-b from-[#1A2D46] via-[#263C5A] to-[#1D2430]">
          {/* Warm sunset glow near horizon */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 32% 72%, rgba(214, 155, 118, 0.34), transparent 58%), linear-gradient(180deg, rgba(16, 30, 48, 0.72) 0%, rgba(35, 55, 82, 0.45) 55%, rgba(16, 22, 26, 0.92) 100%)",
            }}
          />

          {/* Manhattan Skyline Silhouette + Window Mullions */}
          <svg
            viewBox="0 0 900 520"
            preserveAspectRatio="xMidYMax slice"
            className="absolute inset-0 h-full w-full opacity-65"
          >
            {/* Distant skyline silhouettes */}
            <g fill="#0D151E">
              <rect x="0" y="340" width="55" height="180" />
              <rect x="62" y="295" width="48" height="225" />
              <rect x="118" y="320" width="60" height="200" />
              {/* Empire State Inspired Spire */}
              <rect x="215" y="195" width="52" height="325" />
              <rect x="226" y="155" width="30" height="40" />
              <rect x="236" y="110" width="10" height="45" />
              <line
                x1="241"
                y1="62"
                x2="241"
                y2="110"
                stroke="#E6CFA7"
                strokeWidth="2.5"
                opacity="0.7"
              />
              <rect x="285" y="275" width="68" height="245" />
              <rect x="362" y="310" width="46" height="210" />
              <rect x="420" y="250" width="70" height="270" />
              <rect x="502" y="290" width="58" height="230" />
              <rect x="572" y="235" width="66" height="285" />
              <rect x="650" y="305" width="75" height="215" />
              <rect x="738" y="265" width="84" height="255" />
            </g>
            {/* Warm building light flecks */}
            <g fill="#E6CFA7" opacity="0.45">
              <rect x="225" y="212" width="4" height="6" />
              <rect x="238" y="224" width="4" height="6" />
              <rect x="250" y="212" width="4" height="6" />
              <rect x="232" y="250" width="4" height="6" />
              <rect x="246" y="268" width="4" height="6" />
              <rect x="300" y="305" width="5" height="4" />
              <rect x="315" y="325" width="5" height="4" />
              <rect x="435" y="280" width="5" height="4" />
              <rect x="455" y="295" width="5" height="4" />
              <rect x="590" y="265" width="5" height="5" />
              <rect x="610" y="285" width="5" height="5" />
              <rect x="755" y="295" width="5" height="5" />
            </g>
            {/* Black-framed floor-to-ceiling window mullions */}
            <g stroke="#080D11" strokeWidth="10" opacity="0.88">
              <line x1="160" y1="0" x2="160" y2="520" />
              <line x1="485" y1="0" x2="485" y2="520" />
              <line x1="810" y1="0" x2="810" y2="520" />
              <line x1="0" y1="30" x2="900" y2="30" strokeWidth="14" />
            </g>
          </svg>
        </div>

        {/* Right: Warm Walnut Panelling + Illuminated Travertine Reception Wall Sign */}
        <div className="hidden lg:flex lg:col-span-5 relative items-center justify-center bg-gradient-to-br from-[#2B1F17] via-[#1E1510] to-[#120D0A] overflow-hidden">
          {/* Warm architectural walnut slats on left edge */}
          <div
            className="absolute inset-y-0 left-0 w-24 opacity-85"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, #1E130D 0px, #1E130D 10px, #3A261A 10px, #3A261A 14px)",
            }}
          />
          {/* Illuminated Limestone Feature Wall */}
          <div className="relative ml-16 mr-6 flex h-[78%] w-full items-center justify-center rounded-sm bg-gradient-to-br from-[#D4CBC0] via-[#C3B8AC] to-[#A69A8D] px-8 shadow-[inset_0_0_55px_rgba(34,22,14,0.45),0_20px_50px_rgba(0,0,0,0.6)]">
            <div className="scale-125 xl:scale-[1.38] drop-shadow-[0_12px_22px_rgba(0,0,0,0.45)]">
              <BrandLogo size="lg" />
            </div>
            {/* Reception desk silhouette at bottom */}
            <div className="absolute inset-x-0 -bottom-6 h-16 bg-gradient-to-b from-[#332015] to-[#1A100B] border-t border-[#E6CFA7]/20" />
          </div>
        </div>
      </div>

      {/* Left-Side Legibility Scrim + Bottom Fade into Canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0C171B]/90 via-[#0E1B20]/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#12231D] via-[#12231D]/70 to-transparent"
      />

      {/* Foreground Content */}
      <div className="relative mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-[560px]">
          <h1 className="font-serif-display text-[40px] leading-[1.08] tracking-[-0.015em] text-[#F4F2ED] sm:text-[50px] lg:text-[54px]">
            Healthcare That
            <br />
            Works Around <em className="italic font-normal">You</em>
          </h1>

          <p className="mt-4 text-[15px] leading-[1.55] text-[#F4F2ED]/95 sm:text-[16px]">
            Premium concierge medicine designed around your life - not your
            schedule.
          </p>

          <p className="mt-3.5 text-[13.5px] leading-[1.65] text-[#DDD7CA]/90 sm:text-[14px] max-w-[490px]">
            Experience direct provider access, home and office visits,
            telehealth, and proactive, relationship-driven care that delivers
            exceptional healthcare whenever and wherever you need it.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button variant="dark" size="md" href="#goals">
              What is Concierge Medicine?
            </Button>
            <Button variant="champagne" size="md" href="#memberships">
              Explore Memberships
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
