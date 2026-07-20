"use client";

import {
  TrendingUp,
  Mail,
  MessageCircle,
  Users,
} from "lucide-react";

const analytics = [
  {
    title: "Emails Sent",
    value: "12,540",
    growth: "+18%",
    icon: Mail,
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "Reply Rate",
    value: "39.8%",
    growth: "+6%",
    icon: TrendingUp,
    color: "bg-green-100 text-green-700",
  },
  {
    title: "LinkedIn Outreach",
    value: "4,182",
    growth: "+12%",
    icon: MessageCircle,
    color: "bg-indigo-100 text-indigo-700",
  },
  {
    title: "New Prospects",
    value: "824",
    growth: "+24%",
    icon: Users,
    color: "bg-purple-100 text-purple-700",
  },
];

export default function AnalyticsChart() {
  return (
    <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Analytics
          </h2>

          <p className="mt-1 text-slate-500">
            Performance overview for this month
          </p>
        </div>

        <button className="rounded-xl bg-blue-700 px-5 py-2 text-white transition hover:bg-blue-800">
          View Report
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {analytics.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 p-6 transition hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color}`}
                >
                  <Icon className="h-6 w-6" />
                </div>

                <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                  {item.growth}
                </span>
              </div>

              <h3 className="mt-5 text-sm text-slate-500">
                {item.title}
              </h3>

              <p className="mt-2 text-3xl font-black text-slate-900">
                {item.value}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}