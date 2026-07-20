"use client";

import {
  BookOpen,
  FileText,
  Brain,
  Sparkles,
  Upload,
  CheckCircle2,
} from "lucide-react";

import { StudentProvider } from "@/components/student/StudentProvider";
import StudentHero from "@/components/student/Student.Hero";
import UploadPDF from "@/components/student/UploadPDF";
import ToolSelector from "@/components/student/ToolSelector";
import StudentForm from "@/components/student/StudentForm";
import StudentOutput from "@/components/student/StudentOutput";

export default function StudentAIPage() {
  return (
    <StudentProvider>
      <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#050816] via-[#0B1026] to-[#170F3B]">

        {/* Background Glow */}
        <div className="absolute left-0 top-0 h-[450px] w-[450px] rounded-full bg-purple-600/20 blur-[150px]" />
        <div className="absolute right-0 bottom-0 h-[450px] w-[450px] rounded-full bg-blue-600/20 blur-[150px]" />

        <div className="relative mx-auto max-w-7xl px-6 py-8">

          <StudentHero />

          {/* Stats */}
          <div className="mt-8 grid gap-5 md:grid-cols-4">

            <div className="rounded-3xl border border-white/10 bg-[#101827]/80 p-5 backdrop-blur-xl shadow-xl transition-all duration-300 hover:border-blue-500/40 hover:shadow-blue-900/30">
              <Upload className="mb-3 h-8 w-8 text-blue-400" />

              <h3 className="text-2xl font-bold tracking-tight text-white">
                10
              </h3>

              <p className="mt-1 text-sm text-slate-300">
                PDFs Supported
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#101827]/80 p-5 backdrop-blur-xl shadow-xl transition-all duration-300 hover:border-purple-500/40 hover:shadow-purple-900/30">
              <Brain className="mb-3 h-8 w-8 text-purple-400" />

              <h3 className="text-2xl font-bold tracking-tight text-white">
                6
              </h3>

              <p className="mt-1 text-sm text-slate-300">
                AI Study Tools
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#101827]/80 p-5 backdrop-blur-xl shadow-xl transition-all duration-300 hover:border-cyan-500/40 hover:shadow-cyan-900/30">
              <FileText className="mb-3 h-8 w-8 text-cyan-400" />

              <h3 className="text-2xl font-bold tracking-tight text-white">
                Unlimited
              </h3>

              <p className="mt-1 text-sm text-slate-300">
                AI Generations
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#101827]/80 p-5 backdrop-blur-xl shadow-xl transition-all duration-300 hover:border-pink-500/40 hover:shadow-pink-900/30">
              <Sparkles className="mb-3 h-8 w-8 text-pink-400" />

              <h3 className="text-2xl font-bold tracking-tight text-white">
                AI Powered
              </h3>

              <p className="mt-1 text-sm text-slate-300">
                Groq + Llama
              </p>
            </div>

          </div>

          {/* Workspace */}
          <div className="mt-8 grid gap-8 xl:grid-cols-[380px_1fr]">

            {/* Left Sidebar */}
            <div className="space-y-6">

              <div className="rounded-3xl border border-white/10 bg-[#101827]/80 p-6 backdrop-blur-xl shadow-2xl">
                <h2 className="mb-5 text-xl font-bold tracking-tight text-white">
                  Upload PDFs
                </h2>

                <UploadPDF />
              </div>

              <div className="rounded-3xl border border-white/10 bg-[#101827]/80 p-6 backdrop-blur-xl shadow-2xl">
                <h2 className="mb-5 text-xl font-bold tracking-tight text-white">
                  AI Tools
                </h2>

                <ToolSelector />
              </div>

              <div className="rounded-3xl border border-white/10 bg-[#101827]/80 p-6 backdrop-blur-xl shadow-2xl">
                <h2 className="mb-5 text-xl font-bold tracking-tight text-white">
                  Generate
                </h2>

                <StudentForm />
              </div>

            </div>

            {/* Right Side */}
            <div className="space-y-6">

              <div className="rounded-3xl border border-white/10 bg-[#101827]/80 p-6 backdrop-blur-xl shadow-2xl">

                <div className="flex items-center justify-between">

                  <div>

                    <h2 className="text-2xl font-bold tracking-tight text-white">
                      AI Study Workspace
                    </h2>

                    <p className="mt-2 max-w-2xl text-slate-300">
                      Upload your study material and let AI create notes,
                      quizzes, summaries, explanations and flashcards.
                    </p>

                  </div>

                  <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 p-3 shadow-lg">
                    <BookOpen className="h-8 w-8 text-white" />
                  </div>

                </div>

              </div>

              <div className="rounded-3xl border border-white/10 bg-[#101827]/80 p-6 backdrop-blur-xl shadow-2xl">

                <StudentOutput />

              </div>
                            <div className="rounded-3xl border border-white/10 bg-[#101827]/80 p-6 backdrop-blur-xl shadow-2xl">

                <h2 className="mb-6 text-xl font-bold tracking-tight text-white">
                  AI Features
                </h2>

                <div className="grid gap-4 md:grid-cols-2">

                  {[
                    "Generate Notes",
                    "AI Summary",
                    "Explain Concepts",
                    "Flashcards",
                    "Quiz Generator",
                    "Revision Notes",
                    "Multiple PDF Upload",
                    "Markdown Output",
                  ].map((item) => (
                    <div
                      key={item}
                      className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-gradient-to-r from-[#172554] to-[#312E81] p-4 transition-all duration-300 hover:scale-[1.02] hover:border-purple-500/40 hover:shadow-lg hover:shadow-purple-900/20"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                        <CheckCircle2 className="h-5 w-5 text-green-400" />
                      </div>

                      <span className="font-medium text-white transition-colors group-hover:text-purple-200">
                        {item}
                      </span>
                    </div>
                  ))}

                </div>

              </div>

            </div>

          </div>

        </div>
      </main>
    </StudentProvider>
  );
}