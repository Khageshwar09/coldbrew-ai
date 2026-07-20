"use client";

import { useStudent } from "./StudentProvider";
import { Loader2, Sparkles, BookOpen } from "lucide-react";

export default function StudentForm() {
  const {
    topic,
    setTopic,
    selectedTool,
    pdfText,
    setOutput,
    loading,
    setLoading,
  } = useStudent();

  async function generate() {
    if (!topic.trim() && !pdfText.trim()) {
      alert("Please upload at least one PDF or enter a topic.");
      return;
    }

    try {
      setLoading(true);
      setOutput("");

      const response = await fetch("/api/student", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          tool: selectedTool,
          topic,
          content: pdfText,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate AI response.");
      }

      setOutput(data.output);
    } catch (err: any) {
      setOutput(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-3xl border border-[#24456C] bg-[#0B1F3A] p-6 shadow-xl">

      <div className="flex items-center gap-3">

        <BookOpen className="h-7 w-7 text-yellow-300" />

        <div>
          <h2 className="text-2xl font-bold text-white">
            AI Study Generator
          </h2>

          <p className="text-blue-200">
            Generate notes, summaries, quizzes, flashcards and more.
          </p>
        </div>

      </div>

      <textarea
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        placeholder="Example: Explain Deadlock, Summarize Chapter 3, Generate 20 MCQs..."
        className="mt-6 h-40 w-full resize-none rounded-2xl border border-[#2C4A73] bg-[#102A4C] p-4 text-white placeholder:text-blue-300 outline-none transition focus:border-blue-400"
      />

      <div className="mt-2 flex justify-end">

        <span className="text-sm text-blue-300">
          {topic.length} characters
        </span>

      </div>

      <button
        onClick={generate}
        disabled={loading}
        className="mt-6 flex w-full items-center justify-center gap-3 rounded-2xl bg-blue-600 py-4 text-lg font-semibold text-white transition-all hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            AI is generating...
          </>
        ) : (
          <>
            <Sparkles className="h-5 w-5" />
            Generate with AI
          </>
        )}
      </button>

      <div className="mt-5 rounded-xl border border-[#2C4A73] bg-[#102A4C] p-4">

        <h3 className="mb-2 font-semibold text-white">
          Current AI Tool
        </h3>

        <p className="capitalize text-blue-200">
          {selectedTool}
        </p>

      </div>

    </div>
  );
}