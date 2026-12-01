import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck, Code2, Globe2, Megaphone, MessageCircle, Share2 } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { site } from "@/data/site";
import { realValue } from "@/lib/utils";
import { FeaturedCaseStudies } from "@/components/work/FeaturedCaseStudies";

export const metadata: Metadata = {
  title: "Our Services | Web Development, SaaS, Digital Marketing & Social Media | Nuvin Solutions",
  description:
    "Web development, SaaS development, digital marketing and social media management from one agency. Explore Nuvin Solutions’ services and grow your business.",
};

const services = [
  {
    slug: "web-development",
    icon: Globe2,
    title: "Web Development",
    description: "Fast, SEO-ready websites that convert visitors into clients.",
    points: ["Business & corporate websites", "E-commerce stores", "Landing pages & redesigns"],
  },
  {
    slug: "saas-development",
    icon: Code2,
    title: "SaaS Development",
    description: "Scalable software products, from idea to launch.",
    points: ["MVP development", "Dashboards & admin panels", "Authentication, payments & APIs"],
  },
  {
    slug: "digital-marketing",
    icon: Megaphone,
    title: "Digital Marketing",
    description: "Data-driven campaigns that bring qualified leads.",
    points: ["SEO & content marketing", "Google & Meta ads", "Email marketing & analytics"],
  },
  {
    slug: "social-media-management",
    icon: Share2,
    title: "Social Media Management",
    description: "Consistent, on-brand presence across your platforms.",
    points: ["Content planning & post design", "Scheduling & community management", "Monthly performance reports"],
  },
];

const reasons = [
  { title: "One team across the journey", text: "Bring website, SaaS and marketing work together under one team and shared priorities." },
  { title: "Scope agreed before work starts", text: "Set clear deliverables, responsibilities and a realistic timeline before production begins." },
  { title: "Search considered from day one", text: "Website structure and on-page SEO foundations are considered during development." },
  { title: "A clear next step after launch", text: "Plan support and improvements around how your website or product evolves." },
];

const bundles = [
  {
    title: "Website + SEO",
    combination: ["Website", "SEO setup"],
    benefit: "Customers can see what you offer, while search engines get clear pages to understand.",
  },
  {
    title: "Website + Marketing + Social",
    combination: ["Website", "Digital Marketing", "Social Media"],
    benefit: "Your website, ads and social posts share one message and guide people to the same next step.",
  },
  {
    title: "SaaS Product + Launch Marketing",
    combination: ["SaaS development", "Marketing launch"],
    benefit: "Build the core product and explain it to potential customers with a clear launch plan.",
  },
];

