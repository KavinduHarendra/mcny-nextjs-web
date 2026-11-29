"use client";

import React, { useState } from "react";
import { ArrowUp, CheckCircle2, Phone, X } from "lucide-react";
import { FOOTER_LINKS_COL_1, FOOTER_LINKS_COL_2 } from "@/lib/site-data";
import { Button } from "./Button";

interface FooterProps {
  onOpenCallbackModal: (context?: string) => void;
}

/**
 * Dark slate-navy/charcoal Footer (#142026 / #111E22) matching the reference screenshot:
 * Left: "Have questions about our membership?" + embedded minimalist inquiry form.
 * Right: Two clean navigation link columns + gold quick-call/scroll-to-top controls.
 */
export function Footer({ onOpenCallbackModal }: FooterProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [legalModalOpen, setLegalModalOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !accepted) {
      return;
    }
    setSubmitted(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="footer"
      className="relative bg-[#111E22] border-t border-[#F4F2ED]/10 pt-16 pb-10 sm:pt-20"
    >
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Embedded Inquiry Form */}
          <div className="lg:col-span-6">
            <h2 className="font-serif-display text-[28px] leading-[1.18] text-[#F4F2ED] sm:text-[32px] max-w-[360px]">
              Have questions about our membership?
            </h2>
            <p className="mt-3 text-[13px] leading-[1.6] text-[#DDD7CA]/80 max-w-[400px]">
              Send us a message and a member of the Medical Concierge NY team
              will respond promptly.
            </p>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="footer-first-name"
                      className="block text-[11px] text-[#DDD7CA]/75"
                    >
                      First Name*
                    </label>
                    <input
                      id="footer-first-name"
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-[#F4F2ED]/20 bg-transparent px-3 py-2 text-[13px] text-[#F4F2ED] placeholder-[#DDD7CA]/40 outline-none focus:border-[#E6CFA7]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="footer-last-name"
                      className="block text-[11px] text-[#DDD7CA]/75"
                    >
                      Last Name*
                    </label>
                    <input
                      id="footer-last-name"
                      type="text"
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-[#F4F2ED]/20 bg-transparent px-3 py-2 text-[13px] text-[#F4F2ED] placeholder-[#DDD7CA]/40 outline-none focus:border-[#E6CFA7]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="footer-email"
                      className="block text-[11px] text-[#DDD7CA]/75"
                    >
                      Email*
                    </label>
                    <input
                      id="footer-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-[#F4F2ED]/20 bg-transparent px-3 py-2 text-[13px] text-[#F4F2ED] placeholder-[#DDD7CA]/40 outline-none focus:border-[#E6CFA7]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="footer-phone"
                      className="block text-[11px] text-[#DDD7CA]/75"
                    >
                      Phone
                    </label>
                    <input
                      id="footer-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-[#F4F2ED]/20 bg-transparent px-3 py-2 text-[13px] text-[#F4F2ED] placeholder-[#DDD7CA]/40 outline-none focus:border-[#E6CFA7]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="footer-message"
                    className="block text-[11px] text-[#DDD7CA]/75"
                  >
                    Message
                  </label>
                  <textarea
                    id="footer-message"
                    rows={3}
                    placeholder="Type your message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-[#F4F2ED]/20 bg-transparent px-3 py-2 text-[13px] text-[#F4F2ED] placeholder-[#DDD7CA]/40 outline-none focus:border-[#E6CFA7]"
                  />
                </div>

                <label className="flex items-center gap-2 text-[11.5px] text-[#DDD7CA]/80 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={accepted}
                    onChange={(e) => setAccepted(e.target.checked)}
                    className="h-3.5 w-3.5 rounded border-[#F4F2ED]/30 accent-[#E6CFA7]"
                  />
                  <span>
                    I accept the{" "}
                    <button
                      type="button"
                      onClick={() => setLegalModalOpen(true)}
                      className="underline underline-offset-2 hover:text-[#E6CFA7] cursor-pointer"
                    >
                      Terms and Conditions
                    </button>
                  </span>
                </label>

                <div className="pt-1">
                  <Button type="submit" variant="outline-light" size="sm">
                    Submit Inquiry
                  </Button>
                </div>
              </form>
            ) : (
              <div className="mt-7 rounded-xl border border-[#E6CFA7]/35 bg-[#12231D] p-6">
                <div className="flex items-center gap-2.5 text-[#E6CFA7]">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="font-medium text-sm">
                    Inquiry received — thank you, {firstName}.
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#DDD7CA]/85">
                  A member of our concierge team will follow up via email or
                  phone shortly.
                </p>
                <div className="mt-4">
                  <Button
                    variant="outline-light"
                    size="xs"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage("");
                    }}
                  >
                    Send another message
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Right Columns: Navigation Links + Gold Action Buttons */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-6">
              <div className="grid grid-cols-2 gap-10 sm:gap-16">
                <ul className="space-y-3 text-[12.5px] text-[#DDD7CA]/85">
                  {FOOTER_LINKS_COL_1.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="transition-colors hover:text-[#E6CFA7]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <ul className="space-y-3 text-[12.5px] text-[#DDD7CA]/85">
                  {FOOTER_LINKS_COL_2.map((link) => (
                    <li key={link.label}>
                      {link.label === "Contact Us" ? (
                        <button
                          type="button"
                          onClick={() => onOpenCallbackModal("Contact Us")}
                          className="transition-colors hover:text-[#E6CFA7] cursor-pointer"
                        >
                          {link.label}
                        </button>
                      ) : link.label === "Privacy Policy" ? (
                        <button
                          type="button"
                          onClick={() => setLegalModalOpen(true)}
                          className="transition-colors hover:text-[#E6CFA7] cursor-pointer"
                        >
                          {link.label}
                        </button>
                      ) : (
                        <a
                          href={link.href}
                          className="transition-colors hover:text-[#E6CFA7]"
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
        </div>

        {/* Bottom Copyright & Scroll-To-Top Row */}
        <div className="mt-14 flex items-center justify-between border-t border-[#F4F2ED]/10 pt-6">
          <p className="text-[11px] text-[#DDD7CA]/65">
            &copy;2026 Medical Concierge NY. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E6CFA7] text-[#12231D] shadow-md transition-transform hover:-translate-y-0.5 cursor-pointer"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Privacy Policy & Terms Modal */}
      {legalModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setLegalModalOpen(false)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl border border-[#E6CFA7]/30 bg-[#12231D] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLegalModalOpen(false)}
              aria-label="Close privacy and terms modal"
              className="absolute right-4 top-4 rounded-full p-2 text-[#DDD7CA] hover:bg-[#F4F2ED]/10 cursor-pointer"
            >
              <X className="h-4.5 w-4.5" />
            </button>
            <h3 className="font-serif-display text-2xl text-[#F4F2ED]">
              Privacy Policy &amp; Terms
            </h3>
            <p className="mt-3 text-[13px] leading-relaxed text-[#DDD7CA]/85">
              Medical Concierge NY (MCNY) respects your privacy. Information
              submitted through inquiry or callback request forms is used solely
              to coordinate concierge membership consultations and clinical
              scheduling across New York, New Jersey, and Florida.
            </p>
            <p className="mt-3 text-[13px] leading-relaxed text-[#DDD7CA]/80">
              Do not submit acute medical emergencies through website contact
              forms. In the event of an emergency, please dial 911 immediately.
            </p>
            <div className="mt-6">
              <Button
                variant="champagne"
                size="sm"
                onClick={() => setLegalModalOpen(false)}
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
