"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Free",
    priceINR: "₹0",
    priceUSD: "$0",
    description: "Perfect for getting started.",
    popular: false,
    features: [
      "10 AI generations / month",
      "Cold email generator",
      "LinkedIn message generator",
      "Basic personalization",
      "Community support",
    ],
  },
  {
    name: "Pro",
    priceINR: "₹799",
    priceUSD: "$9.99",
    description: "For freelancers & professionals.",
    popular: true,
    features: [
      "Unlimited generations",
      "Advanced AI personalization",
      "Email + LinkedIn + Follow-ups",
      "History",
      "Priority AI",
      "Export",
      "Priority support",
    ],
  },
  {
    name: "Business",
    priceINR: "₹2,499",
    priceUSD: "$29.99",
    description: "For teams and agencies.",
    popular: false,
    features: [
      "Everything in Pro",
      "Team workspace",
      "CSV bulk generation",
      "CRM integrations",
      "API access",
      "Advanced analytics",
      "Dedicated support",
    ],
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="bg-slate-50 py-28"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="mx-auto max-w-3xl text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Pricing
          </span>

          <h2 className="mt-6 text-5xl font-black text-slate-900">
            Simple pricing for everyone.
          </h2>

          <p className="mt-6 text-lg text-slate-600">
            Start free and upgrade whenever you're ready.
          </p>

        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">

          {plans.map((plan) => (

            <div
              key={plan.name}
              className={`relative rounded-3xl border bg-white p-8 shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl ${
                plan.popular
                  ? "border-blue-700 ring-2 ring-blue-100"
                  : "border-slate-200"
              }`}
            >

              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-blue-700 px-5 py-2 text-sm font-bold text-white">
                  Most Popular
                </div>
              )}

              <h3 className="text-3xl font-black text-slate-900">
                {plan.name}
              </h3>

              <p className="mt-2 text-slate-500">
                {plan.description}
              </p>

              <div className="mt-8">

                <h2 className="text-5xl font-black text-blue-700">
                  {plan.priceINR}
                </h2>

                <p className="mt-2 text-slate-500">
                  or {plan.priceUSD} / month
                </p>

              </div>

              <Button
                className={`mt-8 h-12 w-full rounded-xl ${
                  plan.popular
                    ? "bg-blue-700 hover:bg-blue-800"
                    : ""
                }`}
                variant={plan.popular ? "default" : "outline"}
              >
                Get Started
              </Button>

              <div className="mt-10 space-y-4">

                {plan.features.map((feature) => (

                  <div
                    key={feature}
                    className="flex items-center gap-3"
                  >
                    <Check className="h-5 w-5 text-green-600" />

                    <span className="text-slate-700">
                      {feature}
                    </span>
                  </div>

                ))}

              </div>

            </div>

          ))}

        </div>
      </div>
    </section>
  );
}