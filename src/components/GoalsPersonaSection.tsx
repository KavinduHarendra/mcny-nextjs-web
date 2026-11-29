"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Activity,
  Briefcase,
  Building2,
  Compass,
  HeartHandshake,
  Users,
} from "lucide-react";
import { PERSONAS, type PersonaItem } from "@/lib/site-data";
import { Button } from "./Button";

interface GoalsPersonaSectionProps {
  onOpenCallbackModal: (context?: string) => void;
}

const iconMap: Record<PersonaItem["iconKey"], React.ReactNode> = {
  briefcase: <Briefcase className="h-4 w-4 text-[#DEB45E]" />,
  compass: <Compass className="h-4 w-4 text-[#DEB45E]" />,
  activity: <Activity className="h-4 w-4 text-[#DEB45E]" />,
  heart: <HeartHandshake className="h-4 w-4 text-[#DEB45E]" />,
  building: <Building2 className="h-4 w-4 text-[#DEB45E]" />,
  users: <Users className="h-4 w-4 text-[#DEB45E]" />,
};

/**
 * Goals & Interactive 6-Card Persona Selector matching the reference screenshot:
 * Left 50%: 2x3 grid of 6 sage-green cards (#52726F) with small gold icon badge, title, and "Learn More" pill.
 * Right 50%: Active detail preview card (#4B6A65) with top photo, title, description, and "Explore This Option".
 */
export function GoalsPersonaSection({
  onOpenCallbackModal,
}: GoalsPersonaSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(PERSONAS[0].id);
  const activePersona =
    PERSONAS.find((p) => p.id === selectedId) ?? PERSONAS[0];

  return (
    <section id="goals" className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
        {/* Top Header Block */}
        <div className="max-w-[680px]">
          <h2 className="font-serif-display text-[30px] leading-[1.15] text-[#F4F2ED] sm:text-[38px]">
            Concierge Healthcare Designed Around Your Goals
          </h2>
          <p className="mt-3.5 text-[13.5px] leading-[1.65] text-[#DDD7CA]/90">
            Whether you&apos;re focused on prevention, managing an ongoing
            health condition, supporting someone you love, or simply wanting
            greater confidence in your healthcare, Medical Concierge NY offers
            personalized concierge healthcare designed around your individual
            goals.
          </p>
          <div className="mt-5">
            <Button
              variant="outline-light"
              size="xs"
              className="px-4 py-1.5"
              onClick={() =>
                onOpenCallbackModal("Concierge Care Overview")
              }
            >
              Learn More
            </Button>
          </div>
        </div>

        {/* 2-Column Split Layout */}
        <div className="mt-9 grid grid-cols-1 gap-5 lg:grid-cols-12 items-start">
          {/* Left 50%: 2x3 Grid of 6 Persona Cards — equal height per row */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 grid-rows-3 gap-3.5">
            {PERSONAS.map((persona) => {
              const isSelected = persona.id === activePersona.id;
              return (
                <button
                  key={persona.id}
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    setSelectedId(persona.id);
                  }}
                  className={`group flex flex-col justify-between rounded-xl p-4 sm:p-5 text-left transition-all duration-200 cursor-pointer h-full ${
                    isSelected
                      ? "bg-[#577976] ring-1 ring-[#E6CFA7]/70 shadow-[0_14px_32px_rgba(0,0,0,0.28)]"
                      : "bg-[#4D6C68]/90 border border-[#F4F2ED]/10 hover:bg-[#557672] hover:border-[#E6CFA7]/40"
                  }`}
                  aria-pressed={isSelected}
                >
                  <div>
                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#12231D] shadow-sm">
                      {iconMap[persona.iconKey]}
                    </div>
                    <h3 className="mt-4 text-[13.5px] font-medium leading-[1.35] text-[#F4F2ED]">
                      {persona.title}
                    </h3>
                  </div>

                  <div className="mt-4">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-[10.5px] font-medium transition-colors ${
                        isSelected
                          ? "bg-[#E6CFA7] text-[#12231D]"
                          : "border border-[#F4F2ED]/30 text-[#F4F2ED]/85 group-hover:border-[#E6CFA7]/60"
                      }`}
                    >
                      Learn More
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right 50%: Active Detail Preview Card — fixed height, no layout shift */}
          <div className="lg:col-span-6">
            <div className="flex h-full flex-col overflow-hidden rounded-xl bg-[#4B6A65]/95 border border-[#F4F2ED]/14 p-5 sm:p-6 shadow-[0_22px_50px_rgba(0,0,0,0.3)]" style={{ minHeight: "100%" }}>
              <div className="flex-shrink-0">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#12231D]">
                  <Image
                    src={activePersona.image}
                    alt={activePersona.title}
                    fill
                    className="object-cover object-center transition-all duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12231D]/50 via-transparent to-transparent" />
                </div>
              </div>

              <div className="mt-5 flex flex-col flex-1">
                <h3 className="font-serif-display text-[22px] leading-[1.2] text-[#F4F2ED] sm:text-[24px]">
                  {activePersona.title}
                </h3>
                <p className="mt-3 text-[13px] leading-[1.65] text-[#F4F2ED]/90 flex-1">
                  {activePersona.detailDescription}
                </p>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenCallbackModal(activePersona.title);
                    }}
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#E6CFA7] underline underline-offset-4 decoration-[#E6CFA7]/60 hover:text-[#F4F2ED] cursor-pointer"
                  >
                    {activePersona.ctaLabel}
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
