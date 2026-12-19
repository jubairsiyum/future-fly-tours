"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Plane,
  Map,
  Hotel,
  BadgeCheck,
  Search,
  MapPin,
  CalendarDays,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { destinations } from "@/lib/data";

type Tab = "flights" | "tours" | "hotels" | "visa";

const tabs: { id: Tab; label: string; icon: typeof Plane; target: string }[] = [
  { id: "flights", label: "Flights", icon: Plane, target: "/flights" },
  { id: "tours", label: "Tours", icon: Map, target: "/packages" },
  { id: "hotels", label: "Hotels", icon: Hotel, target: "/services" },
  { id: "visa", label: "Visa", icon: BadgeCheck, target: "/visa" },
];

export function SearchWidget() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("flights");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [travelers, setTravelers] = useState("2");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const t = tabs.find((x) => x.id === tab)!;
    const params = new URLSearchParams();
    if (destination) params.set("destination", destination);
    if (date) params.set("date", date);
    if (travelers) params.set("travelers", travelers);
    const qs = params.toString();
    router.push(qs ? `${t.target}?${qs}` : t.target);
  };

  return (
    <div className="w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-xl shadow-navy-950/10 sm:p-5">
      <div className="flex gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              "flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-semibold transition",
              tab === t.id
                ? "bg-white text-navy-900 shadow-sm"
                : "text-slate-500 hover:text-slate-700",
            )}
          >
            <t.icon className="h-4 w-4" /> {t.label}
          </button>
        ))}
      </div>

      <form onSubmit={submit} className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="block">
          <span className="mb-1 flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <MapPin className="h-3.5 w-3.5" /> {tab === "visa" ? "Country" : tab === "flights" ? "Flying To" : "Destination"}
          </span>
          <select
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
          >
            <option value="">Anywhere</option>
            {destinations.map((d) => (
              <option key={d.id} value={d.name}>
                {d.name}, {d.country}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1 flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <CalendarDays className="h-3.5 w-3.5" /> Departure
          </span>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
          />
        </label>

        <label className="block">
          <span className="mb-1 flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <Users className="h-3.5 w-3.5" /> Travelers
          </span>
          <select
            value={travelers}
            onChange={(e) => setTravelers(e.target.value)}
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
          >
            {["1", "2", "3", "4", "5", "6+"].map((n) => (
              <option key={n} value={n}>
                {n} {n === "1" ? "traveler" : "travelers"}
              </option>
            ))}
          </select>
        </label>

        <button
          type="submit"
          className="inline-flex h-11 items-center justify-center gap-2 self-end rounded-lg bg-teal-600 px-4 text-sm font-semibold text-white shadow-sm shadow-teal-600/20 transition hover:bg-teal-700"
        >
          <Search className="h-4 w-4" /> Search
        </button>
      </form>
    </div>
  );
}
