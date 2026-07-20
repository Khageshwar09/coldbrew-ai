"use client";

import { Search, Bell, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export default function Topbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="flex h-20 items-center justify-between px-8">

        {/* Left */}
        <div className="max-w-md flex-1">
          <div className="relative">

            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

            <Input
              placeholder="Search emails, templates..."
              className="h-12 rounded-2xl border-slate-200 pl-12"
            />

          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">

          {/* Pro Badge */}

          <div className="hidden items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700 md:flex">
            <Sparkles className="h-4 w-4" />
            Pro Plan
          </div>

          {/* Notification */}

          <Button
            variant="outline"
            size="icon"
            className="relative h-12 w-12 rounded-2xl"
          >
            <Bell className="h-5 w-5" />

            <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-red-500" />
          </Button>

          {/* User */}

          <div className="flex items-center gap-3">

            <Avatar className="h-11 w-11">
              <AvatarFallback className="bg-blue-700 font-bold text-white">
                KB
              </AvatarFallback>
            </Avatar>

            <div className="hidden md:block">
              <h3 className="font-semibold text-slate-900">
                Welcome Back
              </h3>

              <p className="text-sm text-slate-500">
                ColdBrew AI
              </p>
            </div>

          </div>

        </div>

      </div>
    </header>
  );
}