"use client";

import React, { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import {
  ACTIVE_SIDE_QUESTS,
  COMPLETED_SIDE_QUESTS,
  THINGS_FOR_FUN,
  THINGS_IM_LEARNING,
} from "@/data/portfolio";
import { playPaperLift, playPaperTear } from "@/lib/soundEffects";
import { useDeskTheme } from "./DeskThemeContext";

function FunDoodleIcon({ id }: { id: string }) {
  if (id === "gaming") {
    return (
      <svg
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
        className="h-6 w-6 text-[#1D4ED8]"
      >
        <circle cx="14" cy="14" r="10" stroke="currentColor" strokeWidth="1.8" />
        <path d="M4.5 14 H10.5 M17.5 14 H23.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="14" cy="14" r="3" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  }
  if (id === "travel") {
    return (
      <svg
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
        className="h-6 w-6 text-[#15803D]"
      >
        <path
          d="M3 22 L11 8 L16 16 L20 11 L25 22 Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="21" cy="6" r="2" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }
  if (id === "photography") {
    return (
      <svg
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
        className="h-6 w-6 text-[#C2410C]"
      >
        <rect
          x="3"
          y="7"
          width="22"
          height="15"
          rx="3"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <circle cx="14" cy="14.5" r="4" stroke="currentColor" strokeWidth="1.8" />
        <path d="M9 7 L11 4.5 H17 L19 7" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="h-6 w-6 text-[#1D4ED8]"
    >
      <path
        d="M16 3 L7 15 H14 L12 25 L21 13 H14 L16 3 Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LearningAndFunSection() {
  const { soundEnabled } = useDeskTheme();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [uncrumpled, setUncrumpled] = useState(false);

  const openCrumpledPaper = () => {
    playPaperTear(soundEnabled);
    setDrawerOpen(true);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setUncrumpled(true);
      });
    });
  };

  const closeCrumpledPaper = () => {
    playPaperLift(soundEnabled);
    setUncrumpled(false);
    setTimeout(() => setDrawerOpen(false), 380);
  };

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCrumpledPaper();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return (
    <section className="py-10 sm:py-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        {/* Things I'm learning */}
        <div
          id="learning"
          className="grid grid-cols-1 gap-10 border-b border-[#171717]/10 pb-16 lg:grid-cols-12"
        >
          <div className="lg:col-span-4">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#1D4ED8]">
              02 / In Progress
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#171717]">
              Things I&apos;m{" "}
              <span className="font-hand text-4xl font-semibold text-[#1D4ED8]">
                learning
              </span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C5852]">
              I&apos;m not an expert at everything here. That&apos;s the point.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="stagger-grid grid grid-cols-1 gap-x-10 gap-y-2 sm:grid-cols-2">
              {THINGS_IM_LEARNING.map((item, idx) => (
                <div
                  key={item.id}
                  className="stagger-card border-b border-dashed border-[#171717]/20 py-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-widest text-[#1D4ED8]">
                      0{idx + 1} /
                    </span>
                    <span className="-rotate-2 font-note text-xl text-[#1D4ED8]">
                      {item.doodle}
                    </span>
                  </div>
                  <h3 className="mt-1 text-base font-bold text-[#171717]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#5C5852]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Things I do for fun + Side Quests */}
        <div
          id="for-fun"
          className="grid grid-cols-1 gap-10 pt-16 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <div className="mb-6">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#1D4ED8]">
                03 / Offline &amp; Play
              </span>
              <h2 className="mt-1 text-3xl font-bold tracking-tight text-[#171717]">
                Things I do{" "}
                <span className="font-hand text-4xl font-semibold text-[#1D4ED8]">
                  for fun
                </span>
              </h2>
            </div>

            <div className="stagger-grid grid grid-cols-1 gap-5 sm:grid-cols-2">
              {THINGS_FOR_FUN.map((fun) => (
                <div
                  key={fun.id}
                  className="stagger-card rounded-xl border border-[#171717]/12 bg-[#F4EFE6]/90 p-5 shadow-[0_6px_18px_rgba(23,23,23,0.04)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_12px_26px_rgba(23,23,23,0.08)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-block rounded border border-current/20 bg-[#FAF7F2] px-2 py-0.5 font-mono text-[10px] font-medium tracking-wider"
                      style={{ color: fun.accentColor }}
                    >
                      {fun.tag}
                    </span>
                    <FunDoodleIcon id={fun.id} />
                  </div>
                  <h3 className="mt-3 text-base font-bold text-[#171717]">
                    {fun.label}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#5C5852]">
                    {fun.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative flex h-full flex-col justify-between rounded-xl border border-[#171717]/15 bg-[#EFE9DC] p-6 text-[#171717] shadow-[0_14px_32px_rgba(23,23,23,0.08)] sm:p-8">
              <span
                aria-hidden="true"
                className="absolute -top-2.5 left-1/2 h-5 w-20 -translate-x-1/2 -rotate-2 bg-[#FEF08A]/80 shadow-xs"
              />

              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[#1D4ED8]">
                      ★ Side quests
                    </span>
                    {/* Tiny hand-drawn crescent moon + stars */}
                    <svg
                      viewBox="0 0 44 22"
                      fill="none"
                      aria-hidden="true"
                      className="h-5 w-10 text-[#C2410C]"
                    >
                      <path
                        d="M14 5 A6.5 6.5 0 1 0 19 16 A5 5 0 1 1 14 5 Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                      <path d="M27 6 V10 M25 8 H29" stroke="#1D4ED8" strokeWidth="1.4" strokeLinecap="round" />
                      <circle cx="35" cy="13" r="1.2" fill="#15803D" />
                      <circle cx="38" cy="5" r="1" fill="#1D4ED8" />
                    </svg>
                  </div>
                  <span className="font-note text-xl text-[#C2410C]">
                    bucket list!
                  </span>
                </div>

                <ul className="mt-6 space-y-4">
                  {ACTIVE_SIDE_QUESTS.map((quest) => (
                    <li
                      key={quest.id}
                      className="rounded-lg border border-dashed border-[#171717]/20 bg-[#FAF7F2]/80 p-4"
                    >
                      <p className="text-base leading-relaxed font-medium text-[#171717]">
                        {quest.title}
                      </p>
                      {quest.note && (
                        <p className="mt-1.5 font-note text-xl text-[#1D4ED8]">
                          ↳ {quest.note}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-dashed border-[#171717]/20 pt-5">
                <button
                  type="button"
                  onClick={openCrumpledPaper}
                  aria-haspopup="dialog"
                  className="group inline-flex items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <svg
                    viewBox="0 0 34 34"
                    fill="none"
                    aria-hidden="true"
                    className="h-8 w-8 shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"
                  >
                    <path
                      d="M5 7 C 12 5, 22 6, 27 7 C 28 14, 28 22, 26 28 C 18 29, 10 28, 6 27 C 5 20, 5 12, 5 7 Z"
                      stroke="#171717"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 17 L15 23 L27 8"
                      stroke="#1D4ED8"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  <div>
                    <span className="block font-hand text-2xl leading-none text-[#1D4ED8] group-hover:underline">
                      completed side quests ({COMPLETED_SIDE_QUESTS.length})
                    </span>
                    <span className="font-mono text-[10px] text-[#5C5852]">
                      tap tick to uncrumple list ↗
                    </span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide-in & Uncrumple Completed Side Quests Paper Overlay */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Completed side quests"
          onClick={closeCrumpledPaper}
          className={`fixed inset-0 z-50 flex items-center justify-end bg-[#171717]/50 p-4 backdrop-blur-[2px] transition-opacity duration-300 sm:p-10 ${
            uncrumpled ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              transform: uncrumpled
                ? "translateX(0) rotate(-1.5deg) scale(1)"
                : "translateX(115%) rotate(14deg) scale(0.72)",
              transition: "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="crumpled-paper relative w-full max-w-md rounded-sm p-7 text-[#171717] sm:p-9"
          >
            <span
              aria-hidden="true"
              className="absolute -top-3 left-1/2 h-5 w-20 -translate-x-1/2 rotate-2 bg-[#FEF08A]/85 shadow-xs"
            />

            <button
              type="button"
              onClick={closeCrumpledPaper}
              aria-label="Crumple and close side quests"
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full border border-[#171717]/20 bg-white/70 text-[#171717] hover:bg-[#171717] hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <span className="font-mono text-[10px] uppercase tracking-widest text-[#1D4ED8]">
              ✓ Crumpled Desk Note
            </span>
            <h3 className="mt-1 font-hand text-4xl font-bold text-[#171717]">
              Completed Side Quests
            </h3>

            <ul className="mt-5 space-y-4">
              {COMPLETED_SIDE_QUESTS.map((done) => (
                <li
                  key={done.id}
                  className="flex items-start gap-3 border-b border-dashed border-[#171717]/25 pb-3 last:border-b-0"
                >
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1D4ED8] text-white">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-hand text-3xl leading-tight font-bold line-through decoration-[#1D4ED8]/70 decoration-2">
                      {done.title}
                    </p>
                    {done.note && (
                      <p className="mt-0.5 font-note text-xl text-[#1D4ED8]">
                        {done.note}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-6 font-mono text-[10px] text-[#5C5852]">
              tap outside or × to crumple back
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
