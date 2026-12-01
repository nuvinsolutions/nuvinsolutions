import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";

type LegalSection = {
  title: string;
  content: ReactNode;
};

type LegalPageProps = {
  title: string;
  intro: string;
  sections: LegalSection[];
};

export function LegalPage({ title, intro, sections }: LegalPageProps) {
  return (
    <>
      <section aria-labelledby="legal-title" className="hero-tint relative overflow-hidden">
        <Container className="py-16 md:py-20 lg:py-24">
          <div className="max-w-4xl">
            <p className="text-label mb-6 flex w-fit items-center gap-3 rounded-full border border-sky/35 bg-ice px-4 py-2 text-navy shadow-sm md:text-[0.7rem]">
              <span aria-hidden className="size-2 shrink-0 rounded-full bg-royal ring-4 ring-royal/10" />
              NUVIN SOLUTIONS
            </p>
            <h1 id="legal-title" className="hero-title">{title}</h1>
            <p className="text-lg mt-6 max-w-[62ch] text-slate">{intro}</p>
          </div>
        </Container>
      </section>

      <section className="bg-white py-12 md:py-16 lg:py-20">
        <Container>
          <article className="mx-auto max-w-3xl">
            <p className="mb-8 text-sm font-medium text-slate">Last updated: December 1, 2026</p>
            <div className="divide-y divide-[#E5EAF2]">
              {sections.map((section) => (
                <section key={section.title} className="py-7 first:pt-0 last:pb-0">
                  <h2 className="font-display text-xl font-bold tracking-tight text-navy md:text-2xl">
                    {section.title}
                  </h2>
                  <div className="mt-3 space-y-4 text-base leading-7 text-slate [&_a]:font-semibold [&_a]:text-royal [&_a]:underline [&_a]:underline-offset-4 [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
                    {section.content}
                  </div>
                </section>
              ))}
            </div>
          </article>
        </Container>
      </section>
    </>
  );
}
