"use client";

export default function WeeklyChart() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold text-slate-900">
        Weekly Activity
      </h2>

      <p className="mt-2 text-slate-500">
        Track your email generation for the last 7 days.
      </p>

      <div className="mt-8 flex h-72 items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50">
        <span className="text-slate-400 text-lg">
          📈 Chart Coming Soon
        </span>
      </div>
    </div>
  );
}