"use client";

import {
  Sparkles,
  TrendingUp,
  Target,
  Clock,
  Lightbulb,
  CheckCircle,
} from "lucide-react";

const insights = [
  {
    title: "Personalization",
    value: "94%",
    icon: Target,
    color: "text-blue-700 bg-blue-100",
  },
  {
    title: "Reply Probability",
    value: "81%",
    icon: TrendingUp,
    color: "text-green-700 bg-green-100",
  },
  {
    title: "Read Time",
    value: "38 sec",
    icon: Clock,
    color: "text-orange-700 bg-orange-100",
  },
];

export default function AIInsights() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

      <div className="flex items-center justify-between">

        <div>
          <h2 className="text-2xl font-black text-slate-900">
            AI Insights
          </h2>

          <p className="mt-2 text-slate-500">
            AI analysis of your generated email.
          </p>
        </div>

        <div className="rounded-2xl bg-blue-100 p-3">
          <Sparkles className="h-6 w-6 text-blue-700" />
        </div>

      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-3">

        {insights.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 p-5"
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color}`}
              >
                <Icon className="h-6 w-6" />
              </div>

              <h3 className="mt-5 font-semibold text-slate-900">
                {item.title}
              </h3>

              <p className="mt-2 text-3xl font-black text-slate-900">
                {item.value}
              </p>
            </div>
          );
        })}

      </div>

      <div className="mt-8 rounded-2xl bg-blue-50 p-6">

        <div className="flex items-center gap-3">

          <Lightbulb className="text-blue-700" />

          <h3 className="font-bold text-blue-900">
            AI Recommendation
          </h3>

        </div>

        <p className="mt-4 leading-7 text-blue-800">

          Mention a recent company achievement and end with a
          simple question. This usually improves reply rates.

        </p>

      </div>

      <div className="mt-6 flex items-center gap-3 rounded-2xl border border-green-200 bg-green-50 p-5">

        <CheckCircle className="text-green-600" />

        <p className="font-medium text-green-700">
          Your email is clear, concise and ready to send.
        </p>

      </div>

    </div>
  );
}