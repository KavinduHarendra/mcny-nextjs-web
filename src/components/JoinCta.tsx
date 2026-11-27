import React from "react";
import { Button } from "./Button";

interface JoinCtaProps {
  onOpenCallbackModal: (context?: string) => void;
}

/**
 * Full-bleed "join today" callout matching "Branding Dark.pdf" & "Home • Mobile.pdf".
 */
export function JoinCta({ onOpenCallbackModal }: JoinCtaProps) {
  return (
    <section
      id="join-today"
      className="relative overflow-hidden bg-[#0E1E2B] py-20 sm:py-24"
    >
      {/* Matching dark-navy & warm-gold wave background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-90"
        style={{ backgroundImage: "url('/images/hero-wave-bg.jpg')" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A1B17]/35 via-transparent to-[#0A1B17]/75"
      />

      <div className="relative mx-auto max-w-[700px] px-5 sm:px-8 text-center">
        <h2 className="font-serif-display text-[36px] leading-[1.15] text-[#F4F2ED] sm:text-[44px]">
          join today
        </h2>
        <p className="mt-4 text-[14.5px] leading-[1.65] text-[#F4F2ED]/90">
          Medicine built around you, not schedules. A personal physician who
          knows your history, your goals, and what matters most to your health.
        </p>

        <div className="mt-7 flex flex-col items-center justify-center gap-3">
          <Button
            variant="outline-light"
            size="md"
            href="#memberships"
            className="min-w-[136px]"
          >
            Learn more
          </Button>
          <Button
            variant="outline-light"
            size="md"
            onClick={() => onOpenCallbackModal("Join Today Consultation")}
            className="min-w-[136px]"
          >
            Learn more
          </Button>
        </div>
      </div>
    </section>
  );
}
