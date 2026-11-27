"use client";

import React, { useState } from "react";
import { MapPin, Home, Video, Building } from "lucide-react";
import { SERVICE_REGIONS } from "@/lib/site-data";
import { Button } from "./Button";

interface CareRegionsProps {
  onOpenCallbackModal: (context?: string) => void;
}

/**
 * Care Delivery & Service Regions Section ("Care Designed Around Your Lifestyle" /
 * "Healthcare that comes to you") matching "Branding Dark.pdf" & "Home • Mobile.pdf".
 */
export function CareRegions({ onOpenCallbackModal }: CareRegionsProps) {
  const [selectedId, setSelectedId] = useState<"ny" | "nj" | "fl">("ny");
  const activeRegion =
    SERVICE_REGIONS.find((r) => r.id === selectedId) ?? SERVICE_REGIONS[0];

  return (
    <section id="regions" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-[720px] text-center">
          <p className="text-[11.5px] font-medium uppercase tracking-[0.2em] text-[#E8D3A6]">
            Care Designed Around Your Lifestyle
          </p>
          <h2 className="mt-2 font-serif-display text-[32px] leading-[1.15] text-[#F4F2ED] sm:text-[42px]">
            Healthcare that comes to you
          </h2>
          <p className="mt-4 text-[14.5px] leading-[1.65] text-[#DDD7CA]/90">
            Medical Concierge NY delivers personalized concierge healthcare
            across{" "}
            <button
              type="button"
              onClick={() => setSelectedId("ny")}
              className={`underline underline-offset-4 transition-colors cursor-pointer ${
                selectedId === "ny"
                  ? "text-[#E8D3A6] font-medium"
                  : "text-[#F4F2ED] hover:text-[#E8D3A6]"
              }`}
            >
              New York
            </button>
            ,{" "}
            <button
              type="button"
              onClick={() => setSelectedId("nj")}
              className={`underline underline-offset-4 transition-colors cursor-pointer ${
                selectedId === "nj"
                  ? "text-[#E8D3A6] font-medium"
                  : "text-[#F4F2ED] hover:text-[#E8D3A6]"
              }`}
            >
              New Jersey
            </button>
            , and{" "}
            <button
              type="button"
              onClick={() => setSelectedId("fl")}
              className={`underline underline-offset-4 transition-colors cursor-pointer ${
                selectedId === "fl"
                  ? "text-[#E8D3A6] font-medium"
                  : "text-[#F4F2ED] hover:text-[#E8D3A6]"
              }`}
            >
              Florida
            </button>{" "}
            through home visits where appropriate, secure telehealth
            consultations, and coordinated care. Wherever you call home within
            our service regions, exceptional healthcare is never far away.
          </p>
          <div className="mt-7">
            <Button
              variant="outline-light"
              size="md"
              onClick={() =>
                onOpenCallbackModal(
                  `Care Delivery in ${activeRegion.name}`
                )
              }
            >
              Learn more
            </Button>
          </div>
        </div>

        {/* Wide Interactive Service Regions Panel */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-[#F4F2ED]/16 bg-gradient-to-br from-[#1C352F]/90 via-[#102621]/95 to-[#0A1B17] p-6 sm:p-10 shadow-[0_28px_65px_rgba(0,0,0,0.35)]">
          {/* Region Selector Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F4F2ED]/12 pb-6">
            <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Service Regions">
              {SERVICE_REGIONS.map((region) => {
                const active = region.id === selectedId;
                return (
                  <button
                    key={region.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedId(region.id)}
                    className={`rounded-full px-5 py-2 text-[13px] font-medium transition-all cursor-pointer ${
                      active
                        ? "bg-gold-metallic text-[#11241F]"
                        : "border border-[#F4F2ED]/25 text-[#F4F2ED]/85 hover:border-[#E8D3A6]/60"
                    }`}
                  >
                    {region.name} ({region.abbr})
                  </button>
                );
              })}
            </div>
            <span className="text-[12px] text-[#E8D3A6]">
              {activeRegion.responseTime}
            </span>
          </div>

          {/* Active Region Grid */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#E8D3A6]">
                <MapPin className="h-3.5 w-3.5" />
                Active Service Region
              </div>
              <h3 className="mt-2 font-serif-display text-2xl sm:text-3xl text-[#F4F2ED]">
                {activeRegion.headline}
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.65] text-[#DDD7CA]/90 max-w-xl">
                {activeRegion.coverage}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {activeRegion.modalities.map((mod, idx) => (
                  <div
                    key={mod}
                    className="flex items-center gap-2.5 rounded-xl border border-[#F4F2ED]/12 bg-[#0D221D]/75 px-3.5 py-3 text-[13px] text-[#F4F2ED]"
                  >
                    {idx === 0 ? (
                      <Home className="h-4 w-4 shrink-0 text-[#E8D3A6]" />
                    ) : idx === 1 ? (
                      <Building className="h-4 w-4 shrink-0 text-[#E8D3A6]" />
                    ) : (
                      <Video className="h-4 w-4 shrink-0 text-[#E8D3A6]" />
                    )}
                    <span>{mod}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* East Coast Corridor Visual Map */}
            <div className="lg:col-span-5">
              <div className="relative rounded-xl border border-[#E8D3A6]/20 bg-[#0A1B17]/80 p-6">
                <div className="text-[11px] uppercase tracking-[0.18em] text-[#DDD7CA]/70 mb-4">
                  MCNY East Coast Care Corridor
                </div>
                <div className="space-y-3">
                  {SERVICE_REGIONS.map((region) => {
                    const isSelected = region.id === selectedId;
                    return (
                      <button
                        key={region.id}
                        type="button"
                        onClick={() => setSelectedId(region.id)}
                        className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left transition-all cursor-pointer ${
                          isSelected
                            ? "bg-[#1C352F] border border-[#E8D3A6]/50"
                            : "bg-[#122621]/60 border border-[#F4F2ED]/8 hover:border-[#F4F2ED]/25"
                        }`}
                      >
                        <div>
                          <div className="text-sm font-semibold text-[#F4F2ED]">
                            {region.name}
                          </div>
                          <div className="text-[11.5px] text-[#DDD7CA]/75">
                            {region.headline}
                          </div>
                        </div>
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${
                            isSelected
                              ? "bg-[#E8D3A6] text-[#11241F]"
                              : "bg-[#0D221D] text-[#E8D3A6] border border-[#E8D3A6]/30"
                          }`}
                        >
                          {region.abbr}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
