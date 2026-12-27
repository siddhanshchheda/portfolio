"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { PORTFOLIO_OWNER } from "@/data/portfolio";

export function FooterSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_OWNER.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer>
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col items-center gap-5 border-t border-dashed border-[#171717]/15 px-6 py-12 text-center sm:px-10">
          <div>
            <p className="font-hand text-3xl font-bold text-[#171717] sm:text-4xl">
              {PORTFOLIO_OWNER.footerSignOff}
            </p>
            <p className="mt-2 font-mono text-xs text-[#5C5852]">
              © 2026 {PORTFOLIO_OWNER.fullName}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="group inline-flex items-center gap-2 rounded-xl border border-[#171717]/15 bg-[#F4EFE6] px-4 py-2 font-mono text-xs font-medium text-[#171717] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#1D4ED8]"
            >
              <span>{PORTFOLIO_OWNER.email}</span>
              {copied ? (
                <Check
                  className="h-3.5 w-3.5 text-emerald-500"
                  aria-hidden="true"
                />
              ) : (
                <Copy
                  className="h-3.5 w-3.5 text-[#5C5852] group-hover:text-[#1D4ED8]"
                  aria-hidden="true"
                />
              )}
            </button>
            {copied && (
              <span className="font-note text-xl text-emerald-600">
                copied!
              </span>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
