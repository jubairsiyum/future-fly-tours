import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Star, Clock, CalendarDays, ArrowRight, BadgeCheck } from "lucide-react";
import { PackageCard } from "@/components/site/package-card";
import { SectionHeading } from "@/components/site/section-heading";
import { destinations, packages } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { destinationImage } from "@/lib/images";
import { Photo } from "@/components/ui/photo";

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destination = destinations.find((d) => d.slug === slug);
  if (!destination) notFound();

  const related = packages.filter((p) => p.destinationId === destination.id);

  return (
    <>
      <section className="relative h-[320px] overflow-hidden sm:h-[400px]">
        <Photo
          src={destinationImage(destination.slug)}
          alt={destination.name}
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
            <nav className="mb-3 text-xs text-slate-300">
              <Link href="/destinations" className="hover:text-white">
                Destinations
              </Link>
              <span className="mx-1.5 text-slate-500">/</span>
              <span className="text-amber-300">{destination.name}</span>
            </nav>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
                  {destination.region} · {destination.category}
                </p>
                <h1 className="mt-1 font-display text-4xl font-semibold text-white sm:text-5xl">
                  {destination.name}
                </h1>
                <p className="mt-2 flex items-center gap-2 text-sm text-slate-200">
                  <MapPin className="h-4 w-4" /> {destination.country}
                  <span className="mx-1 text-slate-500">•</span>
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {destination.rating}
                  <span className="text-slate-400">({destination.reviews} reviews)</span>
                </p>
              </div>
              <div className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white backdrop-blur">
                <p className="text-xs text-slate-300">Packages from</p>
                <p className="text-xl font-bold">{formatCurrency(destination.startingPrice)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          <div className="lg:col-span-2">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-teal-600">
              Overview
            </p>
            <h2 className="font-display text-2xl font-semibold text-navy-900 sm:text-3xl">
              {destination.tagline}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {destination.longDescription}
            </p>

            <div className="mt-8">
              <h3 className="font-semibold text-navy-900">Top highlights</h3>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {destination.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700"
                  >
                    <BadgeCheck className="h-4 w-4 shrink-0 text-teal-600" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-semibold text-navy-900">Good to know</h3>
              <dl className="mt-4 space-y-4 text-sm">
                <div className="flex items-center gap-3">
                  <CalendarDays className="h-4 w-4 text-teal-600" />
                  <div>
                    <dt className="text-slate-500">Best time to visit</dt>
                    <dd className="font-medium text-slate-800">{destination.bestTime}</dd>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-4 w-4 text-teal-600" />
                  <div>
                    <dt className="text-slate-500">Starting price</dt>
                    <dd className="font-medium text-slate-800">
                      {formatCurrency(destination.startingPrice)} / person
                    </dd>
                  </div>
                </div>
              </dl>
              <Link
                href={`/contact?destination=${encodeURIComponent(destination.name)}`}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teal-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
              >
                Inquire About This Destination <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="bg-slate-50 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Related Packages"
              title={`Tours to ${destination.name}`}
              action={{ href: "/packages", label: "View all packages" }}
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <PackageCard key={p.id} pkg={p} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
