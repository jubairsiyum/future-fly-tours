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
import { Hero } from "@/components/site/hero";
import { SectionHeading } from "@/components/site/section-heading";
import { DestinationCard } from "@/components/site/destination-card";
import { PackageCard } from "@/components/site/package-card";
import { Avatar } from "@/components/ui/avatar";
import { Reveal } from "@/components/ui/reveal";
import { Counter } from "@/components/ui/counter";
import { Marquee } from "@/components/ui/marquee";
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
  { to: 12, suffix: "+", label: "Years of Experience" },
  { to: 15, suffix: "k+", label: "Happy Travelers" },
  { to: 42, suffix: "+", label: "Destinations" },
  { to: 4.9, decimals: 1, label: "Average Rating" },
];

export default function HomePage() {
  const featuredPackages = packages.filter((p) => p.featured).slice(0, 6);
  const featuredDestinations = destinations.filter((d) => d.popular).slice(0, 8);

  return (
    <>
      <Hero />

      {/* Destination marquee */}
      <div className="border-y border-navy-900 bg-navy-950 py-5">
        <Marquee
          items={destinations.map((d) => (
            <span key={d.id} className="flex items-center gap-8">
              <span className="font-display text-xl font-medium text-slate-200">{d.name}</span>
              <span className="text-amber-400">✦</span>
            </span>
          ))}
        />
      </div>

      {/* Stats strip */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="text-center lg:text-left">
              <p className="font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
                <Counter to={s.to} suffix={s.suffix} decimals={s.decimals ?? 0} />
              </p>
              <p className="mt-1 text-sm text-slate-500">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured destinations */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Featured Destinations"
              title="Where would you like to go?"
              description="From the beaches of Cox's Bazar to the skylines of Dubai — discover destinations loved by our travelers."
              action={{ href: "/destinations", label: "View all destinations" }}
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredDestinations.map((d, i) => (
              <Reveal key={d.id} delay={i * 0.06}>
                <DestinationCard destination={d} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Popular packages */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Popular Packages"
              title="Hand-crafted journeys for every traveler"
              description="Thoughtfully designed packages with flights, stays and experiences — at transparent prices."
              action={{ href: "/packages", label: "Browse all packages" }}
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPackages.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.06}>
                <PackageCard pkg={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="grain bg-navy-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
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
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-500"
              >
                Learn more about us <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {whyChoose.map((w, i) => (
                <Reveal key={w.title} delay={i * 0.08}>
                  <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-600/20 text-amber-300">
                      <w.icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-semibold">{w.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{w.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Our Services"
              title="Everything your journey needs"
              description="One partner for the entire travel experience — booking, planning, documentation and support."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05}>
                <Link
                  href={s.href}
                  className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md"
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
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Testimonials"
              title="Stories from our travelers"
              description="Real experiences from people who trusted Future Fly with their journeys."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.id} delay={i * 0.06}>
                <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6">
                  <Quote className="h-7 w-7 text-teal-300" />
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
                      {Array.from({ length: t.rating }).map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grain relative overflow-hidden rounded-3xl bg-navy-900 px-6 py-14 text-center text-white sm:px-16">
              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-teal-600/25 blur-3xl" />
              <div className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-amber-500/25 blur-3xl" />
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
                    className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-600/25 transition hover:bg-teal-500"
                  >
                    Get a Free Quote <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href="tel:+8801700000000"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                  >
                    Call Us Now
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
