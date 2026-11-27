"use client";

import React, { useEffect, useState } from "react";
import { ChevronDown, X } from "lucide-react";
import { NAV_ITEMS } from "@/lib/site-data";
import { BrandLogo } from "./BrandLogo";
import { Button } from "./Button";

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  onOpenCallbackModal: (context?: string) => void;
}

/**
 * Full-height mobile navigation drawer matching "Components.pdf" & "Home • Mobile.pdf".
 */
export function MobileDrawer({
  open,
  onClose,
  onOpenCallbackModal,
}: MobileDrawerProps) {
  const [expanded, setExpanded] = useState<string | null>("Tailored care");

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

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden flex justify-end bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      <div className="relative flex h-full w-full max-w-[375px] flex-col bg-[#0D251F] border-l border-[#F4F2ED]/12 px-6 py-5 shadow-2xl overflow-y-auto">
        {/* Drawer Header */}
        <div className="flex items-center justify-between pb-6 border-b border-[#F4F2ED]/10">
          <BrandLogo size="sm" />
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-[#F4F2ED]/90 hover:bg-[#F4F2ED]/10"
            aria-label="Close menu"
          >
            <span>Close</span>
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation Links & Accordions */}
        <nav className="mt-6 flex-1 space-y-2" aria-label="Mobile menu">
          {NAV_ITEMS.map((item) => {
            const hasChildren = Boolean(item.children?.length);
            const isExpanded = expanded === item.label;

            if (!hasChildren) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={onClose}
                  className="flex items-center justify-between rounded-xl px-2 py-3 text-[15px] font-medium text-[#F4F2ED] hover:text-[#E8D3A6]"
                >
                  {item.label}
                </a>
              );
            }

            return (
              <div key={item.label} className="border-b border-[#F4F2ED]/8 pb-2">
                <button
                  type="button"
                  onClick={() =>
                    setExpanded(isExpanded ? null : item.label)
                  }
                  className="flex w-full items-center justify-between rounded-xl px-2 py-3 text-left text-[15px] font-medium text-[#F4F2ED] hover:text-[#E8D3A6]"
                  aria-expanded={isExpanded}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#E8D3A6] transition-transform duration-200 ${
                      isExpanded ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isExpanded && (
                  <div className="mt-1 space-y-1 pl-3 pb-2">
                    {item.children!.map((child) => (
                      <a
                        key={child.label}
                        href={child.href}
                        onClick={onClose}
                        className="block rounded-lg px-2.5 py-2 text-[13.5px] text-[#DDD7CA]/85 hover:bg-[#1C352F] hover:text-[#F4F2ED]"
                      >
                        {child.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Bottom Action Buttons */}
        <div className="mt-8 flex flex-col gap-3 pt-4 border-t border-[#F4F2ED]/10">
          <Button
            variant="gold"
            size="md"
            className="w-full"
            onClick={() => {
              onClose();
              onOpenCallbackModal("Request Callback");
            }}
          >
            Request callback
          </Button>
          <Button
            variant="outline-light"
            size="md"
            className="w-full"
            onClick={() => {
              onClose();
              onOpenCallbackModal("Contact Us");
            }}
          >
            Contact us
          </Button>
          <Button
            variant="dark"
            size="md"
            className="w-full"
            onClick={() => {
              onClose();
              onOpenCallbackModal("Patient Portal Access");
            }}
          >
            Patient Portal
          </Button>
        </div>
      </div>
    </div>
  );
}
