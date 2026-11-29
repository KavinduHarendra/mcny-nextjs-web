import React from "react";
import { Award, Clock, HeartHandshake, MapPin } from "lucide-react";
import { TRUST_STATS, type TrustStatItem } from "@/lib/site-data";

const statIcons: Record<TrustStatItem["iconKey"], React.ReactNode> = {
  award: <Award className="h-4 w-4 text-[#DEB45E]" />,
  map: <MapPin className="h-4 w-4 text-[#DEB45E]" />,
  heart: <HeartHandshake className="h-4 w-4 text-[#DEB45E]" />,
  clock: <Clock className="h-4 w-4 text-[#DEB45E]" />,
};

/**
 * Trust Metrics & Secondary Membership Intro matching the reference screenshot:
 * Centered "Experience you can trust", 4-column stat row with dark-square gold icons,
 * followed by the centered secondary membership header block.
 */
export function TrustMetrics() {
  return (
    <section id="trust" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
        {/* Centered Intro */}
        <div className="mx-auto max-w-[680px] text-center">
          <h2 className="font-serif-display text-[30px] leading-[1.15] text-[#F4F2ED] sm:text-[38px]">
            Experience you can trust
          </h2>
          <p className="mt-3.5 text-[13.5px] leading-[1.65] text-[#DDD7CA]/85">
            Our approach combines experienced healthcare providers, personalized
            relationships, and proactive care to deliver a healthcare experience
            designed around the individual. We&apos;re proud of the trust our
            members place in us, and we&apos;re committed to providing
            exceptional care at every stage of their health journey.
          </p>
        </div>

        {/* 4-Column Stat Row */}
        <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-8">
          {TRUST_STATS.map((stat) => (
            <div key={stat.value} className="flex flex-col items-start">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#1D352E] border border-[#E6CFA7]/20">
                {statIcons[stat.iconKey]}
              </div>
              <div className="mt-4 text-[21px] font-semibold tracking-tight text-[#F4F2ED] sm:text-[23px]">
                {stat.value}
              </div>
              <div className="mt-1 text-[12px] leading-snug text-[#DDD7CA]/80">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Secondary Centered Membership Intro Block (as shown in screenshot) */}
        <div className="mx-auto mt-20 max-w-[660px] text-center sm:mt-24">
          <h2 className="font-serif-display text-[30px] leading-[1.16] text-[#F4F2ED] sm:text-[38px]">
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
      </div>
    </section>
  );
}
