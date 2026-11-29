"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Maximize2, Pause, Play, Volume2, X } from "lucide-react";
import { Button } from "./Button";

interface VideoBannerProps {
  onOpenCallbackModal: (context?: string) => void;
}

/**
 * Centered wide rounded-corner lifestyle video banner overlapping below the hero section,
 * with a clean player bar and interactive story preview modal.
 */
export function VideoBanner({ onOpenCallbackModal }: VideoBannerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section
      id="video-feature"
      className="relative z-10 -mt-16 sm:-mt-20 pb-12 sm:pb-16"
    >
      <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-xl border border-[#F4F2ED]/16 bg-[#0B1714] shadow-[0_28px_70px_rgba(0,0,0,0.48)]">
          <div className="relative aspect-[16/9] w-full">
            <Image
              src="/images/nyc-lifestyle-video.jpg"
              alt="Medical Concierge NY — personalized care built for New York life"
              fill
              priority
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15" />

            {/* Center Play Button */}
            <button
              type="button"
              onClick={() => {
                setIsPlaying(true);
                setModalOpen(true);
              }}
              aria-label="Play concierge medicine overview video"
              className="group absolute left-1/2 top-1/2 flex h-14 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-[#12231D]/80 border border-[#F4F2ED]/25 text-[#F4F2ED] backdrop-blur-sm transition-transform duration-200 hover:scale-105 cursor-pointer"
            >
              <Play className="h-5 w-5 fill-[#F4F2ED]" />
            </button>

            {/* Bottom Video Player Bar (matches screenshot) */}
            <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/85 to-black/35 px-4 py-2.5 text-[11px] text-[#F4F2ED]/90">
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(!isPlaying);
                  setModalOpen(true);
                }}
                aria-label={isPlaying ? "Pause video" : "Play video"}
                className="p-1 hover:text-[#E6CFA7] cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5 fill-current" />
                )}
              </button>
              <span className="tabular-nums text-[10.5px] text-[#DDD7CA]">
                0:14 / 1:42
              </span>
              {/* Progress Scrubber */}
              <div className="relative flex-1 h-1 rounded-full bg-white/25 overflow-hidden">
                <div className="h-full w-[18%] rounded-full bg-[#E6CFA7]" />
              </div>
              <Volume2 className="h-3.5 w-3.5 text-[#DDD7CA]" />
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                aria-label="Expand video preview"
                className="p-1 hover:text-[#E6CFA7] cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Video Story Preview Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E6CFA7]/35 bg-[#12231D] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#F4F2ED]/10 px-6 py-4">
              <span className="font-serif-display text-lg text-[#F4F2ED]">
                Healthcare That Moves With You — MCNY
              </span>
              <button
                type="button"
                onClick={() => {
                  setModalOpen(false);
                  setIsPlaying(false);
                }}
                aria-label="Close video preview"
                className="rounded-full p-1.5 text-[#DDD7CA] hover:bg-[#F4F2ED]/10 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative aspect-video bg-[#0B1714]">
              <Image
                src="/images/nyc-lifestyle-video.jpg"
                alt="MCNY concierge medicine overview"
                fill
                className="object-cover opacity-50"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-t from-[#12231D] via-[#12231D]/60 to-transparent">
                <p className="font-serif-display text-2xl sm:text-3xl text-[#F4F2ED] max-w-md">
                  Medicine built around your life — not waiting rooms.
                </p>
                <p className="mt-3 text-sm text-[#DDD7CA]/90 max-w-md">
                  Direct provider access, same-day home and office visits, and
                  proactive care across New York, New Jersey, and Florida.
                </p>
                <div className="mt-6">
                  <Button
                    variant="champagne"
                    size="md"
                    onClick={() => {
                      setModalOpen(false);
                      setIsPlaying(false);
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
