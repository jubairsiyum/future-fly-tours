"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { DestinationCard } from "@/components/site/destination-card";
import { EmptyState } from "@/components/ui/empty-state";
import { destinations } from "@/lib/data";

const regions = ["All", "Domestic", "International"] as const;
const categories = ["All", "Beach", "Mountain", "Island", "City", "Wildlife", "Nature", "Historical", "Religious"];

export function DestinationsClient() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState<string>("All");
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(
    () =>
      destinations.filter((d) => {
        const q = query.toLowerCase();
        const matchesQuery =
          !q || d.name.toLowerCase().includes(q) || d.country.toLowerCase().includes(q);
        const matchesRegion = region === "All" || d.region === region;
        const matchesCategory = category === "All" || d.category === category;
        return matchesQuery && matchesRegion && matchesCategory;
      }),
    [query, region, category],
  );

  return (
    <div>
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search destinations or countries…"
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
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm focus:border-teal-500 focus:outline-none"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mt-6 text-sm text-slate-500">
        Showing <span className="font-semibold text-navy-900">{filtered.length}</span>{" "}
        {filtered.length === 1 ? "destination" : "destinations"}
      </p>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white">
          <EmptyState title="No destinations found" description="Try a different search or filter." />
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((d) => (
            <DestinationCard key={d.id} destination={d} />
          ))}
        </div>
      )}
    </div>
  );
}
