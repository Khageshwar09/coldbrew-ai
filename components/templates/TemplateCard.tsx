"use client";

import { ArrowRight } from "lucide-react";
import { Template } from "./templateData";

type Props = {
  template: Template;
  onUse: (template: Template) => void;
};

export default function TemplateCard({
  template,
  onUse,
}: Props) {
  return (
    <div className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:shadow-xl">

      {/* Icon */}
      <div
        className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl text-3xl ${template.color}`}
      >
        {template.icon}
      </div>

      {/* Category */}
      <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-blue-600">
        {template.category}
      </p>

      {/* Title */}
      <h3 className="text-2xl font-bold text-slate-900">
        {template.title}
      </h3>

      {/* Description */}
      <p className="mt-3 text-sm leading-6 text-slate-600">
        {template.description}
      </p>

      {/* Button */}
      <button
        onClick={() => onUse(template)}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white transition-all duration-300 hover:bg-blue-700"
      >
        Use Template
        <ArrowRight size={18} />
      </button>
    </div>
  );
}