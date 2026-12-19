import { Suspense } from "react";
import { PageHero } from "@/components/site/page-hero";
import { PackagesClient } from "@/components/site/packages-client";

export default function PackagesPage({
  searchParams,
}: {
  searchParams: Promise<{ destination?: string }>;
}) {
  return (
    <>
      <PageHero
        eyebrow="Tour Packages"
        title="Find your perfect getaway"
        description="Browse our curated collection of domestic and international packages — or ask us to build one just for you."
        crumbs={[{ label: "Packages" }]}
      />
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<PackagesSkeleton />}>
            <PackagesContent searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </>
  );
}

async function PackagesContent({
  searchParams,
}: {
  searchParams: Promise<{ destination?: string }>;
}) {
  const { destination } = await searchParams;
  return <PackagesClient initialDestination={destination} />;
}

function PackagesSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="h-80 animate-pulse rounded-2xl bg-slate-100" />
      ))}
    </div>
  );
}
