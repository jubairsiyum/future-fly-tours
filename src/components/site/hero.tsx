"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { SearchWidget } from "./search-widget";
import { Magnetic } from "@/components/ui/magnetic";
import { HERO_IMAGE } from "@/lib/images";
import { Photo } from "@/components/ui/photo";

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
        <Photo src={HERO_IMAGE} alt="Stunning mountain landscape at sunrise" priority sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/80 to-navy-950/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-navy-950/20" />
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
