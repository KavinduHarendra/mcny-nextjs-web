"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { MobileDrawer } from "@/components/MobileDrawer";
import { Hero } from "@/components/Hero";
import { PersonaCarousel } from "@/components/PersonaCarousel";
import { MembershipCards } from "@/components/MembershipCards";
import { Testimonials } from "@/components/Testimonials";
import { TrustStats } from "@/components/TrustStats";
import { CareRegions } from "@/components/CareRegions";
import { ResourceAndBlogSection } from "@/components/ResourceAndBlogSection";
import { JoinCta } from "@/components/JoinCta";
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
    <div className="min-h-screen flex flex-col bg-[#142A24] text-[#F4F2ED]">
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
        {/* Hero Band */}
        <Hero onOpenCallbackModal={openCallback} />

        {/* Deep Forest Green Canvas with Flowing Ribbon Motif */}
        <div className="relative overflow-hidden bg-[#142923]">
          {/* Subtle Repeating Ribbon Texture (from Branding Dark.pdf) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-75 bg-repeat-y bg-top"
            style={{
              backgroundImage: "url('/images/forest-ribbon-bg.jpg')",
              backgroundSize: "100% auto",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#142923]/30 via-transparent to-[#142923]/60"
          />

          <div className="relative">
            <PersonaCarousel onOpenCallbackModal={openCallback} />
            <MembershipCards onOpenCallbackModal={openCallback} />
            <Testimonials />
            <TrustStats onOpenCallbackModal={openCallback} />
            <CareRegions onOpenCallbackModal={openCallback} />
            <ResourceAndBlogSection onOpenCallbackModal={openCallback} />
          </div>
        </div>

        {/* Join Today Callout Band */}
        <JoinCta onOpenCallbackModal={openCallback} />
      </main>

      <Footer onOpenCallbackModal={openCallback} />

      <TriageCallbackModal
        open={callbackModal.open}
        contextTitle={callbackModal.context}
        onClose={() => setCallbackModal({ open: false })}
      />
    </div>
  );
}
