"use client";

import DashboardLayout from "@/components/dashboard/DashboardLayout";
import HistoryList from "@/components/history/HistoryList";

export default function HistoryPage() {
  return (
    <DashboardLayout>
      <div className="mx-auto max-w-7xl space-y-8">

        {/* Header */}
        <div className="rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-700 p-8 text-white shadow-lg">
          <h1 className="text-4xl font-bold">
            📜 Email History
          </h1>

          <p className="mt-3 text-blue-100">
            View and manage all your AI-generated cold emails in one place.
          </p>
        </div>

        {/* History */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <HistoryList />
        </div>

      </div>
    </DashboardLayout>
  );
}