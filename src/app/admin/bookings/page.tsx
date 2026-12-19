"use client";

import { useMemo, useState } from "react";
import { Search, Plus, Eye, MapPin } from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Field, Input, Select } from "@/components/ui/field";
import { EmptyState } from "@/components/ui/empty-state";
import { useToast } from "@/components/ui/toast";
import { BookingStatusBadge, PaymentStatusBadge } from "@/components/admin/status-badge";
import { Avatar } from "@/components/ui/avatar";
import { bookings as seed, customers } from "@/lib/data";
import { formatCurrency, formatDate, cn } from "@/lib/utils";
import type { Booking, BookingStatus, BookingType } from "@/lib/types";

const types: (BookingType | "All")[] = ["All", "Flight", "Tour", "Hotel", "Visa"];
const statuses: (BookingStatus | "All")[] = ["All", "Pending", "Confirmed", "Completed", "Cancelled"];

const typeTone: Record<BookingType, "sky" | "teal" | "violet" | "amber"> = {
  Flight: "sky",
  Tour: "teal",
  Hotel: "violet",
  Visa: "amber",
};

export default function BookingsPage() {
  const { toast } = useToast();
  const [rows, setRows] = useState<Booking[]>(seed);
  const [query, setQuery] = useState("");
  const [type, setType] = useState<string>("All");
  const [status, setStatus] = useState<string>("All");
  const [selected, setSelected] = useState<Booking | null>(null);
  const [newOpen, setNewOpen] = useState(false);

  const filtered = useMemo(
    () =>
      rows.filter((b) => {
        const q = query.toLowerCase();
        const matchesQuery =
          !q ||
          b.ref.toLowerCase().includes(q) ||
          b.customerName.toLowerCase().includes(q) ||
          b.destination.toLowerCase().includes(q);
        const matchesType = type === "All" || b.type === type;
        const matchesStatus = status === "All" || b.status === status;
        return matchesQuery && matchesType && matchesStatus;
      }),
    [rows, query, type, status],
  );

  const updateStatus = (id: string, next: BookingStatus) => {
    setRows((r) => r.map((b) => (b.id === id ? { ...b, status: next } : b)));
    setSelected((s) => (s && s.id === id ? { ...s, status: next } : s));
    toast({ title: "Booking updated", description: `Status changed to ${next}.` });
  };

  const recordPayment = (id: string, amount: number) => {
    setRows((r) =>
      r.map((b) => {
        if (b.id !== id) return b;
        const paid = Math.min(b.amount, b.paid + amount);
        const payment = paid >= b.amount ? "Paid" : paid > 0 ? "Partial" : "Unpaid";
        return { ...b, paid, payment: payment as Booking["payment"] };
      }),
    );
    setSelected((s) => (s && s.id === id ? { ...s, paid: Math.min(s.amount, s.paid + amount), payment: (s.paid + amount) >= s.amount ? "Paid" : "Partial" } : s));
    toast({ title: "Payment recorded", description: `${formatCurrency(amount)} received.` });
  };

  return (
    <div>
      <PageHeader
        title="Bookings"
        description="Manage flights, tours, hotels and visa requests."
        action={
          <Button onClick={() => setNewOpen(true)}>
            <Plus className="h-4 w-4" /> New Booking
          </Button>
        }
      />

      <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Bookings", value: rows.length },
          { label: "Pending", value: rows.filter((b) => b.status === "Pending").length },
          { label: "Confirmed", value: rows.filter((b) => b.status === "Confirmed").length },
          { label: "Completed", value: rows.filter((b) => b.status === "Completed").length },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs text-slate-500">{s.label}</p>
            <p className="mt-1 text-xl font-bold text-navy-900">{s.value}</p>
          </div>
        ))}
      </div>

      <Card className="p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search reference, customer or destination…"
              className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            />
          </div>
          <div className="flex gap-3">
            <div className="flex rounded-lg bg-slate-100 p-1">
              {types.map((t) => (
                <button
                  key={t}
                  onClick={() => setType(t)}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-sm font-medium transition",
                    type === t ? "bg-white text-navy-900 shadow-sm" : "text-slate-500 hover:text-slate-700",
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm focus:border-teal-500 focus:outline-none"
            >
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s === "All" ? "All status" : s}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                <th className="py-3 pr-4 font-medium">Booking</th>
                <th className="py-3 pr-4 font-medium">Customer</th>
                <th className="py-3 pr-4 font-medium">Date</th>
                <th className="py-3 pr-4 font-medium">Amount</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 pr-4 font-medium">Payment</th>
                <th className="py-3 font-medium" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((b) => (
                <tr key={b.id} className="hover:bg-slate-50/70">
                  <td className="py-3 pr-4">
                    <p className="font-medium text-teal-700">{b.ref}</p>
                    <p className="text-xs text-slate-500">{b.title}</p>
                  </td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2.5">
                      <Avatar
                        name={b.customerName}
                        color={customers.find((c) => c.id === b.customerId)?.avatarColor ?? "#8e7c60"}
                        size="sm"
                      />
                      <div>
                        <p className="font-medium text-slate-800">{b.customerName}</p>
                        <p className="flex items-center gap-1 text-xs text-slate-500">
                          <MapPin className="h-3 w-3" /> {b.destination}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-slate-600">{formatDate(b.date)}</td>
                  <td className="py-3 pr-4">
                    <p className="font-medium text-slate-800">{formatCurrency(b.amount)}</p>
                    <p className="text-xs text-slate-500">{b.travelers} pax</p>
                  </td>
                  <td className="py-3 pr-4">
                    <BookingStatusBadge status={b.status} />
                  </td>
                  <td className="py-3 pr-4">
                    <PaymentStatusBadge status={b.payment} />
                  </td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => setSelected(b)}
                      className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-sm font-medium text-slate-500 transition hover:bg-teal-50 hover:text-teal-700"
                    >
                      <Eye className="h-4 w-4" /> Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 ? (
            <EmptyState title="No bookings found" description="Try adjusting your filters." />
          ) : null}
        </div>
      </Card>

      <BookingDetailModal
        booking={selected}
        onClose={() => setSelected(null)}
        onStatus={updateStatus}
        onPayment={recordPayment}
      />

      <Modal open={newOpen} onClose={() => setNewOpen(false)} title="New Booking" description="Create a booking record.">
        <NewBookingForm onDone={() => setNewOpen(false)} />
      </Modal>
    </div>
  );
}

