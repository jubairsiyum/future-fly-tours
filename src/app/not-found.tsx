import Link from "next/link";
import { Plane, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-navy-950 px-6 text-center text-white">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-600">
        <Plane className="h-7 w-7 -rotate-45" />
      </span>
      <p className="mt-8 font-display text-6xl font-semibold text-amber-400">404</p>
      <h1 className="mt-3 font-display text-2xl font-semibold sm:text-3xl">
        This page has flown off the map
      </h1>
      <p className="mt-3 max-w-md text-slate-400">
        The page you&apos;re looking for doesn&apos;t exist or may have been moved.
        Let&apos;s get you back on course.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-teal-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-400"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
        >
          Contact Us
        </Link>
      </div>
    </main>
  );
}
