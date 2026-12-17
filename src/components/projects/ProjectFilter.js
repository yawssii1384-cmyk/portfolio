"use client";

import { useState } from "react";
import ProjectCard from "@/components/projects/ProjectCard";

export default function ProjectFilter({ projects, categories }) {
  const [active, setActive] = useState("all");
  const visible = active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <div role="group" aria-label="Filter projects by category" className="mb-8 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={active === c.id}
            onClick={() => setActive(c.id)}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${active === c.id ? "border-accent bg-accent text-white" : "border-line bg-surface hover:border-ink"}`}
          >
            {c.label}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{visible.length} projects shown</p>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <li key={p.id} className="flex"><div className="w-full"><ProjectCard project={p} /></div></li>
        ))}
      </ul>
    </>
  );
}
