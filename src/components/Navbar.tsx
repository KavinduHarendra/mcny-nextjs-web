"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { NAV_ITEMS } from "@/lib/site-data";
import { BrandLogo } from "./BrandLogo";
import { Button } from "./Button";

interface NavbarProps {
  onOpenMobileMenu: () => void;
  onOpenCallbackModal: (context?: string) => void;
}

export function Navbar({
  onOpenMobileMenu,
  onOpenCallbackModal,
}: NavbarProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-40 w-full surface-glass-nav border-b border-[#F4F2ED]/10">
      <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Left Brand Mark */}
        <a
          href="#hero"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8D3A6] rounded-md"
        >
          <BrandLogo size="sm" />
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const hasChildren = Boolean(item.children?.length);
            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => hasChildren && setOpenMenu(item.label)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <a
                  href={item.href}
                  onFocus={() => hasChildren && setOpenMenu(item.label)}
                  className="inline-flex items-center gap-1 py-2 text-[13px] font-normal text-[#F4F2ED]/90 transition-colors hover:text-[#E8D3A6]"
                >
                  <span>{item.label}</span>
                  {hasChildren && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 text-[#F4F2ED]/60 transition-transform duration-200 ${
                        openMenu === item.label ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </a>

                {/* Dropdown Menu (aligned with Components.pdf) */}
                {hasChildren && openMenu === item.label && (
                  <div className="absolute left-0 top-full pt-1.5 z-50">
                    <div className="w-64 rounded-2xl bg-[#0D221D]/98 border border-[#F4F2ED]/14 p-2 shadow-[0_18px_45px_rgba(0,0,0,0.45)] backdrop-blur-xl">
                      {item.children!.map((child) => (
                        <a
                          key={child.label}
                          href={child.href}
                          onClick={() => setOpenMenu(null)}
                          className="block rounded-xl px-3.5 py-2.5 text-[13px] text-[#F4F2ED]/90 transition-colors hover:bg-[#1C352F] hover:text-[#E8D3A6]"
                        >
                          <div className="font-medium">{child.label}</div>
                          {child.description && (
                            <div className="mt-0.5 text-[11px] text-[#DDD7CA]/70">
                              {child.description}
                            </div>
                          )}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <div className="flex items-center gap-2.5 pl-2">
            <Button
              variant="outline-light"
              size="sm"
              className="px-4 py-1.5 text-[12.5px]"
              onClick={() => onOpenCallbackModal("Contact Us")}
            >
              Contact us
            </Button>
            <Button
              variant="dark"
              size="sm"
              className="px-4 py-1.5 text-[12.5px]"
              onClick={() => onOpenCallbackModal("Patient Portal Access")}
            >
              Patient Portal
            </Button>
          </div>
        </nav>

        {/* Mobile "Menu" Toggle (aligned with Home • Mobile.pdf) */}
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="lg:hidden inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[14px] font-normal text-[#F4F2ED] transition-colors hover:bg-[#F4F2ED]/10 focus-visible:outline-2 focus-visible:outline-[#E8D3A6]"
          aria-label="Open navigation menu"
        >
          <span>Menu</span>
        </button>
      </div>
    </header>
  );
}
