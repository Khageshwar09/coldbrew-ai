"use client";

import {
  Mail,
  MessageCircle,
  RefreshCw,
  Copy,
} from "lucide-react";

const activities = [
  {
    icon: Mail,
    title: "Cold Email generated",
    company: "Acme Inc.",
    time: "2 min ago",
  },
  {
    icon: MessageCircle,
    title: "LinkedIn message created",
    company: "Tesla",
    time: "15 min ago",
  },
  {
    icon: RefreshCw,
    title: "Follow-up email generated",
    company: "Microsoft",
    time: "1 hour ago",
  },
];

export default function RecentActivity() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Recent Activity
          </h2>
          <p className="text-slate-500">
            Your latest AI generations
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {activities.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="flex items-center justify-between rounded-2xl border border-slate-200 p-5 transition hover:bg-slate-50"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <Icon className="h-6 w-6" />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-500">
                    {item.company}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-sm text-slate-400">
                  {item.time}
                </span>

                <button className="rounded-lg p-2 transition hover:bg-slate-100">
                  <Copy className="h-4 w-4 text-slate-500" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}