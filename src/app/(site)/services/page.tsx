import Link from "next/link";
import {
  Plane,
  Map,
  Hotel,
  BadgeCheck,
  Umbrella,
  Landmark,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { SectionHeading } from "@/components/site/section-heading";
import { InquiryForm } from "@/components/site/inquiry-form";

const services = [
  {
    icon: Plane,
    title: "Flight Booking",
    href: "/flights",
    text: "Domestic and international flights at competitive fares, with flexible date options and 24/7 rebooking support.",
    points: ["Best available fares", "Flexible date search", "Instant confirmation"],
  },
  {
    icon: Map,
    title: "Tour Packages",
    href: "/packages",
    text: "Ready-made and fully customisable holiday packages, from weekend getaways to multi-country adventures.",
    points: ["Curated itineraries", "Customisable plans", "Group & family friendly"],
  },
  {
    icon: Hotel,
    title: "Hotel Reservations",
    href: "/services",
    text: "Hand-picked hotels, resorts and guesthouses with verified quality and negotiated corporate rates.",
    points: ["Verified properties", "Special rates", "Global coverage"],
  },
  {
    icon: BadgeCheck,
    title: "Visa Assistance",
    href: "/visa",
    text: "Complete visa processing with document preparation, embassy follow-up and a high success rate.",
    points: ["Document guidance", "Application tracking", "Priority processing"],
  },
  {
    icon: Umbrella,
    title: "Travel Insurance",
    href: "/contact",
    text: "Comprehensive travel protection covering medical emergencies, trip cancellation and baggage loss.",
    points: ["Medical coverage", "Trip protection", "24/7 assistance"],
  },
  {
    icon: Landmark,
    title: "Umrah Packages",
    href: "/packages",
    text: "Complete Umrah journeys with visa, flights, hotels near the Haram and guided rituals from start to finish.",
    points: ["Full documentation", "5★ hotel options", "Guided rituals"],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Travel services built around you"
        description="From a single flight ticket to a complete holiday package, we manage every detail so you can focus on enjoying the journey."
        crumbs={[{ label: "Services" }]}
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div key={s.title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                  <s.icon className="h-6 w-6" />
                </span>
                <h2 className="mt-4 text-lg font-semibold text-navy-900">{s.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{s.text}</p>
                <ul className="mt-4 space-y-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm text-slate-500">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-500" />
                      {p}
                    </li>
                  ))}
                </ul>
                <Link
                  href={s.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 transition hover:text-teal-800"
                >
                  Learn more <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Get Started"
            title="Not sure what you need?"
            description="Send us your plans and we'll recommend the right service and package for you."
          />
          <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <InquiryForm variant="general" />
          </div>
        </div>
      </section>
    </>
  );
}
