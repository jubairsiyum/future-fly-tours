import Link from "next/link";
import { ArrowRight, Target, Eye, Heart, Compass, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { SectionHeading } from "@/components/site/section-heading";
import { Avatar } from "@/components/ui/avatar";
import { employees } from "@/lib/data";
import { ABOUT_IMAGE } from "@/lib/images";
import { Photo } from "@/components/ui/photo";

const values = [
  { icon: Target, title: "Our Mission", text: "To make world-class travel simple, transparent and accessible for every Bangladeshi traveler." },
  { icon: Eye, title: "Our Vision", text: "To become the most trusted travel partner in the region, known for care, reliability and expertise." },
  { icon: Heart, title: "Our Promise", text: "We treat every journey as our own — with honesty, attention to detail and 24/7 dedication." },
];

const pillars = [
  "Certified & experienced travel consultants",
  "Transparent pricing with no hidden charges",
  "Strong airline & hotel partnerships",
  "Dedicated visa documentation team",
  "24/7 on-trip customer support",
];

export default function AboutPage() {
  const team = employees.filter((e) => e.status === "Active").slice(0, 4);

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A travel partner you can trust"
        description="Since our founding, Future Fly Tours & Travels has helped thousands of travelers explore the world with confidence and ease."
        crumbs={[{ label: "About" }]}
      />

      {/* Story */}
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="relative">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl">
              <Photo src={ABOUT_IMAGE} alt="Travel planning" sizes="(max-width: 1024px) 100vw, 50vw" />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-lg sm:block">
              <p className="font-display text-3xl font-semibold text-navy-900">12+</p>
              <p className="text-sm text-slate-500">Years of trusted service</p>
            </div>
          </div>
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-teal-600">
              Our Story
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
              From a single desk in Dhaka to journeys around the world
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Future Fly Tours &amp; Travels began with a simple belief — that every
              traveler deserves a journey planned with genuine care. What started as a
              small ticketing office has grown into a full-service travel agency,
              serving families, professionals and businesses across Bangladesh.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Today we manage flights, visas, hotels and complete holiday packages
              under one roof, so our clients never have to juggle multiple vendors.
            </p>
            <ul className="mt-6 space-y-3">
              {pillars.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What Drives Us"
            title="Our mission, vision & promise"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-slate-200 bg-white p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                  <v.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-semibold text-navy-900">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Team"
            title="The people behind your journey"
            description="A passionate team of travel consultants, visa specialists and support staff dedicated to your comfort."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <div key={m.id} className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
                <Avatar name={m.name} color={m.avatarColor} size="xl" className="mx-auto" />
                <h3 className="mt-4 font-semibold text-navy-900">{m.name}</h3>
                <p className="text-sm text-teal-600">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-6 rounded-3xl bg-navy-900 px-6 py-14 text-center text-white sm:px-16">
            <Compass className="h-10 w-10 text-amber-400" />
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Let&apos;s plan something memorable
            </h2>
            <p className="max-w-xl text-slate-300">
              Whether it&apos;s a weekend getaway or a journey across continents, our team is ready to help.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-teal-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-400"
            >
              Start Planning <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
