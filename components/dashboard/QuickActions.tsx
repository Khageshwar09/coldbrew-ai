"use client";

import Link from "next/link";
import {
  Mail,
  MessagesSquare,
  RefreshCw,
  FileText,
  ArrowRight,
  MessageSquare,
} from "lucide-react";

const actions = [
  {
    title: "Cold Email",
    description: "Generate personalized cold emails",
    href: "/dashboard/generate",
    icon: Mail,
    color: "from-blue-600 to-blue-700",
  },
  {
    title: "LinkedIn Message",
    description: "Create outreach messages",
    href: "/dashboard/generate",
    icon: MessageSquare,
    color: "from-indigo-600 to-violet-600",
  },
  {
    title: "Follow-up",
    description: "Write follow-up emails",
    href: "/dashboard/generate",
    icon: RefreshCw,
    color: "from-emerald-500 to-green-600",
  },
  {
    title: "Templates",
    description: "Browse saved templates",
    href: "/dashboard/templates",
    icon: FileText,
    color: "from-orange-500 to-amber-500",
  },
];

export default function QuickActions() {
  return (
    <section className="mt-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900">
          Quick Actions
        </h2>

        <p className="mt-1 text-slate-500">
          Start creating with one click.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              key={action.title}
              href={action.href}
              className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${action.color} text-white`}
              >
                <Icon size={26} />
              </div>

              <h3 className="mt-6 text-xl font-bold text-slate-900">
                {action.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                {action.description}
              </p>

              <div className="mt-6 flex items-center gap-2 font-semibold text-blue-700">
                Open
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}