"use client";

import TemplateGrid from "@/components/templates/TemplateGrid";
import { LayoutTemplate } from "lucide-react";

export default function TemplatesPage() {
  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-blue-700 p-8 shadow-lg">
        <div className="flex items-center gap-5">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-md">
            <LayoutTemplate className="h-8 w-8 text-white" />
          </div>

          <div>
            <h1 className="text-4xl font-bold text-white">
              Email Templates
            </h1>

            <p className="mt-2 text-lg text-blue-100">
              Choose a template and generate professional emails faster.
            </p>
          </div>
        </div>
      </div>

      {/* Templates */}
      <TemplateGrid />
    </div>
  );
}