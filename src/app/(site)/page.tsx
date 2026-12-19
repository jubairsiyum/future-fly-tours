import Link from "next/link";
import {
  ArrowRight,
  Star,
  ShieldCheck,
  Headphones,
  Wallet,
  Globe2,
  BadgeCheck,
  Plane,
  Map,
  Hotel,
  Umbrella,
  Landmark,
  Quote,
  ChevronRight,
} from "lucide-react";
import { SearchWidget } from "@/components/site/search-widget";
import { SectionHeading } from "@/components/site/section-heading";
import { DestinationCard } from "@/components/site/destination-card";
import { PackageCard } from "@/components/site/package-card";
import { Avatar } from "@/components/ui/avatar";
import { destinations, packages, testimonials } from "@/lib/data";

const whyChoose = [
  { icon: ShieldCheck, title: "Trusted & Licensed", text: "A registered travel agency you can rely on for every step of your journey." },
  { icon: Headphones, title: "24/7 Support", text: "Our team is with you before, during and after your trip — around the clock." },
  { icon: Wallet, title: "Transparent Pricing", text: "Clear quotes with no hidden fees, so you always know what you are paying for." },
  { icon: Globe2, title: "Worldwide Coverage", text: "Flights, visas and packages across Asia, the Middle East and beyond." },
];

const services = [
  { icon: Plane, title: "Flight Booking", text: "Domestic & international flights at the best available fares.", href: "/flights" },
  { icon: Map, title: "Tour Packages", text: "Curated holiday packages for every budget and taste.", href: "/packages" },
  { icon: Hotel, title: "Hotel Reservations", text: "Hand-picked hotels and resorts with exclusive rates.", href: "/services" },
  { icon: BadgeCheck, title: "Visa Assistance", text: "End-to-end visa processing with document guidance.", href: "/visa" },
  { icon: Umbrella, title: "Travel Insurance", text: "Protection plans so you can travel with peace of mind.", href: "/services" },
  { icon: Landmark, title: "Umrah Packages", text: "Complete Umrah journeys with flights, hotels & guidance.", href: "/packages" },
];

const stats = [
  { value: "12+", label: "Years of Experience" },
  { value: "15k+", label: "Happy Travelers" },
  { value: "40+", label: "Destinations" },
  { value: "4.9", label: "Average Rating" },
];

export default function HomePage() {
  const featuredPackages = packages.filter((p) => p.featured).slice(0, 6);
  const featuredDestinations = destinations.filter((d) => d.popular).slice(0, 8);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950">
        <div className="absolute inset-0">
          <svg
            className="h-full w-full"
            viewBox="0 0 1440 700"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden
          >
            <defs>
              <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0a1929" />
                <stop offset="45%" stopColor="#0e7490" />
                <stop offset="100%" stopColor="#0d9488" />
              </linearGradient>
            </defs>
            <rect width="1440" height="700" fill="url(#hero-sky)" />
            <circle cx="1120" cy="180" r="90" fill="#fbbf24" opacity="0.16" />
            <circle cx="1120" cy="180" r="46" fill="#fde68a" opacity="0.9" />
            <polygon points="0,700 0,470 220,320 400,480 560,330 760,490 950,360 1180,500 1440,420 1440,700" fill="#0a1929" opacity="0.4" />
            <polygon points="0,700 0,560 260,420 480,560 720,430 980,570 1440,500 1440,700" fill="#071626" opacity="0.85" />
          </svg>
          <div className="absolute inset-0 bg-gradient-to-b from-navy-950/40 via-transparent to-navy-950/30" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-28 pt-20 sm:px-6 sm:pt-24 lg:px-8">
          <div className="max-w-2xl">
            <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-300" />
              Bangladesh&apos;s Trusted Travel Partner
            </p>
            <h1 className="animate-fade-up mt-5 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Your Journey <span className="text-teal-300">Begins</span>
              <br />
              With Us.
            </h1>
            <p className="animate-fade-up mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Flights, visas, hotels and unforgettable tour packages — planned and
              managed by travel experts who treat your journey like their own.
            </p>
            <div className="animate-fade-up mt-8 flex flex-wrap gap-3">
              <Link
                href="/packages"
                className="inline-flex items-center gap-2 rounded-lg bg-teal-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-500/25 transition hover:bg-teal-400"
              >
                Explore Packages <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                Our Story
              </Link>
            </div>
          </div>

          <div className="mt-14">
            <SearchWidget />
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center lg:text-left">
              <p className="font-display text-3xl font-semibold text-navy-900">{s.value}</p>
              <p className="mt-1 text-sm text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured destinations */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Featured Destinations"
            title="Where would you like to go?"
            description="From the beaches of Cox's Bazar to the skylines of Dubai — discover destinations loved by our travelers."
            action={{ href: "/destinations", label: "View all destinations" }}
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredDestinations.map((d) => (
              <DestinationCard key={d.id} destination={d} />
            ))}
          </div>
        </div>
      </section>

      {/* Popular packages */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Popular Packages"
            title="Hand-crafted journeys for every traveler"
            description="Thoughtfully designed packages with flights, stays and experiences — at transparent prices."
            action={{ href: "/packages", label: "Browse all packages" }}
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPackages.map((p) => (
              <PackageCard key={p.id} pkg={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-navy-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-teal-400">
                Why Choose Us
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Travel with confidence, arrive with a smile
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                We combine local expertise with global standards to make every trip
                smooth, safe and truly enjoyable. Here&apos;s what sets Future Fly apart.
              </p>
              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-teal-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-400"
              >
                Learn more about us <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {whyChoose.map((w) => (
                <div key={w.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500/15 text-teal-300">
                    <w.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-semibold">{w.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{w.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Services"
            title="Everything your journey needs"
            description="One partner for the entire travel experience — booking, planning, documentation and support."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.title}
                href={s.href}
                className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600 transition group-hover:bg-teal-600 group-hover:text-white">
                  <s.icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-semibold text-navy-900">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-500">{s.text}</p>
                  <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-teal-700">
                    Learn more
                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Testimonials"
            title="Stories from our travelers"
            description="Real experiences from people who trusted Future Fly with their journeys."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6">
                <Quote className="h-7 w-7 text-teal-200" />
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <Avatar name={t.name} color={t.avatarColor} size="md" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-navy-900">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.location} · {t.trip}</p>
                  </div>
                  <div className="ml-auto flex items-center gap-0.5">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-navy-900 px-6 py-14 text-center text-white sm:px-16">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-teal-500/20 blur-3xl" />
            <div className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-sky-500/20 blur-3xl" />
            <div className="relative">
              <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Ready to plan your next adventure?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-slate-300">
                Tell us where you want to go and our travel experts will craft the
                perfect itinerary — free of charge.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-teal-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-500/25 transition hover:bg-teal-400"
                >
                  Get a Free Quote <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="tel:+8801700000000"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  Call Us Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
