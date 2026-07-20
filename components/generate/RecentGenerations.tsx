"use client";

import {
  Mail,
  MessageCircle,
  RefreshCw,
  Copy,
  Eye,
  Clock,
  ArrowRight,
} from "lucide-react";

const generations = [
  {
    title: "Cold Email for Tesla",
    type: "Cold Email",
    time: "2 min ago",
    icon: Mail,
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "LinkedIn Message for Google",
    type: "LinkedIn",
    time: "15 min ago",
    icon: MessageCircle,
    color: "bg-indigo-100 text-indigo-700",
  },
  {
    title: "Follow-up for Microsoft",
    type: "Follow-up",
    time: "1 hour ago",
    icon: RefreshCw,
    color: "bg-green-100 text-green-700",
  },
  {
    title: "Sales Pitch for Amazon",
    type: "Sales Pitch",
    time: "Yesterday",
    icon: Mail,
    color: "bg-orange-100 text-orange-700",
  },
];

export default function RecentGenerations() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

      <div className="mb-8 flex items-center justify-between">

        <div>
          <h2 className="text-3xl font-black text-slate-900">
            Recent Generations
          </h2>

          <p className="mt-2 text-slate-500">
            Quickly access your latest AI generated content.
          </p>
        </div>

        <button className="rounded-xl bg-blue-700 px-5 py-2 font-semibold text-white transition hover:bg-blue-800">
          View All
        </button>

      </div>

      <div className="space-y-5">

        {generations.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="group flex items-center justify-between rounded-2xl border border-slate-200 p-5 transition-all duration-300 hover:border-blue-200 hover:bg-blue-50"
            >

              <div className="flex items-center gap-5">

                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.color}`}
                >
                  <Icon size={28} />
                </div>

                <div>

                  <h3 className="font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <div className="mt-2 flex items-center gap-4 text-sm text-slate-500">

                    <span className="rounded-full bg-slate-100 px-3 py-1">
                      {item.type}
                    </span>

                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {item.time}
                    </span>

                  </div>

                </div>

              </div>

              <div className="flex items-center gap-2">

                <button className="rounded-xl p-3 transition hover:bg-white">
                  <Eye className="h-5 w-5 text-slate-600" />
                </button>

                <button className="rounded-xl p-3 transition hover:bg-white">
                  <Copy className="h-5 w-5 text-slate-600" />
                </button>

                <button className="rounded-xl p-3 transition hover:bg-white">
                  <ArrowRight className="h-5 w-5 text-blue-700" />
                </button>

              </div>

            </div>
          );
        })}

      </div>

    </section>
  );
}