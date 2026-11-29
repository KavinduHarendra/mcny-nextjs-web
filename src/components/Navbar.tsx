"use client";

import React, { useState } from "react";
import { ChevronDown, Menu } from "lucide-react";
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
    <header className="sticky top-0 z-40 w-full bg-[#152121]/92 backdrop-blur-md border-b border-[#F4F2ED]/10">
      <div className="mx-auto flex h-[64px] max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Left Brand Mark */}
        <a
          href="#hero"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6CFA7] rounded-md"
        >
          <BrandLogo size="sm" />
        </a>

        {/* Center Navigation Links with Dropdowns */}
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
                  className="inline-flex items-center gap-1 py-2 text-[12.5px] font-normal text-[#F4F2ED]/90 transition-colors hover:text-[#E6CFA7]"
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

                {hasChildren && openMenu === item.label && (
                  <div className="absolute left-0 top-full pt-1.5 z-50">
                    <div className="w-64 rounded-2xl bg-[#12231D]/98 border border-[#F4F2ED]/15 p-2 shadow-[0_18px_45px_rgba(0,0,0,0.45)] backdrop-blur-xl">
                      {item.children!.map((child) => (
                        <a
                          key={child.label}
                          href={child.href}
                          onClick={() => setOpenMenu(null)}
                          className="block rounded-xl px-3.5 py-2.5 text-[12.5px] text-[#F4F2ED]/90 transition-colors hover:bg-[#243E37] hover:text-[#E6CFA7]"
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
        </nav>

        {/* Right Actions: Outlined Contact Us + Solid Beige-Gold Patient Portal */}
        <div className="hidden lg:flex items-center gap-2.5">
          <Button
            variant="outline-light"
            size="sm"
            onClick={() => onOpenCallbackModal("Contact Us")}
          >
            Contact Us
          </Button>
          <Button
            variant="champagne"
            size="sm"
            onClick={() => onOpenCallbackModal("Patient Portal Access")}
          >
            Patient Portal
          </Button>
        </div>

        {/* Mobile Hamburger Menu Toggle */}
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="lg:hidden inline-flex items-center gap-2 rounded-full border border-[#F4F2ED]/20 px-3.5 py-1.5 text-[13px] font-medium text-[#F4F2ED] transition-colors hover:bg-[#F4F2ED]/10"
          aria-label="Open navigation menu"
        >
          <Menu className="h-4 w-4 text-[#E6CFA7]" />
          <span>Menu</span>
        </button>
      </div>
    </header>
  );
}
