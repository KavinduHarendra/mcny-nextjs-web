"use client";

import React, { useState } from "react";
import { SERVICE_REGIONS } from "@/lib/site-data";
import { Button } from "./Button";

interface ServiceMapSectionProps {
  onOpenCallbackModal: (context?: string) => void;
}

/**
 * 2-column split Care Delivery & Service Map section:
 * Left: "Healthcare that comes to you" copy & Learn More outline pill.
 * Right: Minimalist monochrome grey US silhouette map highlighting NY, NJ, and FL
 * with interactive location pins.
 */
export function ServiceMapSection({
  onOpenCallbackModal,
}: ServiceMapSectionProps) {
  const [activeRegionId, setActiveRegionId] = useState<"ny" | "nj" | "fl">(
    "ny"
  );
  const activeRegion =
    SERVICE_REGIONS.find((r) => r.id === activeRegionId) ?? SERVICE_REGIONS[0];

  return (
    <section id="regions" className="relative py-12 sm:py-20">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <h2 className="font-serif-display text-[30px] leading-[1.15] text-[#F4F2ED] sm:text-[38px]">
              Healthcare that comes to you
            </h2>
            <p className="mt-4 text-[13.5px] leading-[1.65] text-[#DDD7CA]/90">
              Medical Concierge NY delivers personalized concierge healthcare
              across{" "}
              <button
                type="button"
                onClick={() => setActiveRegionId("ny")}
                className={`underline underline-offset-4 cursor-pointer transition-colors ${
                  activeRegionId === "ny"
                    ? "text-[#E6CFA7] font-medium"
                    : "text-[#F4F2ED] hover:text-[#E6CFA7]"
                }`}
              >
                New York
              </button>
              ,{" "}
              <button
                type="button"
                onClick={() => setActiveRegionId("nj")}
                className={`underline underline-offset-4 cursor-pointer transition-colors ${
                  activeRegionId === "nj"
                    ? "text-[#E6CFA7] font-medium"
                    : "text-[#F4F2ED] hover:text-[#E6CFA7]"
                }`}
              >
                New Jersey
              </button>
              , and{" "}
              <button
                type="button"
                onClick={() => setActiveRegionId("fl")}
                className={`underline underline-offset-4 cursor-pointer transition-colors ${
                  activeRegionId === "fl"
                    ? "text-[#E6CFA7] font-medium"
                    : "text-[#F4F2ED] hover:text-[#E6CFA7]"
                }`}
              >
                Florida
              </button>{" "}
              through home visits where appropriate, secure telehealth
              consultations, and coordinated care. Wherever you call home within
              our service regions, exceptional healthcare is never far away.
            </p>

            {/* Subtle Active Region Detail Line */}
            <div className="mt-4 rounded-xl border border-[#F4F2ED]/12 bg-[#1A332C]/65 px-4 py-3">
              <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#E6CFA7]">
                {activeRegion.name} ({activeRegion.abbr}) — {activeRegion.headline}
              </div>
              <p className="mt-1 text-[12px] leading-relaxed text-[#DDD7CA]/85">
                {activeRegion.coverage}
              </p>
            </div>

            <div className="mt-6">
              <Button
                variant="outline-light"
                size="sm"
                onClick={() =>
                  onOpenCallbackModal(`Locations & Care in ${activeRegion.name}`)
                }
              >
                Learn More
              </Button>
            </div>
          </div>

          {/* Right Column: Monochrome Grey Silhouette Map of United States with NY, NJ, FL Pins */}
          <div className="lg:col-span-7">
            <div className="relative mx-auto max-w-[600px]">
              <svg
                viewBox="0 0 620 385"
                className="w-full h-auto drop-shadow-[0_14px_30px_rgba(0,0,0,0.3)]"
                role="img"
                aria-label="United States service region map highlighting New York, New Jersey, and Florida"
              >
                {/* Clean Simplified Monochrome Continental US Silhouette */}
                <path
                  d="M48,58 L108,48 L178,56 L248,60 L306,62 L352,70 L394,95 L420,98 L442,88 L465,104 L512,92 L538,68 L560,72 L568,94 L554,116 L538,130 L535,148 L526,164 L512,188 L502,214 L484,238 L472,262 L494,296 L504,334 L494,352 L482,340 L472,308 L458,288 L430,282 L404,292 L374,290 L345,296 L325,326 L305,342 L288,320 L264,298 L242,296 L216,304 L182,276 L138,274 L108,262 L84,238 L64,196 L52,146 L42,96 Z"
                  fill="#9BA2A3"
                  fillOpacity="0.88"
                  stroke="#12231D"
                  strokeWidth="1.5"
                />
                {/* Subtle Internal State Grid Lines */}
                <g
                  stroke="#12231D"
                  strokeWidth="0.9"
                  strokeOpacity="0.32"
                  fill="none"
                >
                  <path d="M108,48 L96,248" />
                  <path d="M168,55 L156,274" />
                  <path d="M235,58 L228,300" />
                  <path d="M300,62 L298,322" />
                  <path d="M360,74 L356,294" />
                  <path d="M425,95 L418,285" />
                  <path d="M480,104 L472,262" />
                  <path d="M52,126 L538,128" />
                  <path d="M62,190 L512,188" />
                  <path d="M108,242 L482,240" />
                </g>

                {/* Highlighted NY / NJ / FL Region Fills */}
                <path
                  d="M498,104 L536,102 L536,134 L496,136 Z"
                  fill={
                    activeRegionId === "ny" ? "#E6CFA7" : "#D5DFDE"
                  }
                  fillOpacity={activeRegionId === "ny" ? "0.9" : "0.6"}
                  className="transition-colors duration-200 cursor-pointer"
                  onClick={() => setActiveRegionId("ny")}
                />
                <path
                  d="M518,136 L533,136 L530,162 L516,158 Z"
                  fill={
                    activeRegionId === "nj" ? "#E6CFA7" : "#D5DFDE"
                  }
                  fillOpacity={activeRegionId === "nj" ? "0.95" : "0.6"}
                  className="transition-colors duration-200 cursor-pointer"
                  onClick={() => setActiveRegionId("nj")}
                />
                <path
                  d="M456,282 L478,280 L501,326 L493,350 L482,338 L470,302 Z"
                  fill={
                    activeRegionId === "fl" ? "#E6CFA7" : "#D5DFDE"
                  }
                  fillOpacity={activeRegionId === "fl" ? "0.92" : "0.6"}
                  className="transition-colors duration-200 cursor-pointer"
                  onClick={() => setActiveRegionId("fl")}
                />

                {/* Interactive Service Pins */}
                {SERVICE_REGIONS.map((region) => {
                  const isActive = region.id === activeRegionId;
                  return (
                    <g
                      key={region.id}
                      transform={`translate(${region.pinX}, ${region.pinY})`}
                      onClick={() => setActiveRegionId(region.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveRegionId(region.id);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${region.name} service region`}
                      className="cursor-pointer focus:outline-none"
                    >
                      {isActive && (
                        <circle
                          r="13"
                          fill="#E6CFA7"
                          fillOpacity="0.28"
                          className="animate-ping"
                          style={{
                            transformBox: "fill-box",
                            transformOrigin: "center",
                          }}
                        />
                      )}
                      <circle
                        r={isActive ? 7.5 : 5.5}
                        fill={isActive ? "#DEB45E" : "#F4F2ED"}
                        stroke="#12231D"
                        strokeWidth="2"
                      />
                      <text
                        x="13"
                        y="4"
                        fill="#F4F2ED"
                        fontSize="11"
                        fontWeight="600"
                        className="select-none"
                      >
                        {region.abbr}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
