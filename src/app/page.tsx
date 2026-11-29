"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { MobileDrawer } from "@/components/MobileDrawer";
import { Hero } from "@/components/Hero";
import { VideoBanner } from "@/components/VideoBanner";
import { GoalsPersonaSection } from "@/components/GoalsPersonaSection";
import { MembershipTiers } from "@/components/MembershipTiers";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { TrustMetrics } from "@/components/TrustMetrics";
import { ServiceMapSection } from "@/components/ServiceMapSection";
import { FeaturedInsights } from "@/components/FeaturedInsights";
import { ConversionBanner } from "@/components/ConversionBanner";
import { Footer } from "@/components/Footer";
import { TriageCallbackModal } from "@/components/TriageCallbackModal";

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [callbackModal, setCallbackModal] = useState<{
    open: boolean;
    context?: string;
  }>({ open: false });

  const openCallback = (context?: string) =>
    setCallbackModal({ open: true, context });

  return (
    <div className="min-h-screen flex flex-col bg-[#12231D] text-[#F4F2ED]">
      <Navbar
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        onOpenCallbackModal={openCallback}
      />

      <MobileDrawer
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpenCallbackModal={openCallback}
      />

      <main className="flex-1">
        {/* 1-2. Panoramic Luxury Clinic Lobby Hero */}
        <Hero />

        {/* Deep Forest Green Canvas with Flowing Organic Ribbon Motif */}
        <div className="relative overflow-hidden bg-[#12231D]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-80 bg-repeat-y bg-top"
            style={{
              backgroundImage: "url('/images/forest-ribbon-bg.jpg')",
              backgroundSize: "100% auto",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#12231D]/35 via-transparent to-[#12231D]/55"
          />

          <div className="relative">
            {/* 3. Centered Overlapping Video Feature Banner */}
            <VideoBanner onOpenCallbackModal={openCallback} />

            {/* 4. Goals & Interactive 6-Card Persona Selector */}
            <GoalsPersonaSection onOpenCallbackModal={openCallback} />

            {/* 5. 3-Column Membership Tiers */}
            <MembershipTiers onOpenCallbackModal={openCallback} />

            {/* 6. 2-Column Side-by-Side Testimonials Carousel */}
            <TestimonialsCarousel />

            {/* 7. Trust Metrics & Secondary Membership Intro */}
            <TrustMetrics />

            {/* 8. Care Delivery & US Silhouette Service Map */}
            <ServiceMapSection onOpenCallbackModal={openCallback} />

            {/* 9. Featured Insights */}
            <FeaturedInsights onOpenCallbackModal={openCallback} />
          </div>
        </div>

        {/* 10. Bottom Warm Amber-Gold & Navy Conversion Banner */}
        <ConversionBanner onOpenCallbackModal={openCallback} />
      </main>

      {/* 11. Slate-Navy Footer with Embedded Inquiry Form */}
      <Footer onOpenCallbackModal={openCallback} />

      <TriageCallbackModal
        open={callbackModal.open}
        contextTitle={callbackModal.context}
        onClose={() => setCallbackModal({ open: false })}
      />
    </div>
  );
}