export default function ServicesPage() {
  const whatsappPhone = realValue(site.phone)?.replace(/\D/g, "");

  return (
    <>
      <section aria-labelledby="services-hero-title" className="hero-tint relative overflow-hidden">
        <Container className="py-16 md:py-20 lg:py-24">
          <Reveal immediate className="max-w-5xl">
            <p className="text-label mb-6 flex w-fit max-w-full items-center gap-3 rounded-full border border-sky/35 bg-ice px-4 py-2 text-navy shadow-sm md:text-[0.7rem]">
              <span aria-hidden className="size-2 shrink-0 rounded-full bg-royal ring-4 ring-royal/10" />
              SERVICES THAT WORK TOGETHER
            </p>
            <h1 id="services-hero-title" className="hero-title max-w-[20ch]">
              Digital Services That Help Your Business <span className="text-gradient-blue">Grow</span>
            </h1>
            <p className="text-lg mt-6 max-w-[62ch] text-slate">
              From building your website to marketing it, Nuvin Solutions handles everything you need to launch, scale and stay visible online.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact" variant="primary">Get a Free Quote</Button>
              <Button href="/work" variant="secondary" arrow={false}>See Our Work</Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="services-grid-title" className="bg-white py-16 md:py-20 lg:py-24">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="mb-5 font-ui text-xs font-semibold tracking-[0.16em] text-royal md:text-sm">WHAT WE OFFER</p>
            <h2 id="services-grid-title" className="text-h2">The right expertise for your next step</h2>
          </Reveal>

          <div className="mt-9 grid gap-5 md:mt-12 md:grid-cols-2 md:gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.slug} delay={index * 0.06} className="h-full">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-[#C9D9F5] bg-[linear-gradient(145deg,#FFFFFF_0%,#F7FAFF_52%,#EEF5FF_100%)] p-6 shadow-[0_12px_36px_-30px_rgba(11,31,58,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-royal hover:shadow-[0_22px_50px_-32px_rgba(31,79,216,0.32)] focus-within:border-royal sm:p-8">
                    <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-royal via-sky to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                    <div className="flex items-center justify-between">
                      <span className="grid size-13 place-items-center rounded-2xl bg-[#EAF2FF] text-royal transition-colors duration-300 group-hover:bg-royal group-hover:text-white">
                        <Icon aria-hidden className="size-6" strokeWidth={1.8} />
                      </span>
                      <span className="font-ui text-xs font-semibold tracking-[0.14em] text-[#9AAAC1]">0{index + 1} / 04</span>
                    </div>
                    <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-navy sm:text-[1.75rem]">{service.title}</h3>
                    <p className="mt-2 max-w-[48ch] text-[0.9375rem] leading-relaxed text-slate">{service.description}</p>
                    <ul aria-label={`${service.title} includes`} className="mt-6 border-y border-[#E8EEF7] py-2">
                      {service.points.map((point) => (
                        <li key={point} className="flex items-start gap-3 py-2 text-sm leading-6 text-slate">
                          <BadgeCheck aria-hidden className="mt-1 size-4 shrink-0 text-royal" strokeWidth={1.8} />
                          {point}
                        </li>
                      ))}
                    </ul>
                    <Link href={`/services/${service.slug}`} className="group/link mt-auto flex min-h-12 items-center justify-between gap-4 rounded-xl bg-royal px-4 py-3 font-semibold text-white shadow-[0_8px_20px_-12px_rgba(31,79,216,0.7)] transition-all duration-200 hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal">
                      <span>Explore {service.title}</span>
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/15 transition-transform duration-200 group-hover/link:translate-x-1">
                        <ArrowRight aria-hidden className="size-4" />
                      </span>
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section aria-labelledby="why-title" className="relative isolate overflow-hidden bg-navy py-16 text-white md:py-20 lg:py-24">
        <div aria-hidden className="pointer-events-none absolute -right-40 -top-48 -z-10 size-[34rem] rounded-full bg-royal/20 blur-3xl" />
        <Container className="relative grid gap-9 lg:grid-cols-12 lg:items-start lg:gap-14">
          <Reveal className="lg:col-span-4">
            <p className="mb-5 font-ui text-xs font-semibold tracking-[0.16em] text-royal md:text-sm">WHY NUVIN</p>
            <h2 id="why-title" className="text-h2 max-w-[14ch] text-white">Why Businesses Choose Nuvin Solutions</h2>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {reasons.map((reason, index) => (
              <Reveal key={reason.title} delay={index * 0.06} className="h-full">
                <article className="h-full rounded-2xl border border-[#E0E6EF] bg-white p-5 sm:p-6">
                  <p className="font-ui text-xs font-semibold tracking-[0.12em] text-royal">0{index + 1}</p>
                  <h3 className="mt-3 font-display text-lg font-semibold tracking-tight text-navy">{reason.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate">{reason.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="bundles-title" className="bg-white py-16 md:py-20 lg:py-24">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="mb-5 font-ui text-xs font-semibold tracking-[0.16em] text-royal md:text-sm">SERVICES, CONNECTED</p>
            <h2 id="bundles-title" className="text-h2">Simple service bundles for your next goal</h2>
            <p className="text-lg mt-5 max-w-[58ch]">Choose a practical combination and see, in simple terms, how it can help your business.</p>
          </Reveal>
          <div className="mt-9 grid gap-4 md:mt-12 md:grid-cols-3 md:gap-5">
            {bundles.map((bundle, index) => (
              <Reveal key={bundle.title} delay={index * 0.07} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-[#C9D9F5] bg-[linear-gradient(145deg,#FFFFFF_0%,#F7FAFF_55%,#EEF5FF_100%)] p-6 shadow-[0_12px_36px_-30px_rgba(11,31,58,0.35)] sm:p-7">
                  <p className="font-ui text-[0.6875rem] font-semibold tracking-[0.15em] text-royal">BUNDLE 0{index + 1}</p>
                  <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-navy sm:text-2xl">{bundle.title}</h3>
                  <div className="mt-5">
                    <p className="font-ui text-[0.65rem] font-semibold tracking-[0.13em] text-royal">HOW THIS HELPS YOU</p>
                    <p className="mt-2 text-sm leading-6 text-slate">{bundle.benefit}</p>
                  </div>
                  <ul aria-label={`${bundle.title} includes`} className="mt-5 flex flex-wrap gap-2">
                    {bundle.combination.map((item) => (
                      <li key={item} className="rounded-full border border-[#D6E3F8] bg-[#F2F7FF] px-3 py-1.5 text-xs font-medium text-[#1747A8]">{item}</li>
                    ))}
                  </ul>
                  {whatsappPhone && (
                    <a
                      href={`https://wa.me/${whatsappPhone}?text=${encodeURIComponent(`Hi Nuvin Solutions, I'm interested in the ${bundle.title} bundle. Can you tell me more?`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Discuss the ${bundle.title} bundle on WhatsApp (opens in a new tab)`}
                      className="group/link mt-auto inline-flex min-h-11 items-center justify-between gap-3 pt-7 text-sm font-semibold text-royal transition-colors hover:text-navy"
                    >
                      <span className="inline-flex items-center gap-2">
                        <MessageCircle aria-hidden className="size-4" />
                        Discuss this bundle on WhatsApp
                      </span>
                      <ArrowUpRight aria-hidden className="size-4 shrink-0 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </a>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <FeaturedCaseStudies />

      <section aria-labelledby="service-cta-title" className="bg-white py-16 md:py-20 lg:py-24">
        <Container>
          <Reveal>
            <div className="relative isolate overflow-hidden rounded-[2rem] bg-[linear-gradient(120deg,#0B1F3A_0%,#123D75_55%,#1F4FD8_100%)] px-6 py-12 text-center text-white sm:px-10 sm:py-16 lg:px-16 lg:py-20">
              <div aria-hidden className="pointer-events-none absolute -right-32 -top-48 -z-10 size-[30rem] rounded-full bg-sky/20 blur-3xl" />
              <div aria-hidden className="pointer-events-none absolute -bottom-64 -left-24 -z-10 size-[24rem] rounded-full bg-royal/35 blur-3xl" />
              <div className="relative mx-auto max-w-4xl">
                <p className="mb-5 font-ui text-[0.6875rem] font-semibold tracking-[0.2em] text-white/85 sm:text-xs">LET’S FIND THE RIGHT NEXT STEP</p>
                <h2 id="service-cta-title" className="font-display text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl md:text-5xl">Not Sure Which Service You Need?</h2>
                <p className="text-lead mx-auto mt-5 max-w-[58ch] text-white/85">Tell us about your business and we’ll recommend the right solution, free of charge.</p>
                <div className="mt-8">
                  <Button href="/contact" variant="secondary" className="border-white bg-white text-royal hover:bg-[#EAF2FF]">Book a Free Consultation</Button>
                </div>
                <p className="mt-5 text-sm text-white/65">A clear first conversation. No need to have every detail figured out.</p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
