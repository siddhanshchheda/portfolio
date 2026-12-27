"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { LayoutGrid } from "lucide-react";
import { PORTFOLIO_OWNER } from "@/data/portfolio";
import { playModeClick } from "@/lib/soundEffects";
import { useDeskTheme } from "./DeskThemeContext";
import {
  BrowniePlateCutout,
  ClapperStoppedLive,
  ControllerGamingLive,
  DeskLampCutout,
  FountainPenCutout,
  JapaneseNotebookCutout,
  MidnightMacBookLive,
  MirrorCubeCutout,
  NewspaperClippingCutout,
  OrigamiSpacecraftCutout,
  SpotifyPodcastPopup,
  VintageCameraCutout,
} from "./FloatingArtifacts";

gsap.registerPlugin(Flip);

export function HeroSection() {
  const { soundEnabled } = useDeskTheme();
  const [organizedMode, setOrganizedMode] = useState(false);
  const heroContainerRef = useRef<HTMLDivElement>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);
  const mobileFlipStateRef = useRef<Flip.FlipState | null>(null);

  const handleToggleDesk = () => {
    playModeClick(soundEnabled);
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!prefersReduced && heroContainerRef.current) {
      const isDesktop = window.innerWidth >= 1024;
      if (isDesktop) {
        const targets =
          heroContainerRef.current.querySelectorAll<HTMLElement>(
            ".hero-glide-item"
          );
        gsap.killTweensOf(targets);
        flipStateRef.current = Flip.getState(targets);
      } else {
        const mobileTargets =
          heroContainerRef.current.querySelectorAll<HTMLElement>(
            ".mobile-glide-item"
          );
        gsap.killTweensOf(mobileTargets);
        mobileFlipStateRef.current = Flip.getState(mobileTargets);
      }
    }

    setOrganizedMode((prev) => !prev);
  };

  // Apply initial messy resting rotations and scales on mount (desktop + mobile)
  useLayoutEffect(() => {
    if (!heroContainerRef.current) return;
    const rotTargets =
      heroContainerRef.current.querySelectorAll<HTMLElement>(
        ".hero-glide-rot, .mobile-glide-rot"
      );
    rotTargets.forEach((el) => {
      const messyRot = Number(el.dataset.messyRot ?? 0);
      const messyScale = Number(el.dataset.messyScale ?? 1);
      gsap.set(el, { rotation: messyRot, scale: messyScale });
    });
  }, []);

  // Unified GSAP Flip + simultaneous path-rotation & scale glide + ink doodle draw/erase
  useLayoutEffect(() => {
    if (!heroContainerRef.current) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const doodleWrappers =
      heroContainerRef.current.querySelectorAll<HTMLElement>(".hero-doodle");
    const doodlePaths =
      heroContainerRef.current.querySelectorAll<SVGGeometryElement>(
        ".hero-doodle-path"
      );

    doodlePaths.forEach((path) => {
      const len = path.getTotalLength();
      path.style.strokeDasharray = `${len}`;
      if (prefersReduced) {
        path.style.strokeDashoffset = organizedMode ? `${len}` : "0";
      }
    });

    if (prefersReduced) {
      gsap.set(doodleWrappers, { opacity: organizedMode ? 0 : 1 });
      return;
    }

    if (organizedMode) {
      gsap.to(doodlePaths, {
        strokeDashoffset: (_, target) =>
          (target as SVGGeometryElement).getTotalLength(),
        duration: 0.28,
        ease: "power2.in",
        overwrite: "auto",
      });
      gsap.to(doodleWrappers, {
        opacity: 0,
        duration: 0.25,
        ease: "power2.in",
        overwrite: "auto",
      });
    } else if (flipStateRef.current) {
      gsap.fromTo(
        doodlePaths,
        {
          strokeDashoffset: (_, target) =>
            (target as SVGGeometryElement).getTotalLength(),
        },
        {
          strokeDashoffset: 0,
          duration: 0.45,
          delay: 0.48,
          ease: "power2.out",
          overwrite: "auto",
        }
      );
      gsap.to(doodleWrappers, {
        opacity: 1,
        duration: 0.35,
        delay: 0.45,
        ease: "power2.out",
        overwrite: "auto",
      });
    }

    const state = flipStateRef.current;
    if (state) {
      flipStateRef.current = null;

      Flip.from(state, {
        duration: 0.9,
        ease: "power3.inOut",
        stagger: 0.015,
        clearProps: "transform",
      });

      const rotTargets =
        heroContainerRef.current.querySelectorAll<HTMLElement>(
          ".hero-glide-rot"
        );
      rotTargets.forEach((el, idx) => {
        const targetRot = organizedMode
          ? Number(el.dataset.tidyRot ?? 0)
          : Number(el.dataset.messyRot ?? 0);
        const targetScale = organizedMode
          ? Number(el.dataset.tidyScale ?? 1)
          : Number(el.dataset.messyScale ?? 1);
        gsap.to(el, {
          rotation: targetRot,
          scale: targetScale,
          duration: 0.9,
          ease: "power3.inOut",
          delay: idx * 0.015,
          overwrite: "auto",
        });
      });
    }

    const mobileState = mobileFlipStateRef.current;
    if (mobileState) {
      mobileFlipStateRef.current = null;

      Flip.from(mobileState, {
        duration: 0.85,
        ease: "power3.inOut",
        stagger: 0.015,
        clearProps: "transform",
      });

      const mobileRotTargets =
        heroContainerRef.current.querySelectorAll<HTMLElement>(
          ".mobile-glide-rot"
        );
      mobileRotTargets.forEach((el, idx) => {
        const targetRot = organizedMode
          ? Number(el.dataset.tidyRot ?? 0)
          : Number(el.dataset.messyRot ?? 0);
        const targetScale = organizedMode
          ? Number(el.dataset.tidyScale ?? 1)
          : Number(el.dataset.messyScale ?? 1);
        gsap.to(el, {
          rotation: targetRot,
          scale: targetScale,
          duration: 0.85,
          ease: "power3.inOut",
          delay: idx * 0.015,
          overwrite: "auto",
        });
      });
    }
  }, [organizedMode]);

  return (
    <section
      id="top"
      className="relative flex min-h-[760px] flex-col justify-center overflow-hidden sm:min-h-[820px] lg:min-h-[94vh]"
    >
      <div
        ref={heroContainerRef}
        className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center px-4 py-12 sm:px-8"
      >
        {/* Desktop Perimeter Clusters — Balanced Architectural Knolling Grid in Tidy Mode */}
        <div className="pointer-events-none absolute inset-0 hidden lg:block">
          {/* TOP & LEFT CLUSTER */}
          <div
            data-flip-id="lamp"
            className={`hero-lamp-intro hero-glide-item pointer-events-auto absolute z-20 ${
              organizedMode ? "top-5 left-6" : "top-2 left-6"
            }`}
          >
            <div className="hero-glide-rot" data-messy-rot="0" data-tidy-rot="0">
              <DeskLampCutout />
            </div>
          </div>

          <div
            data-flip-id="newspaper"
            data-enter="top-left"
            className={`hero-drop-prop hero-glide-item pointer-events-auto absolute z-10 ${
              organizedMode ? "top-7 left-[195px]" : "top-14 left-[17%]"
            }`}
          >
            <div className="hero-glide-rot" data-messy-rot="-6" data-tidy-rot="0">
              <NewspaperClippingCutout organizedMode={organizedMode} />
            </div>
          </div>

          <div
            data-flip-id="spacecraft"
            data-enter="top-right"
            className={`hero-drop-prop hero-glide-item pointer-events-auto absolute z-10 ${
              organizedMode ? "top-7 left-[430px]" : "top-10 right-[23%]"
            }`}
          >
            <div className="hero-glide-rot" data-messy-rot="12" data-tidy-rot="0">
              <OrigamiSpacecraftCutout organizedMode={organizedMode} />
            </div>
          </div>

          {/* Midnight MacBook Air */}
          <div
            data-flip-id="macbook"
            data-enter="left"
            className={`hero-drop-prop hero-glide-item pointer-events-auto absolute z-10 ${
              organizedMode ? "top-[27%] left-5" : "top-[31%] left-4"
            }`}
          >
            <div className="hero-glide-rot" data-messy-rot="-6" data-tidy-rot="0">
              <MidnightMacBookLive organizedMode={organizedMode} />
            </div>
          </div>

          <div
            data-flip-id="camera"
            data-enter="bottom-left"
            className={`hero-drop-prop hero-glide-item pointer-events-auto absolute z-20 ${
              organizedMode ? "bottom-6 left-6" : "bottom-12 left-6"
            }`}
          >
            <div className="hero-glide-rot" data-messy-rot="6" data-tidy-rot="0">
              <VintageCameraCutout organizedMode={organizedMode} />
            </div>
          </div>

          <div
            data-flip-id="clapper"
            data-enter="bottom-left"
            className={`hero-drop-prop hero-glide-item pointer-events-auto absolute z-20 ${
              organizedMode ? "bottom-6 left-[220px]" : "bottom-4 left-[18%]"
            }`}
          >
            <div className="hero-glide-rot" data-messy-rot="-6" data-tidy-rot="0">
              <ClapperStoppedLive organizedMode={organizedMode} />
            </div>
          </div>

          {/* RIGHT COLUMN & CENTER — Evenly Spaced 4-Item Right Column in Tidy Mode */}
          <div
            data-flip-id="cube"
            data-enter="top-left"
            className={`hero-drop-prop hero-glide-item pointer-events-auto absolute z-20 ${
              organizedMode ? "top-[52%] right-20" : "top-4 left-[33%]"
            }`}
          >
            <div className="hero-glide-rot" data-messy-rot="-12" data-tidy-rot="0">
              <MirrorCubeCutout organizedMode={organizedMode} />
            </div>
          </div>

          <div
            data-flip-id="spotify"
            data-enter="top-right"
            className={`hero-drop-prop hero-glide-item pointer-events-auto absolute z-20 ${
              organizedMode ? "top-6 right-16" : "top-6 right-10"
            }`}
          >
            <div className="hero-glide-rot" data-messy-rot="3" data-tidy-rot="0">
              <SpotifyPodcastPopup organizedMode={organizedMode} />
            </div>
          </div>

          {/* Japanese Notebook glides from Mid-Right to Center (scales 0.69 <-> 1 in lockstep) */}
          <div
            data-flip-id="notebook"
            data-enter="right"
            className={`hero-drop-prop hero-glide-item pointer-events-auto absolute z-20 ${
              organizedMode
                ? "top-[43%] left-[calc(50%-195px)]"
                : "top-[24%] -right-4"
            }`}
          >
            <div
              className="hero-glide-rot"
              data-messy-rot="-6"
              data-tidy-rot="0"
              data-messy-scale="0.69"
              data-tidy-scale="1"
            >
              <JapaneseNotebookCutout
                isDrawingMode={organizedMode}
                organizedMode={organizedMode}
              />
            </div>
          </div>

          {/* Subtle hand-drawn desk doodles (3 stationery pen inks) */}
          <div
            aria-hidden="true"
            className="hero-doodle pointer-events-none absolute top-[21%] right-[13%] select-none text-[#C2410C]/65"
          >
            <svg viewBox="0 0 90 50" fill="none" className="h-10 w-20">
              <path
                d="M8 38 C 28 36, 44 26, 62 10"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                className="hero-doodle-path"
              />
              <path
                d="M54 9 L64 9 L62 19"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="hero-doodle-path"
              />
            </svg>
            <span className="font-hand -mt-2 block text-[14px] text-[#C2410C]/75">
              listen!
            </span>
          </div>

          <div
            aria-hidden="true"
            className="hero-doodle pointer-events-none absolute bottom-[22%] left-[33%] select-none text-[#15803D]/55"
          >
            <svg viewBox="0 0 60 44" fill="none" className="h-9 w-12">
              <path
                d="M10 30 C 16 14, 34 12, 30 24 C 27 32, 18 26, 26 16 C 34 6, 48 14, 52 24"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                className="hero-doodle-path"
              />
            </svg>
          </div>

          <div
            aria-hidden="true"
            className="hero-doodle pointer-events-none absolute right-[36%] bottom-8 hidden select-none items-center gap-1.5 text-[#C2410C]/60 lg:flex"
          >
            <span className="font-hand text-[14px]">scroll</span>
            <svg viewBox="0 0 24 28" fill="none" className="h-6 w-5">
              <path
                d="M12 3 C11 10, 13 17, 12 24"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                className="hero-doodle-path"
              />
              <path
                d="M7 19 L12 25 L17 19"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="hero-doodle-path"
              />
            </svg>
          </div>

          <div
            data-flip-id="pen"
            data-enter="right"
            className={`hero-drop-prop hero-glide-item pointer-events-auto absolute z-20 ${
              organizedMode
                ? "top-[51%] left-[calc(50%+215px)]"
                : "top-[33%] left-[calc(100%-310px)]"
            }`}
          >
            <div className="hero-glide-rot" data-messy-rot="18" data-tidy-rot="0">
              <FountainPenCutout organizedMode={organizedMode} />
            </div>
          </div>

          {/* Mid-Right in Tidy Mode: Brownie Plate */}
          <div
            data-flip-id="brownie"
            data-enter="bottom-right"
            className={`hero-drop-prop hero-glide-item pointer-events-auto absolute z-20 ${
              organizedMode ? "top-[26%] right-16" : "bottom-4 right-6"
            }`}
          >
            <div className="hero-glide-rot" data-messy-rot="6" data-tidy-rot="0">
              <BrowniePlateCutout organizedMode={organizedMode} />
            </div>
          </div>

          {/* Bottom-Right in Tidy Mode: Gaming Controller */}
          <div
            data-flip-id="controller"
            data-enter="bottom-right"
            className={`hero-drop-prop hero-glide-item pointer-events-auto absolute z-20 ${
              organizedMode ? "bottom-7 right-14" : "bottom-8 right-[21%]"
            }`}
          >
            <div className="hero-glide-rot" data-messy-rot="-12" data-tidy-rot="0">
              <ControllerGamingLive organizedMode={organizedMode} />
            </div>
          </div>
        </div>

        {/* Mobile Perimeter Collage & Smooth Flip Glide (< lg only — Desktop untouched) */}
        <div className="pointer-events-none absolute inset-0 lg:hidden">
          {/* Top Mobile Row */}
          <div
            data-flip-id="m-lamp"
            className={`mobile-glide-item pointer-events-auto absolute z-20 ${
              organizedMode ? "top-3 left-2" : "top-6 -left-3"
            }`}
          >
            <div
              className="mobile-glide-rot origin-top-left"
              data-messy-rot="0"
              data-tidy-rot="0"
              data-messy-scale="0.62"
              data-tidy-scale="0.65"
            >
              <DeskLampCutout />
            </div>
          </div>

          <div
            data-flip-id="m-cube"
            className={`mobile-glide-item pointer-events-auto absolute z-10 ${
              organizedMode ? "top-4 left-[41%]" : "top-8 left-[37%]"
            }`}
          >
            <div
              className="mobile-glide-rot"
              data-messy-rot="-12"
              data-tidy-rot="0"
              data-messy-scale="0.72"
              data-tidy-scale="0.75"
            >
              <MirrorCubeCutout organizedMode={organizedMode} />
            </div>
          </div>

          <div
            data-flip-id="m-spacecraft"
            className={`mobile-glide-item pointer-events-auto absolute z-10 ${
              organizedMode ? "top-3 right-2" : "top-6 -right-2"
            }`}
          >
            <div
              className="mobile-glide-rot origin-top-right"
              data-messy-rot="12"
              data-tidy-rot="0"
              data-messy-scale="0.66"
              data-tidy-scale="0.68"
            >
              <OrigamiSpacecraftCutout organizedMode={organizedMode} />
            </div>
          </div>

          {/* Side-Peeking Elements around Siddhansh */}
          <div
            data-flip-id="m-macbook"
            className={`mobile-glide-item pointer-events-auto absolute ${
              organizedMode
                ? "top-[21%] -left-[340px] z-10"
                : "top-[21%] -left-[150px] z-40"
            }`}
          >
            <div
              className="mobile-glide-rot origin-left"
              data-messy-rot="-8"
              data-tidy-rot="0"
              data-messy-scale="0.82"
              data-tidy-scale="0.7"
            >
              <MidnightMacBookLive organizedMode={organizedMode} />
            </div>
          </div>

          {/* Japanese Notebook half-peeking from right in Messy -> glides to dead center in Tidy */}
          <div
            data-flip-id="m-notebook"
            className={`mobile-glide-item pointer-events-auto absolute z-20 ${
              organizedMode
                ? "top-[38%] left-[calc(50%-180px)]"
                : "top-[26%] -right-28"
            }`}
          >
            <div
              className="mobile-glide-rot origin-center"
              data-messy-rot="-8"
              data-tidy-rot="0"
              data-messy-scale="0.52"
              data-tidy-scale="0.86"
            >
              <JapaneseNotebookCutout
                isDrawingMode={organizedMode}
                organizedMode={organizedMode}
              />
            </div>
          </div>

          {/* Bottom Mobile Row */}
          <div
            data-flip-id="m-spotify"
            className={`mobile-glide-item pointer-events-auto absolute z-40 ${
              organizedMode ? "bottom-[142px] left-2" : "bottom-[148px] -right-3"
            }`}
          >
            <div
              className="mobile-glide-rot origin-bottom-left"
              data-messy-rot="3"
              data-tidy-rot="0"
              data-messy-scale="0.72"
              data-tidy-scale="0.72"
            >
              <SpotifyPodcastPopup organizedMode={organizedMode} />
            </div>
          </div>

          <div
            data-flip-id="m-clapper"
            className={`mobile-glide-item pointer-events-auto absolute z-40 ${
              organizedMode ? "bottom-[138px] right-3" : "bottom-[82px] left-2"
            }`}
          >
            <div
              className="mobile-glide-rot origin-bottom-right"
              data-messy-rot="-6"
              data-tidy-rot="0"
              data-messy-scale="0.6"
              data-tidy-scale="0.58"
            >
              <ClapperStoppedLive organizedMode={organizedMode} />
            </div>
          </div>

          <div
            data-flip-id="m-brownie"
            className={`mobile-glide-item pointer-events-auto absolute z-20 ${
              organizedMode ? "bottom-6 right-4" : "bottom-[66px] right-2"
            }`}
          >
            <div
              className="mobile-glide-rot origin-bottom-right"
              data-messy-rot="6"
              data-tidy-rot="0"
              data-messy-scale="0.56"
              data-tidy-scale="0.52"
            >
              <BrowniePlateCutout organizedMode={organizedMode} />
            </div>
          </div>

          <div
            data-flip-id="m-camera"
            className={`mobile-glide-item pointer-events-auto absolute z-30 ${
              organizedMode ? "bottom-6 left-4" : "bottom-[225px] left-2"
            }`}
          >
            <div
              className="mobile-glide-rot origin-bottom-left"
              data-messy-rot="6"
              data-tidy-rot="0"
              data-messy-scale="0.56"
              data-tidy-scale="0.52"
            >
              <VintageCameraCutout organizedMode={organizedMode} />
            </div>
          </div>
        </div>

        {/* Center Stack */}
        <div
          data-flip-id="center-stack"
          className={`hero-glide-item mobile-glide-item relative z-30 flex max-w-[580px] flex-col items-center text-center ${
            organizedMode
              ? "-mt-[335px] sm:-mt-[370px] lg:-mt-[340px]"
              : "-mt-16 sm:-mt-20 lg:mt-0"
          }`}
        >
          <h1 className="hero-name-intro font-hand text-[68px] leading-[1.1] font-normal tracking-tight text-[#3E3E42] sm:text-[85px]">
            {PORTFOLIO_OWNER.heroName}
          </h1>

          <p className="hero-name-intro mt-5 font-mono text-[15px] leading-[1.5] font-normal text-[#47443F] sm:text-[16px]">
            {PORTFOLIO_OWNER.heroSubheading}
          </p>

          <p className="hero-name-intro mt-0.5 font-mono text-[12px] leading-[1.5] italic text-[#47443F]">
            {PORTFOLIO_OWNER.heroRoleLine}
          </p>

          <svg
            viewBox="0 0 90 18"
            fill="none"
            aria-hidden="true"
            className="hero-doodle mt-4 h-3.5 w-20 text-[#1D4ED8]/55"
          >
            <path
              d="M4 10 C 18 2, 32 16, 46 8 C 60 2, 74 14, 86 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="hero-doodle-path"
            />
          </svg>

        </div>

        {/* Bottom-Centered 48x48 Square Control Button */}
        <div className="absolute bottom-10 z-20 flex items-center justify-center lg:bottom-11">
          <button
            type="button"
            onClick={handleToggleDesk}
            aria-pressed={organizedMode}
            aria-label={organizedMode ? "messy desk" : "tidy & draw"}
            className={`group relative flex h-12 w-12 items-center justify-center rounded-xl border transition-all duration-200 hover:-translate-y-0.5 hover:-rotate-3 ${
              organizedMode
                ? "border-[#1D4ED8] bg-[#1D4ED8] text-white"
                : "border-[#E7E6DE] bg-[#F3F1EC] text-[#171717] hover:bg-[#E9E6DD]"
            }`}
          >
            <LayoutGrid className="h-5 w-5" aria-hidden="true" />
            <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#171717] px-2.5 py-0.5 font-mono text-[10px] text-white opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
              {organizedMode ? "messy desk" : "tidy & draw"}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
