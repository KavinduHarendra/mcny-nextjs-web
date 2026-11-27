import React from "react";
import { Award, Shield, Stethoscope } from "lucide-react";
import { TRUST_STATS } from "@/lib/site-data";
import { Button } from "./Button";

interface TrustStatsProps {
  onOpenCallbackModal: (context?: string) => void;
}

/**
 * Trust & Experience Section ("Experience you can trust")
 * Matching "Branding Dark.pdf" & "Home • Mobile.pdf".
 */
export function TrustStats({ onOpenCallbackModal }: TrustStatsProps) {
  return (
    <section id="trust" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Visual Panel */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#F4F2ED]/14 bg-[#C4C8C5]/12 p-6 sm:p-8 aspect-[4/3] lg:aspect-square flex flex-col justify-between shadow-[0_24px_55px_rgba(0,0,0,0.3)]">
              {/* Background decorative architectural lines */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 30% 25%, rgba(232,211,166,0.35), transparent 60%)",
                }}
              />

              <div className="relative flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#E8D3A6]/35 bg-[#0D221D]/85 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#E8D3A6]">
                  <Shield className="h-3.5 w-3.5" />
                  Clinical Excellence
                </span>
                <span className="text-xs text-[#DDD7CA]/70">Est. NY • NJ • FL</span>
              </div>

              <div className="relative my-auto py-6 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E8D3A6]/35 bg-[#0D221D]/90 shadow-lg">
                  <Stethoscope className="h-8 w-8 text-[#E8D3A6]" />
                </div>
                <p className="mt-5 font-serif-display text-2xl sm:text-3xl text-[#F4F2ED]">
                  27+ Years of Combined Clinical Practice
                </p>
                <p className="mt-2 mx-auto max-w-xs text-[13px] leading-relaxed text-[#DDD7CA]/80">
                  Dedicated physicians and physician assistants delivering
                  unhurried, proactive care tailored to every member.
                </p>
              </div>

              <div className="relative flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#F4F2ED]/12 bg-[#0D221D]/80 px-4 py-3 text-[12px] text-[#DDD7CA]/90">
                <span className="inline-flex items-center gap-1.5">
                  <Award className="h-4 w-4 text-[#E8D3A6]" />
                  Board-Certified Clinical Leadership
                </span>
                <span className="text-[#E8D3A6] font-medium">
                  PA Adam Tilson &amp; Team
                </span>
              </div>
            </div>
          </div>

          {/* Right Metrics & Narrative Column */}
          <div className="lg:col-span-6">
            <h2 className="font-serif-display text-[32px] leading-[1.15] text-[#F4F2ED] sm:text-[40px]">
              Experience you can trust
            </h2>
            <p className="mt-4 text-[14.5px] leading-[1.65] text-[#DDD7CA]/90">
              Our approach combines experienced healthcare providers,
              personalized relationships, and proactive care to deliver a
              healthcare experience designed around the individual. We&apos;re
              proud of the trust our members place in us, and we&apos;re
              committed to providing exceptional care at every stage of their
              health journey.
            </p>

            {/* 2x2 Metric Grid */}
            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              {TRUST_STATS.map((stat) => (
                <div
                  key={stat.value}
                  className="border-t border-[#F4F2ED]/12 pt-4"
                >
                  <div className="text-[22px] font-semibold tracking-tight text-[#F4F2ED] sm:text-[24px]">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-[12.5px] leading-snug text-[#DDD7CA]/80">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button
                variant="outline-light"
                size="md"
                onClick={() => onOpenCallbackModal("About Medical Concierge NY")}
              >
                About us
              </Button>
              <Button
                variant="outline-light"
                size="md"
                onClick={() => onOpenCallbackModal("Meet the MCNY Clinical Team")}
              >
                Meet our team
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
