"use client";

import {
  User,
  Building2,
  Mail,
  Phone,
  Globe,
  Briefcase,
  Star,
  Network,
} from "lucide-react";

export default function LeadInfoCard() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

      <div className="flex items-center justify-between">

        <div>
          <h2 className="text-2xl font-black text-slate-900">
            Lead Information
          </h2>

          <p className="mt-2 text-slate-500">
            AI analyzed prospect details.
          </p>
        </div>

        <div className="rounded-2xl bg-blue-100 p-3">
          <User className="h-6 w-6 text-blue-700" />
        </div>

      </div>

      <div className="mt-8 space-y-5">

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 p-5">
          <User className="text-blue-700" />
          <div>
            <p className="text-sm text-slate-500">Prospect</p>
            <h3 className="font-semibold text-slate-900">
              John Anderson
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 p-5">
          <Building2 className="text-blue-700" />
          <div>
            <p className="text-sm text-slate-500">Company</p>
            <h3 className="font-semibold text-slate-900">
              Acme Inc.
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 p-5">
          <Briefcase className="text-blue-700" />
          <div>
            <p className="text-sm text-slate-500">Position</p>
            <h3 className="font-semibold text-slate-900">
              Sales Manager
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 p-5">
          <Mail className="text-blue-700" />
          <div>
            <p className="text-sm text-slate-500">Email</p>
            <h3 className="font-semibold text-slate-900">
              john@acme.com
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 p-5">
          <Phone className="text-blue-700" />
          <div>
            <p className="text-sm text-slate-500">Phone</p>
            <h3 className="font-semibold text-slate-900">
              +1 987 654 3210
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 p-5">
          <Globe className="text-blue-700" />
          <div>
            <p className="text-sm text-slate-500">Website</p>
            <h3 className="font-semibold text-slate-900">
              www.acme.com
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 p-5">
          <Network className="text-blue-700" />
          <div>
            <p className="text-sm text-slate-500">LinkedIn</p>
            <h3 className="font-semibold text-slate-900">
              linkedin.com/in/john
            </h3>
          </div>
        </div>

      </div>

      <div className="mt-8 rounded-2xl bg-blue-50 p-6">

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-3">

            <Star className="text-yellow-500" />

            <span className="font-semibold text-blue-900">
              Lead Score
            </span>

          </div>

          <span className="text-3xl font-black text-blue-700">
            92
          </span>

        </div>

        <div className="mt-4 h-3 rounded-full bg-blue-100">
          <div className="h-full w-[92%] rounded-full bg-blue-700"></div>
        </div>

      </div>

    </div>
  );
}