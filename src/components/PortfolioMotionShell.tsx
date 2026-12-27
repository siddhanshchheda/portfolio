"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function PortfolioMotionShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        // 1. Center name & subtitle glide gently into place
        tl.from(".hero-name-intro", {
          y: 24,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          clearProps: "transform",
        });

        // 2. Desk Lamp glides in smoothly from top-left
        tl.fromTo(
          ".hero-lamp-intro",
          { x: -75, y: -55, opacity: 0 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          "-=0.45"
        );

        // 3. Every desk prop glides smoothly onto the table from its natural outer edge
        const props = gsap.utils.toArray<HTMLElement>(".hero-drop-prop");
        props.forEach((prop, idx) => {
          const dir = prop.dataset.enter || "left";
          let fromX = 0;
          let fromY = 0;
          if (dir.includes("left")) fromX = -95;
          if (dir.includes("right")) fromX = 95;
          if (dir.includes("top")) fromY = -65;
          if (dir.includes("bottom")) fromY = 65;

          tl.fromTo(
            prop,
            {
              x: fromX,
              y: fromY,
              opacity: 0,
              rotation: dir.includes("left") ? -6 : 6,
            },
            {
              x: 0,
              y: 0,
              opacity: 1,
              rotation: 0,
              duration: 0.95,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            idx === 0 ? "-=0.65" : "<0.055"
          );
        });

        // 4. Scroll-triggered staggered glide-up for lower sections
        const grids = gsap.utils.toArray<HTMLElement>(".stagger-grid");
        grids.forEach((grid) => {
          const cards = grid.querySelectorAll(".stagger-card");
          if (!cards.length) return;
          gsap.fromTo(
            cards,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.09,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: grid,
                start: "top 92%",
                once: true,
              },
            }
          );
        });

        requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });
      }, containerRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen">
      {children}
    </div>
  );
}
