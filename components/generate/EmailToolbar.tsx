"use client";

import {
  Copy,
  Save,
  Download,
  RefreshCw,
  Share2,
  Send,
  FileText,
  Check,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export default function EmailToolbar() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

      <div className="mb-6">
        <h2 className="text-2xl font-black text-slate-900">
          Email Actions
        </h2>

        <p className="mt-2 text-slate-500">
          Manage and export your generated email.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <Button variant="outline" className="justify-start h-12 rounded-xl">
          <Copy className="mr-2 h-4 w-4" />
          Copy
        </Button>

        <Button variant="outline" className="justify-start h-12 rounded-xl">
          <Save className="mr-2 h-4 w-4" />
          Save
        </Button>

        <Button variant="outline" className="justify-start h-12 rounded-xl">
          <Download className="mr-2 h-4 w-4" />
          Download
        </Button>

        <Button variant="outline" className="justify-start h-12 rounded-xl">
          <RefreshCw className="mr-2 h-4 w-4" />
          Regenerate
        </Button>

        <Button variant="outline" className="justify-start h-12 rounded-xl">
          <Share2 className="mr-2 h-4 w-4" />
          Share
        </Button>

        <Button variant="outline" className="justify-start h-12 rounded-xl">
          <Send className="mr-2 h-4 w-4" />
          Send
        </Button>

        <Button variant="outline" className="justify-start h-12 rounded-xl">
          <FileText className="mr-2 h-4 w-4" />
          Export PDF
        </Button>

        <Button className="justify-start h-12 rounded-xl bg-blue-700 hover:bg-blue-800">
          <Check className="mr-2 h-4 w-4" />
          Approve Email
        </Button>

      </div>

    </div>
  );
}