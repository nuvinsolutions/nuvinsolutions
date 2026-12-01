"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BarChart3, Code2, Globe2, Share2 } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { capabilities } from "@/data/home";
import type { ServiceSlug } from "@/lib/types";

const goals = [
  { label: "Get more enquiries", slug: "digital-marketing" },
  { label: "Launch or improve my website", slug: "web-development" },
  { label: "Build a digital product", slug: "saas-development" },
  { label: "Grow my social presence", slug: "social-media-management" },
] satisfies [{ label: string; slug: ServiceSlug }, ...{ label: string; slug: ServiceSlug }[]];

const serviceIcons = {
  "web-development": Globe2,
  "saas-development": Code2,
  "digital-marketing": BarChart3,
  "social-media-management": Share2,
};

export function GrowthFinder() {
  const [selectedSlug, setSelectedSlug] = useState<ServiceSlug>(goals[0].slug);
  const selectedService = capabilities.items.find((service) => service.slug === selectedSlug) ?? capabilities.items[0];
  const Icon = serviceIcons[selectedService.slug];

  return (
    <section aria-labelledby="growth-finder-title" className="relative overflow-hidden bg-[#F4F7FC] py-16 md:py-20 lg:py-24">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
        <div>
          <p className="mb-4 font-ui text-xs font-semibold tracking-[0.16em] text-royal md:text-sm">FIND YOUR STARTING POINT</p>
          <h2 id="growth-finder-title" className="home-section-heading text-h2 max-w-[16ch]">
            What does your business <span className="text-gradient-blue">need next?</span>
          </h2>
          <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-slate md:text-lg">
            Choose the goal on your mind. We’ll point you to a useful place to start.
          </p>

          <div role="group" aria-label="Choose your business goal" className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {goals.map((goal) => {
              const isSelected = selectedSlug === goal.slug;

              return (
                <button
                  key={goal.slug}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedSlug(goal.slug)}
                  className={`group flex min-h-14 items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all duration-200 ${
                    isSelected
                      ? "border-royal bg-white text-navy shadow-[0_8px_24px_-18px_rgba(31,79,216,0.65)]"
                      : "border-[#DDE5F1] bg-white/55 text-slate hover:border-[#AFC4EF] hover:bg-white"
                  }`}
                >
                  <span>{goal.label}</span>
                  <span className={`grid size-7 shrink-0 place-items-center rounded-full transition-colors ${isSelected ? "bg-royal text-white" : "bg-[#EAF0F9] text-slate group-hover:text-royal"}`}>
                    <ArrowRight aria-hidden className="size-3.5" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div aria-live="polite" aria-atomic="true" className="relative min-h-[19rem] overflow-hidden rounded-[1.75rem] bg-navy p-7 text-white shadow-[0_24px_60px_-38px_rgba(11,31,58,0.65)] sm:p-9 md:min-h-[21rem] md:p-10">
          <div aria-hidden className="pointer-events-none absolute -right-20 -bottom-32 size-80 rounded-full border border-sky/20" />
          <div aria-hidden className="pointer-events-none absolute -right-8 -bottom-20 size-56 rounded-full border border-sky/20" />
          <div className="relative z-10 flex h-full min-h-[16rem] flex-col items-start md:min-h-[17rem]">
            <span className="inline-grid size-14 place-items-center rounded-2xl border border-white/10 bg-white/10 text-sky">
              <Icon aria-hidden className="size-7" strokeWidth={1.7} />
            </span>
            <p className="mt-6 font-ui text-[0.68rem] font-semibold tracking-[0.16em] text-sky">A GOOD PLACE TO START</p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {selectedService.title}
            </h3>
            <p className="mt-3 max-w-[48ch] text-sm leading-relaxed text-on-navy-muted sm:text-base">
              {selectedService.description}
            </p>
            <Link
              href={`/services/${selectedService.slug}`}
              className="button-interactive button-light group mt-auto inline-flex min-h-11 items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-navy"
            >
              Explore {selectedService.title}
              <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
