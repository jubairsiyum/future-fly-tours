"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, Bell, ChevronDown, User, Settings, LogOut } from "lucide-react";
import { navSections } from "./sidebar";
import { Avatar } from "@/components/ui/avatar";

export function Topbar({ onMenuClick }: { onMenuClick: () => void }) {
  const pathname = usePathname();
  const [notifOpen, setNotifOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const current = navSections
    .flatMap((s) => s.items)
    .find((i) =>
      i.href === "/admin" ? pathname === "/admin" : pathname.startsWith(i.href),
    );

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
          aria-label="Open sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-base font-semibold text-navy-900">
            {current?.label ?? "Dashboard"}
          </h1>
          <p className="hidden text-xs text-slate-500 sm:block">
            Future Fly Tours &amp; Travels · Management Portal
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative hidden md:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            placeholder="Search…"
            className="h-9 w-56 rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
          />
        </div>

        <div className="relative">
          <button
            onClick={() => {
              setNotifOpen((v) => !v);
              setMenuOpen(false);
            }}
            className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
              3
            </span>
          </button>
          {notifOpen ? (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
              <div className="animate-scale-in absolute right-0 z-50 mt-2 w-80 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                <p className="px-3 py-2 text-sm font-semibold text-slate-900">Notifications</p>
                <div className="divide-y divide-slate-100">
                  {[
                    { t: "New inquiry received", d: "Rashed Karim · Thailand family package", time: "5m" },
                    { t: "Payment received", d: "৳195,000 from Farhana Akter", time: "2h" },
                    { t: "Visa approved", d: "Jannatul Ferdous · Malaysia visa", time: "1d" },
                  ].map((n, i) => (
                    <div key={i} className="flex gap-3 px-3 py-3">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-teal-500" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-800">{n.t}</p>
                        <p className="truncate text-xs text-slate-500">{n.d}</p>
                      </div>
                      <span className="ml-auto text-xs text-slate-400">{n.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : null}
        </div>

        <div className="relative">
          <button
            onClick={() => {
              setMenuOpen((v) => !v);
              setNotifOpen(false);
            }}
            className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-slate-100"
          >
            <Avatar name="Imran Hossain" color="#1a60a6" size="sm" />
            <ChevronDown className="hidden h-4 w-4 text-slate-400 sm:block" />
          </button>
          {menuOpen ? (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />
              <div className="animate-scale-in absolute right-0 z-50 mt-2 w-52 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg">
                <div className="border-b border-slate-100 px-3 py-2.5">
                  <p className="text-sm font-semibold text-slate-900">Imran Hossain</p>
                  <p className="text-xs text-slate-500">imran@futurefly.com.bd</p>
                </div>
                <Link
                  href="/admin/settings"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
                >
                  <User className="h-4 w-4" /> Profile
                </Link>
                <Link
                  href="/admin/settings"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
                >
                  <Settings className="h-4 w-4" /> Settings
                </Link>
                <Link
                  href="/"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-rose-600 hover:bg-rose-50"
                >
                  <LogOut className="h-4 w-4" /> Sign out
                </Link>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </header>
  );
}
