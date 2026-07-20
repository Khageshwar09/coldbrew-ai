"use client";

import {
  Mail,
  MessagesSquare,
  BarChart3,
  Zap,
  MessageSquare,
} from "lucide-react";

import StatCard from "./StatCard";

export default function StatsGrid() {
  return (
    <section className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      <StatCard
        title="Emails Generated"
        value="12,540"
        change="+18%"
        icon={Mail}
        color="bg-blue-700"
      />

      <StatCard
        title="LinkedIn Messages"
        value="4,182"
        change="+12%"
        icon={MessageSquare}
        color="bg-indigo-600"
      />

      <StatCard
        title="Reply Rate"
        value="39.8%"
        change="+5%"
        icon={BarChart3}
        color="bg-violet-600"
      />

      <StatCard
        title="AI Credits"
        value="18,450"
        change="75%"
        icon={Zap}
        color="bg-amber-500"
      />

    </section>
  );
}