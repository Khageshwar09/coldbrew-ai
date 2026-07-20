"use client";

import { Sparkles, Copy, Send, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Workspace() {
  return (
    <section className="mt-8 grid gap-8 lg:grid-cols-2">

      {/* Left Panel */}

      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

        <div className="mb-8">
          <h2 className="text-3xl font-black text-slate-900">
            AI Workspace
          </h2>

          <p className="mt-2 text-slate-500">
            Generate personalized outreach in seconds.
          </p>
        </div>

        <div className="space-y-5">

          <Input
            placeholder="Prospect Name"
            className="h-12 rounded-xl"
          />

          <Input
            placeholder="Company Name"
            className="h-12 rounded-xl"
          />

          <Input
            placeholder="Company Website"
            className="h-12 rounded-xl"
          />

          <Textarea
            placeholder="Describe your product or service..."
            rows={6}
            className="rounded-xl"
          />

          <Button className="h-12 w-full rounded-xl bg-blue-700 hover:bg-blue-800">
            <Sparkles className="mr-2 h-5 w-5" />
            Generate with AI
          </Button>

        </div>

      </div>

      {/* Right Panel */}

      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

        <div className="mb-8 flex items-center justify-between">

          <h2 className="text-2xl font-black text-slate-900">
            AI Output
          </h2>

          <Button variant="outline">
            <Copy className="mr-2 h-4 w-4" />
            Copy
          </Button>

        </div>

        <div className="rounded-2xl bg-slate-50 p-6">

          <p className="font-semibold">
            Subject:
          </p>

          <p className="mb-6 text-slate-600">
            Helping Acme Inc. improve sales outreach
          </p>

          <p className="text-slate-700">
            Hi John,
          </p>

          <p className="mt-4 text-slate-700 leading-8">
            I noticed Acme Inc. has been expanding recently.
            ColdBrew AI helps sales teams create personalized
            outreach in seconds, improving reply rates while
            saving hours every week.
          </p>

          <p className="mt-4 text-slate-700">
            Would you be open to a quick conversation next week?
          </p>

          <p className="mt-6">
            Best,
            <br />
            Alex
          </p>

        </div>

        <div className="mt-6 flex gap-4">

          <Button className="flex-1 rounded-xl">
            <Send className="mr-2 h-4 w-4" />
            Send
          </Button>

          <Button
            variant="outline"
            className="flex-1 rounded-xl"
          >
            <Wand2 className="mr-2 h-4 w-4" />
            Regenerate
          </Button>

        </div>

      </div>

    </section>
  );
}