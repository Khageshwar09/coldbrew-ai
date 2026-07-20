"use client";

import { ReactNode } from "react";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export default function AuthLayout({
  title,
  subtitle,
  children,
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6 py-10">

        <div className="grid w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl lg:grid-cols-2">

          {/* Left Side */}
          <div className="hidden bg-blue-700 p-12 text-white lg:flex lg:flex-col lg:justify-between">

            <div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl font-black text-blue-700">
                C
              </div>

              <h1 className="mt-8 text-5xl font-black leading-tight">
                ColdBrew AI
              </h1>

              <p className="mt-6 text-lg text-blue-100">
                Turn prospects into conversations with AI-powered cold outreach.
              </p>
            </div>

            <div className="rounded-2xl bg-white/10 p-6 backdrop-blur">
              <p className="text-blue-100">
                "Write personalized cold emails, LinkedIn messages and follow-ups in seconds."
              </p>
            </div>

          </div>

          {/* Right Side */}
          <div className="flex items-center justify-center p-8 lg:p-14">

            <div className="w-full max-w-md">

              <h2 className="text-4xl font-black text-slate-900">
                {title}
              </h2>

              <p className="mt-3 text-slate-500">
                {subtitle}
              </p>

              <div className="mt-10">
                {children}
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}