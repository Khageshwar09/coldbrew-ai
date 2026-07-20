"use client";

import {
  Copy,
  Download,
  Save,
  RefreshCw,
  Printer,
  Mail,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export default function EmailPreview() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">

      {/* Header */}

      <div className="flex items-center justify-between border-b border-slate-200 p-6">

        <div className="flex items-center gap-4">

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100">
            <Mail className="h-6 w-6 text-blue-700" />
          </div>

          <div>

            <h2 className="text-2xl font-black text-slate-900">
              Email Preview
            </h2>

            <p className="text-sm text-slate-500">
              Live preview of your generated email
            </p>

          </div>

        </div>

        <div className="flex gap-2">

          <Button variant="outline" size="icon">
            <Copy className="h-4 w-4" />
          </Button>

          <Button variant="outline" size="icon">
            <Save className="h-4 w-4" />
          </Button>

          <Button variant="outline" size="icon">
            <Download className="h-4 w-4" />
          </Button>

          <Button variant="outline" size="icon">
            <Printer className="h-4 w-4" />
          </Button>

          <Button size="icon" className="bg-blue-700 hover:bg-blue-800">
            <RefreshCw className="h-4 w-4" />
          </Button>

        </div>

      </div>

      {/* Email */}

      <div className="p-8">

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">

          <p className="text-sm text-slate-500">
            Subject
          </p>

          <h3 className="mt-2 text-xl font-bold text-slate-900">
            Helping Acme Inc. improve sales outreach
          </h3>

        </div>

        <div className="mt-6 space-y-6 leading-8 text-slate-700">

          <p>
            Hi John,
          </p>

          <p>
            I came across Acme Inc. recently and noticed your team
            is growing rapidly.
          </p>

          <p>
            ColdBrew AI helps sales teams generate highly
            personalized outreach emails in seconds, increasing
            reply rates while saving hours every week.
          </p>

          <p>
            I thought this might be valuable for your team and
            would love to schedule a quick conversation.
          </p>

          <p>
            Would next Tuesday or Wednesday work for a
            15-minute call?
          </p>

          <p>
            Best regards,
            <br />
            Alex Morgan
          </p>

        </div>

      </div>

    </div>
  );
}