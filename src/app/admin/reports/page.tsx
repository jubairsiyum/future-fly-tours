"use client";

import { useMemo, useState } from "react";
import { Download } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";
import { PageHeader } from "@/components/admin/page-header";
import { Card, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { useToast } from "@/components/ui/toast";
import {
  monthlyRevenue,
  bookingTypeData,
  leadSourceData,
  revenueByCategory,
  bookings,
  customers,
} from "@/lib/data";
import { formatCurrency, cn } from "@/lib/utils";

const PIE_COLORS = ["#0d9488", "#0ea5e9", "#f59e0b", "#6366f1"];
const CAT_COLORS = ["#0d9488", "#0ea5e9", "#f59e0b", "#8b5cf6"];

const tabs = ["Sales", "Bookings", "Customers", "Monthly Performance"];

function TooltipBox({
  active,
  payload,
  label,
  prefix = "৳",
}: {
  active?: boolean;
  payload?: { value: number; name?: string }[];
  label?: string;
  prefix?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-md">
      <p className="text-xs font-medium text-slate-500">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-sm font-semibold text-navy-900">
          {prefix}
          {p.value.toLocaleString()}
        </p>
      ))}
    </div>
  );
}

export default function ReportsPage() {
  const { toast } = useToast();
  const [tab, setTab] = useState("Sales");

  const topCustomers = useMemo(() => {
    const map = new Map<string, { name: string; spent: number; count: number; color: string }>();
    bookings.forEach((b) => {
      const c = customers.find((x) => x.id === b.customerId);
      const cur = map.get(b.customerId) ?? { name: b.customerName, spent: 0, count: 0, color: c?.avatarColor ?? "#64748b" };
      cur.spent += b.paid;
      cur.count += 1;
      map.set(b.customerId, cur);
    });
    return [...map.values()].sort((a, b) => b.spent - a.spent).slice(0, 6);
  }, []);

  const statusDist = useMemo(() => {
    const map: Record<string, number> = { Pending: 0, Confirmed: 0, Completed: 0, Cancelled: 0 };
    bookings.forEach((b) => (map[b.status] += 1));
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports"
        description="Analyse performance across bookings, customers and sales."
        action={
          <Button variant="outline" onClick={() => toast({ title: "Report generated", description: "Your report is ready to download." })}>
            <Download className="h-4 w-4" /> Export Report
          </Button>
        }
      />

      <div className="flex gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "flex-1 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition",
              tab === t ? "bg-white text-navy-900 shadow-sm" : "text-slate-500 hover:text-slate-700",
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "Sales" && <SalesTab />}
      {tab === "Bookings" && <BookingsTab statusDist={statusDist} />}
      {tab === "Customers" && <CustomersTab topCustomers={topCustomers} />}
      {tab === "Monthly Performance" && <MonthlyTab />}
    </div>
  );
}

function SalesTab() {
  const total = revenueByCategory.reduce((s, c) => s + c.value, 0);
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader title="Revenue by Category" description={`Total: ${formatCurrency(total)}`} />
        <div className="h-72 px-2 pb-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueByCategory} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 12 }} tickFormatter={(v: number) => `৳${Math.round(v / 1000)}k`} />
              <Tooltip content={<TooltipBox />} />
              <Bar dataKey="value" radius={[6, 6, 0, 0]} fill="#0d9488" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="grid grid-cols-2 gap-3 px-5 pb-5">
          {revenueByCategory.map((c, i) => (
            <div key={c.name} className="flex items-center gap-2 text-sm">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: CAT_COLORS[i] }} />
              <span className="text-slate-600">{c.name}</span>
              <span className="ml-auto font-semibold text-navy-900">{formatCurrency(c.value)}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <CardHeader title="Lead Sources" description="Where inquiries come from" />
        <div className="h-72 px-2 pb-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={leadSourceData} layout="vertical" margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
              <XAxis type="number" tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 12 }} allowDecimals={false} />
              <YAxis type="category" dataKey="name" tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 12 }} width={70} />
              <Tooltip content={<TooltipBox prefix="" />} />
              <Bar dataKey="value" radius={[0, 6, 6, 0]} fill="#0ea5e9" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}

function BookingsTab({ statusDist }: { statusDist: { name: string; value: number }[] }) {
  const statusColors = ["#f59e0b", "#0ea5e9", "#10b981", "#f43f5e"];
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader title="Bookings by Type" />
        <div className="h-64 px-2">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={bookingTypeData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3}>
                {bookingTypeData.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<TooltipBox prefix="" />} />
              <Legend iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </Card>
      <Card>
        <CardHeader title="Bookings by Status" />
        <div className="h-64 px-2">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={statusDist} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3}>
                {statusDist.map((_, i) => (
                  <Cell key={i} fill={statusColors[i % statusColors.length]} />
                ))}
              </Pie>
              <Tooltip content={<TooltipBox prefix="" />} />
              <Legend iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}

function CustomersTab({ topCustomers }: { topCustomers: { name: string; spent: number; count: number; color: string }[] }) {
  return (
    <Card>
      <CardHeader title="Top Customers by Spend" description="Highest value customers" />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
              <th className="px-5 py-3 font-medium">#</th>
              <th className="py-3 pr-4 font-medium">Customer</th>
              <th className="py-3 pr-4 font-medium">Bookings</th>
              <th className="py-3 pr-4 font-medium">Total Paid</th>
              <th className="py-3 font-medium">Share</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {topCustomers.map((c, i) => {
              const total = topCustomers.reduce((s, x) => s + x.spent, 0);
              const pct = Math.round((c.spent / total) * 100);
              return (
                <tr key={c.name} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3 font-semibold text-slate-400">{i + 1}</td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <Avatar name={c.name} color={c.color} size="sm" />
                      <span className="font-medium text-slate-800">{c.name}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-slate-600">{c.count}</td>
                  <td className="py-3 pr-4 font-medium text-slate-800">{formatCurrency(c.spent)}</td>
                  <td className="py-3">
                    <Badge tone="teal">{pct}%</Badge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function MonthlyTab() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader title="Revenue & Bookings Trend" description="Monthly performance" />
        <div className="h-72 px-2 pb-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyRevenue} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="mrev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0d9488" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#0d9488" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 12 }} tickFormatter={(v: number) => `৳${Math.round(v / 1000)}k`} />
              <Tooltip content={<TooltipBox />} />
              <Area type="monotone" dataKey="revenue" stroke="#0d9488" strokeWidth={2.5} fill="url(#mrev)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card>
        <CardHeader title="Monthly Breakdown" />
        <div className="divide-y divide-slate-100">
          {monthlyRevenue.map((m, i) => {
            const prev = i > 0 ? monthlyRevenue[i - 1].revenue : m.revenue;
            const growth = Math.round(((m.revenue - prev) / prev) * 100);
            return (
              <div key={m.month} className="flex items-center justify-between px-5 py-3">
                <div>
                  <p className="text-sm font-semibold text-slate-800">{m.month}</p>
                  <p className="text-xs text-slate-500">{m.bookings} bookings</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-slate-800">{formatCurrency(m.revenue)}</p>
                  <Badge tone={growth >= 0 ? "green" : "rose"}>{growth >= 0 ? "+" : ""}{growth}%</Badge>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
