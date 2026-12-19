"use client";

import Link from "next/link";
import {
  Inbox,
  Users,
  CalendarCheck,
  Wallet,
  ArrowUpRight,
  Plane,
  Clock,
  CreditCard,
  FileText,
  BadgeCheck,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { StatCard } from "@/components/admin/stat-card";
import { Card, CardHeader } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { formatCurrency, formatDate } from "@/lib/utils";
import {
  bookings,
  customers,
  inquiries,
  transactions,
  monthlyRevenue,
  bookingTypeData,
  upcomingTrips,
  recentActivities,
} from "@/lib/data";

const PIE_COLORS = ["#c45e33", "#d7b049", "#8e7c60", "#7c8b5b"];

function ChartTooltip({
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
      <p className="text-sm font-semibold text-navy-900">
        {prefix}
        {payload[0].value.toLocaleString()}
      </p>
    </div>
  );
}

export default function DashboardPage() {
  const pending = bookings.filter((b) => b.status === "Pending").length;
  const confirmed = bookings.filter((b) => b.status === "Confirmed").length;
  const received = transactions
    .filter((t) => t.type === "Payment")
    .reduce((s, t) => s + t.amount, 0);
  const refunded = transactions
    .filter((t) => t.type === "Refund")
    .reduce((s, t) => s + t.amount, 0);

  const activityIcons: Record<string, typeof Inbox> = {
    "New booking": CalendarCheck,
    Payment: CreditCard,
    "New inquiry": Inbox,
    "Status update": FileText,
    "Visa update": BadgeCheck,
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Inquiries" value={String(inquiries.length)} icon={Inbox} trend="+18%" trendUp iconBg="bg-sky-50 text-sky-600" />
        <StatCard label="Total Customers" value={String(customers.length)} icon={Users} trend="+6%" trendUp iconBg="bg-violet-50 text-violet-600" />
        <StatCard label="Pending Bookings" value={String(pending)} icon={CalendarCheck} trend="-2%" trendUp={false} iconBg="bg-amber-50 text-amber-600" />
        <StatCard label="Net Revenue" value={formatCurrency(received - refunded)} icon={Wallet} trend="+12%" trendUp iconBg="bg-emerald-50 text-emerald-600" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title="Monthly Revenue Overview"
            description="Revenue collected over the last 7 months"
            action={
              <Link href="/admin/reports" className="flex items-center gap-1 text-sm font-medium text-teal-700 hover:text-teal-800">
                Reports <ArrowUpRight className="h-4 w-4" />
              </Link>
            }
          />
          <div className="h-72 px-2 pb-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyRevenue} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#c45e33" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#c45e33" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e8ded1" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: "#8e7c60", fontSize: 12 }} />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "#8e7c60", fontSize: 12 }}
                  tickFormatter={(v: number) => `৳${Math.round(v / 1000)}k`}
                />
                <Tooltip content={<ChartTooltip />} />
                <Area type="monotone" dataKey="revenue" stroke="#c45e33" strokeWidth={2.5} fill="url(#rev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardHeader title="Bookings by Type" description="Distribution of all bookings" />
          <div className="h-52 px-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={bookingTypeData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3}>
                  {bookingTypeData.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip prefix="" />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 px-5 pb-5">
            {bookingTypeData.map((d, i) => (
              <div key={d.name} className="flex items-center gap-2 text-sm">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }} />
                <span className="text-slate-600">{d.name}</span>
                <span className="ml-auto font-semibold text-navy-900">{d.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title="Upcoming Trips"
            description="Confirmed and pending departures"
            action={
              <Link href="/admin/bookings" className="flex items-center gap-1 text-sm font-medium text-teal-700 hover:text-teal-800">
                View all <ArrowUpRight className="h-4 w-4" />
              </Link>
            }
          />
          <div className="divide-y divide-slate-100">
            {upcomingTrips.map((t) => (
              <div key={t.id} className="flex items-center gap-4 px-5 py-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
                  <Plane className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-slate-800">
                    {t.customer} <span className="text-slate-400">→</span> {t.destination}
                  </p>
                  <p className="text-xs text-slate-500">
                    {t.ref} · {t.pax} pax
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <Clock className="h-3.5 w-3.5" />
                  {formatDate(t.date)}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Recent Activity" description="Latest updates across the portal" />
          <div className="divide-y divide-slate-100">
            {recentActivities.map((a) => {
              const Icon = activityIcons[a.type] ?? Inbox;
              return (
                <div key={a.id} className="flex gap-3 px-5 py-3.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm text-slate-700">{a.text}</p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {a.time} · {a.actor}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-800">
        <Avatar name="Imran Hossain" color="#c45e33" size="sm" />
        <p>
          Welcome back, Imran. You have <span className="font-semibold">{pending} pending bookings</span>,{" "}
          <span className="font-semibold">{confirmed} confirmed trips</span> and{" "}
          <span className="font-semibold">{inquiries.filter((i) => i.status === "New").length} new inquiries</span> to review.
        </p>
      </div>
    </div>
  );
}
