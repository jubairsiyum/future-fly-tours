"use client";

import { useMemo, useState } from "react";
import { Search, Plus, Pencil, Clock, Star } from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { EmptyState } from "@/components/ui/empty-state";
import { useToast } from "@/components/ui/toast";
import { packages as seed, destinations } from "@/lib/data";
import { packageImage } from "@/lib/images";
import { Photo } from "@/components/ui/photo";
import { formatCurrency, cn } from "@/lib/utils";
import type { TourPackage } from "@/lib/types";

const availTone: Record<TourPackage["availability"], "green" | "amber" | "rose"> = {
  Available: "green",
  Limited: "amber",
  "Sold Out": "rose",
};

export default function PackagesAdminPage() {
  const { toast } = useToast();
  const [rows, setRows] = useState<TourPackage[]>(seed);
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("All");
  const [editing, setEditing] = useState<TourPackage | null>(null);
  const [createOpen, setCreateOpen] = useState(false);

  const filtered = useMemo(
    () =>
      rows.filter((p) => {
        const q = query.toLowerCase();
        const matchesQuery =
          !q || p.title.toLowerCase().includes(q) || p.destinationName.toLowerCase().includes(q);
        const matchesRegion = region === "All" || p.region === region;
        return matchesQuery && matchesRegion;
      }),
    [rows, query, region],
  );

  return (
    <div>
      <PageHeader
        title="Tour Packages"
        description="Create and manage your tour packages."
        action={
          <Button onClick={() => setCreateOpen(true)}>
            <Plus className="h-4 w-4" /> Add Package
          </Button>
        }
      />

      <Card className="p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search packages or destinations…"
              className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            />
          </div>
          <div className="flex rounded-lg bg-slate-100 p-1">
            {["All", "Domestic", "International"].map((r) => (
              <button
                key={r}
                onClick={() => setRegion(r)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-sm font-medium transition",
                  region === r ? "bg-white text-navy-900 shadow-sm" : "text-slate-500 hover:text-slate-700",
                )}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                <th className="py-3 pr-4 font-medium">Package</th>
                <th className="py-3 pr-4 font-medium">Destination</th>
                <th className="py-3 pr-4 font-medium">Duration</th>
                <th className="py-3 pr-4 font-medium">Price</th>
                <th className="py-3 pr-4 font-medium">Rating</th>
                <th className="py-3 pr-4 font-medium">Availability</th>
                <th className="py-3 font-medium" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/70">
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-14 shrink-0 overflow-hidden rounded-lg">
                        <Photo src={packageImage(p.destinationId)} alt={p.destinationName} sizes="56px" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-medium text-slate-800">{p.title}</p>
                        <p className="text-xs text-slate-500">{p.category}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-slate-600">{p.destinationName}</td>
                  <td className="py-3 pr-4">
                    <span className="flex items-center gap-1 text-slate-600">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      {p.durationDays}D / {p.durationNights}N
                    </span>
                  </td>
                  <td className="py-3 pr-4 font-medium text-slate-800">{formatCurrency(p.price)}</td>
                  <td className="py-3 pr-4">
                    <span className="flex items-center gap-1 text-slate-600">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      {p.rating}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <Badge tone={availTone[p.availability]} dot>
                      {p.availability}
                    </Badge>
                  </td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => setEditing(p)}
                      className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-sm font-medium text-slate-500 transition hover:bg-teal-50 hover:text-teal-700"
                    >
                      <Pencil className="h-4 w-4" /> Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 ? (
            <EmptyState title="No packages found" description="Try a different search or filter." />
          ) : null}
        </div>
      </Card>

      <PackageModal
        key={editing?.id ?? "edit-none"}
        pkg={editing}
        onClose={() => setEditing(null)}
        onSave={(updated) => {
          setRows((r) => r.map((p) => (p.id === updated.id ? updated : p)));
          setEditing(null);
          toast({ title: "Package updated", description: `${updated.title} was saved.` });
        }}
      />

      <PackageModal
        key="create"
        pkg={null}
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onSave={(p) => {
          setRows((r) => [{ ...p, id: `p${r.length + 1}` }, ...r]);
          setCreateOpen(false);
          toast({ title: "Package created", description: `${p.title} was added.` });
        }}
      />
    </div>
  );
}

