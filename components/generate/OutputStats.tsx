"use client";

import {
  FileText,
  Clock,
  Target,
  Sparkles,
  TrendingUp,
} from "lucide-react";

const stats = [
  {
    title: "Word Count",
    value: "186",
    icon: FileText,
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "Read Time",
    value: "42 sec",
    icon: Clock,
    color: "bg-green-100 text-green-700",
  },
  {
    title: "Personalization",
    value: "94%",
    icon: Target,
    color: "bg-purple-100 text-purple-700",
  },
  {
    title: "AI Confidence",
    value: "97%",
    icon: Sparkles,
    color: "bg-yellow-100 text-yellow-700",
  },
];

export default function OutputStats() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

      <div className="flex items-center justify-between">

        <div>
          <h2 className="text-2xl font-black text-slate-900">
            Output Statistics
          </h2>

          <p className="mt-2 text-slate-500">
            AI quality analysis of your email.
          </p>
        </div>

        <div className="rounded-2xl bg-blue-100 p-3">
          <TrendingUp className="h-6 w-6 text-blue-700" />
        </div>

      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">

        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 p-6 transition hover:shadow-md"
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color}`}
              >
                <Icon className="h-6 w-6" />
              </div>

              <p className="mt-5 text-sm text-slate-500">
                {item.title}
              </p>

              <h3 className="mt-2 text-3xl font-black text-slate-900">
                {item.value}
              </h3>
            </div>
          );
        })}

      </div>

      <div className="mt-8 rounded-2xl bg-blue-50 p-6">

        <h3 className="font-bold text-blue-900">
          Overall Quality
        </h3>

        <div className="mt-4 h-3 rounded-full bg-blue-100">
          <div className="h-full w-[95%] rounded-full bg-blue-700"></div>
        </div>

        <p className="mt-3 text-blue-800">
          Your email quality score is
          <span className="font-bold"> 95/100</span>.
          It is concise, personalized and ready to send.
        </p>

      </div>

    </div>
  );
}