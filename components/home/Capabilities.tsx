import Link from "next/link";
import { ArrowRight, Code2, Globe2, Megaphone, Share2 } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/layout/Container";
import { capabilities } from "@/data/home";
import { STAGGER } from "@/lib/motion";

const serviceIcons = {
  web: Globe2,
  saas: Code2,
  marketing: Megaphone,
  social: Share2,
};

const serviceCategories = {
  web: "BUILD",
  saas: "PRODUCTS",
  marketing: "GROWTH",
  social: "COMMUNITY",
};

export function Capabilities() {
  return (
    <section
      aria-labelledby="capabilities-title"
      className="relative isolate overflow-hidden border-y border-[#E4EBF5] bg-[#F7F9FD] py-16 md:py-20 lg:py-24"
    >
      <div aria-hidden className="pointer-events-none absolute -top-40 right-[-8rem] -z-10 size-[30rem] rounded-full bg-blue-100/55 blur-3xl" />
      <Container>
        <Reveal className="grid gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.9fr)] md:items-end md:gap-12">
          <div>
            <p className="mb-4 font-ui text-xs font-semibold tracking-[0.16em] text-royal md:text-sm">
              WHAT WE BRING TOGETHER
            </p>
            <h2 id="capabilities-title" className="capabilities-heading home-section-heading text-h2 max-w-[17ch]">
              Digital Services <span className="text-gradient-blue">That Deliver</span>
            </h2>
            <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-slate md:text-lg">
              Build a stronger online presence with a team covering the full digital journey.
            </p>
          </div>
          <div className="flex flex-col items-start md:items-end">
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 font-semibold text-royal transition-colors hover:text-navy"
            >
              View all services
              <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <ul className="mt-9 grid gap-4 sm:grid-cols-2 md:mt-12 md:gap-5 xl:grid-cols-4">
          {capabilities.items.map((capability, index) => {
            const Icon = serviceIcons[capability.graphic];

            return (
              <Reveal as="li" key={capability.slug} delay={index * STAGGER} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DFE6F0] bg-white shadow-[0_8px_30px_-24px_rgba(11,31,58,0.25)] transition-all duration-300 hover:-translate-y-1 hover:border-[#B9CCF3] hover:shadow-[0_20px_45px_-28px_rgba(31,79,216,0.3)] focus-within:border-royal">
                <div aria-hidden className="h-1 bg-gradient-to-r from-royal via-sky to-transparent opacity-70 transition-opacity group-hover:opacity-100" />
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="font-ui text-[0.68rem] font-semibold tracking-[0.16em] text-royal">
                      {serviceCategories[capability.graphic]}
                    </span>
                    <span aria-hidden className="font-display text-sm font-semibold tracking-wide text-[#B8C7E0]">
                      0{index + 1}
                    </span>
                  </div>
                  <span className="mb-5 inline-grid size-12 place-items-center rounded-xl bg-ice text-royal transition-colors duration-300 group-hover:bg-royal group-hover:text-white">
                    <Icon aria-hidden className="size-5" strokeWidth={1.8} />
                  </span>
                  <h3 className="font-display text-lg font-bold tracking-tight text-navy sm:text-xl">
                    {capability.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    {capability.description}
                  </p>

                  <ul aria-label={`${capability.title} services`} className="mt-4 flex flex-wrap gap-2">
                    {capability.services.slice(0, 2).map((service) => (
                      <li
                        key={service}
                        className="rounded-full bg-[#F2F6FC] px-2.5 py-1 text-[0.6875rem] font-medium leading-snug text-[#1747A8]"
                      >
                        {service}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/services/${capability.slug}`}
                    data-track="capability_open"
                    className="button-interactive group/link mt-auto inline-flex min-h-10 items-center gap-2 border-t border-[#E8EEF7] pt-4 text-sm font-semibold text-royal transition-colors hover:text-navy focus-visible:rounded-sm"
                  >
                    Explore service
                    <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </article>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
