"use client";

import { useMemo, useState } from "react";
import { Search, Eye, Inbox } from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Field, Select, Input } from "@/components/ui/field";
import { EmptyState } from "@/components/ui/empty-state";
import { useToast } from "@/components/ui/toast";
import { LeadStatusBadge } from "@/components/admin/status-badge";
import { Avatar } from "@/components/ui/avatar";
import { inquiries as seed, employees } from "@/lib/data";
import { formatDate, formatDateTime, cn } from "@/lib/utils";
import type { Inquiry, LeadStatus } from "@/lib/types";

const statuses: (LeadStatus | "All")[] = ["All", "New", "Contacted", "Follow-up", "Converted", "Lost"];
const sources = ["All", "Website", "Facebook", "WhatsApp", "Instagram", "Phone", "Walk-in", "Referral"];

const sourceTone: Record<string, "sky" | "indigo" | "green" | "violet" | "amber" | "teal" | "rose"> = {
  Website: "sky",
  Facebook: "indigo",
  WhatsApp: "green",
  Instagram: "violet",
  Phone: "amber",
  "Walk-in": "teal",
  Referral: "rose",
};

const avatarColors = ["#1a60a6", "#d6ac52", "#3b7a57", "#24416a", "#7fb8ec", "#5c86ba", "#ab7723", "#2c5284", "#c2443a"];

