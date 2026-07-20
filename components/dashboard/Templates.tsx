"use client";

import {
  Mail,
  MessageCircle,
  RefreshCw,
  FileText,
  Calendar,
  Handshake,
  Rocket,
  BadgeDollarSign,
  Star,
  ArrowRight,
} from "lucide-react";

const templates = [
  {
    title: "Cold Email",
    description: "Professional first outreach email",
    icon: Mail,
    category: "Email",
  },
  {
    title: "LinkedIn Message",
    description: "Personalized LinkedIn outreach",
    icon: MessageCircle,
    category: "LinkedIn",
  },
  {
    title: "Follow-up Email",
    description: "Second follow-up after no reply",
    icon: RefreshCw,
    category: "Follow-up",
  },
  {
    title: "Sales Pitch",
    description: "AI-powered sales introduction",
    icon: FileText,
    category: "Sales",
  },
  {
    title: "Meeting Request",
    description: "Schedule a discovery call",
    icon: Calendar,
    category: "Meetings",
  },
  {
    title: "Partnership Proposal",
    description: "Reach out to potential partners",
    icon: Handshake,
    category: "Business",
  },
  {
    title: "Product Launch",
    description: "Announce a new product launch",
    icon: Rocket,
    category: "Marketing",
  },
  {
    title: "Pricing Proposal",
    description: "Send pricing and quotation emails",
    icon: BadgeDollarSign,
    category: "Sales",
  },
];

export default function Templates() {
  return (
    <section className="space-y-8">

      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-3xl font-black text-slate-900">
            Template Library
          </h1>

          <p className="mt-2 text-slate-500">
            Choose a professional template and customize it with AI.
          </p>
        </div>

        <button className="rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800">
          Browse All
        </button>

      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        {templates.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
            >

              <div className="flex items-center justify-between">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                  <Icon size={28} />
                </div>

                <button className="rounded-lg p-2 transition hover:bg-yellow-100">
                  <Star className="h-5 w-5 text-yellow-500" />
                </button>

              </div>

              <span className="mt-6 inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                {item.category}
              </span>

              <h3 className="mt-4 text-xl font-bold text-slate-900">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-7 text-slate-500">
                {item.description}
              </p>

              <button className="mt-6 flex items-center gap-2 font-semibold text-blue-700 transition-all group-hover:gap-3">
                Use Template
                <ArrowRight className="h-4 w-4" />
              </button>

            </div>
          );
        })}

      </div>

    </section>
  );
}