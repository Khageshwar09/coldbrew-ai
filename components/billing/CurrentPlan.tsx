"use client";

import { CheckCircle } from "lucide-react";

export default function CurrentPlan() {
  return (
    <div className="rounded-3xl border border-blue-200 bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-white shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-blue-100 font-medium">
            Current Subscription
          </p>

          <h2 className="mt-2 text-4xl font-black">
            Free Plan
          </h2>

          <p className="mt-3 text-blue-100">
            You're currently using the free version of ColdBrew AI.
          </p>
        </div>

        <CheckCircle className="h-16 w-16 text-white" />
      </div>
    </div>
  );
}