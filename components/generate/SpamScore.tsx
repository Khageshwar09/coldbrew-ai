"use client";

import {
  ShieldCheck,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
} from "lucide-react";

export default function SpamScore() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

      <div className="flex items-center justify-between">

        <div>
          <h2 className="text-2xl font-black text-slate-900">
            Spam Score
          </h2>

          <p className="mt-2 text-slate-500">
            AI checks your email before sending.
          </p>
        </div>

        <div className="rounded-2xl bg-green-100 p-3">
          <ShieldCheck className="h-6 w-6 text-green-700" />
        </div>

      </div>

      <div className="mt-8 rounded-2xl bg-slate-50 p-6">

        <div className="flex items-center justify-between">

          <span className="font-semibold text-slate-700">
            Spam Risk
          </span>

          <span className="text-3xl font-black text-green-700">
            8%
          </span>

        </div>

        <div className="mt-4 h-3 rounded-full bg-slate-200">

          <div className="h-full w-[8%] rounded-full bg-green-600"></div>

        </div>

      </div>

      <div className="mt-8 space-y-4">

        <div className="flex items-center gap-4 rounded-2xl border border-green-200 bg-green-50 p-5">
          <CheckCircle className="text-green-600" />
          <p className="font-medium text-green-700">
            No spam trigger words detected.
          </p>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-yellow-200 bg-yellow-50 p-5">
          <AlertTriangle className="text-yellow-600" />
          <p className="font-medium text-yellow-700">
            Reduce excessive punctuation for better deliverability.
          </p>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-blue-200 bg-blue-50 p-5">
          <TrendingUp className="text-blue-700" />
          <p className="font-medium text-blue-700">
            Estimated Inbox Placement: <strong>94%</strong>
          </p>
        </div>

      </div>

    </div>
  );
}