import Link from "next/link";
import { MapPin, Star, Clock, Users } from "lucide-react";
import type { TourPackage } from "@/lib/types";
import { cn, formatCurrency } from "@/lib/utils";
import { packageImage } from "@/lib/images";
import { Photo } from "@/components/ui/photo";

export function PackageCard({ pkg }: { pkg: TourPackage }) {
  const soldOut = pkg.availability === "Sold Out";
  return (
    <Link
      href="/contact"
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/10",
      )}
    >
      <div className="relative h-48 overflow-hidden">
        <Photo
          src={packageImage(pkg.destinationId)}
          alt={pkg.destinationName}
          className="transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
        <span
          className={cn(
            "absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold",
            soldOut ? "bg-slate-900/80 text-white" : "bg-white/90 text-navy-800",
          )}
        >
          {pkg.availability}
        </span>
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-white">
          <MapPin className="h-3.5 w-3.5" />
          <span className="text-sm font-medium">{pkg.destinationName}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1.5 flex items-center gap-2 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {pkg.durationDays}D / {pkg.durationNights}N
          </span>
          <span className="text-slate-300">•</span>
          <span className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5" />
            {pkg.groupSize}
          </span>
        </div>
        <h3 className="font-semibold text-navy-900 group-hover:text-teal-700">
          {pkg.title}
        </h3>
        <div className="mt-1 flex items-center gap-1 text-xs text-slate-500">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          <span className="font-semibold text-slate-700">{pkg.rating}</span>
          <span>({pkg.reviews} reviews)</span>
        </div>

        <div className="mt-auto flex items-end justify-between pt-4">
          <div>
            {pkg.oldPrice ? (
              <p className="text-xs text-slate-400 line-through">
                {formatCurrency(pkg.oldPrice)}
              </p>
            ) : null}
            <p className="text-lg font-bold text-navy-900">
              {formatCurrency(pkg.price)}
              <span className="ml-1 text-xs font-normal text-slate-400">/ person</span>
            </p>
          </div>
          <span className="rounded-lg bg-teal-50 px-3 py-1.5 text-sm font-semibold text-teal-700 transition group-hover:bg-teal-600 group-hover:text-white">
            Inquire
          </span>
        </div>
      </div>
    </Link>
  );
}