export default function InquiriesPage() {
  const { toast } = useToast();
  const [rows, setRows] = useState<Inquiry[]>(seed);
  const [status, setStatus] = useState<string>("All");
  const [source, setSource] = useState("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Inquiry | null>(null);

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: rows.length };
    statuses.slice(1).forEach((s) => {
      c[s] = rows.filter((r) => r.status === s).length;
    });
    return c;
  }, [rows]);

  const filtered = useMemo(
    () =>
      rows.filter((r) => {
        const q = query.toLowerCase();
        const matchesQuery = !q || r.name.toLowerCase().includes(q) || r.subject.toLowerCase().includes(q);
        const matchesStatus = status === "All" || r.status === status;
        const matchesSource = source === "All" || r.source === source;
        return matchesQuery && matchesStatus && matchesSource;
      }),
    [rows, query, status, source],
  );

  const update = (id: string, patch: Partial<Inquiry>) => {
    setRows((r) => r.map((i) => (i.id === id ? { ...i, ...patch } : i)));
    setSelected((s) => (s && s.id === id ? { ...s, ...patch } : s));
  };

  const assign = (id: string, assignedTo: string) => {
    update(id, { assignedTo });
    toast({ title: "Inquiry assigned", description: `Assigned to ${assignedTo}.` });
  };

  const changeStatus = (id: string, next: LeadStatus) => {
    update(id, { status: next });
    toast({ title: "Lead status updated", description: `Marked as ${next}.` });
  };

  return (
    <div>
      <PageHeader title="Inquiries" description="Centralized inbox for all customer leads." />

      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {statuses.map((s) => (
          <button
            key={s}
            onClick={() => setStatus(s)}
            className={cn(
              "flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition",
              status === s
                ? "border-teal-600 bg-teal-600 text-white"
                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300",
            )}
          >
            {s}
            <span
              className={cn(
                "rounded-full px-1.5 text-xs font-semibold",
                status === s ? "bg-white/20" : "bg-slate-100 text-slate-500",
              )}
            >
              {counts[s] ?? 0}
            </span>
          </button>
        ))}
      </div>

      <Card className="p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name or subject…"
              className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            />
          </div>
          <select
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm focus:border-teal-500 focus:outline-none"
          >
            {sources.map((s) => (
              <option key={s} value={s}>
                {s === "All" ? "All sources" : s}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                <th className="py-3 pr-4 font-medium">Inquiry</th>
                <th className="py-3 pr-4 font-medium">Type</th>
                <th className="py-3 pr-4 font-medium">Source</th>
                <th className="py-3 pr-4 font-medium">Assigned To</th>
                <th className="py-3 pr-4 font-medium">Follow-up</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 font-medium" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((i, idx) => (
                <tr key={i.id} className="hover:bg-slate-50/70">
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <Avatar name={i.name} color={avatarColors[idx % avatarColors.length]} size="sm" />
                      <div className="min-w-0">
                        <p className="font-medium text-slate-800">{i.name}</p>
                        <p className="truncate text-xs text-slate-500">{i.subject}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-4">
                    <Badge tone="slate">{i.type}</Badge>
                  </td>
                  <td className="py-3 pr-4">
                    <Badge tone={sourceTone[i.source] ?? "slate"}>{i.source}</Badge>
                  </td>
                  <td className="py-3 pr-4">
                    <select
                      value={i.assignedTo}
                      onChange={(e) => assign(i.id, e.target.value)}
                      className="h-8 rounded-lg border border-slate-200 bg-white px-2 text-xs focus:border-teal-500 focus:outline-none"
                    >
                      {employees.map((e) => (
                        <option key={e.id} value={e.name}>
                          {e.name}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3 pr-4 text-slate-600">{formatDate(i.followUpDate)}</td>
                  <td className="py-3 pr-4">
                    <LeadStatusBadge status={i.status} />
                  </td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => setSelected(i)}
                      className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-sm font-medium text-slate-500 transition hover:bg-teal-50 hover:text-teal-700"
                    >
                      <Eye className="h-4 w-4" /> View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 ? (
            <EmptyState title="No inquiries found" description="No leads match your current filters." />
          ) : null}
        </div>
      </Card>

      <InquiryDetail
        inquiry={selected}
        onClose={() => setSelected(null)}
        onStatus={changeStatus}
        onAssign={assign}
      />
    </div>
  );
}

function InquiryDetail({
  inquiry,
  onClose,
  onStatus,
  onAssign,
}: {
  inquiry: Inquiry | null;
  onClose: () => void;
  onStatus: (id: string, s: LeadStatus) => void;
  onAssign: (id: string, name: string) => void;
}) {
  const { toast } = useToast();
  const [note, setNote] = useState("");

  return (
    <Modal open={!!inquiry} onClose={onClose} title={inquiry?.subject ?? ""} description={inquiry ? `Reference ${inquiry.ref}` : undefined}>
      {inquiry ? (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="slate">{inquiry.type}</Badge>
            <Badge tone={sourceTone[inquiry.source] ?? "slate"}>{inquiry.source}</Badge>
            <LeadStatusBadge status={inquiry.status} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs text-slate-500">Customer</p>
              <p className="text-sm font-medium text-slate-800">{inquiry.name}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Contact</p>
              <p className="text-sm font-medium text-slate-800">{inquiry.phone}</p>
              <p className="text-sm text-slate-600">{inquiry.email}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Received</p>
              <p className="text-sm font-medium text-slate-800">{formatDateTime(inquiry.createdAt)}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Follow-up Date</p>
              <p className="text-sm font-medium text-slate-800">{formatDate(inquiry.followUpDate)}</p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <Inbox className="h-3.5 w-3.5" /> Message
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{inquiry.message}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Assign To">
              <Select value={inquiry.assignedTo} onChange={(e) => onAssign(inquiry.id, e.target.value)}>
                {employees.map((e) => (
                  <option key={e.id} value={e.name}>
                    {e.name}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Lead Status">
              <Select value={inquiry.status} onChange={(e) => onStatus(inquiry.id, e.target.value as LeadStatus)}>
                {["New", "Contacted", "Follow-up", "Converted", "Lost"].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Select>
            </Field>
          </div>

          <div className="border-t border-slate-100 pt-4">
            <p className="mb-2 text-sm font-semibold text-slate-900">Internal Notes</p>
            {inquiry.notes.length === 0 ? (
              <p className="text-sm text-slate-500">No notes yet.</p>
            ) : (
              <div className="space-y-2">
                {inquiry.notes.map((n) => (
                  <div key={n.id} className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
                    <p className="text-slate-700">{n.text}</p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {n.author} · {formatDate(n.date)}
                    </p>
                  </div>
                ))}
              </div>
            )}
            <div className="mt-3 flex gap-2">
              <Input
                placeholder="Add a note…"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  if (!note.trim()) return;
                  setNote("");
                  toast({ title: "Note added", description: "The note was saved to this inquiry." });
                }}
              >
                Add
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
