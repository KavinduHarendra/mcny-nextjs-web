import React from "react";
import { Instagram, Linkedin } from "lucide-react";
import { FOOTER_LINKS_COL_1, FOOTER_LINKS_COL_2 } from "@/lib/site-data";
import { BrandLogo } from "./BrandLogo";
import { Button } from "./Button";

interface FooterProps {
  onOpenCallbackModal: (context?: string) => void;
}

/**
 * Footer matching "Branding Dark.pdf" & "Home • Mobile.pdf":
 * Heading, description, Request callback + Contact us CTAs, two link columns,
 * centered MC CONCIERGE brand mark, copyright © 2026, and social links.
 */
export function Footer({ onOpenCallbackModal }: FooterProps) {
  return (
    <footer
      id="footer"
      className="relative bg-[#0B1F1A] border-t border-[#F4F2ED]/10 pt-16 pb-10 sm:pt-20"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-10">
        {/* Top Content Row */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Heading & CTAs */}
          <div className="lg:col-span-6">
            <h2 className="font-serif-display text-[28px] leading-[1.2] text-[#F4F2ED] sm:text-[32px] max-w-[420px]">
              Concierge healthcare built around your life
            </h2>
            <p className="mt-4 text-[13.5px] leading-[1.65] text-[#DDD7CA]/85 max-w-[430px]">
              Connect with Medical Concierge NY for private consultations,
              membership inquiries, and personalized care across New York, New
              Jersey, and Florida.
            </p>
            <form
              className="mt-7 grid max-w-[520px] grid-cols-1 gap-3 sm:grid-cols-2"
              onSubmit={(event) => {
                event.preventDefault();
                onOpenCallbackModal("Request a Concierge Consultation");
              }}
            >
              <input
                name="firstName"
                placeholder="First name"
                className="h-11 rounded-lg border border-[#F4F2ED]/14 bg-[#F4F2ED]/7 px-3.5 text-[13px] text-[#F4F2ED] placeholder:text-[#DDD7CA]/55 outline-none focus:border-[#E8D3A6]/60"
              />
              <input
                name="lastName"
                placeholder="Last name"
                className="h-11 rounded-lg border border-[#F4F2ED]/14 bg-[#F4F2ED]/7 px-3.5 text-[13px] text-[#F4F2ED] placeholder:text-[#DDD7CA]/55 outline-none focus:border-[#E8D3A6]/60"
              />
              <input
                name="email"
                type="email"
                placeholder="Email"
                className="h-11 rounded-lg border border-[#F4F2ED]/14 bg-[#F4F2ED]/7 px-3.5 text-[13px] text-[#F4F2ED] placeholder:text-[#DDD7CA]/55 outline-none focus:border-[#E8D3A6]/60"
              />
              <input
                name="phone"
                type="tel"
                placeholder="Phone"
                className="h-11 rounded-lg border border-[#F4F2ED]/14 bg-[#F4F2ED]/7 px-3.5 text-[13px] text-[#F4F2ED] placeholder:text-[#DDD7CA]/55 outline-none focus:border-[#E8D3A6]/60"
              />
              <textarea
                name="message"
                placeholder="Tell us what you need"
                rows={3}
                className="h-20 resize-none rounded-lg border border-[#F4F2ED]/14 bg-[#F4F2ED]/7 px-3.5 py-3 text-[13px] text-[#F4F2ED] placeholder:text-[#DDD7CA]/55 outline-none focus:border-[#E8D3A6]/60 sm:col-span-2"
              />
              <label className="flex items-center gap-2 text-[11.5px] text-[#DDD7CA]/75 sm:col-span-2">
                <input type="checkbox" className="accent-[#CDAF4E]" />
                I agree to the terms and conditions
              </label>
              <div className="sm:col-span-2">
                <Button
                  variant="gold"
                  size="md"
                  type="submit"
                >
                  Submit inquiry
                </Button>
              </div>
            </form>
          </div>

          {/* Right Navigation Columns */}
          <div className="lg:col-span-6 lg:flex lg:justify-end">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-16">
              <ul className="space-y-3.5 text-[13.5px] text-[#DDD7CA]/90">
                {FOOTER_LINKS_COL_1.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-[#E8D3A6]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <ul className="space-y-3.5 text-[13.5px] text-[#DDD7CA]/90">
                {FOOTER_LINKS_COL_2.map((link) => (
                  <li key={link.label}>
                    {link.label === "Contact us" ? (
                      <button
                        type="button"
                        onClick={() => onOpenCallbackModal("Contact Us")}
                        className="transition-colors hover:text-[#E8D3A6] cursor-pointer"
                      >
                        {link.label}
                      </button>
                    ) : (
                      <a
                        href={link.href}
                        className="transition-colors hover:text-[#E8D3A6]"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Centered Brand Mark */}
        <div className="mt-14 mb-8 flex justify-center">
          <BrandLogo variant="stacked" size="md" />
        </div>

        {/* Bottom Copyright & Social Row */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#F4F2ED]/12 pt-6 sm:flex-row">
          <p className="text-[12px] text-[#DDD7CA]/75">&copy;2026</p>
          <div className="flex items-center gap-4 text-[#DDD7CA]/85">
            <a
              href="#footer"
              aria-label="Medical Concierge NY on Instagram"
              className="rounded-full p-1.5 transition-colors hover:bg-[#F4F2ED]/10 hover:text-[#E8D3A6]"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="#footer"
              aria-label="Medical Concierge NY on LinkedIn"
              className="rounded-full p-1.5 transition-colors hover:bg-[#F4F2ED]/10 hover:text-[#E8D3A6]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
