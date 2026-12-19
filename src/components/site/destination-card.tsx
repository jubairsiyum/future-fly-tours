import Link from "next/link";
import { MapPin, Star, ArrowRight, Clock } from "lucide-react";
import type { Destination } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { destinationImage } from "@/lib/images";
import { Photo } from "@/components/ui/photo";

export function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <Link
      href={`/destinations/${destination.slug}`}
      className="group relative block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/10"
    >
      <div className="relative h-52 overflow-hidden">
        <Photo
          src={destinationImage(destination.slug)}
          alt={destination.name}
          className="transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-navy-800 backdrop-blur">
          {destination.region}
        </span>
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
          <div className="text-white">
            <h3 className="font-display text-lg font-semibold">{destination.name}</h3>
            <p className="flex items-center gap-1 text-xs text-white/80">
              <MapPin className="h-3 w-3" /> {destination.country}
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-xs font-semibold text-navy-800">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            {destination.rating}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between px-4 py-3.5">
        <div className="text-xs text-slate-500">
          <p className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {destination.bestTime}
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-sm">
          <span className="text-xs text-slate-400">from</span>
          <span className="font-semibold text-navy-900">
            {formatCurrency(destination.startingPrice)}
          </span>
          <ArrowRight className="h-4 w-4 text-teal-600 transition-transform group-hover:translate-x-0.5" />
        </div>
      </div>
    </Link>
  );
}
