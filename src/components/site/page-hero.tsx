import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: { label: string; href?: string }[];
}) {
  return (
    <section className="relative overflow-hidden bg-navy-950">
      <div className="absolute inset-0 opacity-40">
        <svg className="h-full w-full" viewBox="0 0 1440 360" preserveAspectRatio="xMidYMid slice" aria-hidden>
          <defs>
            <linearGradient id="pagehero" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#14100a" />
              <stop offset="60%" stopColor="#4e2416" />
              <stop offset="100%" stopColor="#b3572f" />
            </linearGradient>
          </defs>
          <rect width="1440" height="360" fill="url(#pagehero)" />
          <circle cx="1200" cy="80" r="70" fill="#e2c66c" opacity="0.4" />
        </svg>
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {crumbs ? (
          <nav className="mb-4 flex items-center gap-1.5 text-xs text-slate-300">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            {crumbs.map((c, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
                {c.href ? (
                  <Link href={c.href} className="hover:text-white">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-amber-300">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        ) : null}
        {eyebrow ? (
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
            {eyebrow}
          </p>
        ) : null}
        <h1 className={cn("animate-fade-up font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl")}>
          {title}
        </h1>
        {description ? (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            {description}
          </p>
        ) : null}
      </div>
    </section>
  );
}
