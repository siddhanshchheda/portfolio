"use client";

import React, { useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { MakeItem, THINGS_I_MAKE } from "@/data/portfolio";

function ProjectMotif({ id }: { id: string }) {
  if (id === "void-studio") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none hidden w-44 rounded-lg border border-[#171717]/15 bg-[#0F172A] p-2.5 font-mono text-[9px] leading-relaxed text-[#93C5FD] shadow-sm transition-transform duration-300 group-hover:scale-[1.03] sm:block"
      >
        <div className="mb-1.5 flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-[#EF4444]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
          <span className="ml-1 text-[8px] text-slate-400">void.tsx</span>
        </div>
        <p className="text-slate-300">const craft = [</p>
        <p className="pl-2 text-[#FEF08A]">&apos;web&apos;, &apos;brand&apos;</p>
        <p className="text-slate-300">];</p>
      </div>
    );
  }

  if (id === "stopped-film") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none flex items-center gap-1.5 rounded border border-[#171717]/20 bg-[#171717] px-2.5 py-1.5 font-mono text-[9px] tracking-widest text-[#FAF7F2] transition-transform duration-300 group-hover:scale-[1.03]"
      >
        <span className="h-2 w-1.5 rounded-[1px] bg-[#FAF7F2]/30" />
        <span>24FPS · 00:04:12</span>
        <span className="h-2 w-1.5 rounded-[1px] bg-[#FAF7F2]/30" />
      </div>
    );
  }

  if (id === "pixly") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none relative flex h-12 w-20 items-center justify-center font-mono text-[9px] text-[#C2410C] transition-transform duration-300 group-hover:scale-[1.04]"
      >
        <span className="absolute top-0 left-0 h-2.5 w-2.5 border-t-2 border-l-2 border-[#C2410C]/60" />
        <span className="absolute top-0 right-0 h-2.5 w-2.5 border-t-2 border-r-2 border-[#C2410C]/60" />
        <span className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b-2 border-l-2 border-[#C2410C]/60" />
        <span className="absolute right-0 bottom-0 h-2.5 w-2.5 border-r-2 border-b-2 border-[#C2410C]/60" />
        <span className="inline-flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C2410C]" />
          REC
        </span>
      </div>
    );
  }

  if (id === "immortal-dead") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none flex items-end gap-1 px-2 py-1 text-[#15803D] transition-transform duration-300 group-hover:scale-[1.04]"
      >
        {[40, 75, 55, 95, 65, 85, 50].map((h, i) => (
          <span
            key={i}
            className="w-1 rounded-full bg-current/60"
            style={{ height: `${Math.round(h * 0.24)}px` }}
          />
        ))}
        <span className="ml-1.5 font-mono text-[9px] font-semibold">
          730+
        </span>
      </div>
    );
  }

  return null;
}

function ProjectArtwork({ item }: { item: MakeItem }) {
  return (
    <div className="relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden rounded-xl border border-[#171717]/12 bg-[#F4EFE6] p-5 text-[#171717] shadow-[0_8px_22px_rgba(23,23,23,0.05)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:border-[#1D4ED8]/40 group-hover:shadow-[0_16px_34px_rgba(23,23,23,0.09)]">
      {item.id === "a-curious-mind" ? (
        <div className="flex items-center gap-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/a-curious-mind.webp"
            alt="A Curious Mind Podcast Cover"
            className="h-24 w-24 rounded-xl object-cover shadow-md sm:h-28 sm:w-28"
          />
          <div className="text-left">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#5C5852]">
              {item.badge}
            </p>
            <p className="mt-1 font-hand text-3xl font-bold text-[#171717]">
              {item.title}
            </p>
            <span className="mt-1 inline-block font-note text-lg text-[#C2410C]">
              {item.handNote}
            </span>
          </div>
        </div>
      ) : (
        <div className="relative z-10 w-full px-2 text-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]">
          <div className="flex items-center justify-between border-b border-dashed border-[#171717]/15 pb-2.5">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#5C5852]">
              {item.badge}
            </span>
            <span className="font-note text-xl text-[#1D4ED8]">
              {item.handNote}
            </span>
          </div>

          <div className="mt-5 flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#5C5852]">
                {item.category}
              </p>
              <p className="mt-1 font-hand text-3xl leading-tight font-bold text-[#171717] sm:text-4xl">
                {item.title}
              </p>
            </div>
            <ProjectMotif id={item.id} />
          </div>
        </div>
      )}
    </div>
  );
}

