import { Footer } from "@/components/home/Footer";
import { Header } from "@/components/home/Header";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Reveal } from "@/components/home/Reveal";
import { Showcase } from "@/components/home/Showcase";
import { TryIt } from "@/components/home/TryIt";

// Next.js builds this page ahead of time. Build it again once a day, so the
// year in the footer changes without a new deploy.
export const revalidate = 86400; // seconds

// The homepage, top to bottom. Each part is its own file in components/home.
export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Showcase />
      <HowItWorks />
      <TryIt />
      <Footer />
      <Reveal />
    </>
  );
}
