"use client";

import React, { useEffect, useRef, useState } from "react";
import { Eraser, Pause, Play } from "lucide-react";
import {
  playCameraShutter,
  playClapperSnap,
  playControllerClick,
  playCubeTurn,
  playMacKey,
  playPageFlip,
  playPaperLift,
  playSpacecraftWhoosh,
  playSparkleChime,
} from "@/lib/soundEffects";
import { useDeskTheme } from "./DeskThemeContext";

const JACKIE_SPRING =
  "transition-[transform,filter] duration-500 ease-[cubic-bezier(0.34,1.45,0.64,1)] will-change-transform";

/** Minimalist Desk Lamp (/images/desk-lamp.png) — pulling the cord makes ONLY the lamp glow */
export function DeskLampCutout({ className = "" }: { className?: string }) {
  const { lampLit, toggleLamp } = useDeskTheme();
  const [pulled, setPulled] = useState(false);

  const handlePull = () => {
    setPulled(true);
    toggleLamp();
    setTimeout(() => setPulled(false), 240);
  };

  return (
    <div className={`relative select-none ${className}`}>
      {/* Soft, unclipped warm pool of light radiating downward-left from underneath the shade */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-[46%] left-[4%] h-60 w-60 rounded-full transition-all duration-500 ${
          lampLit ? "scale-100 opacity-100" : "scale-90 opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(ellipse 65% 75% at 52% 35%, rgba(254, 240, 138, 0.55) 0%, rgba(251, 191, 36, 0.28) 32%, rgba(245, 158, 11, 0.09) 56%, transparent 74%)",
          filter: "blur(18px)",
        }}
      />

      <div className="cutout-silhouette relative w-36 sm:w-44">
        {/* Warm bulb glow tucked underneath the shade rim (z-0 behind the opaque black shade) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-[62%] left-[41%] z-0 h-8 w-12 rotate-[18deg] rounded-full bg-[#FEF08A]/90 blur-[6px] transition-opacity duration-300 ${
            lampLit ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/desk-lamp.png"
          alt="Minimalist desk lamp"
          draggable={false}
          className="relative z-10 h-auto w-full select-none object-contain"
        />

        {/* Smooth Pull-Down & Pull-Up Brass Beaded Pull-Chain hanging from the brass rim */}
        <button
          type="button"
          onClick={handlePull}
          aria-pressed={lampLit}
          aria-label={lampLit ? "Turn lamp glow off" : "Turn lamp glow on"}
          style={{
            transform: pulled ? "translateY(14px)" : "translateY(0px)",
            transition: "transform 0.24s cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}
          className="group absolute top-[70%] left-[48%] z-20 flex h-20 w-7 cursor-pointer flex-col items-center border-0 bg-transparent p-0 hover:translate-y-1 focus-visible:outline-2 focus-visible:outline-[#1D4ED8]"
        >
          <span
            aria-hidden="true"
            className="h-10 w-[2px] border-l-2 border-dotted border-[#D4AF37]"
          />
          <span
            aria-hidden="true"
            className="h-3.5 w-2.5 rounded-full border border-[#78350F]/60 bg-gradient-to-b from-[#FEF08A] to-[#D4AF37] shadow-sm"
          />
        </button>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-[82%] left-[60%] -rotate-6 font-note text-lg text-[#5C5852]"
        >
          ← pull
        </span>
      </div>
    </div>
  );
}

/** Larger Midnight MacBook Air (480px) — Shrunk typing screen strictly inside bezel */
export function MidnightMacBookLive({
  organizedMode = false,
  className = "",
}: {
  organizedMode?: boolean;
  className?: string;
}) {
  const { soundEnabled } = useDeskTheme();
  const [pausedByHover, setPausedByHover] = useState(false);

  const codeLines = [
    "const studio = 'Void Studio';",
    "const craft = ['web', 'brand', 'film'];",
    "export default () => build(craft);",
  ];
  const fullText = codeLines.join("\n");
  const [charCount, setCharCount] = useState(24);

  useEffect(() => {
    if (pausedByHover) return;
    const timer = setInterval(() => {
      setCharCount((prev) => (prev >= fullText.length ? 8 : prev + 1));
    }, 95);
    return () => clearInterval(timer);
  }, [fullText.length, pausedByHover]);

  const visibleCode = fullText.slice(0, charCount);

  return (
    <a
      href="https://voidstudio.in"
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => {
        setPausedByHover(true);
        playMacKey(soundEnabled);
      }}
      onMouseLeave={() => setPausedByHover(false)}
      aria-label="Midnight MacBook Air — Visit Void Studio"
      className={`cutout-silhouette relative block w-72 sm:w-96 lg:w-[460px] ${JACKIE_SPRING} ${
        organizedMode
          ? "hover:-translate-y-1.5 hover:scale-[1.03]"
          : "hover:z-30 hover:rotate-3 hover:-translate-y-2 hover:scale-[1.04]"
      } ${className}`}
    >
      <div className="relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/midnight-macbook.png"
          alt="Midnight Apple MacBook Air running live coding session"
          draggable={false}
          className="h-auto w-full select-none object-contain"
        />

        {/* Shrunk & inset safely inside all 4 corners of the dark screen bezel */}
        <div className="pointer-events-none absolute top-[9.8%] left-[25.5%] h-[33.5%] w-[49%] overflow-hidden rounded-[3px] bg-[#0B1120] p-2 font-mono text-[8px] leading-[1.4] text-[#93C5FD] sm:p-2.5 sm:text-[9.5px]">
          <div className="mb-1 flex items-center justify-between opacity-85">
            <div className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#EF4444]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
              <span className="ml-1 text-[7.5px] text-slate-400">
                void-studio.tsx
              </span>
            </div>
            <span className="text-[7.5px] text-[#FEF08A]">
              {pausedByHover ? "PAUSED" : "LIVE"}
            </span>
          </div>
          <pre className="whitespace-pre-wrap text-left font-mono">
            {visibleCode}
            <span
              className={`inline-block h-2.5 w-1 bg-[#60A5FA] align-middle ${
                pausedByHover ? "opacity-100" : "animate-pulse"
              }`}
            />
          </pre>
        </div>
      </div>
    </a>
  );
}

/** Real Photographic Cinema Clapperboard (STOPPED · 24FPS) */
export function ClapperStoppedLive({
  organizedMode = false,
  className = "",
}: {
  organizedMode?: boolean;
  className?: string;
}) {
  const { soundEnabled } = useDeskTheme();

  return (
    <a
      href="https://youtu.be/zxxkJkG_H3A?si=51692coScFEb3Twg"
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => playClapperSnap(soundEnabled)}
      aria-label="Watch STOPPED short film on YouTube"
      className={`cutout-silhouette relative block w-40 sm:w-44 lg:w-[190px] ${JACKIE_SPRING} ${
        organizedMode
          ? "hover:-translate-y-1.5 hover:scale-105"
          : "hover:z-30 hover:rotate-4 hover:-translate-y-2 hover:scale-108"
      } ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/clapper-real.png"
        alt="STOPPED 24FPS cinema clapperboard"
        draggable={false}
        className="h-auto w-full select-none object-contain"
      />
    </a>
  );
}

/** Gaming Controller — distinct rotate & lift + click sound */
export function ControllerGamingLive({
  organizedMode = false,
  className = "",
}: {
  organizedMode?: boolean;
  className?: string;
}) {
  const { soundEnabled } = useDeskTheme();

  return (
    <a
      href="https://www.youtube.com/@immortaldead7"
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => playControllerClick(soundEnabled)}
      aria-label="Visit Immortal Dead on YouTube"
      className={`cutout-silhouette relative block w-40 sm:w-44 lg:w-[185px] ${JACKIE_SPRING} ${
        organizedMode
          ? "hover:-translate-y-1.5 hover:scale-105"
          : "hover:z-30 hover:rotate-6 hover:-translate-y-2 hover:scale-108"
      } ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/controller.png"
        alt="Gaming controller for Immortal Dead"
        draggable={false}
        className="h-auto w-full select-none object-contain"
      />
    </a>
  );
}

/** Spotify Podcast Popup */
export function SpotifyPodcastPopup({
  organizedMode = false,
  className = "",
}: {
  organizedMode?: boolean;
  className?: string;
}) {
  const { soundEnabled } = useDeskTheme();
  const [isPlaying, setIsPlaying] = useState(true);
  const [seconds, setSeconds] = useState(84);
  const totalSeconds = 248;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setSeconds((prev) => (prev + 1 >= totalSeconds ? 0 : prev + 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${m}:${rem.toString().padStart(2, "0")}`;
  };

  const progress = Math.round((seconds / totalSeconds) * 100);

  return (
    <div
      onMouseEnter={() => playPaperLift(soundEnabled)}
      className={`cutout-silhouette w-60 rounded-2xl bg-[#121212] p-3 text-white sm:w-64 ${JACKIE_SPRING} ${
        organizedMode
          ? "hover:-translate-y-1.5 hover:scale-105"
          : "hover:z-30 hover:-rotate-3 hover:-translate-y-2 hover:scale-105"
      } ${className}`}
    >
      <div className="flex items-center gap-3">
        <a
          href="https://open.spotify.com/show/1G7thXWqDXJTubxwEubnVO?si=90bd91f65e8c4d75"
          target="_blank"
          rel="noopener noreferrer"
          className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg"
          title="Listen to A Curious Mind on Spotify"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/a-curious-mind.jpg"
            alt="A Curious Mind Podcast Cover"
            draggable={false}
            className="h-full w-full object-cover"
          />
        </a>

        <a
          href="https://open.spotify.com/show/1G7thXWqDXJTubxwEubnVO?si=90bd91f65e8c4d75"
          target="_blank"
          rel="noopener noreferrer"
          className="min-w-0 flex-1 text-left"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-[#1DB954]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1DB954]" />
              Spotify
            </span>
            <span className="whitespace-nowrap font-mono text-[9px] text-white/60">
              {formatTime(seconds)} / 4:08
            </span>
          </div>
          <p className="truncate text-xs font-bold text-white">
            A Curious Mind
          </p>
          <p className="truncate font-mono text-[10px] text-white/65">
            Every Sunday
          </p>
        </a>

        <button
          type="button"
          onClick={() => setIsPlaying((p) => !p)}
          aria-label={isPlaying ? "Pause podcast preview" : "Play podcast preview"}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1DB954] text-[#121212] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
          ) : (
            <Play
              className="h-3.5 w-3.5 translate-x-[0.5px] fill-current"
              aria-hidden="true"
            />
          )}
        </button>
      </div>

      <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-white/15">
        <div
          className="h-full rounded-full bg-[#1DB954] transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

/** Separate Japanese Bound Notebook */
export function JapaneseNotebookCutout({
  isDrawingMode = false,
  organizedMode = false,
  className = "",
}: {
  isDrawingMode?: boolean;
  organizedMode?: boolean;
  className?: string;
}) {
  const { soundEnabled } = useDeskTheme();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);

  const startDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingMode || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    ctx.beginPath();
    ctx.moveTo(
      ((e.clientX - rect.left) / rect.width) * canvas.width,
      ((e.clientY - rect.top) / rect.height) * canvas.height
    );
  };

  const draw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !isDrawingMode || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.lineWidth = 2.8;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#1D4ED8";
    ctx.lineTo(
      ((e.clientX - rect.left) / rect.width) * canvas.width,
      ((e.clientY - rect.top) / rect.height) * canvas.height
    );
    ctx.stroke();
  };

  const stopDraw = () => {
    drawingRef.current = false;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx?.clearRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <div
      onMouseEnter={() => {
        if (!isDrawingMode) playPageFlip(soundEnabled);
      }}
      className={`cutout-silhouette relative w-full max-w-[360px] select-none transition-[transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:w-[390px] lg:max-w-none ${
        !isDrawingMode && !organizedMode
          ? "hover:z-30 hover:rotate-3 hover:-translate-y-2 hover:scale-106"
          : ""
      } ${className}`}
    >
      {/* Real stitched Japanese cream notebook photo */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/notebook-only.png"
        alt="Japanese thread-bound cream notebook"
        draggable={false}
        className="h-auto w-full object-contain"
      />

      {/* Drawing UI smoothly fades in when glided to center */}
      <div
        className={`transition-opacity duration-300 ${
          isDrawingMode ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="pointer-events-none absolute top-[9%] right-[7%] left-[7%] z-20 flex items-center justify-between px-2">
          <span className="font-hand text-xl font-bold text-[#1D4ED8] sm:text-2xl">
            let the ideas flow...
          </span>
          <button
            type="button"
            onClick={clearCanvas}
            className="pointer-events-auto inline-flex items-center gap-1 rounded-full bg-[#171717]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#171717] transition-colors hover:bg-[#1D4ED8] hover:text-white"
          >
            <Eraser className="h-3 w-3" aria-hidden="true" />
            <span>Clear</span>
          </button>
        </div>

        <canvas
          ref={canvasRef}
          width={380}
          height={210}
          onPointerDown={startDraw}
          onPointerMove={draw}
          onPointerUp={stopDraw}
          onPointerCancel={stopDraw}
          className="absolute top-[18%] left-[7%] z-10 h-[73%] w-[86%] cursor-crosshair touch-none"
        />
      </div>
    </div>
  );
}

/** Separate Fountain Pen Element */
export function FountainPenCutout({
  organizedMode = false,
  className = "",
}: {
  organizedMode?: boolean;
  className?: string;
}) {
  const { soundEnabled } = useDeskTheme();
  return (
    <div
      onMouseEnter={() => playPaperLift(soundEnabled)}
      className={`cutout-silhouette w-8 sm:w-10 ${JACKIE_SPRING} ${
        organizedMode
          ? "hover:-translate-y-1.5 hover:scale-110"
          : "hover:z-30 hover:-rotate-8 hover:-translate-y-2.5 hover:scale-112"
      } ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/fountain-pen.png"
        alt="Matte black fountain pen"
        draggable={false}
        className="h-auto w-full select-none object-contain"
      />
    </div>
  );
}

/** Realistic Silver Mirror Cube Studio Photo */
export function MirrorCubeCutout({
  organizedMode = false,
  className = "",
}: {
  organizedMode?: boolean;
  className?: string;
}) {
  const { soundEnabled } = useDeskTheme();

  return (
    <div
      onMouseEnter={() => playCubeTurn(soundEnabled)}
      className={`cutout-silhouette w-20 sm:w-24 ${JACKIE_SPRING} ${
        organizedMode
          ? "hover:-translate-y-1.5 hover:scale-110"
          : "hover:z-30 hover:rotate-[16deg] hover:-translate-y-2.5 hover:scale-110"
      } ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/mirror-cube-clean.png"
        alt="Silver Rubik's Mirror Cube"
        draggable={false}
        className="h-auto w-full select-none object-contain"
      />
    </div>
  );
}

export function OrigamiSpacecraftCutout({
  organizedMode = false,
  className = "",
}: {
  organizedMode?: boolean;
  className?: string;
}) {
  const { soundEnabled } = useDeskTheme();
  return (
    <div
      onMouseEnter={() => playSpacecraftWhoosh(soundEnabled)}
      className={`cutout-silhouette relative w-28 sm:w-32 ${JACKIE_SPRING} ${
        organizedMode
          ? "hover:-translate-y-1.5 hover:scale-105"
          : "hover:z-30 hover:-rotate-8 hover:-translate-y-3 hover:scale-110"
      } ${className}`}
    >
      {/* Hand-drawn dashed flight trail showing the spacecraft flying */}
      <svg
        viewBox="0 0 110 70"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -left-16 h-16 w-24 text-[#1D4ED8]/65"
      >
        <path
          d="M6 62 C 30 58, 32 30, 52 34 C 66 36, 56 54, 44 46 C 34 40, 62 18, 98 8"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="4 5"
        />
      </svg>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/origami-spacecraft.png"
        alt="Paper origami spacecraft"
        draggable={false}
        className="relative z-10 h-auto w-full select-none object-contain"
      />
    </div>
  );
}

export function VintageCameraCutout({
  organizedMode = false,
  className = "",
}: {
  organizedMode?: boolean;
  className?: string;
}) {
  const { soundEnabled } = useDeskTheme();
  return (
    <div
      onMouseEnter={() => playCameraShutter(soundEnabled)}
      className={`cutout-silhouette w-36 sm:w-40 lg:w-[175px] ${JACKIE_SPRING} ${
        organizedMode
          ? "hover:-translate-y-1.5 hover:scale-105"
          : "hover:z-30 hover:-rotate-4 hover:-translate-y-2 hover:scale-108"
      } ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/vintage-camera.png"
        alt="Vintage 35mm rangefinder camera"
        draggable={false}
        className="h-auto w-full select-none object-contain"
      />
    </div>
  );
}

export function BrowniePlateCutout({
  organizedMode = false,
  className = "",
}: {
  organizedMode?: boolean;
  className?: string;
}) {
  const { soundEnabled } = useDeskTheme();
  return (
    <div
      onMouseEnter={() => playSparkleChime(soundEnabled)}
      className={`cutout-silhouette w-36 sm:w-44 ${JACKIE_SPRING} ${
        organizedMode
          ? "hover:-translate-y-1.5 hover:scale-105"
          : "hover:z-30 hover:-rotate-5 hover:-translate-y-2 hover:scale-108"
      } ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/brownie-plate.png"
        alt="Fudgy chocolate brownie on ceramic plate"
        draggable={false}
        className="h-auto w-full select-none object-contain"
      />
    </div>
  );
}

/** Realistic Jackie Hu-style Torn Newspaper Clipping Cutout */
export function NewspaperClippingCutout({
  organizedMode = false,
  className = "",
}: {
  organizedMode?: boolean;
  className?: string;
}) {
  const { soundEnabled } = useDeskTheme();

  return (
    <div
      onMouseEnter={() => playPageFlip(soundEnabled)}
      className={`relative w-44 select-none overflow-hidden px-3.5 pt-2.5 pb-4 text-left text-[#22201D] ${JACKIE_SPRING} ${
        organizedMode
          ? "hover:-translate-y-1.5 hover:scale-105"
          : "hover:z-30 hover:rotate-4 hover:-translate-y-2 hover:scale-106"
      } ${className}`}
      style={{
        backgroundColor: "#EAE3D2",
        backgroundImage:
          "radial-gradient(rgba(34, 32, 29, 0.05) 1px, transparent 0), linear-gradient(175deg, rgba(255,255,255,0.22) 0%, rgba(180,168,145,0.18) 100%)",
        backgroundSize: "6px 6px, 100% 100%",
        filter: "drop-shadow(0 4px 8px rgba(23, 23, 23, 0.14))",
        clipPath:
          "polygon(0% 0%, 96% 1%, 99% 18%, 95% 36%, 100% 54%, 94% 72%, 98% 89%, 86% 97%, 72% 94%, 56% 99%, 40% 95%, 24% 100%, 10% 95%, 0% 98%)",
      }}
    >
      <p className="font-serif text-[10px] leading-tight text-[#47443F]/85">
        from natural curiosity, or tru
      </p>
      <p className="mt-1 flex items-baseline gap-1.5 font-sans text-lg leading-none font-bold tracking-tight text-[#171717]">
        <span>Maker</span>
        <span className="font-mono text-[10px] font-normal italic text-[#5C5852]">
          /ˈmeɪ.kər/
        </span>
      </p>
      <p className="mt-1.5 font-serif text-[10.5px] leading-[1.35] text-[#2F2D29]">
        Events and ideas happ
        <br />
        while building. Learning
        <br />
        by making things real.
      </p>
    </div>
  );
}
