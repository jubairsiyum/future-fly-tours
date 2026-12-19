"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  Package,
  Inbox,
  Wallet,
  BarChart3,
  Settings,
  Plane,
  ExternalLink,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";

export const navSections = [
  {
    label: "Overview",
    items: [{ href: "/admin", label: "Dashboard", icon: LayoutDashboard }],
  },
  {
    label: "Operations",
    items: [
      { href: "/admin/bookings", label: "Bookings", icon: CalendarCheck },
      { href: "/admin/inquiries", label: "Inquiries", icon: Inbox },
      { href: "/admin/packages", label: "Packages", icon: Package },
    ],
  },
  {
    label: "People",
    items: [{ href: "/admin/customers", label: "Customers", icon: Users }],
  },
  {
    label: "Insights",
    items: [
      { href: "/admin/finance", label: "Finance", icon: Wallet },
      { href: "/admin/reports", label: "Reports", icon: BarChart3 },
    ],
  },
  {
    label: "System",
    items: [{ href: "/admin/settings", label: "Settings", icon: Settings }],
  },
];

export function Sidebar({
  mobileOpen,
  onClose,
}: {
  mobileOpen: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  return (
    <>
      {mobileOpen ? (
        <div
          className="fixed inset-0 z-40 bg-navy-950/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      ) : null}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-navy-950 text-slate-300 transition-transform lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
          <Link href="/admin" className="flex items-center gap-2.5" onClick={onClose}>
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-600 text-white">
              <Plane className="h-4.5 w-4.5 -rotate-45" />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold text-white">Future Fly</span>
              <span className="block text-[10px] font-medium uppercase tracking-[0.16em] text-teal-400">
                Admin Portal
              </span>
            </span>
          </Link>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {navSections.map((section) => (
            <div key={section.label} className="mb-5">
              <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {section.label}
              </p>
              <ul className="space-y-1">
                {section.items.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition",
                          active
                            ? "bg-teal-600/15 text-amber-300"
                            : "text-slate-400 hover:bg-white/5 hover:text-white",
                        )}
                      >
                        <item.icon className="h-4.5 w-4.5" />
                        {item.label}
                        {active ? (
                          <span className="ml-auto h-1.5 w-1.5 rounded-full bg-amber-400" />
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="border-t border-white/10 p-3">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-400 transition hover:bg-white/5 hover:text-white"
          >
            <ExternalLink className="h-4 w-4" />
            Back to Website
          </Link>
          <div className="mt-2 flex items-center gap-3 rounded-lg bg-white/5 px-3 py-2.5">
            <Avatar name="Imran Hossain" color="#1a60a6" size="sm" />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-white">Imran Hossain</p>
              <p className="truncate text-xs text-slate-500">Managing Director</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
