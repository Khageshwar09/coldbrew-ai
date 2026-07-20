"use client";

export default function Insights() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold text-slate-900">
        AI Insights
      </h2>

      <p className="mt-2 text-slate-500">
        Smart suggestions based on your activity.
      </p>

      <div className="mt-6 space-y-4">

        <div className="rounded-2xl bg-blue-50 p-5">
          <h3 className="font-bold text-blue-700">
            🚀 Best Performing Template
          </h3>

          <p className="mt-2 text-sm text-slate-600">
            Cold Outreach is currently your most frequently used template.
          </p>
        </div>

        <div className="rounded-2xl bg-green-50 p-5">
          <h3 className="font-bold text-green-700">
            📈 Productivity Tip
          </h3>

          <p className="mt-2 text-sm text-slate-600">
            Generate emails consistently to improve outreach performance.
          </p>
        </div>

      </div>
    </div>
  );
}