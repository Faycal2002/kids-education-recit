"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "../Logo";
import { CloseIcon, MenuIcon } from "../icons";
import { settingsItem, sidebarItems, type SidebarItem } from "@/lib/dashboard-data";

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      {/* Mobile top bar */}
      <div className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-white/5 bg-deep/80 px-5 backdrop-blur-xl lg:hidden">
        <Logo href="/" />
        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-snow"
          aria-label="Open navigation"
          aria-expanded={open}
          aria-controls="dashboard-sidebar"
          onClick={() => setOpen(true)}
        >
          <MenuIcon className="h-5 w-5" />
        </button>
      </div>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={close}
        aria-hidden="true"
      />

      <aside
        id="dashboard-sidebar"
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-white/[0.06] bg-navy/95 px-4 py-6 backdrop-blur-xl transition-transform duration-300 lg:w-64 lg:translate-x-0 lg:bg-navy/60 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-2">
          <Logo href="/" />
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:text-snow lg:hidden"
            aria-label="Close navigation"
            onClick={close}
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-10 flex flex-1 flex-col" aria-label="Dashboard">
          <p className="px-3 text-[11px] font-semibold tracking-widest text-muted/60 uppercase">Menu</p>
          <ul className="mt-3 space-y-1">
            {sidebarItems.map((item) => (
              <li key={item.label}>
                <SidebarLink item={item} onNavigate={close} />
              </li>
            ))}
          </ul>

          <div className="mt-auto space-y-4">
            <SidebarLink item={settingsItem} onNavigate={close} />

            <div className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.03] p-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-primary to-lavender font-display text-sm font-bold">
                G
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-snow">Guest learner</p>
                <p className="truncate text-xs text-muted">Free plan</p>
              </div>
            </div>
          </div>
        </nav>
      </aside>
    </>
  );
}

function SidebarLink({ item, onNavigate }: { item: SidebarItem; onNavigate: () => void }) {
  const pathname = usePathname();
  const active = item.href === pathname;
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
        active
          ? "bg-gradient-to-r from-primary/25 to-primary/5 text-snow"
          : "text-muted hover:bg-white/5 hover:text-snow"
      }`}
    >
      {active && (
        <span className="absolute top-1/2 left-0 h-5 w-1 -translate-y-1/2 rounded-r-full bg-lavender shadow-[0_0_12px_rgb(167_139_250/0.9)]" />
      )}
      <Icon className={`h-5 w-5 ${active ? "text-lavender" : "text-muted group-hover:text-lavender"}`} />
      {item.label}
    </Link>
  );
}
