"use client";

import { motion } from "framer-motion";

const companies = [
  "Google",
  "Microsoft",
  "HubSpot",
  "Salesforce",
  "Notion",
  "Stripe",
];

export default function TrustedBy() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-6">

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-12 text-center text-sm font-semibold uppercase tracking-[0.25em] text-slate-500"
        >
          Built for modern sales teams
        </motion.p>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
          {companies.map((company, index) => (
            <motion.div
              key={company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              viewport={{ once: true }}
              className="flex h-20 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg"
            >
              <span className="text-lg font-bold text-slate-700">
                {company}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}