"use client";

import { useRouter, useSearchParams } from "next/navigation";
import {
  Mail,
  MessageCircle,
  RefreshCw,
  FileText,
  Rocket,
  Calendar,
  ArrowRight,
  Star,
} from "lucide-react";

const templates = [
  {
    title: "Cold Outreach",
    description: "Professional outreach email for new prospects.",
    icon: Mail,
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "Follow-up",
    description: "Reconnect with leads who haven't responded.",
    icon: RefreshCw,
    color: "bg-green-100 text-green-700",
  },
  {
    title: "Networking",
    description: "Connect with professionals.",
    icon: MessageCircle,
    color: "bg-indigo-100 text-indigo-700",
  },
  {
    title: "Job Application",
    description: "Reach out to recruiters or hiring managers.",
    icon: FileText,
    color: "bg-orange-100 text-orange-700",
  },
  {
    title: "Meeting Request",
    description: "Schedule meetings with clients.",
    icon: Calendar,
    color: "bg-purple-100 text-purple-700",
  },
  {
    title: "Sales Proposal",
    description: "Pitch your product or service.",
    icon: Rocket,
    color: "bg-red-100 text-red-700",
  },
];

export default function TemplateSelector() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const activeTemplate =
    searchParams.get("template") || "Cold Outreach";

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

      <div className="mb-8 flex items-center justify-between">

        <div>
          <h2 className="text-3xl font-black text-slate-900">
            Template Selector
          </h2>

          <p className="mt-2 text-slate-500">
            Pick a template for your AI email.
          </p>
        </div>

      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

        {templates.map((template) => {
          const Icon = template.icon;

          const active =
            activeTemplate === template.title;

          return (
            <div
              key={template.title}
              onClick={() =>
                router.push(
                  `/dashboard/generate?template=${encodeURIComponent(
                    template.title
                  )}`
                )
              }
              className={`cursor-pointer rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                active
                  ? "border-blue-600 bg-blue-50"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div className="flex items-start justify-between">

                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${template.color}`}
                >
                  <Icon size={28} />
                </div>

                {active && (
                  <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white">
                    Selected
                  </span>
                )}

              </div>

              <h3 className="mt-6 text-xl font-bold text-slate-900">
                {template.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                {template.description}
              </p>

              <button className="mt-8 flex items-center gap-2 font-semibold text-blue-700">
                Use Template
                <ArrowRight size={16} />
              </button>
            </div>
          );
        })}

      </div>

    </section>
  );
}