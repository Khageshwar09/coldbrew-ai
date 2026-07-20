"use client";

import { GraduationCap } from "lucide-react";

export default function EmptyState() {
  return (
    <div className="flex h-[500px] items-center justify-center rounded-3xl border border-dashed border-slate-700 bg-slate-900">

      <div className="text-center">

        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-violet-600/20">

          <GraduationCap className="h-10 w-10 text-violet-400" />

        </div>

        <h2 className="text-2xl font-bold text-white">
          Welcome to Student AI
        </h2>

        <p className="mt-3 max-w-md text-slate-400">
          Upload a PDF or enter a topic to generate notes,
          summaries, quizzes, flashcards and much more.
        </p>

      </div>

    </div>
  );
}