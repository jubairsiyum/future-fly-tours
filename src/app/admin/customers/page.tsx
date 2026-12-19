"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Plus, ChevronRight, Mail, Phone } from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input, Field, Select } from "@/components/ui/field";
import { Modal } from "@/components/ui/modal";
import { EmptyState } from "@/components/ui/empty-state";
import { useToast } from "@/components/ui/toast";
import { customers, bookings } from "@/lib/data";

export default function CustomersPage() {
  const { toast } = useToast();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", city: "" });

  const filtered = useMemo(() => {
    return customers.filter((c) => {
      const q = query.toLowerCase();
      const matchesQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.includes(q);
      const matchesStatus = status === "All" || c.status === status;
      return matchesQuery && matchesStatus;
    });
  }, [query, status]);

  const addCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone) {
      toast({ title: "Missing information", description: "Name, email and phone are required.", variant: "warning" });
      return;
    }
    setAddOpen(false);
    setForm({ name: "", email: "", phone: "", city: "" });
    toast({ title: "Customer added", description: `${form.name} was added to the directory.` });
  };

  return (
    <div>
      <PageHeader
        title="Customers"
        description="Manage your customer directory and profiles."
        action={
          <Button onClick={() => setAddOpen(true)}>
            <Plus className="h-4 w-4" /> Add Customer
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
              placeholder="Search name, email or phone…"
              className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            />
          </div>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm focus:border-teal-500 focus:outline-none"
          >
            <option value="All">All status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                <th className="py-3 pr-4 font-medium">Customer</th>
                <th className="py-3 pr-4 font-medium">Contact</th>
                <th className="py-3 pr-4 font-medium">City</th>
                <th className="py-3 pr-4 font-medium">Bookings</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 font-medium" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((c) => {
                const count = bookings.filter((b) => b.customerId === c.id).length;
                return (
                  <tr key={c.id} className="group hover:bg-slate-50/70">
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-3">
                        <Avatar name={c.name} color={c.avatarColor} size="md" />
                        <div>
                          <p className="font-medium text-slate-800">{c.name}</p>
                          <p className="text-xs text-slate-500">{c.tags.join(" · ") || "—"}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 pr-4">
                      <p className="flex items-center gap-1.5 text-slate-600">
                        <Mail className="h-3.5 w-3.5 text-slate-400" /> {c.email}
                      </p>
                      <p className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Phone className="h-3.5 w-3.5 text-slate-400" /> {c.phone}
                      </p>
                    </td>
                    <td className="py-3 pr-4 text-slate-600">{c.city}</td>
                    <td className="py-3 pr-4">
                      <span className="font-semibold text-navy-900">{count}</span>
                    </td>
                    <td className="py-3 pr-4">
                      <Badge tone={c.status === "Active" ? "green" : "slate"} dot>
                        {c.status}
                      </Badge>
                    </td>
                    <td className="py-3 text-right">
                      <Link
                        href={`/admin/customers/${c.id}`}
                        className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-sm font-medium text-teal-700 opacity-0 transition hover:bg-teal-50 group-hover:opacity-100"
                      >
                        View <ChevronRight className="h-4 w-4" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 ? (
            <EmptyState title="No customers found" description="Try a different search or filter." />
          ) : null}
        </div>
      </Card>

      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add New Customer"
        description="Create a customer record in the directory."
      >
        <form onSubmit={addCustomer} className="space-y-4">
          <Field label="Full Name" required>
            <Input
              placeholder="Customer name"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Email" required>
              <Input
                type="email"
                placeholder="email@example.com"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              />
            </Field>
            <Field label="Phone" required>
              <Input
                placeholder="+880 1XXX-XXXXXX"
                value={form.phone}
                onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
              />
            </Field>
          </div>
          <Field label="City">
            <Select value={form.city} onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}>
              <option value="">Select city</option>
              {["Dhaka", "Chattogram", "Sylhet", "Khulna", "Rajshahi", "Barishal", "Comilla", "Mymensingh"].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Select>
          </Field>
          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="outline" onClick={() => setAddOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save Customer</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
