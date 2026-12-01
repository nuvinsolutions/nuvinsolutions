"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, X } from "lucide-react";
import { categoryLabel } from "@/data/projects";
import type { Project } from "@/lib/types";

interface CaseStudyModalProps {
  project: Project;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const titleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const preview = project.images[selectedImageIndex];
  const caseStudy = project.caseStudy;
  const overview = caseStudy?.overview;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#07162E]/75 p-2.5 backdrop-blur-md sm:p-5"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex max-h-[90svh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-[#F7F9FC] shadow-[0_32px_100px_-30px_rgba(5,18,45,0.75)] sm:rounded-[1.75rem]"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="absolute right-3 top-3 z-20 inline-flex size-10 items-center justify-center rounded-full border border-white/40 bg-[#07162E]/70 text-white shadow-lg backdrop-blur-md transition-colors hover:bg-white hover:text-navy sm:right-5 sm:top-5 sm:size-11"
        >
          <X aria-hidden className="size-5" />
        </button>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          {preview && (
            <div className="relative aspect-[16/10] overflow-hidden bg-[#E8EDF4] sm:aspect-[16/8]">
              <Image
                src={preview.src}
                alt={preview.alt}
                fill
                sizes="(min-width:1280px) 1152px, 100vw"
                className="object-cover object-top"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy/20 to-transparent" />
            </div>
          )}

          {project.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto border-b border-[#DFE6EF] bg-white px-5 py-3 sm:px-8">
              {project.images.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  aria-label={`Show project screenshot ${index + 1}`}
                  aria-pressed={selectedImageIndex === index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`relative h-12 w-20 shrink-0 overflow-hidden rounded-md border-2 transition-colors sm:h-14 sm:w-24 ${
                    selectedImageIndex === index ? "border-royal" : "border-transparent opacity-65 hover:opacity-100"
                  }`}
                >
                  <Image src={image.src} alt="" fill sizes="96px" className="object-cover object-top" />
                </button>
              ))}
            </div>
          )}

          <div className="px-5 py-7 sm:px-8 sm:py-9 md:px-12 md:py-11">
            <section aria-labelledby={`${titleId}-overview`} className="grid gap-7 md:grid-cols-[minmax(0,1.3fr)_minmax(15rem,0.7fr)] md:gap-12">
              <div>
                <p className="text-[0.65rem] font-semibold tracking-[0.18em] text-royal sm:text-xs">
                  PROJECT OVERVIEW / {categoryLabel[project.category]}
                </p>
                <h2 id={titleId} className="mt-3 font-display text-3xl leading-[1.05] font-bold tracking-[-0.04em] text-navy sm:text-5xl">
                  {project.name}
                </h2>
                <h3 id={`${titleId}-overview`} className="mt-6 font-display text-lg font-semibold tracking-tight text-navy sm:text-xl">
                  {project.summary}
                </h3>
                <p className="mt-3 max-w-[60ch] text-sm leading-7 text-slate sm:text-base">
                  {caseStudy?.intro ?? project.summary}
                </p>
              </div>

              {overview && (
                <dl className="self-end border-y border-[#D8E0EB]">
                  {[
                    ["Industry", overview.industry],
                    ["Project type", overview.projectType],
                    ["Services", overview.services.join(", ")],
                    ["Platform", overview.platform],
                  ].map(([label, value]) => (
                    <div key={label} className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-[#D8E0EB] py-3 last:border-b-0 sm:grid-cols-[7rem_1fr]">
                      <dt className="text-xs font-medium text-slate">{label}</dt>
                      <dd className="text-xs font-semibold leading-5 text-navy sm:text-sm">{value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </section>

            {caseStudy && (
              <section aria-label="Project story" className="mt-10 border-t border-[#D8E0EB] sm:mt-12">
                <article className="grid gap-3 border-b border-[#D8E0EB] py-6 sm:grid-cols-[minmax(10rem,0.65fr)_minmax(0,1.35fr)] sm:gap-8 sm:py-7">
                  <div>
                    <p className="text-[0.65rem] font-semibold tracking-[0.15em] text-royal">01 / THE CHALLENGE</p>
                    <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-navy sm:text-xl">What needed to change</h3>
                  </div>
                  <p className="text-sm leading-7 text-slate sm:text-[0.9375rem]">{caseStudy.challenge}</p>
                </article>

                <article className="grid gap-3 border-b border-[#D8E0EB] py-6 sm:grid-cols-[minmax(10rem,0.65fr)_minmax(0,1.35fr)] sm:gap-8 sm:py-7">
                  <div>
                    <p className="text-[0.65rem] font-semibold tracking-[0.15em] text-royal">02 / THE SOLUTION</p>
                    <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-navy sm:text-xl">How we approached it</h3>
                  </div>
                  <p className="text-sm leading-7 text-slate sm:text-[0.9375rem]">{caseStudy.solution}</p>
                </article>

                {caseStudy.outcome && (
                  <article className="grid gap-3 border-b border-[#D8E0EB] py-6 sm:grid-cols-[minmax(10rem,0.65fr)_minmax(0,1.35fr)] sm:gap-8 sm:py-7">
                    <div>
                      <p className="text-[0.65rem] font-semibold tracking-[0.15em] text-royal">03 / THE OUTCOME</p>
                      <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-navy sm:text-xl">A clearer experience</h3>
                    </div>
                    <p className="font-display text-base font-semibold leading-7 text-navy sm:text-lg">{caseStudy.outcome}</p>
                  </article>
                )}
              </section>
            )}

            {caseStudy?.highlights && caseStudy.highlights.length > 0 && (
              <section className="mt-9 sm:mt-11">
                <p className="text-[0.65rem] font-semibold tracking-[0.16em] text-royal sm:text-xs">WHAT THE PROJECT OFFERS</p>
                <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                  {caseStudy.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5 text-sm leading-6 text-slate">
                      <Check aria-hidden className="mt-1 size-4 shrink-0 text-royal" strokeWidth={2} />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>

        {project.liveUrl && (
          <footer className="z-10 flex shrink-0 items-center justify-between gap-4 border-t border-[#DFE6EF] bg-white px-5 py-3.5 sm:px-8 sm:py-4">
            <p className="hidden text-sm text-slate sm:block">Explore the project in its live environment.</p>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button-interactive button-primary ml-auto inline-flex min-h-11 items-center gap-2 rounded-[10px] px-5 py-3 text-sm font-semibold text-white"
            >
              Visit live project
              <ArrowUpRight aria-hidden className="size-4" />
            </a>
          </footer>
        )}
      </div>
    </div>
  );
}