function BookingDetailModal({
  booking,
  onClose,
  onStatus,
  onPayment,
}: {
  booking: Booking | null;
  onClose: () => void;
  onStatus: (id: string, s: BookingStatus) => void;
  onPayment: (id: string, amount: number) => void;
}) {
  const [payAmount, setPayAmount] = useState("");
  const customer = customers.find((c) => c.id === booking?.customerId);

  return (
    <Modal open={!!booking} onClose={onClose} title="Booking Details" description={booking?.ref}>
      {booking ? (
        <div className="space-y-5">
          <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-4">
            <Avatar name={booking.customerName} color={customer?.avatarColor ?? "#8e7c60"} size="lg" />
            <div>
              <p className="font-semibold text-navy-900">{booking.customerName}</p>
              <p className="text-sm text-slate-500">{customer?.phone}</p>
            </div>
            <Badge tone={typeTone[booking.type]} className="ml-auto">
              {booking.type}
            </Badge>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Info label="Trip" value={booking.title} />
            <Info label="Destination" value={booking.destination} />
            <Info label="Travel Date" value={formatDate(booking.date)} />
            <Info label="Travelers" value={`${booking.travelers} person(s)`} />
            <Info label="Total Amount" value={formatCurrency(booking.amount)} />
            <Info label="Amount Paid" value={formatCurrency(booking.paid)} />
            <Info label="Assigned To" value={booking.assignedTo} />
            <Info label="Created" value={formatDate(booking.createdAt)} />
          </div>

          {booking.notes ? (
            <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600">
              <span className="font-medium text-slate-700">Note:</span> {booking.notes}
            </p>
          ) : null}

          <div className="grid gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2">
            <Field label="Update Status">
              <Select value={booking.status} onChange={(e) => onStatus(booking.id, e.target.value as BookingStatus)}>
                {["Pending", "Confirmed", "Completed", "Cancelled"].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Record Payment (BDT)">
              <div className="flex gap-2">
                <Input
                  type="number"
                  placeholder="Amount"
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value)}
                />
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => {
                    const n = Number(payAmount);
                    if (!n || n <= 0) return;
                    onPayment(booking.id, n);
                    setPayAmount("");
                  }}
                >
                  Add
                </Button>
              </div>
            </Field>
          </div>

          <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      ) : null}
    </Modal>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-0.5 text-sm font-medium text-slate-800">{value}</p>
    </div>
  );
}

function NewBookingForm({ onDone }: { onDone: () => void }) {
  const { toast } = useToast();
  const [form, setForm] = useState({ customer: "", type: "Tour", destination: "", date: "", travelers: "2", amount: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.customer || !form.destination || !form.date || !form.amount) {
      toast({ title: "Missing information", description: "Please complete all required fields.", variant: "warning" });
      return;
    }
    onDone();
    toast({ title: "Booking created", description: "A new booking reference has been generated." });
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <Field label="Customer" required>
        <Select value={form.customer} onChange={(e) => setForm((f) => ({ ...f, customer: e.target.value }))}>
          <option value="">Select customer</option>
          {customers.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </Select>
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Booking Type">
          <Select value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}>
            {["Flight", "Tour", "Hotel", "Visa"].map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Destination" required>
          <Input placeholder="Destination" value={form.destination} onChange={(e) => setForm((f) => ({ ...f, destination: e.target.value }))} />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Travel Date" required>
          <Input type="date" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} />
        </Field>
        <Field label="Travelers">
          <Select value={form.travelers} onChange={(e) => setForm((f) => ({ ...f, travelers: e.target.value }))}>
            {["1", "2", "3", "4", "5", "6+"].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Amount (BDT)" required>
          <Input type="number" placeholder="0" value={form.amount} onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))} />
        </Field>
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="outline" onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit">Create Booking</Button>
      </div>
    </form>
  );
}
