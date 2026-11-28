import React from "react";
import Image from "next/image";
import { Button } from "./Button";

interface HeroProps {
  onOpenCallbackModal: (context?: string) => void;
}

/**
 * Full-bleed dark gradient Hero matching "Branding Dark.pdf" & "Home • Mobile.pdf".
 */
export function Hero({ onOpenCallbackModal }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-[560px] overflow-hidden bg-[#0E1E2B] pt-20 pb-20 sm:pt-24 sm:pb-24 lg:flex lg:min-h-[620px] lg:items-center lg:py-20"
    >
      {/* Ambient dark-navy & warm-olive wave backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-95"
        style={{ backgroundImage: "url('/images/hero-wave-bg.jpg')" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#091813]/95 via-[#091813]/75 to-[#091813]/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[58%]"
      >
        <Image
          src="/images/telehealth-consultation.jpg"
          alt=""
          fill
          priority
          className="object-cover object-center opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#091813] via-[#091813]/25 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-7">
            <h1 className="font-serif-display text-[42px] leading-[1.08] tracking-[-0.015em] text-[#F4F2ED] sm:text-[52px] lg:text-[58px]">
              Healthcare That
              <br />
              Works Around <em className="italic font-normal">You</em>
            </h1>

            <p className="mt-5 text-[15.5px] leading-[1.55] text-[#F4F2ED]/95 sm:text-[16.5px] max-w-[490px]">
              Premium concierge medicine designed around your life - not your
              schedule.
            </p>

            <p className="mt-4 text-[14px] leading-[1.65] text-[#DDD7CA]/90 sm:text-[14.5px] max-w-[490px]">
              Experience direct provider access, home and office visits,
              telehealth, and proactive, relationship-driven care that delivers
              exceptional healthcare whenever and wherever you need it.
            </p>

            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <Button
                variant="dark"
                size="md"
                href="#goals"
                className="px-6 py-3 text-[13px]"
              >
                What is Concierge Medicine?
              </Button>
              <Button
                variant="outline-light"
                size="md"
                className="px-6 py-3 text-[13px]"
                onClick={() => onOpenCallbackModal("Explore memberships")}
              >
                Explore memberships
              </Button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
