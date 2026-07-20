"use client";

import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function WelcomeBanner() {
  return (
    <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-violet-700 p-10 text-white shadow-2xl">
      <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
        {/* Left */}
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm backdrop-blur">
            <Sparkles className="h-4 w-4" />
            AI Powered Outreach
          </div>

          <h1 className="max-w-2xl text-5xl font-black leading-tight">
            Welcome back 👋
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-blue-100">
            Generate personalized cold emails, LinkedIn messages,
            follow-ups and subject lines with AI.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            {/* Generate Email */}
            <Link href="/dashboard/generate">
              <Button className="h-12 rounded-xl bg-white px-7 text-blue-700 hover:bg-slate-100">
                📧 Generate Email
              </Button>
            </Link>


<Link href="/dashboard/student-ai">
  <Button className="h-12 rounded-xl bg-white px-7 text-blue-700 hover:bg-slate-100">
    🎓 Student AI
  </Button>
</Link>

            {/* View History */}
            <Link href="/dashboard/history">
              <Button className="h-12 rounded-xl bg-white px-7 text-blue-700 hover:bg-slate-100">
                🕒 View History
              </Button>
            </Link>
          </div>
        </div>

        {/* Right */}
        <div className="rounded-3xl bg-white/10 p-8 backdrop-blur">
          <p className="text-sm text-blue-100">
            Today's Activity
          </p>

          <h2 className="mt-3 text-5xl font-black">
            126
          </h2>

          <p className="mt-2 text-blue-100">
            AI generations today
          </p>

          <div className="mt-8 h-3 overflow-hidden rounded-full bg-white/20">
            <div className="h-full w-3/4 rounded-full bg-white"></div>
          </div>

          <p className="mt-3 text-sm text-blue-100">
            75% of daily limit used
          </p>
        </div>
      </div>
    </section>
  );
}