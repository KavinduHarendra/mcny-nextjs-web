import React from "react";
import Image from "next/image";
import { ShieldCheck, Clock, MapPin } from "lucide-react";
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
      className="relative overflow-hidden bg-[#0E1E2B] pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      {/* Ambient dark-navy & warm-olive wave backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-95"
        style={{ backgroundImage: "url('/images/hero-wave-bg.jpg')" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0C1922]/45 via-transparent to-[#142A24]/90"
      />

      <div className="relative mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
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
                href="#memberships"
                className="px-6 py-3 text-[13px]"
              >
                Explore memberships
              </Button>
            </div>
          </div>

          {/* Right Editorial Visual Frame */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#F4F2ED]/16 bg-[#F4F2ED]/10 p-3 backdrop-blur-md shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#0D221D]">
                <Image
                  src="/images/telehealth-consultation.jpg"
                  alt="Concierge physician conducting a personalized consultation"
                  fill
                  priority
                  className="object-cover object-center opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1B17]/90 via-[#0A1B17]/25 to-transparent" />

                {/* Floating editorial concierge summary bar inside visual */}
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#F4F2ED]/14 bg-[#0D221D]/85 px-4 py-3 backdrop-blur-md">
                  <div className="flex items-center gap-4 text-[12px] text-[#F4F2ED]/90">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#E8D3A6]" />
                      Direct Access
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#E8D3A6]" />
                      NY • NJ • FL
                    </span>
                    <span className="hidden sm:inline-flex items-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#E8D3A6]" />
                      Private Care
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenCallbackModal("Book a Consultation")}
                    className="rounded-full bg-gold-metallic px-3.5 py-1 text-[11.5px] font-medium text-[#11241F] cursor-pointer transition-transform hover:scale-[1.02]"
                  >
                    Book consultation
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
