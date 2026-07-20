"use client";

import { useRouter } from "next/navigation";
import TemplateCard from "./TemplateCard";
import { templates, Template } from "./templateData";

export default function TemplateGrid() {
  const router = useRouter();

  function handleUse(template: Template) {
    router.push(
      `/dashboard/generate?template=${encodeURIComponent(
        template.title
      )}`
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {templates.map((template) => (
        <TemplateCard
          key={template.id}
          template={template}
          onUse={handleUse}
        />
      ))}
    </div>
  );
}