"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PackageCard } from "@/components/site/package-card";
import { EmptyState } from "@/components/ui/empty-state";
import { packages } from "@/lib/data";

const regions = ["All", "Domestic", "International"] as const;
const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

export function PackagesClient({ initialDestination }: { initialDestination?: string }) {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState<string>("All");
  const [sort, setSort] = useState("featured");
  const [dest, setDest] = useState(initialDestination ?? "");

  const filtered = useMemo(() => {
    let list = packages.filter((p) => {
      const matchesQuery =
        !query ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.destinationName.toLowerCase().includes(query.toLowerCase());
      const matchesRegion = region === "All" || p.region === region;
      const matchesDest = !dest || p.destinationName === dest;
      return matchesQuery && matchesRegion && matchesDest;
    });
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    if (sort === "featured") list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    return list;
  }, [query, region, dest, sort]);

  return (
    <div>
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search packages or destinations…"
            className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
          />
        </div>
        <div className="flex flex-wrap gap-3">
          <div className="flex rounded-lg bg-slate-100 p-1">
            {regions.map((r) => (
              <button
                key={r}
                onClick={() => setRegion(r)}
                className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
                  region === r ? "bg-white text-navy-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm focus:border-teal-500 focus:outline-none"
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {dest ? (
        <button
          onClick={() => setDest("")}
          className="mt-4 inline-flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1 text-sm font-medium text-teal-700 hover:bg-teal-100"
        >
          Destination: {dest} ✕
        </button>
      ) : null}

      <p className="mt-6 text-sm text-slate-500">
        Showing <span className="font-semibold text-navy-900">{filtered.length}</span>{" "}
        {filtered.length === 1 ? "package" : "packages"}
      </p>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white">
          <EmptyState
            title="No packages found"
            description="Try adjusting your search or filters to find the perfect journey."
          />
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <PackageCard key={p.id} pkg={p} />
          ))}
        </div>
      )}
    </div>
  );
}
