"use client";

import {
  Mail,
  CalendarDays,
  BarChart3,
  TrendingUp,
} from "lucide-react";

type StatsCardsProps = {
  totalEmails: number;
  todayEmails: number;
  weekEmails: number;
  topTemplate: string;
};

export default function StatsCards({
  totalEmails,
  todayEmails,
  weekEmails,
  topTemplate,
}: StatsCardsProps) {
  const stats = [
    {
      title: "Total Emails",
      value: totalEmails,
      icon: Mail,
      color: "bg-blue-100 text-blue-700",
    },
    {
      title: "Today",
      value: todayEmails,
      icon: CalendarDays,
      color: "bg-green-100 text-green-700",
    },
    {
      title: "This Week",
      value: weekEmails,
      icon: TrendingUp,
      color: "bg-orange-100 text-orange-700",
    },
    {
      title: "Top Template",
      value: topTemplate || "N/A",
      icon: BarChart3,
      color: "bg-purple-100 text-purple-700",
    },
  ];

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl ${stat.color}`}
              >
                <Icon size={28} />
              </div>
            </div>

            <p className="mt-6 text-sm font-medium text-slate-500">
              {stat.title}
            </p>

            <h2 className="mt-2 text-3xl font-black text-slate-900">
              {stat.value}
            </h2>
          </div>
        );
      })}
    </div>
  );
}