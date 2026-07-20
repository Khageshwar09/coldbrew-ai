"use client";

import { Check } from "lucide-react";

type PricingCardProps = {
  title: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
};

export default function PricingCard({
  title,
  price,
  description,
  features,
  highlighted = false,
}: PricingCardProps) {
  return (
    <div
      className={`rounded-3xl border p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${
        highlighted
          ? "border-blue-600 bg-blue-600 text-white"
          : "border-slate-200 bg-white"
      }`}
    >
      <h2
        className={`text-3xl font-black ${
          highlighted ? "text-white" : "text-slate-900"
        }`}
      >
        {title}
      </h2>

      <p
        className={`mt-2 ${
          highlighted ? "text-blue-100" : "text-slate-500"
        }`}
      >
        {description}
      </p>

      <h1
        className={`mt-8 text-5xl font-black ${
          highlighted ? "text-white" : "text-slate-900"
        }`}
      >
        {price}
      </h1>

      <div className="mt-8 space-y-4">
        {features.map((feature) => (
          <div
            key={feature}
            className="flex items-center gap-3"
          >
            <Check className="h-5 w-5 text-green-500" />

            <span
              className={
                highlighted ? "text-white" : "text-slate-700"
              }
            >
              {feature}
            </span>
          </div>
        ))}
      </div>

      <button
        className={`mt-10 w-full rounded-xl py-4 font-bold transition ${
          highlighted
            ? "bg-white text-blue-700 hover:bg-slate-100"
            : "bg-blue-700 text-white hover:bg-blue-800"
        }`}
      >
        {highlighted ? "Upgrade Now" : "Current Plan"}
      </button>
    </div>
  );
}