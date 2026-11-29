"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import { Button } from "./Button";

interface TriageCallbackModalProps {
  open: boolean;
  contextTitle?: string;
  onClose: () => void;
}

/**
 * Interactive Request Callback / AI-powered Health Triage Request modal
 * modeled directly after "Components.pdf" (form fields + "Thank you" confirmation).
 */
export function TriageCallbackModal({
  open,
  contextTitle,
  onClose,
}: TriageCallbackModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dob, setDob] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [memberStatus, setMemberStatus] = useState("");
  const [agreed, setAgreed] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [open, onClose]);

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="triage-modal-title"
      onClick={handleClose}
    >
      <div
        className="relative my-8 w-full max-w-[600px] rounded-2xl bg-[#F4F2ED] p-6 sm:p-10 text-[#1C352F] shadow-[0_28px_70px_rgba(0,0,0,0.45)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close request modal"
          className="absolute right-4 top-4 rounded-full p-2 text-[#1C352F]/70 transition-colors hover:bg-[#1C352F]/10 hover:text-[#1C352F] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {!submitted ? (
          <>
            <div className="text-center">
              {contextTitle && (
                <span className="inline-block rounded-full bg-[#1C352F]/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#1C352F] mb-2">
                  {contextTitle}
                </span>
              )}
              <h2
                id="triage-modal-title"
                className="font-serif-display text-[28px] leading-[1.15] text-[#0D302D] sm:text-[34px]"
              >
                Request Callback &amp;
                <br />
                Concierge Triage
              </h2>
              <p className="mt-3 text-[13.5px] leading-relaxed text-[#1C352F]/80 max-w-md mx-auto">
                Medicine built around you, not schedules. A personal physician
                who knows your history, your goals, and what matters most to
                your health.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="mcny-first-name"
                    className="block text-xs font-medium text-[#1C352F]"
                  >
                    First name*
                  </label>
                  <input
                    id="mcny-first-name"
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#1C352F]/35 bg-white/80 px-3.5 py-2.5 text-sm text-[#0D302D] outline-none focus:border-[#0D302D] focus:ring-1 focus:ring-[#0D302D]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="mcny-last-name"
                    className="block text-xs font-medium text-[#1C352F]"
                  >
                    Last name*
                  </label>
                  <input
                    id="mcny-last-name"
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#1C352F]/35 bg-white/80 px-3.5 py-2.5 text-sm text-[#0D302D] outline-none focus:border-[#0D302D] focus:ring-1 focus:ring-[#0D302D]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="mcny-dob"
                    className="block text-xs font-medium text-[#1C352F]"
                  >
                    Date of Birth*
                  </label>
                  <input
                    id="mcny-dob"
                    type="date"
                    required
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#1C352F]/35 bg-white/80 px-3.5 py-2.5 text-sm text-[#0D302D] outline-none focus:border-[#0D302D] focus:ring-1 focus:ring-[#0D302D]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="mcny-phone"
                    className="block text-xs font-medium text-[#1C352F]"
                  >
                    Phone number*
                  </label>
                  <input
                    id="mcny-phone"
                    type="tel"
                    required
                    placeholder="(555) 000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#1C352F]/35 bg-white/80 px-3.5 py-2.5 text-sm text-[#0D302D] outline-none focus:border-[#0D302D] focus:ring-1 focus:ring-[#0D302D]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="mcny-email"
                  className="block text-xs font-medium text-[#1C352F]"
                >
                  Email
                </label>
                <input
                  id="mcny-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#1C352F]/35 bg-white/80 px-3.5 py-2.5 text-sm text-[#0D302D] outline-none focus:border-[#0D302D] focus:ring-1 focus:ring-[#0D302D]"
                />
              </div>

              <div>
                <label
                  htmlFor="mcny-member"
                  className="block text-xs font-medium text-[#1C352F]"
                >
                  Are you a MCNY member?*
                </label>
                <select
                  id="mcny-member"
                  required
                  value={memberStatus}
                  onChange={(e) => setMemberStatus(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#1C352F]/35 bg-white/80 px-3.5 py-2.5 text-sm text-[#0D302D] outline-none focus:border-[#0D302D] focus:ring-1 focus:ring-[#0D302D]"
                >
                  <option value="">Select one</option>
                  <option value="new">No — Exploring Membership</option>
                  <option value="individual">Yes — Individual Member</option>
                  <option value="household">Yes — Household Member</option>
                  <option value="executive">Yes — Executive Program</option>
                </select>
              </div>

              <label className="flex items-center gap-2.5 pt-1 text-xs text-[#1C352F]/85 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="h-4 w-4 rounded border-[#1C352F]/40 accent-[#0D302D]"
                />
                <span>I agree to the terms and conditions</span>
              </label>

              <div className="pt-3 flex justify-center">
                <Button type="submit" variant="forest" size="lg" className="min-w-[140px]">
                  Send
                </Button>
              </div>
            </form>
          </>
        ) : (
          <div className="py-10 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1C352F] text-[#E8D3A6]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h2 className="mt-5 font-serif-display text-3xl text-[#0D302D]">
              Thank you
            </h2>
            <p className="mt-2 text-sm text-[#1C352F]/80">
              You will receive an email shortly, and a member of the MCNY team
              will follow up promptly.
            </p>
            <div className="mt-7">
              <Button variant="forest" size="md" onClick={handleClose}>
                Go back
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
