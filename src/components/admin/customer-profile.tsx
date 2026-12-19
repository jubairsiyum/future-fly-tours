"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  StickyNote,
  Plus,
  CalendarDays,
  FileText,
} from "lucide-react";
import { Card, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/field";
import { Modal } from "@/components/ui/modal";
import { EmptyState } from "@/components/ui/empty-state";
import { useToast } from "@/components/ui/toast";
import { BookingStatusBadge, PaymentStatusBadge } from "@/components/admin/status-badge";
import { customers, bookings, inquiries } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";

export function CustomerProfile({ customerId }: { customerId: string }) {
  const { toast } = useToast();
  const [noteOpen, setNoteOpen] = useState(false);
  const [note, setNote] = useState("");

  const customer = customers.find((c) => c.id === customerId);

  const customerBookings = useMemo(
    () => bookings.filter((b) => b.customerId === customerId),
    [customerId],
  );
  const customerInquiries = inquiries.filter((i) => i.email === customer?.email);

  if (!customer) {
    return (
      <div className="py-20">
        <EmptyState
          title="Customer not found"
          description="This customer record does not exist."
          action={
            <Link href="/admin/customers">
              <Button variant="outline">
                <ArrowLeft className="h-4 w-4" /> Back to Customers
              </Button>
            </Link>
          }
        />
      </div>
    );
  }

  const totalSpent = customerBookings.reduce((s, b) => s + b.paid, 0);

  const addNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim()) {
      toast({ title: "Note is empty", description: "Write something before saving.", variant: "warning" });
      return;
    }
    setNoteOpen(false);
    setNote("");
    toast({ title: "Note added", description: "The note was saved to this customer." });
  };

  return (
    <div className="space-y-6">
      <Link
        href="/admin/customers"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Customers
      </Link>

      <Card className="p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <Avatar name={customer.name} color={customer.avatarColor} size="xl" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-bold text-navy-900">{customer.name}</h2>
                {customer.tags.map((t) => (
                  <Badge key={t} tone="teal">
                    {t}
                  </Badge>
                ))}
              </div>
              <div className="mt-2 grid gap-x-6 gap-y-1.5 text-sm text-slate-600 sm:grid-cols-2">
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-slate-400" /> {customer.email}
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-slate-400" /> {customer.phone}
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-slate-400" /> {customer.address}, {customer.city}
                </p>
                <p className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-slate-400" /> Customer since{" "}
                  {formatDate(customer.createdAt)}
                </p>
              </div>
            </div>
          </div>
          <Button onClick={() => setNoteOpen(true)} variant="outline">
            <Plus className="h-4 w-4" /> Add Note
          </Button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Total Bookings</p>
            <p className="mt-1 text-2xl font-bold text-navy-900">{customerBookings.length}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Total Paid</p>
            <p className="mt-1 text-2xl font-bold text-navy-900">{formatCurrency(totalSpent)}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Passport</p>
            <p className="mt-1 truncate text-sm font-semibold text-navy-900">{customer.passportNumber}</p>
            <p className="text-xs text-slate-500">Expires {formatDate(customer.passportExpiry)}</p>
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader title="Passport & Identity" description="Travel document information" />
        <div className="grid gap-4 px-5 pb-5 sm:grid-cols-3">
          <div>
            <p className="text-xs text-slate-500">Passport Number</p>
            <p className="mt-0.5 text-sm font-medium text-slate-800">{customer.passportNumber}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Expiry Date</p>
            <p className="mt-0.5 text-sm font-medium text-slate-800">{formatDate(customer.passportExpiry)}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Nationality</p>
            <p className="mt-0.5 text-sm font-medium text-slate-800">{customer.nationality}</p>
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader title="Travel History" description="Past and upcoming bookings" />
        <div className="overflow-x-auto">
          {customerBookings.length === 0 ? (
            <EmptyState title="No bookings yet" />
          ) : (
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                  <th className="px-5 py-3 font-medium">Reference</th>
                  <th className="py-3 pr-4 font-medium">Trip</th>
                  <th className="py-3 pr-4 font-medium">Date</th>
                  <th className="py-3 pr-4 font-medium">Amount</th>
                  <th className="py-3 pr-4 font-medium">Status</th>
                  <th className="py-3 pr-4 font-medium">Payment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {customerBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3 font-medium text-teal-700">{b.ref}</td>
                    <td className="py-3 pr-4">
                      <p className="font-medium text-slate-800">{b.title}</p>
                      <p className="text-xs text-slate-500">
                        {b.type} · {b.travelers} pax
                      </p>
                    </td>
                    <td className="py-3 pr-4 text-slate-600">{formatDate(b.date)}</td>
                    <td className="py-3 pr-4 font-medium text-slate-800">{formatCurrency(b.amount)}</td>
                    <td className="py-3 pr-4">
                      <BookingStatusBadge status={b.status} />
                    </td>
                    <td className="py-3 pr-4">
                      <PaymentStatusBadge status={b.payment} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="Inquiry History" />
          {customerInquiries.length === 0 ? (
            <EmptyState title="No inquiries" description="This customer hasn't submitted any inquiries." />
          ) : (
            <div className="divide-y divide-slate-100">
              {customerInquiries.map((i) => (
                <div key={i.id} className="flex items-start gap-3 px-5 py-3">
                  <FileText className="mt-0.5 h-4 w-4 text-slate-400" />
                  <div>
                    <p className="text-sm font-medium text-slate-800">{i.subject}</p>
                    <p className="text-xs text-slate-500">{i.type} · {formatDate(i.createdAt)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <CardHeader title="Notes" description="Internal notes about this customer" />
          <div className="divide-y divide-slate-100">
            {customer.notes.length === 0 ? (
              <EmptyState title="No notes yet" description="Add a note to track preferences and follow-ups." />
            ) : (
              customer.notes.map((n) => (
                <div key={n.id} className="flex gap-3 px-5 py-3.5">
                  <StickyNote className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                  <div>
                    <p className="text-sm text-slate-700">{n.text}</p>
                    <p className="mt-1 text-xs text-slate-400">
                      {n.author} · {formatDate(n.date)}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>

      <Modal open={noteOpen} onClose={() => setNoteOpen(false)} title="Add Note">
        <form onSubmit={addNote} className="space-y-4">
          <Textarea
            placeholder="Write an internal note about this customer…"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => setNoteOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save Note</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
