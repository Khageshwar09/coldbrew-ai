"use client";

import { useStudent, StudentTool } from "./StudentProvider";
import {
  BookOpen,
  FileText,
  Sparkles,
  HelpCircle,
  Brain,
  ClipboardCheck,
  ScrollText,
} from "lucide-react";

const tools: {
  id: StudentTool;
  title: string;
  description: string;
  icon: any;
}[] = [
  {
    id: "explain",
    title: "Explain",
    description: "Explain any topic simply.",
    icon: BookOpen,
  },
  {
    id: "notes",
    title: "Notes",
    description: "Generate detailed notes.",
    icon: FileText,
  },
  {
    id: "summary",
    title: "Summary",
    description: "Short and concise summary.",
    icon: Sparkles,
  },
  {
    id: "qa",
    title: "Q&A",
    description: "Important questions & answers.",
    icon: HelpCircle,
  },
  {
    id: "flashcards",
    title: "Flashcards",
    description: "Memorize concepts faster.",
    icon: Brain,
  },
  {
    id: "quiz",
    title: "Quiz",
    description: "Test your knowledge.",
    icon: ClipboardCheck,
  },
  {
    id: "revision",
    title: "Revision",
    description: "Quick exam revision sheet.",
    icon: ScrollText,
  },
];

export default function ToolSelector() {
  const { selectedTool, setSelectedTool } = useStudent();

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white">
          AI Study Tools
        </h2>

        <p className="mt-1 text-slate-400">
          Choose what you want the AI to generate.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tools.map((tool) => {
          const Icon = tool.icon;

          const active = selectedTool === tool.id;

          return (
            <button
              key={tool.id}
              onClick={() => setSelectedTool(tool.id)}
              className={`rounded-2xl border p-5 text-left transition-all ${
                active
                  ? "border-violet-500 bg-violet-600/20"
                  : "border-slate-700 bg-slate-800 hover:border-violet-500 hover:bg-slate-800/80"
              }`}
            >
              <Icon
                className={`mb-4 h-8 w-8 ${
                  active
                    ? "text-violet-300"
                    : "text-slate-300"
                }`}
              />

              <h3 className="font-semibold text-white">
                {tool.title}
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                {tool.description}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}