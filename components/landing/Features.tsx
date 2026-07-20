"use client";

import { motion } from "framer-motion";
import {
  Mail,
  User,
  Search,
  Sparkles,
  BarChart3,
  FileText,
} from "lucide-react";

const features = [
  {
    icon: Search,
    title: "Prospect Research",
    description:
      "Analyze companies and prospects before writing outreach.",
  },
  {
    icon: Mail,
    title: "AI Cold Emails",
    description:
      "Generate personalized emails that sound natural and relevant.",
  },
  {
    icon: User,
    title: "LinkedIn Outreach",
    description:
      "Create connection requests and personalized LinkedIn messages.",
  },
  {
    icon: Sparkles,
    title: "Smart Personalization",
    description:
      "AI writes unique opening lines based on each prospect.",
  },
  {
    icon: FileText,
    title: "Follow-up Emails",
    description:
      "Automatically generate follow-ups that increase reply rates.",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description:
      "Track usage, credits, and outreach performance from one dashboard.",
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-white py-28">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Features
          </span>

          <h2 className="mt-6 text-5xl font-black text-slate-900">
            Everything you need for
            <span className="text-blue-700"> modern outreach.</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            ColdBrew AI helps founders, agencies, recruiters and sales teams
            write better outreach in seconds.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100">
                  <Icon className="h-8 w-8 text-blue-700" />
                </div>

                <h3 className="mt-8 text-2xl font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}