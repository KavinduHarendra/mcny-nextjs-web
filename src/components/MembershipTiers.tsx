"use client";

import React, { useState } from "react";
import { Check, X } from "lucide-react";
import { MEMBERSHIP_TIERS, type MembershipTier } from "@/lib/site-data";
import { Button } from "./Button";

interface MembershipTiersProps {
  onOpenCallbackModal: (context?: string) => void;
}

/**
 * 3-column horizontal Membership Tiers section with subtle vertical dividers
 * and full-width champagne/beige-gold pill CTAs.
 */
export function MembershipTiers({
  onOpenCallbackModal,
}: MembershipTiersProps) {
  const [selectedTier, setSelectedTier] = useState<MembershipTier | null>(null);

  return (
    <section id="memberships" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-[660px] text-center">
          <h2 className="font-serif-display text-[30px] leading-[1.16] text-[#F4F2ED] sm:text-[40px]">
            Choose the Concierge Medicine Membership
            <br className="hidden sm:inline" /> That Fits Your Life
          </h2>
          <p className="mt-3.5 text-[13.5px] leading-[1.65] text-[#DDD7CA]/85">
            Whether you&apos;re looking for ongoing personalized healthcare,
            family membership, executive health support, or a one-off telehealth
            consultation, we&apos;ll help you find the option that&apos;s right
            for you.
          </p>
        </div>

        {/* 3-Column Horizontal Grid with Subtle Vertical Dividers */}
        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#F4F2ED]/14">
          {MEMBERSHIP_TIERS.map((tier, idx) => (
            <div
              key={tier.id}
              className={`flex flex-col justify-between ${
                idx === 0
                  ? "md:pr-8"
                  : idx === 1
                    ? "md:px-8"
                    : "md:pl-8"
              }`}
            >
              <div>
                <h3 className="text-[16px] font-medium text-[#F4F2ED]">
                  {tier.title}
                </h3>
                <p className="mt-3 text-[13px] leading-[1.65] text-[#DDD7CA]/85">
                  {tier.description}
                </p>
              </div>

              <div className="mt-7">
                <Button
                  variant="champagne"
                  size="md"
                  className="w-full py-2.5 text-[12px]"
                  onClick={() => setSelectedTier(tier)}
                >
                  {tier.ctaLabel}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Membership Details Modal */}
      {selectedTier && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-lg rounded-2xl border border-[#E6CFA7]/35 bg-[#12231D] p-6 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedTier(null)}
              aria-label="Close membership details"
              className="absolute right-4 top-4 rounded-full p-2 text-[#DDD7CA] hover:bg-[#F4F2ED]/10 cursor-pointer"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#E6CFA7]">
              {selectedTier.tagline}
            </span>
            <h3 className="mt-2 font-serif-display text-2xl sm:text-3xl text-[#F4F2ED]">
              {selectedTier.title}
            </h3>
            <p className="mt-1.5 text-xs font-medium text-[#E6CFA7]/90">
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
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#DEB45E]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button
                variant="champagne"
                size="md"
                onClick={() => {
                  const title = selectedTier.title;
                  setSelectedTier(null);
                  onOpenCallbackModal(`Inquire about ${title}`);
                }}
              >
                Request Consultation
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
