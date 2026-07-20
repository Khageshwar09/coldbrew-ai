"use client";

import { Clock3, FileText } from "lucide-react";

const history = [
  {
    title: "Operating System Notes",
    tool: "Notes",
    date: "Today",
  },
  {
    title: "Deadlock Summary",
    tool: "Summary",
    date: "Yesterday",
  },
  {
    title: "Computer Networks Quiz",
    tool: "Quiz",
    date: "2 days ago",
  },
];

export default function History() {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">

      <div className="mb-6 flex items-center gap-3">

        <Clock3 className="h-6 w-6 text-violet-400" />

        <h2 className="text-2xl font-bold text-white">
          Recent History
        </h2>

      </div>

      <div className="space-y-4">

        {history.map((item, index) => (
          <div
            key={index}
            className="rounded-2xl border border-slate-800 bg-slate-950 p-4 transition hover:border-violet-500"
          >

            <div className="flex items-center gap-4">

              <div className="rounded-xl bg-violet-600/20 p-3">
                <FileText className="h-5 w-5 text-violet-400" />
              </div>

              <div className="flex-1">

                <h3 className="font-semibold text-white">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-400">
                  {item.tool}
                </p>

              </div>

              <span className="text-xs text-slate-500">
                {item.date}
              </span>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}