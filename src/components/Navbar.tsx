"use client";

import React from "react";

const NAV_ITEMS = [
  { label: "Things I make", href: "#things-i-make" },
  { label: "Learning", href: "#learning" },
  { label: "For fun", href: "#for-fun" },
  { label: "About", href: "#about" },
  { label: "Say hi", href: "#say-hi" },
];

export function Navbar() {
  return (
    <header className="relative z-30 w-full">
      <div className="mx-auto flex max-w-[1440px] items-center justify-center px-5 pt-5 sm:px-10">
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-3 md:flex"
        >
          {NAV_ITEMS.map((item, idx) => (
            <React.Fragment key={item.href}>
              {idx > 0 && (
                <span aria-hidden="true" className="text-[#171717]/25">
                  ·
                </span>
              )}
              <a
                href={item.href}
                className="font-mono text-[11px] tracking-wide text-[#171717]/70 transition-colors hover:text-[#1D4ED8]"
              >
                {item.label}
              </a>
            </React.Fragment>
          ))}
        </nav>
      </div>

      {/* Compact mobile navigation */}
      <nav
        aria-label="Mobile Navigation"
        className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 px-4 md:hidden"
      >
        {NAV_ITEMS.map((item, idx) => (
          <React.Fragment key={item.href}>
            {idx > 0 && (
              <span aria-hidden="true" className="text-[#171717]/25">
                ·
              </span>
            )}
            <a
              href={item.href}
              className="font-mono text-[10px] tracking-wide text-[#171717]/70 transition-colors hover:text-[#1D4ED8]"
            >
              {item.label}
            </a>
          </React.Fragment>
        ))}
      </nav>
    </header>
  );
}
