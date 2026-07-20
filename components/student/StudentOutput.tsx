"use client";

import { useStudent } from "./StudentProvider";
import ReactMarkdown from "react-markdown";
import { Clipboard, Check, Sparkles } from "lucide-react";
import { useState } from "react";

export default function StudentOutput() {
  const { output, loading } = useStudent();
  const [copied, setCopied] = useState(false);

  async function copyText() {
    if (!output) return;

    await navigator.clipboard.writeText(output);
    setCopied(true);

    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="min-h-[700px] rounded-3xl border border-[#24456C] bg-[#0B1F3A] p-6 shadow-xl">

      {/* Header */}
      <div className="mb-6 flex items-center justify-between">

        <div>
          <h2 className="text-2xl font-bold text-white">
            AI Output
          </h2>

          <p className="text-blue-200">
            Your generated study material will appear below.
          </p>
        </div>

        {output && (
          <button
            onClick={copyText}
            className="flex items-center gap-2 rounded-xl border border-[#2C4A73] bg-[#16345F] px-4 py-2 text-white transition-all duration-200 hover:bg-[#214B85]"
          >
            {copied ? (
              <>
                <Check size={18} />
                Copied
              </>
            ) : (
              <>
                <Clipboard size={18} />
                Copy
              </>
            )}
          </button>
        )}

      </div>

      {/* Loading */}
      {loading ? (
        <div className="flex h-[520px] items-center justify-center">

          <div className="text-center">

            <Sparkles className="mx-auto mb-5 h-12 w-12 animate-pulse text-yellow-300" />

            <h3 className="text-2xl font-semibold text-white">
              AI is generating...
            </h3>

            <p className="mt-2 text-blue-200">
              Please wait while your notes are prepared.
            </p>

          </div>

        </div>
      ) : output ? (

        /* AI OUTPUT */

        <div className="rounded-2xl border border-[#2C4A73] bg-[#102A4C] p-8 shadow-inner">

          <div
            className="
              prose
              prose-invert
              max-w-none

              prose-headings:text-white
              prose-h1:text-white
              prose-h2:text-white
              prose-h3:text-white
              prose-h4:text-white

              prose-p:text-white
              prose-li:text-white
              prose-strong:text-white
              prose-em:text-blue-100

              prose-code:text-yellow-300
              prose-pre:bg-[#08182E]
              prose-pre:text-white

              prose-a:text-sky-300

              prose-blockquote:border-l-blue-400
              prose-blockquote:text-blue-100

              prose-hr:border-[#2C4A73]
            "
          >
            <ReactMarkdown>{output}</ReactMarkdown>
          </div>

        </div>

      ) : (

        /* Empty */

        <div className="flex h-[520px] items-center justify-center">

          <div className="text-center">

            <Sparkles className="mx-auto mb-5 h-12 w-12 text-blue-300" />

            <h3 className="text-2xl font-semibold text-white">
              Nothing generated yet
            </h3>

            <p className="mt-2 text-blue-200">
              Upload a PDF or enter a topic and click{" "}
              <span className="font-semibold text-yellow-300">
                Generate with AI
              </span>
              .
            </p>

          </div>

        </div>

      )}

    </div>
  );
}