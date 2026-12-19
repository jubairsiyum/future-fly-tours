"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export function ScrollProgress() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.to("[data-scroll-progress-bar]", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          start: 0,
          end: "max",
          scrub: 0.3,
        },
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-1">
      <div
        data-scroll-progress-bar
        className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-teal-600 via-teal-400 to-amber-400"
      />
    </div>
  );
}
