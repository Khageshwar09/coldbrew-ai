"use client";

import { FileText, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const templates = [
  {
    title: "Cold Email",
    description: "Professional first outreach email",
  },
  {
    title: "LinkedIn Outreach",
    description: "Connect & message prospects",
  },
  {
    title: "Follow-up",
    description: "Second touch follow-up template",
  },
];

export default function TemplateLibrary() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Template Library
          </h2>
          <p className="text-slate-500">
            Ready-to-use outreach templates
          </p>
        </div>

        <Button variant="outline">
          View All
        </Button>
      </div>

      <div className="space-y-4">
        {templates.map((item) => (
          <div
            key={item.title}
            className="flex items-center justify-between rounded-2xl border border-slate-200 p-5 hover:bg-slate-50 transition"
          >
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                <FileText className="h-6 w-6" />
              </div>

              <div>
                <h3 className="font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-500">
                  {item.description}
                </p>
              </div>
            </div>

            <ArrowRight className="text-slate-400" />
          </div>
        ))}
      </div>
    </section>
  );
}