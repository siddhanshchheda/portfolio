"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { ABOUT_COPY, SAY_HI_LINKS } from "@/data/portfolio";

export function AboutAndSayHiSection() {
  return (
    <>
      {/* About + Things I'd love to try */}
      <section id="about" className="py-9 sm:py-16">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-6 sm:px-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#1D4ED8]">
              04 / About ⌘
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#171717] sm:text-4xl">
              Curious human,{" "}
              <span className="font-hand text-4xl font-semibold text-[#1D4ED8] sm:text-5xl">
                always building.
              </span>
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#171717]/85">
              {ABOUT_COPY.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#171717]/12 bg-[#F4EFE6]/90 p-6 shadow-[0_8px_22px_rgba(23,23,23,0.05)] sm:p-8 lg:col-span-5">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#15803D]">
                Next Experiments
              </span>
              <h3 className="mt-2 font-hand text-3xl font-bold text-[#171717]">
                Things I&apos;d love to try
              </h3>

              <ul className="mt-4 space-y-3">
                {ABOUT_COPY.wouldLoveToTry.map((idea) => (
                  <li
                    key={idea}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#171717]/85"
                  >
                    <span className="mt-0.5 font-mono text-[#15803D]">→</span>
                    <span>{idea}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-dashed border-[#171717]/20 pt-5">
              <a
                href="#say-hi"
                className="group inline-flex items-center gap-2 font-hand text-3xl font-bold text-[#1D4ED8] transition-transform hover:translate-x-1"
              >
                <span>{ABOUT_COPY.cta}</span>
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Say Hi — Centered Editorial Finale + Pure Margin Doodle directly on paper */}
      <section id="say-hi" className="py-10 sm:py-24">
        <div className="relative mx-auto max-w-[1440px] border-t border-dashed border-[#171717]/15 px-6 pt-16 sm:px-10 sm:pt-20">
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#C2410C]">
              05 / Say hi
            </span>

            <h2 className="mt-3 text-3xl leading-tight font-bold tracking-tight text-[#171717] sm:text-5xl">
              Got an idea, a project, or a good story?{" "}
              <span className="font-hand text-5xl font-bold text-[#1D4ED8] underline decoration-[#C2410C]/65 underline-offset-4 sm:text-6xl">
                Tell me.
              </span>
            </h2>

            <p className="mt-4 text-base text-[#5C5852] sm:text-lg">
              Want to collaborate? Let&apos;s work on a project together.
            </p>

            {/* Clean centered editorial links matching top navigation feel */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-3 gap-y-2.5">
              {SAY_HI_LINKS.map((link, idx) => (
                <React.Fragment key={link.label}>
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-[#171717]/25">
                      ·
                    </span>
                  )}
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      link.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group inline-flex items-center gap-1 font-mono text-xs font-semibold tracking-wide text-[#171717] transition-colors hover:text-[#1D4ED8] sm:text-sm"
                  >
                    <span className="underline decoration-[#171717]/20 underline-offset-4 transition-colors group-hover:decoration-[#1D4ED8]">
                      {link.label}
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-[#5C5852] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1D4ED8]"
                      aria-hidden="true"
                    />
                  </a>
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Subtle parenthetical whisper centered below the links */}
          <p className="mt-8 text-center font-note text-lg tracking-wide text-[#C2410C]/85 select-none">
            (collaboration requests with brownies get answered first!)
          </p>
        </div>
      </section>
    </>
  );
}
