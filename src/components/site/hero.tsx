"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { SearchWidget } from "./search-widget";
import { Magnetic } from "@/components/ui/magnetic";

const WORDS = ["Your", "Journey", "Begins", "With", "Us."];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const bg = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-hero-item]", {
        opacity: 0,
        y: 26,
        duration: 0.8,
        stagger: 0.12,
      }).from(
        "[data-hero-word]",
        { opacity: 0, yPercent: 115, duration: 0.9, stagger: 0.08 },
        "-=0.5",
      );

      if (bg.current) {
        gsap.to(bg.current, {
          yPercent: 16,
          scale: 1.04,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    },
    { scope: root },
  );

  return (
    <section ref={root} className="grain relative overflow-hidden bg-navy-950">
      <div ref={bg} className="absolute inset-0">
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 760"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden
        >
          <defs>
            <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#14100a" />
              <stop offset="48%" stopColor="#4e2416" />
              <stop offset="100%" stopColor="#b3572f" />
            </linearGradient>
            <radialGradient id="hero-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#e2c66c" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#e2c66c" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1440" height="760" fill="url(#hero-sky)" />
          <circle cx="1120" cy="230" r="160" fill="url(#hero-glow)" />
          <circle cx="1120" cy="230" r="52" fill="#e2c66c" opacity="0.9" />
          <polygon
            points="0,760 0,500 220,360 400,510 560,360 760,520 950,390 1180,530 1440,450 1440,760"
            fill="#14100a"
            opacity="0.45"
          />
          <polygon
            points="0,760 0,600 260,460 480,600 720,470 980,610 1440,540 1440,760"
            fill="#100c07"
            opacity="0.85"
          />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/40 via-transparent to-navy-950/40" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-28 pt-20 sm:px-6 sm:pt-24 lg:px-8">
        <div className="max-w-2xl">
          <p
            data-hero-item
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-amber-200 backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            Bangladesh&apos;s Trusted Travel Partner
          </p>
          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {WORDS.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
                <span
                  data-hero-word
                  className={`inline-block ${w === "Us." ? "text-amber-300" : ""}`}
                >
                  {w}
                  {i < WORDS.length - 1 ? "\u00A0" : ""}
                </span>
              </span>
            ))}
          </h1>
          <p
            data-hero-item
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg"
          >
            Flights, visas, hotels and unforgettable tour packages — planned and
            managed by travel experts who treat your journey like their own.
          </p>
          <div data-hero-item className="mt-8 flex flex-wrap gap-3">
            <Magnetic>
              <Link
                href="/packages"
                className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-600/25 transition hover:bg-teal-500"
              >
                Explore Packages <ArrowRight className="h-4 w-4" />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                Our Story
              </Link>
            </Magnetic>
          </div>
        </div>

        <div data-hero-item className="mt-14">
          <SearchWidget />
        </div>
      </div>
    </section>
  );
}