function PackageModal({
  pkg,
  open,
  onClose,
  onSave,
}: {
  pkg: TourPackage | null;
  open?: boolean;
  onClose: () => void;
  onSave: (p: TourPackage) => void;
}) {
  const { toast } = useToast();
  const isOpen = open ?? !!pkg;
  const [form, setForm] = useState(() => ({
    title: pkg?.title ?? "",
    destinationId: pkg?.destinationId ?? "",
    durationDays: pkg?.durationDays ?? 3,
    durationNights: pkg?.durationNights ?? 2,
    price: pkg?.price ?? 10000,
    category: pkg?.category ?? "Beach Holiday",
    availability: pkg?.availability ?? "Available",
    description: pkg?.description ?? "",
  }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.destinationId) {
      toast({ title: "Missing information", description: "Title and destination are required.", variant: "warning" });
      return;
    }
    const dest = destinations.find((d) => d.id === form.destinationId);
    onSave({
      ...(pkg ?? {
        id: "",
        slug: "",
        country: dest?.country ?? "",
        region: dest?.region ?? "Domestic",
        oldPrice: form.price * 1.2,
        rating: 4.8,
        reviews: 0,
        groupSize: "2 – 12",
        inclusions: [],
        featured: false,
        scene: dest?.scene ?? "mountain",
        palette: dest?.palette ?? { from: "#0d1726", via: "#1a60a6", to: "#4896de", accent: "#d6ac52" },
        destinationName: dest?.name ?? "",
      }),
      title: form.title,
      destinationId: form.destinationId,
      durationDays: form.durationDays,
      durationNights: form.durationNights,
      price: form.price,
      category: form.category,
      availability: form.availability as TourPackage["availability"],
      description: form.description,
      destinationName: dest?.name ?? "",
      country: dest?.country ?? "",
      region: dest?.region ?? "Domestic",
    });
  };

  return (
    <Modal
      open={isOpen}
      onClose={onClose}
      title={pkg ? "Edit Package" : "Add Package"}
      description={pkg ? pkg.title : "Create a new tour package."}
    >
      <form onSubmit={submit} className="space-y-4">
        <Field label="Package Title" required>
          <Input value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Destination" required>
            <Select value={form.destinationId} onChange={(e) => setForm((f) => ({ ...f, destinationId: e.target.value }))}>
              <option value="">Select destination</option>
              {destinations.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}, {d.country}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Category">
            <Select value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}>
              {["Beach Holiday", "Hill Trek", "Wildlife", "City Holiday", "Honeymoon", "Religious", "Island", "Cultural", "Adventure", "Nature"].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Select>
          </Field>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Days">
            <Input type="number" value={form.durationDays} onChange={(e) => setForm((f) => ({ ...f, durationDays: Number(e.target.value) }))} />
          </Field>
          <Field label="Nights">
            <Input type="number" value={form.durationNights} onChange={(e) => setForm((f) => ({ ...f, durationNights: Number(e.target.value) }))} />
          </Field>
          <Field label="Price (BDT)">
            <Input type="number" value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: Number(e.target.value) }))} />
          </Field>
        </div>
        <Field label="Availability">
          <Select value={form.availability} onChange={(e) => setForm((f) => ({ ...f, availability: e.target.value as TourPackage["availability"] }))}>
            {["Available", "Limited", "Sold Out"].map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Description">
          <Textarea value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
        </Field>
        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">{pkg ? "Save Changes" : "Create Package"}</Button>
        </div>
      </form>
    </Modal>
  );
}
