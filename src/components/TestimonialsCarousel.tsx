"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/site-data";

/**
 * 2-column side-by-side Testimonials Carousel with 5 gold stars, centered quotes,
 * and left/right circular arrow controls.
 */
export function TestimonialsCarousel() {
  const [startIndex, setStartIndex] = useState(0);

  const visiblePair = [
    TESTIMONIALS[startIndex % TESTIMONIALS.length],
    TESTIMONIALS[(startIndex + 1) % TESTIMONIALS.length],
  ];

  const prev = () =>
    setStartIndex(
      (i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  const next = () => setStartIndex((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section id="testimonials" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
        <div className="mx-auto max-w-[540px] text-center">
          <h2 className="font-serif-display text-[30px] leading-[1.15] text-[#F4F2ED] sm:text-[38px]">
            What our members say
          </h2>
          <p className="mt-3 text-[13.5px] text-[#DDD7CA]/85">
            The best measure of our care is the experience of the people who
            trust us with their health.
          </p>
        </div>

        {/* 2-Column Side-by-Side Cards Flanked by Carousel Arrows */}
        <div className="mt-12 flex items-center gap-3 sm:gap-6">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonials"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F4F2ED]/18 text-[#E6CFA7] transition-colors hover:border-[#E6CFA7] hover:bg-[#F4F2ED]/10 cursor-pointer"
          >
            <ChevronLeft className="h-4.5 w-4.5" />
          </button>

          <div className="grid flex-1 grid-cols-1 gap-10 md:grid-cols-2 md:gap-14">
            {visiblePair.map((item) => (
              <article
                key={item.id}
                className="flex flex-col items-center text-center"
              >
                <div
                  className="flex items-center justify-center gap-1"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-3.5 w-3.5 fill-[#DEB45E] text-[#DEB45E]"
                    />
                  ))}
                </div>

                <blockquote className="mt-5 max-w-[430px] text-[13.5px] leading-[1.7] text-[#F4F2ED]/92">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>

                <div className="mt-5">
                  <div className="text-[12.5px] font-semibold text-[#F4F2ED]">
                    {item.author}
                  </div>
                  <div className="mt-0.5 text-[11.5px] text-[#DDD7CA]/75">
                    {item.location}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next testimonials"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F4F2ED]/18 text-[#E6CFA7] transition-colors hover:border-[#E6CFA7] hover:bg-[#F4F2ED]/10 cursor-pointer"
          >
            <ChevronRight className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
