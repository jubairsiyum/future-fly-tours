"use client";

import { useState } from "react";
import { User, Users, ShieldCheck, Building2, Plus, Save } from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { Card, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Field, Input, Select } from "@/components/ui/field";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { employees, BUSINESS } from "@/lib/data";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "employees", label: "Employees", icon: Users },
  { id: "roles", label: "Roles & Access", icon: ShieldCheck },
  { id: "business", label: "Business Info", icon: Building2 },
];

const roles = [
  { name: "Administrator", members: 1, permissions: ["Full access", "User management", "Reports", "Settings", "Finance"] },
  { name: "Manager", members: 1, permissions: ["Bookings", "Inquiries", "Customers", "Reports", "Finance"] },
  { name: "Travel Consultant", members: 2, permissions: ["Bookings", "Inquiries", "Customers"] },
  { name: "Finance Officer", members: 1, permissions: ["Finance", "Reports"] },
  { name: "Support", members: 1, permissions: ["Inquiries", "Customers"] },
];

export default function SettingsPage() {
  const { toast } = useToast();
  const [tab, setTab] = useState("profile");
  const [addOpen, setAddOpen] = useState(false);

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Manage your account, team and business information." />

      <div className="flex gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              "flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition",
              tab === t.id ? "bg-white text-navy-900 shadow-sm" : "text-slate-500 hover:text-slate-700",
            )}
          >
            <t.icon className="h-4 w-4" /> {t.label}
          </button>
        ))}
      </div>

      {tab === "profile" && <ProfileTab />}
      {tab === "employees" && <EmployeesTab onAdd={() => setAddOpen(true)} />}
      {tab === "roles" && <RolesTab />}
      {tab === "business" && <BusinessTab />}

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add Employee">
        <EmployeeForm onDone={() => { setAddOpen(false); toast({ title: "Employee added", description: "An invitation has been sent." }); }} />
      </Modal>
    </div>
  );
}

function ProfileTab() {
  const { toast } = useToast();
  const [form, setForm] = useState({
    name: "Imran Hossain",
    email: "imran@futurefly.com.bd",
    phone: "+880 1700-111222",
    role: "Managing Director",
  });
  return (
    <Card className="p-6">
      <div className="flex items-center gap-4">
        <Avatar name="Imran Hossain" color="#c45e33" size="xl" />
        <div>
          <h3 className="font-semibold text-navy-900">Imran Hossain</h3>
          <p className="text-sm text-slate-500">Managing Director</p>
        </div>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          toast({ title: "Profile updated", description: "Your changes have been saved." });
        }}
        className="mt-6 grid gap-4 sm:grid-cols-2"
      >
        <Field label="Full Name">
          <Input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
        </Field>
        <Field label="Role">
          <Input value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))} />
        </Field>
        <Field label="Email">
          <Input type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
        </Field>
        <Field label="Phone">
          <Input value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
        </Field>
        <div className="sm:col-span-2">
          <Button type="submit">
            <Save className="h-4 w-4" /> Save Changes
          </Button>
        </div>
      </form>
    </Card>
  );
}

function EmployeesTab({ onAdd }: { onAdd: () => void }) {
  const { toast } = useToast();
  const [rows, setRows] = useState(employees);
  return (
    <Card>
      <CardHeader
        title="Employee Accounts"
        description={`${rows.length} team members`}
        action={
          <Button onClick={onAdd} size="sm">
            <Plus className="h-4 w-4" /> Add Employee
          </Button>
        }
      />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
              <th className="px-5 py-3 font-medium">Employee</th>
              <th className="py-3 pr-4 font-medium">Role</th>
              <th className="py-3 pr-4 font-medium">Department</th>
              <th className="py-3 pr-4 font-medium">Leads</th>
              <th className="py-3 pr-4 font-medium">Status</th>
              <th className="py-3 font-medium" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((e) => (
              <tr key={e.id} className="hover:bg-slate-50/70">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <Avatar name={e.name} color={e.avatarColor} size="sm" />
                    <div>
                      <p className="font-medium text-slate-800">{e.name}</p>
                      <p className="text-xs text-slate-500">{e.email}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 pr-4 text-slate-600">{e.role}</td>
                <td className="py-3 pr-4 text-slate-600">{e.department}</td>
                <td className="py-3 pr-4 text-slate-600">{e.leads}</td>
                <td className="py-3 pr-4">
                  <Badge tone={e.status === "Active" ? "green" : "slate"} dot>
                    {e.status}
                  </Badge>
                </td>
                <td className="py-3 text-right">
                  <button
                    onClick={() => {
                      setRows((r) => r.map((x) => (x.id === e.id ? { ...x, status: x.status === "Active" ? "Inactive" : "Active" } : x)));
                      toast({ title: "Status updated", description: `${e.name} is now ${e.status === "Active" ? "inactive" : "active"}.` });
                    }}
                    className="rounded-lg px-2 py-1.5 text-sm font-medium text-teal-700 hover:bg-teal-50"
                  >
                    {e.status === "Active" ? "Deactivate" : "Activate"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function RolesTab() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {roles.map((r) => (
        <Card key={r.name} className="p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-navy-900">{r.name}</h3>
            <Badge tone="slate">{r.members} member{r.members > 1 ? "s" : ""}</Badge>
          </div>
          <ul className="mt-4 flex flex-wrap gap-2">
            {r.permissions.map((p) => (
              <li key={p} className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                {p}
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </div>
  );
}

function BusinessTab() {
  const { toast } = useToast();
  const [form, setForm] = useState({
    name: BUSINESS.name,
    email: BUSINESS.email,
    phone: BUSINESS.phone,
    address: BUSINESS.address,
    hours: BUSINESS.hours,
  });
  return (
    <Card className="p-6">
      <CardHeader title="Business Information" description="Details shown on your website and invoices." className="px-0 pt-0" />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          toast({ title: "Business info updated", description: "Your business information has been saved." });
        }}
        className="grid gap-4 sm:grid-cols-2"
      >
        <div className="sm:col-span-2">
          <Field label="Business Name">
            <Input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
          </Field>
        </div>
        <Field label="Email">
          <Input value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
        </Field>
        <Field label="Phone">
          <Input value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Address">
            <Input value={form.address} onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))} />
          </Field>
        </div>
        <Field label="Office Hours">
          <Input value={form.hours} onChange={(e) => setForm((f) => ({ ...f, hours: e.target.value }))} />
        </Field>
        <div className="sm:col-span-2">
          <Button type="submit">
            <Save className="h-4 w-4" /> Save Information
          </Button>
        </div>
      </form>
    </Card>
  );
}

function EmployeeForm({ onDone }: { onDone: () => void }) {
  const [form, setForm] = useState({ name: "", email: "", role: "Travel Consultant", department: "Sales" });
  return (
    <form onSubmit={(e) => { e.preventDefault(); onDone(); }} className="space-y-4">
      <Field label="Full Name">
        <Input placeholder="Employee name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Email">
          <Input type="email" placeholder="email@futurefly.com.bd" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
        </Field>
        <Field label="Role">
          <Select value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}>
            {["Travel Consultant", "Manager", "Finance Officer", "Support", "Visa Officer"].map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </Select>
        </Field>
      </div>
      <Field label="Department">
        <Select value={form.department} onChange={(e) => setForm((f) => ({ ...f, department: e.target.value }))}>
          {["Sales", "Visa", "Support", "Finance", "Management"].map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </Select>
      </Field>
      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="outline" onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit">Add Employee</Button>
      </div>
    </form>
  );
}
