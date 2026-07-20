"use client";

import DashboardLayout from "@/components/dashboard/DashboardLayout";
import GeneratorForm from "@/components/generate/GeneratorForm";
import OutputPanel from "@/components/generate/OutputPanel";
import PromptOptions from "@/components/generate/PromptOptions";
import RecentGenerations from "@/components/generate/RecentGenerations";
import TemplateSelector from "@/components/generate/TemplateSelector";
import { GenerateProvider } from "@/context/GenerateContext";
import { useSearchParams } from "next/navigation";

export default function GeneratePage() {
  const searchParams = useSearchParams();

  const selectedTemplate =
    searchParams.get("template") || "";

  return (
    <GenerateProvider>
      <DashboardLayout>
        <div className="space-y-8">

          {/* Header */}
          <div>
            <h1 className="text-4xl font-bold text-white">
              AI Email Generator
            </h1>

            <p className="mt-2 text-gray-400">
              Generate personalized cold emails in seconds.
            </p>
          </div>

          {/* Selected Template */}
          {selectedTemplate && (
            <div className="rounded-2xl border border-blue-500/30 bg-blue-500/10 p-5">
              <p className="text-sm text-blue-300">
                Selected Template
              </p>

              <h2 className="mt-1 text-2xl font-bold text-white">
                {selectedTemplate}
              </h2>
            </div>
          )}

          {/* Generator */}
          <div className="grid gap-6 lg:grid-cols-2">
            <GeneratorForm />
            <OutputPanel />
          </div>

          {/* Templates */}
          <TemplateSelector />

          {/* Prompt Options */}
          <PromptOptions />

          {/* Recent */}
          <RecentGenerations />

        </div>
      </DashboardLayout>
    </GenerateProvider>
  );
}