"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function Hero() {
  const router = useRouter();

  return (
    <section className="relative overflow-hidden bg-white">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-blue-50 via-white to-white" />

      {/* Glow */}
      <div className="absolute left-1/2 top-0 -z-10 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-blue-500/20 blur-[140px]" />

      <div className="mx-auto flex min-h-[88vh] max-w-7xl items-center px-6">
        <div className="grid w-full gap-16 lg:grid-cols-2">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <div className="mb-6 flex w-fit items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              <Sparkles size={16} />
              AI Powered Outreach
            </div>

            <h1 className="text-5xl font-black leading-tight text-slate-900 md:text-7xl">
              Turn prospects
              <br />
              into{" "}
              <span className="text-blue-700">
                conversations.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-600">
              Generate personalized cold emails, LinkedIn messages,
              follow-ups and subject lines in seconds using AI.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              {/* Start Free */}
              <Button
                onClick={() => router.push("/dashboard")}
                className="h-14 rounded-xl bg-blue-700 px-8 text-base hover:bg-blue-800"
              >
                Start Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>

              {/* Watch Demo */}
              <Button
                variant="outline"
                onClick={() => router.push("/dashboard")}
                className="h-14 rounded-xl border-slate-300 px-8"
              >
                Watch Demo
              </Button>
            </div>

            <div className="mt-12 flex gap-10">
              <div>
                <h2 className="text-3xl font-black text-slate-900">
                  20K+
                </h2>
                <p className="text-slate-500">
                  Sales Professionals
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-black text-slate-900">
                  1M+
                </h2>
                <p className="text-slate-500">
                  Emails Generated
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-black text-slate-900">
                  95%
                </h2>
                <p className="text-slate-500">
                  Faster Outreach
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex items-center justify-center"
          >
            <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="font-bold text-slate-900">
                  AI Generated Email
                </h3>

                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                  AI
                </span>
              </div>

              <div className="space-y-5 text-sm leading-7 text-slate-700">
                <p>
                  <strong>Subject:</strong> Helping Acme Inc. increase reply rates
                </p>

                <hr />

                <p>Hi John,</p>

                <p>
                  I noticed Acme Inc. recently expanded its sales team and
                  thought ColdBrew AI could help improve reply rates while
                  saving hours every week.
                </p>

                <p>
                  Our AI creates personalized cold emails, LinkedIn messages,
                  and follow-ups in seconds, allowing your sales team to focus
                  on closing more deals.
                </p>

                <p>
                  Would you be open to a quick 15-minute conversation next week?
                </p>

                <p>
                  Best,
                  <br />
                  Alex
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}