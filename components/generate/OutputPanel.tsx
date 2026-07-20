"use client";

import { useGenerate } from "@/context/GenerateContext";
import { Copy, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export default function OutputPanel() {
  const { email, loading } = useGenerate();
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    if (!email) return;

    await navigator.clipboard.writeText(email);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <div className="rounded-3xl bg-white p-8 shadow h-full">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">
          Generated Email
        </h2>

        <button
          onClick={copyToClipboard}
          disabled={!email}
          className="flex items-center gap-2 rounded-lg bg-gray-100 px-4 py-2 hover:bg-gray-200 disabled:opacity-50"
        >
          {copied ? (
            <>
              <CheckCircle2 size={18} />
              Copied
            </>
          ) : (
            <>
              <Copy size={18} />
              Copy
            </>
          )}
        </button>
      </div>

      {loading ? (
        <div className="flex h-96 items-center justify-center">
          <div className="text-center">
            <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-red-600 border-t-transparent"></div>

            <p className="text-lg font-semibold">
              AI is generating your email...
            </p>
          </div>
        </div>
      ) : (
        <div className="min-h-[420px] whitespace-pre-wrap rounded-xl border bg-gray-50 p-6 text-gray-800">
          {email || "Your generated email will appear here..."}
        </div>
      )}
    </div>
  );
}