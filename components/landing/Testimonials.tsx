"use client";

import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Early Access",
    role: "Founding Users",
    company: "Coming Soon",
    review:
      "We're onboarding our first users. Join early and help shape the future of AI-powered sales outreach.",
  },
  {
    name: "Your Company",
    role: "Future Customer",
    company: "Could Be Here",
    review:
      "Your success story could be featured here after using ColdBrew AI. Start free and grow with us.",
  },
  {
    name: "Beta Program",
    role: "Open Now",
    company: "Limited Seats",
    review:
      "Join our beta program to get early access, exclusive features, and help build the best AI outreach platform.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white py-28">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Early Access
          </span>

          <h2 className="mt-6 text-5xl font-black text-slate-900">
            Build the future with us.
          </h2>

          <p className="mt-6 text-lg text-slate-600">
            We're looking for our first users. Join today and help shape
            ColdBrew AI.
          </p>
        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="mb-6 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="leading-8 text-slate-600">
                "{item.review}"
              </p>

              <div className="mt-8">
                <h3 className="font-bold text-slate-900">
                  {item.name}
                </h3>

                <p className="text-sm text-slate-500">
                  {item.role}
                </p>

                <p className="text-sm font-medium text-blue-700">
                  {item.company}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}