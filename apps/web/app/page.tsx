import { Faq } from "@/components/home/Faq";
import { Footer } from "@/components/home/Footer";
import { Header } from "@/components/home/Header";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Reveal } from "@/components/home/Reveal";
import { Showcase } from "@/components/home/Showcase";
import { Wall } from "@/components/home/Testimonials";
import { TryIt } from "@/components/home/TryIt";
import { about, questions, siteUrl } from "@/lib/site";
import { github } from "@/components/home/shared";

// Next.js builds this page ahead of time. Build it again once a day, so the
// year in the footer changes without a new deploy.
export const revalidate = 86400; // seconds

export const metadata = { alternates: { canonical: "/" } };

// The same facts in the form search engines and AI answers read.
const facts = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "shipshot",
    description: about,
    url: siteUrl,
    image: `${siteUrl}/logo.png`,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Windows, macOS, Linux",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    author: { "@type": "Person", name: "Siddharth Reddy" },
    sameAs: [github, "https://www.npmjs.com/package/shipshot"],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map(([name, text]) => ({
      "@type": "Question",
      name,
      acceptedAnswer: { "@type": "Answer", text },
    })),
  },
];

// The homepage, top to bottom. Each part is its own file in components/home.
export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(facts) }} />
      <Header />
      <Hero />
      <Showcase />
      <HowItWorks />
      <Wall />
      <TryIt />
      <Faq />
      <Footer />
      <Reveal />
    </>
  );
}
