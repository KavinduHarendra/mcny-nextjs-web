"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Check, X } from "lucide-react";
import { MEMBERSHIP_TIERS, type MembershipTier } from "@/lib/site-data";
import { Button } from "./Button";

interface MembershipCardsProps {
  onOpenCallbackModal: (context?: string) => void;
}

/**
 * Membership Tiers Section matching "Branding Dark.pdf" & "Home • Mobile.pdf":
 * Three tiered blocks on left + telehealth consultation portrait on right.
 */
export function MembershipCards({
  onOpenCallbackModal,
}: MembershipCardsProps) {
  const [selectedTier, setSelectedTier] = useState<MembershipTier | null>(null);

  return (
    <section id="memberships" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-[680px] text-center">
          <h2 className="font-serif-display text-[32px] leading-[1.15] text-[#F4F2ED] sm:text-[42px]">
            Choose the Concierge Medicine Membership That Fits Your Life
          </h2>
          <p className="mt-4 text-[14.5px] leading-[1.65] text-[#DDD7CA]/90">
            Whether you&apos;re looking for ongoing personalized healthcare,
            family membership, executive health support, or a one-off telehealth
            consultation, we&apos;ll help you find the option that&apos;s right
            for you.
          </p>
        </div>

        {/* Two-column Split on Desktop, Stacked on Mobile */}
        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: 3 Stacked Membership Blocks */}
          <div className="lg:col-span-5 divide-y divide-[#F4F2ED]/12">
            {MEMBERSHIP_TIERS.map((tier, index) => (
              <div
                key={tier.id}
                className={`${index === 0 ? "pb-8" : "py-8"} ${
                  index === MEMBERSHIP_TIERS.length - 1 ? "pb-2" : ""
                }`}
              >
                <h3 className="text-[17px] font-semibold text-[#F4F2ED] sm:text-[18px]">
                  {tier.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#DDD7CA]/90">
                  {tier.description}
                </p>
                <div className="mt-4">
                  <Button
                    variant="link-light"
                    onClick={() => setSelectedTier(tier)}
                    className="text-[13px] font-medium"
                  >
                    {tier.ctaLabel}
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Portrait Telehealth Consultation Visual */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] lg:aspect-[10/9] w-full overflow-hidden rounded-2xl border border-[#F4F2ED]/14 bg-[#0D221D] shadow-[0_25px_60px_rgba(0,0,0,0.35)]">
              <Image
                src="/images/telehealth-consultation.jpg"
                alt="Member speaking with a Medical Concierge NY clinician over video consultation"
                fill
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Membership Tier Details Modal */}
      {selectedTier && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-lg rounded-2xl border border-[#E8D3A6]/35 bg-[#0D251F] p-6 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedTier(null)}
              aria-label="Close membership details"
              className="absolute right-4 top-4 rounded-full p-2 text-[#DDD7CA] hover:bg-[#F4F2ED]/10 cursor-pointer"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#E8D3A6]">
              {selectedTier.tagline}
            </span>
            <h3 className="mt-2 font-serif-display text-2xl sm:text-3xl text-[#F4F2ED]">
              {selectedTier.title}
            </h3>
            <p className="mt-2 text-xs font-medium text-[#E8D3A6]/90">
              {selectedTier.accessModel}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#DDD7CA]/90">
              {selectedTier.description}
            </p>

            <ul className="mt-5 space-y-2.5 border-t border-[#F4F2ED]/12 pt-4">
              {selectedTier.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 text-[13.5px] text-[#F4F2ED]/90"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#CDAF4E]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button
                variant="gold"
                size="md"
                onClick={() => {
                  const title = selectedTier.title;
                  setSelectedTier(null);
                  onOpenCallbackModal(`Inquire about ${title}`);
                }}
              >
                Request membership consultation
              </Button>
              <Button
                variant="outline-light"
                size="md"
                onClick={() => setSelectedTier(null)}
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
