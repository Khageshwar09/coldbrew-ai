"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Sparkles,
  History,
  FileText,
  BarChart3,
  CreditCard,
  Settings,
  User,
  LogOut,
  Coffee,
  ChevronRight,
} from "lucide-react";

const menu = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Generate",
    href: "/dashboard/generate",
    icon: Sparkles,
  },
  {
    title: "History",
    href: "/dashboard/history",
    icon: History,
  },
  {
    title: "Templates",
    href: "/dashboard/templates",
    icon: FileText,
  },
  {
    title: "Analytics",
    href: "/dashboard/analytics",
    icon: BarChart3,
  },

  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
  {
    title: "Profile",
    href: "/dashboard/profile",
    icon: User,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-72 border-r border-slate-200 bg-white lg:flex lg:flex-col">

      {/* Logo */}

      <div className="flex h-20 items-center gap-3 border-b border-slate-200 px-8">

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-700 to-indigo-600 text-white shadow-lg">
          <Coffee size={24} />
        </div>

        <div>
          <h1 className="text-xl font-black text-slate-900">
            ColdBrew AI
          </h1>

          <p className="text-xs text-slate-500">
            AI Sales Assistant
          </p>
        </div>

      </div>

      {/* Navigation */}

      <nav className="flex-1 space-y-2 p-5">

        {menu.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.title}
              href={item.href}
              className={`group flex items-center justify-between rounded-2xl px-4 py-3 font-medium transition-all duration-200 ${
                active
                  ? "bg-blue-700 text-white shadow-lg"
                  : "text-slate-600 hover:bg-slate-100 hover:text-blue-700"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon size={20} />
                {item.title}
              </div>

              <ChevronRight
                size={16}
                className="opacity-40 group-hover:opacity-100"
              />
            </Link>
          );
        })}

      </nav>

      {/* Credits Card */}

      <div className="m-5 rounded-3xl bg-gradient-to-br from-blue-700 to-indigo-700 p-6 text-white shadow-xl">

        <p className="text-sm text-blue-100">
          AI Credits
        </p>

        <h2 className="mt-2 text-3xl font-black">
          18,450
        </h2>

        <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/20">

          <div className="h-full w-3/4 rounded-full bg-white"></div>

        </div>

        <p className="mt-3 text-sm text-blue-100">
          18,450 / 25,000 used
        </p>

        <button className="mt-6 w-full rounded-xl bg-white py-3 font-semibold text-blue-700 transition hover:bg-slate-100">
          Upgrade Plan
        </button>

      </div>

      {/* Logout */}

      <div className="border-t border-slate-200 p-5">

        <button className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 py-3 font-medium text-slate-700 transition hover:bg-slate-100">
          <LogOut size={18} />
          Logout
        </button>

      </div>

    </aside>
  );
}