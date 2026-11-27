"use client";

import React, { useState } from "react";
import { BookOpen, Download, FileText, ShieldCheck, X } from "lucide-react";
import { BLOG_POSTS, type BlogArticleItem } from "@/lib/site-data";
import { Button } from "./Button";

interface ResourceAndBlogSectionProps {
  onOpenCallbackModal: (context?: string) => void;
}

/**
 * Featured Resource & Featured Blog sections matching "Branding Dark.pdf" & "Home • Mobile.pdf".
 */
export function ResourceAndBlogSection({
  onOpenCallbackModal,
}: ResourceAndBlogSectionProps) {
  const [selectedPost, setSelectedPost] = useState<BlogArticleItem | null>(
    null
  );
  const [resourceDownloaded, setResourceDownloaded] = useState(false);

  const handleDownloadResource = () => {
    setResourceDownloaded(true);
    setTimeout(() => setResourceDownloaded(false), 3500);
  };

  return (
    <section id="resources" className="relative pt-16 pb-24 sm:pt-20 sm:pb-28">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-10">
        {/* Featured Resource Block */}
        <div className="mx-auto max-w-[640px] text-center">
          <h2 className="font-serif-display text-[32px] leading-[1.15] text-[#F4F2ED] sm:text-[40px]">
            Featured resource
          </h2>
          <p className="mt-4 text-[14.5px] leading-[1.65] text-[#DDD7CA]/90">
            Medicine built around you, not schedules. A personal physician who
            knows your history, your goals, and what matters most to your
            health.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              variant="outline-light"
              size="md"
              onClick={handleDownloadResource}
              className="min-w-[168px]"
            >
              <Download className="h-3.5 w-3.5 text-[#E8D3A6]" />
              {resourceDownloaded ? "Guide Prepared" : "Download resource"}
            </Button>
            <Button
              variant="outline-light"
              size="md"
              onClick={() =>
                onOpenCallbackModal("Concierge Medicine Guide Request")
              }
              className="min-w-[132px]"
            >
              Learn more
            </Button>
          </div>
          {resourceDownloaded && (
            <p className="mt-3 text-xs text-[#E8D3A6]">
              Your MCNY Concierge Care Overview is ready — request a callback
              anytime to walk through membership options.
            </p>
          )}
        </div>

        {/* Featured Blog Block */}
        <div className="mt-24 sm:mt-28">
          <div className="mx-auto max-w-[640px] text-center">
            <h2 className="font-serif-display text-[32px] leading-[1.15] text-[#F4F2ED] sm:text-[40px]">
              Featured blog
            </h2>
            <p className="mt-4 text-[14.5px] leading-[1.65] text-[#DDD7CA]/90">
              Medicine built around you, not schedules. A personal physician who
              knows your history, your goals, and what matters most to your
              health.
            </p>
          </div>

          {/* 3-Card Grid on Desktop, Stacked on Mobile */}
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-7">
            {BLOG_POSTS.map((post, idx) => (
              <article
                key={post.id}
                className="group flex flex-col justify-between"
              >
                <div>
                  {/* Card Visual Frame (warm light editorial card contrasting dark forest ground) */}
                  <div
                    onClick={() => setSelectedPost(post)}
                    className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#F4F2ED]/20 bg-[#F4F2ED] p-6 flex flex-col justify-between cursor-pointer transition-transform duration-300 group-hover:-translate-y-1 shadow-[0_16px_40px_rgba(0,0,0,0.28)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-[#1C352F] px-3 py-1 text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#F4F2ED]">
                        {post.category}
                      </span>
                      <span className="text-[11px] font-medium text-[#1C352F]/70">
                        {post.readTime}
                      </span>
                    </div>

                    <div className="my-auto flex flex-col items-center justify-center text-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0D302D] text-[#E8D3A6] shadow-md">
                        {idx === 0 ? (
                          <BookOpen className="h-5 w-5" />
                        ) : idx === 1 ? (
                          <ShieldCheck className="h-5 w-5" />
                        ) : (
                          <FileText className="h-5 w-5" />
                        )}
                      </div>
                      <p className="mt-3 font-serif-display text-lg text-[#0D302D]">
                        MCNY Editorial
                      </p>
                    </div>

                    <div className="h-1 w-16 rounded-full bg-gradient-to-r from-[#CDAF4E] to-[#1C352F] mx-auto" />
                  </div>

                  <h3 className="mt-5 font-serif-display text-[21px] leading-snug text-[#F4F2ED]">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[#DDD7CA]/85">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-4">
                  <Button
                    variant="link-light"
                    onClick={() => setSelectedPost(post)}
                    className="text-[13px] font-medium"
                  >
                    {post.ctaLabel}
                  </Button>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Button
              variant="outline-light"
              size="md"
              onClick={() =>
                onOpenCallbackModal("Subscribe to MCNY Health Insights")
              }
            >
              View more
            </Button>
          </div>
        </div>
      </div>

      {/* Article Preview Modal */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-lg rounded-2xl border border-[#E8D3A6]/35 bg-[#0D251F] p-6 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedPost(null)}
              aria-label="Close article preview"
              className="absolute right-4 top-4 rounded-full p-2 text-[#DDD7CA] hover:bg-[#F4F2ED]/10 cursor-pointer"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.16em] text-[#E8D3A6]">
              <span>{selectedPost.category}</span>
              <span>•</span>
              <span>{selectedPost.readTime}</span>
            </div>

            <h3 className="mt-2 font-serif-display text-2xl sm:text-3xl text-[#F4F2ED]">
              {selectedPost.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#DDD7CA]/90">
              {selectedPost.excerpt}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#DDD7CA]/80">
              In traditional practices, rushed 10-minute appointments leave
              critical questions unanswered. Medical Concierge NY pairs unhurried
              clinical conversations with proactive diagnostic planning and
              direct clinician access across New York, New Jersey, and Florida.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button
                variant="gold"
                size="md"
                onClick={() => {
                  setSelectedPost(null);
                  onOpenCallbackModal("Speak with a Physician");
                }}
              >
                Speak with our team
              </Button>
              <Button
                variant="outline-light"
                size="md"
                onClick={() => setSelectedPost(null)}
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
