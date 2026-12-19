import { PageHero } from "@/components/site/page-hero";
import { DestinationsClient } from "@/components/site/destinations-client";

export default function DestinationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Destinations"
        title="Explore the world with us"
        description="From the lush hills of Bangladesh to iconic cities and islands abroad — discover where your next journey takes you."
        crumbs={[{ label: "Destinations" }]}
      />
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <DestinationsClient />
        </div>
      </section>
    </>
  );
}
