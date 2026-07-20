"use client";

import { Sparkles, RefreshCw, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

const subjects = [
  "Helping Acme Inc. improve outreach",
  "Quick idea for increasing reply rates",
  "Thought this might help your sales team",
  "A faster way to personalize cold emails",
];

export default function SubjectGenerator() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-900">
            Subject Generator
          </h2>

          <p className="mt-2 text-slate-500">
            AI-generated subject line suggestions.
          </p>
        </div>

        <div className="rounded-2xl bg-blue-100 p-3">
          <Sparkles className="h-6 w-6 text-blue-700" />
        </div>
      </div>

      <div className="mt-8 space-y-4">
        {subjects.map((subject) => (
          <div
            key={subject}
            className="flex items-center justify-between rounded-2xl border border-slate-200 p-5 transition hover:border-blue-200 hover:bg-blue-50"
          >
            <span className="font-medium text-slate-800">
              {subject}
            </span>

            <div className="flex gap-2">
              <Button size="icon" variant="outline">
                <Copy className="h-4 w-4" />
              </Button>

              <Button size="icon">
                <RefreshCw className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}