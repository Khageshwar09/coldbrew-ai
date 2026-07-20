"use client";

import {
  Sparkles,
  Mail,
  MessageCircle,
  RefreshCw,
  ArrowRight,
} from "lucide-react";

const suggestions = [
  {
    title: "Cold Email",
    desc: "Generate a personalized cold email",
    icon: Mail,
  },
  {
    title: "LinkedIn Outreach",
    desc: "Write a LinkedIn connection request",
    icon: MessageCircle,
  },
  {
    title: "Follow-up Email",
    desc: "Generate a follow-up after no reply",
    icon: RefreshCw,
  },
];

export default function AISuggestions() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            AI Suggestions
          </h2>

          <p className="mt-1 text-slate-500">
            Start quickly with AI recommendations
          </p>
        </div>

        <div className="rounded-xl bg-blue-100 p-3">
          <Sparkles className="h-6 w-6 text-blue-700" />
        </div>
      </div>

      <div className="mt-8 space-y-4">
        {suggestions.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.title}
              className="group flex w-full items-center justify-between rounded-2xl border border-slate-200 p-5 transition hover:border-blue-200 hover:bg-blue-50"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-blue-100 p-3">
                  <Icon className="h-5 w-5 text-blue-700" />
                </div>

                <div className="text-left">
                  <h3 className="font-semibold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-500">
                    {item.desc}
                  </p>
                </div>
              </div>

              <ArrowRight className="h-5 w-5 text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-700" />
            </button>
          );
        })}
      </div>
    </div>
  );
}