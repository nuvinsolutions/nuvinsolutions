import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gem, Users, Zap } from "lucide-react";
import { MaskLines } from "@/components/animations/MaskLines";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/layout/Container";
import { capabilities } from "@/data/home";

export function Hero() {
  return (
    <>
      <section aria-labelledby="hero-title" className="hero-tint relative isolate overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute -right-[17rem] top-[-22rem] -z-10 size-[58rem] rounded-full border border-blue-200/50 bg-blue-100/25" />
        <Container className="relative z-10 grid min-h-0 items-center gap-4 py-6 md:h-[calc(100svh-78px)] md:min-h-0 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-5 md:py-5">
        <div className="flex flex-col items-start text-left md:h-full md:pt-14 md:pb-6">
          <div>
            <Reveal immediate delay={0.05}>
              <p className="text-label flex w-fit items-center gap-3 rounded-full border border-blue-200 bg-blue-50/90 px-4 py-2 text-[0.72rem] font-semibold tracking-[0.18em] text-royal uppercase shadow-sm">
                <span aria-hidden className="size-2 rounded-full bg-royal ring-4 ring-royal/10" />
                Digital Growth Agency
              </p>
            </Reveal>

            <h1 id="hero-title" className="mt-6 text-left font-display text-[clamp(2.6rem,4.8vw,5rem)] leading-[0.99] font-bold tracking-[-0.055em] text-navy md:mt-5">
              <MaskLines lines={["We Build Digital", "Experiences That", "Drive Growth."]} lineClassName={{ 2: "text-gradient-blue" }} nowrap={false} />
            </h1>
          </div>

          <Reveal immediate delay={0.35} className="mt-5 md:mt-5">
            <p className="max-w-[36rem] text-[clamp(1rem,1.35vw,1.25rem)] leading-[1.45] text-[#405573]">
              We combine strategy, technology and creativity to help businesses build a stronger digital presence and grow.
            </p>
          </Reveal>

          <Reveal immediate delay={0.48} className="mt-6 flex flex-wrap items-center gap-3 md:mt-6">
            <Link href="/contact" className="button-interactive button-primary group inline-flex h-12 items-center justify-center gap-2 rounded-[10px] px-6 font-semibold text-white">
              Start a Project <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/work" className="button-interactive inline-flex h-12 items-center justify-center rounded-[10px] border border-navy/70 bg-white/80 px-6 font-semibold text-navy hover:bg-white">
              Explore Our Work
            </Link>
          </Reveal>

          <Reveal immediate delay={0.62} className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 text-[#405573] sm:mt-12 md:mt-auto">
            <div className="flex items-center gap-3"><Gem aria-hidden className="size-8 text-royal" /><span className="max-w-24 text-[0.95rem] leading-tight">Innovative<br />Solutions</span></div>
            <span aria-hidden className="hidden h-12 w-px bg-[#bac8de] sm:block" />
            <div className="flex items-center gap-3"><Zap aria-hidden className="size-8 text-royal" /><span className="max-w-28 text-[0.95rem] leading-tight">Result-Driven<br />Strategy</span></div>
            <span aria-hidden className="hidden h-12 w-px bg-[#bac8de] sm:block" />
            <div className="flex items-center gap-3"><Users aria-hidden className="size-8 fill-royal text-royal" /><span className="max-w-28 text-[0.95rem] leading-tight">A Partner<br />You Can Trust</span></div>
          </Reveal>
        </div>

        <div className="relative hidden md:-mr-5 md:flex md:w-[calc(100%+1.25rem)] md:items-center md:justify-center">
          <div aria-hidden className="hero-visual-glow pointer-events-none absolute inset-[-4%]" />
          <Image
            src="/orbit.png"
            alt="Blue infinity loop representing connected digital growth services"
            width={1672}
            height={941}
            priority
            sizes="(min-width: 768px) 40vw, 100vw"
            className="relative z-10 h-auto w-full scale-[1.1] object-contain md:scale-[1.23]"
          />
        </div>
        </Container>
      </section>

      <nav aria-label="Our services" className="services-marquee bg-royal text-white">
        <div className="services-marquee-track flex w-max">
          {Array.from({ length: 8 }, (_, copyIndex) => (
            <ul
              key={copyIndex}
              aria-hidden={copyIndex > 0 || undefined}
              className="services-marquee-group flex shrink-0 items-center gap-8 pr-8 sm:gap-10 sm:pr-10"
            >
              {capabilities.items.map((service) => (
                <li key={service.slug} className="flex shrink-0 items-center gap-8 sm:gap-10">
                  <Link
                    href={`/services/${service.slug}`}
                    tabIndex={copyIndex > 0 ? -1 : undefined}
                    className="whitespace-nowrap py-4 font-ui text-sm font-semibold text-white transition-colors hover:text-blue-200 sm:py-5"
                  >
                    {service.title}
                  </Link>
                  <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-white/55" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </nav>
    </>
  );
}
