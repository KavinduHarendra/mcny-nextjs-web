import React from "react";
import { Button } from "./Button";

interface ConversionBannerProps {
  onOpenCallbackModal: (context?: string) => void;
}

/**
 * Full-width warm golden-brown / dark navy radial gradient conversion banner
 * matching the reference screenshot.
 */
export function ConversionBanner({
  onOpenCallbackModal,
}: ConversionBannerProps) {
  return (
    <section
      id="conversion-banner"
      className="relative overflow-hidden bg-[#0E1E2B] py-20 sm:py-24"
    >
      {/* Warm Amber-Gold & Deep Navy Atmospheric Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-95"
        style={{ backgroundImage: "url('/images/hero-wave-bg.jpg')" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 28% 45%, rgba(205, 175, 78, 0.25), transparent 55%), linear-gradient(180deg, rgba(14, 30, 43, 0.45) 0%, rgba(14, 30, 43, 0.72) 100%)",
        }}
      />

      <div className="relative mx-auto max-w-[740px] px-5 sm:px-8 text-center">
        <h2 className="font-serif-display text-[30px] leading-[1.15] text-[#F4F2ED] sm:text-[38px]">
          Ready to Experience Healthcare That Knows You?
        </h2>
        <p className="mt-4 text-[13.5px] leading-[1.65] text-[#F4F2ED]/88 max-w-[600px] mx-auto">
          Connect directly with our team to explore Individual, Household, or
          Corporate concierge memberships across New York, New Jersey, and
          Florida.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Button
            variant="dark"
            size="md"
            onClick={() => onOpenCallbackModal("Request a Callback")}
          >
            Request a Callback
          </Button>
          <Button
            variant="outline-light"
            size="md"
            href="#footer"
          >
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
