"use client";

export default function RecentActivity() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold text-slate-900">
        Recent Activity
      </h2>

      <p className="mt-2 text-slate-500">
        Latest generated emails.
      </p>

      <div className="mt-6 space-y-4">

        <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
          <div>
            <h3 className="font-semibold">
              Cold Outreach
            </h3>

            <p className="text-sm text-slate-500">
              Today • 10:30 AM
            </p>
          </div>

          <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
            Success
          </span>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
          <div>
            <h3 className="font-semibold">
              Follow-up
            </h3>

            <p className="text-sm text-slate-500">
              Yesterday • 6:15 PM
            </p>
          </div>

          <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
            Completed
          </span>
        </div>

      </div>
    </div>
  );
}