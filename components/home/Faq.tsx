import { Plus } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/layout/Container";

const questions = [
  {
    question: "What web development services does Nuvin Solutions offer?",
    answer: "Nuvin Solutions builds business and custom websites, e-commerce stores, landing pages, and website redesigns tailored to your goals and audience.",
  },
  {
    question: "Does Nuvin Solutions build SaaS products and custom web applications?",
    answer: "Yes. SaaS development services include custom web applications, admin dashboards, subscription platforms, and API integrations.",
  },
  {
    question: "What SEO and digital marketing services does Nuvin Solutions offer?",
    answer: "Our digital marketing services include search engine optimization (SEO), Google Ads, Meta Ads, paid campaign management, and social media support.",
  },
  {
    question: "How much does website development cost in Lahore?",
    answer: "Website development cost depends on the number of pages, design, content, e-commerce features, and integrations. We review your requirements and provide a tailored quote before work begins.",
  },
  {
    question: "How long does website development take?",
    answer: "The timeline depends on the website’s scope, features, content, and review process. Once we understand your requirements, we share a realistic project timeline.",
  },
];

export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="bg-[#EDF4FF] py-16 md:py-20 lg:py-24">
      <Container>
        <Reveal className="max-w-4xl">
          <p className="mb-5 font-ui text-xs font-semibold tracking-[0.16em] text-royal md:text-sm">
            ANSWERS TO YOUR QUESTIONS
          </p>
          <h2 id="faq-title" className="home-section-heading text-h2 max-w-[22ch]">
            Good questions.<br /><span className="text-gradient-blue">Clear answers.</span>
          </h2>
          <p className="text-lg mt-5 max-w-[60ch] text-slate">
            Learn about our web development, SaaS, SEO, website costs in Lahore, and project timelines.
          </p>
        </Reveal>

        <ul className="mt-8 grid items-start gap-3 md:mt-10 md:grid-cols-2 md:gap-4">
          {questions.map((item, index) => (
            <Reveal as="li" key={item.question} delay={index * 0.04}>
              <details className="group rounded-2xl border border-[#D9DEE7] bg-white px-5 py-4 sm:px-7 sm:py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-display text-base font-semibold leading-snug text-navy marker:hidden sm:text-lg [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <Plus aria-hidden className="size-5 shrink-0 text-royal transition-transform duration-200 group-open:rotate-45" />
                </summary>
                <p className="mt-4 max-w-[60ch] pr-7 text-sm leading-relaxed text-slate sm:text-[0.9375rem]">
                  {item.answer}
                </p>
              </details>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
