"use client";

import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  console.error(error);

  return (
    <div className="flex min-h-[70vh] items-center justify-center p-8">
      <div className="w-full max-w-lg rounded-3xl border border-slate-800 bg-slate-900 p-10 text-center shadow-xl">

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-500/10">
          <AlertTriangle className="h-10 w-10 text-red-400" />
        </div>

        <h1 className="mt-6 text-3xl font-bold text-white">
          Something went wrong
        </h1>

        <p className="mt-3 text-slate-400">
          Student AI encountered an unexpected error.
          Please try again.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">

          <button
            onClick={() => reset()}
            className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 font-medium text-white transition hover:bg-violet-700"
          >
            <RefreshCw className="h-4 w-4" />
            Try Again
          </button>

          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-5 py-3 font-medium text-slate-300 transition hover:bg-slate-800"
          >
            <Home className="h-4 w-4" />
            Dashboard
          </Link>

        </div>

        {process.env.NODE_ENV === "development" && (
          <details className="mt-8 rounded-xl bg-slate-950 p-4 text-left text-sm text-slate-400">
            <summary className="cursor-pointer font-medium text-white">
              Error Details
            </summary>

            <pre className="mt-4 overflow-auto whitespace-pre-wrap">
              {error.message}
            </pre>
          </details>
        )}

      </div>
    </div>
  );
}