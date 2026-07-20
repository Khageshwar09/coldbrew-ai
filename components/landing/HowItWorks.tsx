"use client";

import { Search, Sparkles, Send } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Add Your Prospect",
    description:
      "Enter the prospect's name, company, website or LinkedIn profile.",
  },
  {
    icon: Sparkles,
    title: "AI Generates Outreach",
    description:
      "ColdBrew AI researches and writes personalized emails and LinkedIn messages.",
  },
  {
    icon: Send,
    title: "Copy & Send",
    description:
      "Copy the generated outreach and start more conversations in seconds.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-white py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            How It Works
          </span>

          <h2 className="mt-6 text-5xl font-black text-slate-900">
            Three simple steps.
          </h2>

          <p className="mt-6 text-lg text-slate-600">
            Start generating personalized outreach in less than a minute.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100">
                  <Icon className="h-8 w-8 text-blue-700" />
                </div>

                <div className="mt-8 flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-700 text-sm font-bold text-white">
                    {index + 1}
                  </span>

                  <h3 className="text-2xl font-bold text-slate-900">
                    {step.title}
                  </h3>
                </div>

                <p className="mt-5 leading-7 text-slate-600">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}