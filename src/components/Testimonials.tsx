"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/site-data";

/**
 * Member Testimonials Carousel matching "Branding Dark.pdf" & "Home • Mobile.pdf".
 */
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  const prev = () =>
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section id="testimonials" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8 text-center">
        <h2 className="font-serif-display text-[32px] leading-[1.15] text-[#F4F2ED] sm:text-[40px]">
          What our members say
        </h2>
        <p className="mt-3 text-[14px] text-[#DDD7CA]/85">
          The best measure of our care is the experience of the people who trust
          us with their health.
        </p>

        {/* Five Gold Stars */}
        <div
          className="mt-8 flex items-center justify-center gap-1.5"
          aria-label={`${current.rating} out of 5 stars`}
        >
          {Array.from({ length: current.rating }).map((_, idx) => (
            <Star
              key={idx}
              className="h-4.5 w-4.5 fill-[#E8D3A6] text-[#E8D3A6]"
            />
          ))}
        </div>

        {/* Quote Row with Flanking Arrows */}
        <div className="mt-6 flex items-center justify-between gap-4 sm:gap-10">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#E8D3A6] transition-colors hover:bg-[#F4F2ED]/10 cursor-pointer"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
          </button>

          <blockquote className="mx-auto max-w-[680px]">
            <p className="font-serif-display italic text-[19px] leading-[1.5] text-[#F4F2ED] sm:text-[23px]">
              &ldquo;{current.quote}&rdquo;
            </p>
            <footer className="mt-6">
              <div className="text-[13px] font-semibold text-[#F4F2ED]">
                {current.author}
              </div>
              <div className="mt-0.5 text-[12px] text-[#DDD7CA]/75">
                {current.location}
              </div>
            </footer>
          </blockquote>

          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#E8D3A6] transition-colors hover:bg-[#F4F2ED]/10 cursor-pointer"
          >
            <ArrowRight className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