export function WorkSection() {
  const [selectedItem, setSelectedItem] = useState<MakeItem | null>(null);
  const featured = THINGS_I_MAKE[0];
  const rest = THINGS_I_MAKE.slice(1);

  return (
    <section id="things-i-make" className="py-9 sm:py-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#171717]/10 pb-6">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#1D4ED8]">
              01 / Selected Output ▶
            </span>
            <h2 className="mt-1 text-3xl font-bold tracking-tight text-[#171717] sm:text-4xl">
              Things I{" "}
              <span className="font-hand text-5xl font-semibold text-[#1D4ED8]">
                make
              </span>
            </h2>
            <p className="mt-2 font-mono text-xs text-[#5C5852]">
              Some for clients, some for myself, all made with care.
            </p>
          </div>
        </div>

        {/* Featured Wide Entry: Void Studio directly on the paper canvas */}
        <div className="stagger-grid mb-12 border-b border-dashed border-[#171717]/15 pb-12">
          <button
            type="button"
            onClick={() => setSelectedItem(featured)}
            className="stagger-card group grid w-full grid-cols-1 items-center gap-8 text-left lg:grid-cols-12"
          >
            <div className="lg:col-span-6">
              <ProjectArtwork item={featured} />
            </div>
            <div className="flex flex-col justify-between px-1 lg:col-span-6">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#1D4ED8]">
                  Featured · {featured.category}
                </span>
                <h3 className="mt-2 font-hand text-4xl font-bold text-[#171717] sm:text-5xl">
                  {featured.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#5C5852]">
                  {featured.subtitle}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {featured.stats.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-[#171717]/12 bg-[#F4EFE6] px-3 py-1 font-mono text-[11px] text-[#171717]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#171717]/15 text-[#171717] transition-colors group-hover:border-[#1D4ED8] group-hover:bg-[#1D4ED8] group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </div>
          </button>
        </div>

        {/* 2x2 Borderless Grid directly on the paper canvas */}
        <div className="stagger-grid grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
          {rest.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className="stagger-card group flex flex-col text-left"
            >
              <ProjectArtwork item={item} />

              <div className="mt-4 flex items-start justify-between gap-3 px-1">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#1D4ED8]">
                    {item.badge}
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-[#171717] transition-colors group-hover:text-[#1D4ED8]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#5C5852]">
                    {item.subtitle}
                  </p>
                </div>
                <span className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#171717]/12 text-[#171717] transition-colors group-hover:border-[#1D4ED8] group-hover:bg-[#1D4ED8] group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-make-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171717]/55 p-4 backdrop-blur-sm"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="glass-pill relative w-full max-w-xl rounded-2xl bg-[#FAF7F2] p-6 text-[#171717] shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full border border-[#171717]/15 bg-white text-[#171717] hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <span className="font-mono text-[11px] uppercase tracking-widest text-[#1D4ED8]">
              {selectedItem.badge}
            </span>
            <h3
              id="modal-make-title"
              className="mt-2 text-2xl font-bold text-[#171717]"
            >
              {selectedItem.title}
            </h3>
            <p className="mt-1 font-hand text-2xl text-[#1D4ED8]">
              {selectedItem.handNote}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#171717]/85">
              {selectedItem.details}
            </p>
            <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {selectedItem.stats.map((stat) => (
                <div
                  key={stat}
                  className="rounded-xl border border-[#171717]/10 bg-white/80 p-3 font-mono text-xs font-medium text-[#171717]"
                >
                  {stat}
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center justify-end border-t border-[#171717]/10 pt-4">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="rounded-full bg-[#171717] px-4 py-1.5 font-mono text-xs text-white hover:bg-[#1D4ED8]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
