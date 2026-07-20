"use client";

import { Sparkles } from "lucide-react";

const prompts = [
  "Generate a Cold Email",
  "Generate LinkedIn Message",
  "Generate Follow-up Email",
  "Generate Subject Line",
  "Generate Sales Pitch",
  "Rewrite Existing Email",
];

export default function PromptOptions() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-blue-100 p-3">
          <Sparkles className="h-6 w-6 text-blue-700" />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            AI Prompt Options
          </h2>

          <p className="text-slate-500">
            Choose how you'd like AI to help.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {prompts.map((prompt) => (
          <button
            key={prompt}
            className="rounded-2xl border border-slate-200 p-5 text-left font-medium transition-all hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700"
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
}