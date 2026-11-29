"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronRight, X } from "lucide-react";
import { FEATURED_INSIGHTS, type InsightArticleItem } from "@/lib/site-data";
import { Button } from "./Button";

interface FeaturedInsightsProps {
  onOpenCallbackModal: (context?: string) => void;
}

/**
 * Featured Insights / Blog section matching the reference screenshot:
 * Centered serif heading, editorial card grid with "Article" tag, title, excerpt,
 * "Learn More >" link, and centered outlined "View All" pill at the bottom.
 */
export function FeaturedInsights({
  onOpenCallbackModal,
}: FeaturedInsightsProps) {
  const [selectedArticle, setSelectedArticle] =
    useState<InsightArticleItem | null>(null);

  return (
    <section id="insights" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
        <div className="mx-auto max-w-[620px] text-center">
          <h2 className="font-serif-display text-[30px] leading-[1.15] text-[#F4F2ED] sm:text-[38px]">
            Featured Insights
          </h2>
          <p className="mt-3 text-[13.5px] leading-[1.65] text-[#DDD7CA]/85">
            Medicine built around you, not schedules. A personal physician who
            knows your history, your goals, and what matters most to your
            health.
          </p>
        </div>

        {/* Editorial Card Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-7">
          {FEATURED_INSIGHTS.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col justify-between"
            >
              <div>
                <div
                  onClick={() => setSelectedArticle(article)}
                  className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#F4F2ED]/14 bg-[#1A332C] cursor-pointer"
                >
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12231D]/65 via-transparent to-transparent" />
                </div>

                <div className="mt-4 flex items-center gap-2 text-[11px] font-medium text-[#E6CFA7]">
                  <span>{article.tag}</span>
                  <span className="text-[#DDD7CA]/50">•</span>
                  <span className="text-[#DDD7CA]/75">{article.readTime}</span>
                </div>

                <h3 className="mt-1.5 font-serif-display text-[19px] leading-snug text-[#F4F2ED]">
                  {article.title}
                </h3>
                <p className="mt-2 text-[12.5px] leading-[1.65] text-[#DDD7CA]/85">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="inline-flex items-center gap-1 text-[12px] font-medium text-[#F4F2ED] hover:text-[#E6CFA7] transition-colors cursor-pointer"
                >
                  <span>Learn More</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button
            variant="outline-light"
            size="sm"
            className="px-6 py-2"
            onClick={() =>
              onOpenCallbackModal("Request MCNY Health Insights")
            }
          >
            View All
          </Button>
        </div>
      </div>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-lg rounded-2xl border border-[#E6CFA7]/35 bg-[#12231D] p-6 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedArticle(null)}
              aria-label="Close article preview"
              className="absolute right-4 top-4 rounded-full p-2 text-[#DDD7CA] hover:bg-[#F4F2ED]/10 cursor-pointer"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#E6CFA7]">
              <span>{selectedArticle.tag}</span>
              <span>•</span>
              <span>{selectedArticle.readTime}</span>
            </div>

            <h3 className="mt-2 font-serif-display text-2xl sm:text-3xl text-[#F4F2ED]">
              {selectedArticle.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#DDD7CA]/90">
              {selectedArticle.excerpt}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#DDD7CA]/80">
              In traditional practices, rushed 10-minute appointments leave
              important questions unanswered. Medical Concierge NY pairs
              unhurried clinical conversations with proactive diagnostics and
              direct clinician access across New York, New Jersey, and Florida.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button
                variant="champagne"
                size="md"
                onClick={() => {
                  setSelectedArticle(null);
                  onOpenCallbackModal("Speak with an MCNY Clinician");
                }}
              >
                Speak with our team
              </Button>
              <Button
                variant="outline-light"
                size="md"
                onClick={() => setSelectedArticle(null)}
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
