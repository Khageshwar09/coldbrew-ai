"use client";

import {
  Building2,
  Globe,
  Users,
  MapPin,
  Briefcase,
  Sparkles,
  ExternalLink,
} from "lucide-react";

export default function CompanyResearch() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

      <div className="flex items-center justify-between">

        <div>
          <h2 className="text-2xl font-black text-slate-900">
            Company Research
          </h2>

          <p className="mt-2 text-slate-500">
            AI collected insights about your prospect.
          </p>
        </div>

        <div className="rounded-2xl bg-blue-100 p-3">
          <Sparkles className="h-6 w-6 text-blue-700" />
        </div>

      </div>

      <div className="mt-8 space-y-5">

        <div className="flex items-center justify-between rounded-2xl border border-slate-200 p-5">

          <div className="flex items-center gap-4">
            <Building2 className="h-6 w-6 text-blue-700" />

            <div>
              <p className="text-sm text-slate-500">
                Company
              </p>

              <h3 className="font-bold text-slate-900">
                Acme Inc.
              </h3>
            </div>
          </div>

          <ExternalLink className="h-5 w-5 text-slate-400" />

        </div>

        <div className="grid gap-4 md:grid-cols-2">

          <div className="rounded-2xl border border-slate-200 p-5">

            <div className="flex items-center gap-3">

              <Globe className="text-blue-700" />

              <div>
                <p className="text-sm text-slate-500">
                  Website
                </p>

                <p className="font-semibold">
                  www.acme.com
                </p>
              </div>

            </div>

          </div>

          <div className="rounded-2xl border border-slate-200 p-5">

            <div className="flex items-center gap-3">

              <Users className="text-blue-700" />

              <div>
                <p className="text-sm text-slate-500">
                  Employees
                </p>

                <p className="font-semibold">
                  500+
                </p>
              </div>

            </div>

          </div>

          <div className="rounded-2xl border border-slate-200 p-5">

            <div className="flex items-center gap-3">

              <Briefcase className="text-blue-700" />

              <div>
                <p className="text-sm text-slate-500">
                  Industry
                </p>

                <p className="font-semibold">
                  SaaS
                </p>
              </div>

            </div>

          </div>

          <div className="rounded-2xl border border-slate-200 p-5">

            <div className="flex items-center gap-3">

              <MapPin className="text-blue-700" />

              <div>
                <p className="text-sm text-slate-500">
                  Headquarters
                </p>

                <p className="font-semibold">
                  San Francisco
                </p>
              </div>

            </div>

          </div>

        </div>

        <div className="rounded-2xl bg-blue-50 p-6">

          <h3 className="font-bold text-blue-900">
            AI Insight
          </h3>

          <p className="mt-3 leading-7 text-blue-800">

            Acme Inc. is rapidly expanding its sales team.
            Mentioning personalization, automation and reply
            rate improvements can significantly increase
            engagement.

          </p>

        </div>

      </div>

    </div>
  );
}