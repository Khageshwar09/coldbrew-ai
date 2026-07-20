// lib/studentTools.ts

import { BookOpen, FileText, HelpCircle, Brain, ListChecks, Sparkles } from "lucide-react";

export interface StudentTool {
  id: string;
  title: string;
  description: string;
  icon: any;
  color: string;
  prompt:
    | "explain"
    | "notes"
    | "summary"
    | "qa"
    | "quiz"
    | "flashcards"
    | "revision";
}

export const studentTools: StudentTool[] = [
  {
    id: "explain",
    title: "Explain Topic",
    description: "Understand any concept in simple language with examples.",
    icon: BookOpen,
    color: "from-violet-500 to-indigo-500",
    prompt: "explain",
  },
  {
    id: "notes",
    title: "Generate Notes",
    description: "Create detailed study notes from your topic or PDF.",
    icon: FileText,
    color: "from-blue-500 to-cyan-500",
    prompt: "notes",
  },
  {
    id: "summary",
    title: "Summarize",
    description: "Get concise summaries for quick revision.",
    icon: ListChecks,
    color: "from-emerald-500 to-teal-500",
    prompt: "summary",
  },
  {
    id: "qa",
    title: "Question & Answer",
    description: "Generate exam-style questions with answers.",
    icon: HelpCircle,
    color: "from-orange-500 to-amber-500",
    prompt: "qa",
  },
  {
    id: "quiz",
    title: "Quiz Generator",
    description: "Practice with AI-generated MCQs.",
    icon: Brain,
    color: "from-pink-500 to-rose-500",
    prompt: "quiz",
  },
  {
    id: "flashcards",
    title: "Flashcards",
    description: "Generate flashcards for fast memorization.",
    icon: Sparkles,
    color: "from-purple-500 to-fuchsia-500",
    prompt: "flashcards",
  },
  {
    id: "revision",
    title: "Revision Sheet",
    description: "One-page revision before exams.",
    icon: FileText,
    color: "from-sky-500 to-blue-500",
    prompt: "revision",
  },
];