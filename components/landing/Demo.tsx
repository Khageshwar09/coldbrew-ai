"use client";

import { Sparkles, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ProductDemo() {
  return (
    <section className="bg-slate-50 py-28">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Live Product Demo
          </span>

          <h2 className="mt-6 text-5xl font-black text-slate-900">
            See ColdBrew AI in action.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            Enter a prospect on the left and see how AI creates a personalized
            outreach email.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">

          {/* Left */}

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">

            <h3 className="mb-8 text-2xl font-bold">
              Prospect Details
            </h3>

            <div className="space-y-5">

              <input
                placeholder="Prospect Name"
                className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-blue-700"
              />

              <input
                placeholder="Company"
                className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-blue-700"
              />

              <input
                placeholder="Website"
                className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-blue-700"
              />

              <textarea
                rows={5}
                placeholder="What are you selling?"
                className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-blue-700"
              />

              <Button className="h-14 w-full rounded-xl bg-blue-700 hover:bg-blue-800">
                <Sparkles className="mr-2 h-5 w-5" />
                Generate Email
              </Button>

            </div>

          </div>

          {/* Right */}

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">

            <div className="mb-8 flex items-center justify-between">

              <h3 className="text-2xl font-bold">
                AI Generated Email
              </h3>

              <Button variant="outline">

                <Copy className="mr-2 h-4 w-4" />

                Copy

              </Button>

            </div>

            <div className="space-y-5 text-slate-700">

              <p>
                <strong>Subject:</strong> Helping Acme increase reply rates
              </p>

              <hr />

              <p>Hi John,</p>

              <p>
                I noticed Acme has been growing quickly and thought you might be
                looking for ways to improve outbound sales efficiency.
              </p>

              <p>
                ColdBrew AI helps teams create personalized outreach in seconds,
                leading to higher reply rates while saving hours every week.
              </p>

              <p>
                Would you be open to a quick 15-minute conversation next week?
              </p>

              <p>
                Best,<br />
                Alex
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}