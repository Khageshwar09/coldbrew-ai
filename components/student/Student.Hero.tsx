"use client";

import {
  BrainCircuit,
  BookOpen,
  Sparkles,
} from "lucide-react";

export default function StudentHero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-violet-950 p-8">

      <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-violet-600/20 blur-3xl" />

      <div className="relative">

        <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
          <Sparkles size={16} />
          AI Powered Learning
        </div>

        <h1 className="mt-6 text-5xl font-bold text-white">
          Student AI
        </h1>

        <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
          Upload your study materials and let AI generate
          notes, summaries, quizzes, flashcards, revision
          sheets and detailed explanations instantly.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-3">

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur">

            <BookOpen className="mb-4 h-10 w-10 text-violet-400" />

            <h3 className="text-lg font-semibold text-white">
              Upload PDFs
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Books, notes, assignments, question papers and
              study materials.
            </p>

          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur">

            <BrainCircuit className="mb-4 h-10 w-10 text-sky-400" />

            <h3 className="text-lg font-semibold text-white">
              AI Learning
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Explain concepts, generate notes, quizzes and
              flashcards.
            </p>

          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur">

            <Sparkles className="mb-4 h-10 w-10 text-amber-400" />

            <h3 className="text-lg font-semibold text-white">
              Exam Ready
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Prepare faster with AI-powered revision sheets
              and smart summaries.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}