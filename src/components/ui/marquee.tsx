"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export function Marquee({
  items,
  className,
  speed = 40,
  itemClassName,
}: {
  items: ReactNode[];
  className?: string;
  speed?: number;
  itemClassName?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = track.current;
      if (!el) return;
      const tween = gsap.to(el, {
        xPercent: -50,
        ease: "none",
        duration: speed,
        repeat: -1,
      });
      const onEnter = () => gsap.to(tween, { timeScale: 0.3, duration: 0.5 });
      const onLeave = () => gsap.to(tween, { timeScale: 1, duration: 0.5 });
      root.current?.addEventListener("mouseenter", onEnter);
      root.current?.addEventListener("mouseleave", onLeave);
      return () => {
        root.current?.removeEventListener("mouseenter", onEnter);
        root.current?.removeEventListener("mouseleave", onLeave);
        tween.kill();
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className={cn("overflow-hidden", className)}>
      <div ref={track} className="flex w-max items-center gap-8">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center gap-8">
            {items.map((item, i) => (
              <div key={i} className={cn("shrink-0", itemClassName)}>
                {item}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
