"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Coffee } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700 text-white">
            <Coffee className="h-6 w-6" />
          </div>

          <div>
            <h1 className="text-xl font-black text-slate-900">
              ColdBrew AI
            </h1>
            <p className="text-xs text-slate-500">
              Turn prospects into conversations
            </p>
          </div>
        </Link>

        {/* Center Menu */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-slate-600 hover:text-blue-700">
            Home
          </Link>

          <Link href="/#features" className="text-slate-600 hover:text-blue-700">
            Features
          </Link>

          <Link href="/#pricing" className="text-slate-600 hover:text-blue-700">
            Pricing
          </Link>

          <Link href="/dashboard" className="text-slate-600 hover:text-blue-700">
            Dashboard
          </Link>
        </nav>

        {/* Right Buttons */}
        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button variant="ghost">
              Login
            </Button>
          </Link>

          <Link href="/signup">
            <Button className="bg-blue-700 hover:bg-blue-800">
              Get Started
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}