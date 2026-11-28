"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Phone,
  Play,
  Briefcase,
  Compass,
  Activity,
  HeartHandshake,
  Users,
  Building2,
  X,
} from "lucide-react";
import { PERSONAS, type PersonaItem } from "@/lib/site-data";
import { Button } from "./Button";

interface PersonaCarouselProps {
  onOpenCallbackModal: (context?: string) => void;
}

const personaIcons: Record<string, React.ReactNode> = {
  "busy-professional": <Briefcase className="h-6 w-6 text-[#E8D3A6]" />,
  "clarity-confidence": <Compass className="h-6 w-6 text-[#E8D3A6]" />,
  "health-optimiser": <Activity className="h-6 w-6 text-[#E8D3A6]" />,
  "chronic-conditions": <HeartHandshake className="h-6 w-6 text-[#E8D3A6]" />,
  "family-household": <Users className="h-6 w-6 text-[#E8D3A6]" />,
  "corporate-leadership": <Building2 className="h-6 w-6 text-[#E8D3A6]" />,
};

export function PersonaCarousel({ onOpenCallbackModal }: PersonaCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedPersona, setSelectedPersona] = useState<PersonaItem | null>(
    null
  );
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const goToIndex = (index: number) => {
    const wrapped = (index + PERSONAS.length) % PERSONAS.length;
    setActiveIndex(wrapped);
    if (trackRef.current) {
      const card = trackRef.current.children[wrapped] as HTMLElement | undefined;
      if (card) {
        trackRef.current.scrollTo({
          left: card.offsetLeft,
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <section id="goals" className="relative pt-14 pb-0 sm:pt-20">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-10">
        {/* Top Row: Heading + Floating Gold Phone Quick-Action (matching Branding Dark & Mobile PDFs) */}
        <div className="relative flex items-start justify-between gap-4">
          <div className="max-w-[680px]">
            <h2 className="font-serif-display text-[32px] leading-[1.15] text-[#F4F2ED] sm:text-[40px]">
              Concierge Healthcare Designed Around Your Goals
            </h2>
            <p className="mt-4 text-[14.5px] leading-[1.65] text-[#DDD7CA]/90 max-w-[640px]">
              Whether you&apos;re focused on prevention, managing an ongoing
              health condition, supporting someone you love, or simply wanting
              greater confidence in your healthcare, Medical Concierge NY offers
              personalized concierge healthcare designed around your individual
              goals.
            </p>
            <div className="mt-6">
              <Button
                variant="outline-light"
                size="sm"
                className="px-5 py-2 text-[12.5px]"
                onClick={() =>
                  onOpenCallbackModal("Learn More About Personalized Care")
                }
              >
                Learn more
              </Button>
            </div>
          </div>

          {/* Floating Circular Gold Phone Action */}
          <button
            type="button"
            onClick={() => onOpenCallbackModal("Request Immediate Callback")}
            aria-label="Request a callback from Medical Concierge NY"
            className="shrink-0 flex h-11 w-11 items-center justify-center rounded-full bg-gold-metallic text-[#11241F] shadow-[0_10px_28px_rgba(205,175,78,0.35)] transition-transform duration-200 hover:scale-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FADD9C]"
          >
            <Phone className="h-4.5 w-4.5 fill-[#11241F]/15" />
          </button>
        </div>

        {/* Persona Cards Horizontal Track */}
        <div className="mt-10">
          <div
            ref={trackRef}
            className="no-scrollbar flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 lg:grid lg:grid-cols-3 lg:overflow-visible"
            role="region"
            aria-label="Patient persona carousel"
          >
            {PERSONAS.map((persona, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={persona.id}
                  onClick={() => {
                    setActiveIndex(idx);
                    setSelectedPersona(persona);
                  }}
                  className={`group snap-start shrink-0 w-[86%] sm:w-[48%] lg:w-auto rounded-2xl p-4 sm:p-5 transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-[220px] ${
                    isActive
                      ? "bg-[#6B736E]/45 border border-[#E8D3A6]/45 shadow-[0_20px_45px_rgba(0,0,0,0.28)]"
                      : "bg-[#5D6661]/35 border border-[#F4F2ED]/14 hover:border-[#E8D3A6]/35 hover:bg-[#66706A]/42"
                  }`}
                >
                  <div>
                    <h3 className="font-serif-display text-[23px] leading-[1.2] text-[#F4F2ED] sm:text-[26px]">
                      {persona.title}
                    </h3>

                    {/* Editorial Visual Slot matching card aesthetics */}
                    <div className="mt-4 flex h-20 w-full flex-row items-center gap-3 rounded-xl border border-[#F4F2ED]/10 bg-[#142923]/65 px-4 text-left transition-colors group-hover:bg-[#142923]/80">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E8D3A6]/35 bg-[#0D221D]">
                        {personaIcons[persona.id] ?? (
                          <Compass className="h-6 w-6 text-[#E8D3A6]" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <span className="block text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#E8D3A6]">
                          {persona.badge}
                        </span>
                        <span className="mt-1 block text-[11.5px] text-[#DDD7CA]/75">
                          {persona.accentLabel}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="mt-5 text-[13px] leading-[1.6] text-[#F4F2ED]/90">
                    {persona.description}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Carousel Controls: Prev Arrow, Pagination Dots, Next Arrow */}
          <div className="mt-5 flex items-center justify-between">
            <button
              type="button"
              onClick={() => goToIndex(activeIndex - 1)}
              aria-label="Previous persona"
              className="flex h-9 w-9 items-center justify-center rounded-full text-[#E8D3A6] transition-colors hover:bg-[#F4F2ED]/10 cursor-pointer"
            >
              <ArrowLeft className="h-4.5 w-4.5" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Persona slides">
              {PERSONAS.map((persona, idx) => (
                <button
                  key={persona.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`View ${persona.title}`}
                  onClick={() => goToIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                    idx === activeIndex
                      ? "w-5 bg-[#E8D3A6]"
                      : "w-1.5 bg-[#F4F2ED]/35 hover:bg-[#F4F2ED]/60"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => goToIndex(activeIndex + 1)}
              aria-label="Next persona"
              className="flex h-9 w-9 items-center justify-center rounded-full text-[#E8D3A6] transition-colors hover:bg-[#F4F2ED]/10 cursor-pointer"
            >
              <ArrowRight className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-width NYC Lifestyle Video Showcase (matching Branding Dark.pdf & Home • Mobile.pdf) */}
      <div className="mt-14 w-full">
        <div className="relative mx-auto max-w-[1440px] overflow-hidden">
          <div className="relative aspect-[16/9] max-h-[520px] w-full bg-[#0A1B17]">
            <Image
              src="/images/nyc-lifestyle-video.jpg"
              alt="Concierge healthcare built for busy New York lifestyles"
              fill
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-[#0A1B17]/20" />
            <button
              type="button"
              onClick={() => setVideoModalOpen(true)}
              aria-label="Play Medical Concierge NY overview video"
              className="group absolute left-1/2 top-1/2 flex h-16 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-[#101C19]/85 border border-[#F4F2ED]/20 text-[#F4F2ED] shadow-2xl backdrop-blur-sm transition-transform duration-200 hover:scale-105 cursor-pointer"
            >
              <Play className="h-6 w-6 fill-[#F4F2ED] transition-transform group-hover:scale-110" />
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Persona Detail Modal */}
      {selectedPersona && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-lg rounded-2xl border border-[#E8D3A6]/30 bg-[#0D251F] p-6 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedPersona(null)}
              aria-label="Close persona details"
              className="absolute right-4 top-4 rounded-full p-2 text-[#DDD7CA] hover:bg-[#F4F2ED]/10 cursor-pointer"
            >
              <X className="h-4.5 w-4.5" />
            </button>
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#E8D3A6]">
              {selectedPersona.badge}
            </span>
            <h3 className="mt-2 font-serif-display text-2xl sm:text-3xl text-[#F4F2ED]">
              {selectedPersona.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#DDD7CA]/90">
              {selectedPersona.description}
            </p>
            <ul className="mt-5 space-y-2.5 border-t border-[#F4F2ED]/12 pt-4">
              {selectedPersona.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2.5 text-[13.5px] text-[#F4F2ED]/90"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#CDAF4E]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button
                variant="gold"
                size="md"
                onClick={() => {
                  const title = selectedPersona.title;
                  setSelectedPersona(null);
                  onOpenCallbackModal(title);
                }}
              >
                Speak with our team
              </Button>
              <Button
                variant="outline-light"
                size="md"
                href="#memberships"
                onClick={() => setSelectedPersona(null)}
              >
                View memberships
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Video Story Preview Modal */}
      {videoModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E8D3A6]/30 bg-[#0A1B17] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#F4F2ED]/10 px-6 py-4">
              <span className="font-serif-display text-lg text-[#F4F2ED]">
                Healthcare That Moves With You — MCNY Film
              </span>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                aria-label="Close video preview"
                className="rounded-full p-1.5 text-[#DDD7CA] hover:bg-[#F4F2ED]/10 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative aspect-video bg-[#0D221D]">
              <Image
                src="/images/nyc-lifestyle-video.jpg"
                alt="MCNY concierge medicine story"
                fill
                className="object-cover opacity-50"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-t from-[#0A1B17] via-[#0A1B17]/55 to-transparent">
                <p className="font-serif-display text-2xl sm:text-3xl text-[#F4F2ED] max-w-md">
                  Medicine built around your life — not waiting rooms.
                </p>
                <p className="mt-3 text-sm text-[#DDD7CA]/90 max-w-md">
                  Direct provider access, same-day home and office visits, and
                  proactive care across New York, New Jersey, and Florida.
                </p>
                <div className="mt-6 flex gap-3">
                  <Button
                    variant="gold"
                    size="md"
                    onClick={() => {
                      setVideoModalOpen(false);
                      onOpenCallbackModal("Book a Consultation");
                    }}
                  >
                    Book a consultation
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
