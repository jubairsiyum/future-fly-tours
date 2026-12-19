"use client";

import { useMemo, useState } from "react";
import { Search, TrendingUp, Wallet, AlertCircle, Download } from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { StatCard } from "@/components/admin/stat-card";
import { Card, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { EmptyState } from "@/components/ui/empty-state";
import { useToast } from "@/components/ui/toast";
import { transactions, bookings } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";

const methodTone: Record<string, "teal" | "violet" | "sky" | "amber" | "green"> = {
  bKash: "teal",
  Nagad: "violet",
  "Bank Transfer": "sky",
  Cash: "amber",
  Card: "green",
};

export default function FinancePage() {
  const { toast } = useToast();
  const [query, setQuery] = useState("");
  const [method, setMethod] = useState("All");

  const totalSales = bookings.reduce((s, b) => s + b.amount, 0);
  const received = bookings.reduce((s, b) => s + b.paid, 0);
  const outstanding = totalSales - received;

  const filtered = useMemo(
    () =>
      transactions.filter((t) => {
        const q = query.toLowerCase();
        const matchesQuery =
          !q || t.customerName.toLowerCase().includes(q) || t.bookingRef.toLowerCase().includes(q) || t.ref.toLowerCase().includes(q);
        const matchesMethod = method === "All" || t.method === method;
        return matchesQuery && matchesMethod;
      }),
    [query, method],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Finance"
        description="Track sales, payments and outstanding balances."
        action={
          <Button variant="outline" onClick={() => toast({ title: "Export started", description: "Your transaction report is being prepared." })}>
            <Download className="h-4 w-4" /> Export
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total Sales" value={formatCurrency(totalSales)} icon={TrendingUp} iconBg="bg-teal-50 text-teal-600" />
        <StatCard label="Received Payments" value={formatCurrency(received)} icon={Wallet} iconBg="bg-emerald-50 text-emerald-600" />
        <StatCard label="Outstanding" value={formatCurrency(outstanding)} icon={AlertCircle} iconBg="bg-amber-50 text-amber-600" />
      </div>

      <Card className="p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search customer or reference…"
              className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            />
          </div>
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm focus:border-teal-500 focus:outline-none"
          >
            <option value="All">All methods</option>
            {["bKash", "Nagad", "Bank Transfer", "Cash", "Card"].map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                <th className="py-3 pr-4 font-medium">Transaction</th>
                <th className="py-3 pr-4 font-medium">Booking</th>
                <th className="py-3 pr-4 font-medium">Customer</th>
                <th className="py-3 pr-4 font-medium">Method</th>
                <th className="py-3 pr-4 font-medium">Date</th>
                <th className="py-3 text-right font-medium">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/70">
                  <td className="py-3 pr-4">
                    <p className="font-medium text-slate-800">{t.ref}</p>
                    <Badge tone={t.type === "Refund" ? "rose" : "green"}>{t.type}</Badge>
                  </td>
                  <td className="py-3 pr-4 text-teal-700">{t.bookingRef}</td>
                  <td className="py-3 pr-4 text-slate-600">{t.customerName}</td>
                  <td className="py-3 pr-4">
                    <Badge tone={methodTone[t.method] ?? "slate"}>{t.method}</Badge>
                  </td>
                  <td className="py-3 pr-4 text-slate-600">{formatDate(t.date)}</td>
                  <td className="py-3 text-right font-semibold text-slate-800">
                    {t.type === "Refund" ? "-" : "+"}
                    {formatCurrency(t.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 ? (
            <EmptyState title="No transactions found" description="Try a different search or filter." />
          ) : null}
        </div>
      </Card>

      <Card>
        <CardHeader title="Booking-wise Payment Tracking" description="Payment progress for each booking" />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                <th className="px-5 py-3 font-medium">Booking</th>
                <th className="py-3 pr-4 font-medium">Customer</th>
                <th className="py-3 pr-4 font-medium">Total</th>
                <th className="py-3 pr-4 font-medium">Paid</th>
                <th className="py-3 font-medium">Progress</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {bookings.map((b) => {
                const pct = Math.round((b.paid / b.amount) * 100);
                return (
                  <tr key={b.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3">
                      <p className="font-medium text-teal-700">{b.ref}</p>
                      <p className="text-xs text-slate-500">{b.title}</p>
                    </td>
                    <td className="py-3 pr-4 text-slate-600">{b.customerName}</td>
                    <td className="py-3 pr-4 text-slate-800">{formatCurrency(b.amount)}</td>
                    <td className="py-3 pr-4 text-slate-800">{formatCurrency(b.paid)}</td>
                    <td className="py-3">
                      <div className="flex items-center gap-3">
                        <Progress value={pct} className="w-28" barClassName={pct === 100 ? "bg-emerald-500" : pct === 0 ? "bg-rose-400" : "bg-amber-500"} />
                        <span className="text-xs font-semibold text-slate-600">{pct}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
