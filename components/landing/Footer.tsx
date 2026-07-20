"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Logo */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-700 text-xl font-black text-white">
                C
              </div>

              <div>
                <h2 className="text-2xl font-black text-slate-900">
                  ColdBrew AI
                </h2>

                <p className="text-sm text-slate-500">
                  Turn prospects into conversations.
                </p>
              </div>
            </div>

            <p className="mt-6 max-w-md leading-7 text-slate-600">
              ColdBrew AI helps founders, recruiters, agencies and sales teams
              generate personalized cold emails, LinkedIn outreach and
              follow-ups using AI.
            </p>

            <p className="mt-6 text-slate-600">
              📧 hello@coldbrewai.com
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-bold text-slate-900">Product</h3>

            <div className="mt-5 space-y-3">
              <Link href="#" className="block text-slate-600 hover:text-blue-700">
                Features
              </Link>

              <Link href="#" className="block text-slate-600 hover:text-blue-700">
                Pricing
              </Link>

              <Link href="#" className="block text-slate-600 hover:text-blue-700">
                Integrations
              </Link>

              <Link href="#" className="block text-slate-600 hover:text-blue-700">
                API
              </Link>
            </div>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-bold text-slate-900">Resources</h3>

            <div className="mt-5 space-y-3">
              <Link href="#" className="block text-slate-600 hover:text-blue-700">
                Blog
              </Link>

              <Link href="#" className="block text-slate-600 hover:text-blue-700">
                Documentation
              </Link>

              <Link href="#" className="block text-slate-600 hover:text-blue-700">
                Help Center
              </Link>

              <Link href="#" className="block text-slate-600 hover:text-blue-700">
                Contact
              </Link>
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-bold text-slate-900">Company</h3>

            <div className="mt-5 space-y-3">
              <Link href="#" className="block text-slate-600 hover:text-blue-700">
                About
              </Link>

              <Link href="#" className="block text-slate-600 hover:text-blue-700">
                Privacy Policy
              </Link>

              <Link href="#" className="block text-slate-600 hover:text-blue-700">
                Terms of Service
              </Link>

              <Link href="#" className="block text-slate-600 hover:text-blue-700">
                Careers
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-slate-200 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-slate-500">
              © 2026 ColdBrew AI. All rights reserved.
            </p>

            <p className="text-sm text-slate-500">
              Built with ❤️ for modern sales teams.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}