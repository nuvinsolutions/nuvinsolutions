import { Capabilities } from "@/components/home/Capabilities";
import { FinalCta } from "@/components/home/FinalCta";
import { Faq } from "@/components/home/Faq";
import { GrowthFinder } from "@/components/home/GrowthFinder";
import { Hero } from "@/components/home/Hero";
import { Process } from "@/components/home/Process";
import { SelectedWork } from "@/components/home/SelectedWork";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Capabilities />
      <SelectedWork />
      <Process />
      <GrowthFinder />
      <Faq />
      <FinalCta />
    </>
  );
}


