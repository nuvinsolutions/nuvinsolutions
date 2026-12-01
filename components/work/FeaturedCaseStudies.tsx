"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ClipReveal } from "@/components/animations/ClipReveal";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/layout/Container";
import { CaseStudyModal } from "@/components/work/CaseStudyModal";
import { categoryLabel, projects } from "@/data/projects";

export function FeaturedCaseStudies() {
  const items = projects
    .filter((project) => project.featured && !project.isPlaceholder && project.liveUrl)
    .slice(0, 3);
  const [activeProject, setActiveProject] = useState<(typeof items)[number] | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const closeModal = useCallback(() => {
    setActiveProject(null);
    triggerRef.current?.focus();
  }, []);


  if (items.length === 0) return null;

  return (
    <section aria-labelledby="featured-case-studies-title" className="bg-[#F4F6F9] py-16 md:py-20 lg:py-24">
      <Container>
        <Reveal className="max-w-3xl">
          <p className="mb-5 font-ui text-xs font-semibold tracking-[0.16em] text-royal md:text-sm">SELECTED PROJECTS</p>
          <h2 id="featured-case-studies-title" className="text-h2">
            Work that shows how we <span className="text-gradient-blue">turn goals into results</span>
          </h2>
          <p className="mt-5 max-w-[66ch] text-base leading-relaxed text-slate sm:text-lg">
            Explore the same projects featured on our homepage and see how each customer journey was shaped.
          </p>
        </Reveal>

        <ul className="mt-9 grid gap-5 md:mt-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {items.map((project, index) => {
            const image = project.images[0];
            if (!image) return null;

            return (
              <Reveal as="li" key={project.slug} delay={index * 0.08} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE4EF] bg-white transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-royal hover:shadow-[0_20px_48px_-34px_rgba(31,79,216,0.3)]">
                  <ClipReveal>
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#EEF2F7]">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                        className="object-cover object-top transition-transform duration-500 ease-nuvin group-hover:scale-[1.03]"
                      />
                    </div>
                  </ClipReveal>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="text-[0.6875rem] font-semibold tracking-[0.14em] text-royal">
                      {categoryLabel[project.category]}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-navy sm:text-2xl">
                      {project.name}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate">{project.summary}</p>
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
                        className="group/case inline-flex min-h-10 items-center gap-3 text-sm font-semibold text-navy transition-colors hover:text-royal focus-visible:rounded-md"
                      >
                        View case study
                        <span className="inline-grid size-8 place-items-center rounded-full bg-[#F2F6FC] text-royal transition-all duration-200 group-hover/case:translate-x-1 group-hover/case:bg-royal group-hover/case:text-white">
                          <ArrowRight aria-hidden className="size-4" />
                        </span>
                      </button>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${project.name} live website (opens in a new tab)`}
                          className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-[#F2F6FC] text-navy transition-colors hover:bg-ice hover:text-royal"
                        >
                          <ArrowUpRight aria-hidden className="size-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </Container>

      {activeProject && (
        <CaseStudyModal project={activeProject} onClose={closeModal} />
      )}
    </section>
  );
}
