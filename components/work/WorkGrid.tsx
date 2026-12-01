"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ClipReveal } from "@/components/animations/ClipReveal";
import { Reveal } from "@/components/animations/Reveal";
import { categoryLabel, projects } from "@/data/projects";
import { CaseStudyModal } from "@/components/work/CaseStudyModal";
import type { ServiceSlug } from "@/lib/types";

export function WorkGrid() {
  const items = projects.filter((project) => !project.isPlaceholder && project.liveUrl);
  const [activeProject, setActiveProject] = useState<(typeof items)[number] | null>(null);
  const [activeCategory, setActiveCategory] = useState<ServiceSlug | "all">("all");
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const categories = Array.from(new Set(items.map((project) => project.category)));
  const visibleItems = activeCategory === "all"
    ? items
    : items.filter((project) => project.category === activeCategory);

  const closeModal = useCallback(() => {
    setActiveProject(null);
    triggerRef.current?.focus();
  }, []);

  return (
    <>
      {categories.length > 1 && <div className="mt-8 flex flex-wrap gap-2 md:mt-10" role="group" aria-label="Filter projects by service">
        <button
          type="button"
          aria-pressed={activeCategory === "all"}
          onClick={() => setActiveCategory("all")}
          className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors focus-visible:outline-offset-2 ${
            activeCategory === "all"
              ? "border-royal bg-royal text-white"
              : "border-[#D3DAE5] bg-white text-navy hover:border-royal hover:text-royal"
          }`}
        >
          All projects <span className="ml-1 opacity-75">{items.length}</span>
        </button>
        {categories.map((category) => {
          const count = items.filter((project) => project.category === category).length;
          const isActive = activeCategory === category;

          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveCategory(category)}
              className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors focus-visible:outline-offset-2 ${
                isActive
                  ? "border-royal bg-royal text-white"
                  : "border-[#D3DAE5] bg-white text-navy hover:border-royal hover:text-royal"
              }`}
            >
              {categoryLabel[category]} <span className="ml-1 opacity-75">{count}</span>
            </button>
          );
        })}
      </div>}
      {categories.length > 1 && <p className="sr-only" aria-live="polite">
        Showing {visibleItems.length} of {items.length} projects
      </p>}

      <ul className="mt-6 grid gap-5 md:grid-cols-2 md:gap-6">
        {visibleItems.map((project, index) => {
          const image = project.images[0];
          if (!image || !project.liveUrl) return null;

          return (
            <Reveal as="li" key={project.slug} delay={index * 0.06} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-[#D3DAE5] bg-white transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-royal hover:shadow-[0_20px_48px_-34px_rgba(31,79,216,0.3)]">
                <ClipReveal>
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#EEF2F7]">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width:768px) 50vw, 100vw"
                      className="object-cover object-top transition-transform duration-500 ease-nuvin group-hover:scale-[1.03]"
                    />
                  </div>
                </ClipReveal>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-xs font-semibold tracking-[0.12em] text-royal">{categoryLabel[project.category]}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-navy sm:text-2xl">
                    {project.name}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-slate">{project.summary}</p>
                  <div className="mt-6 flex items-center justify-between gap-4">
                    <button
                      ref={(node) => {
                        if (node) triggerRef.current = node;
                      }}
                      type="button"
                      onClick={(event) => {
                        triggerRef.current = event.currentTarget;
                        setActiveProject(project);
                      }}
                      className="button-interactive button-primary inline-flex items-center gap-2 rounded-[10px] px-4 py-2.5 text-sm font-semibold text-white focus-visible:outline-offset-4"
                    >
                      View case study
                      <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.name} live website (opens in a new tab)`}
                      className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-[#F2F6FC] text-navy transition-colors hover:bg-ice hover:text-royal"
                    >
                      <ArrowUpRight aria-hidden className="size-4" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </ul>

      {activeProject && (
        <CaseStudyModal project={activeProject} onClose={closeModal} />
      )}
    </>
  );
}
