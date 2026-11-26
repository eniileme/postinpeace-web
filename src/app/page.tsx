import { FaqSection } from "@/components/home/faq-section";
import { FeaturesSection } from "@/components/home/features-section";
import { FinalCtaSection } from "@/components/home/final-cta-section";
import { Hero } from "@/components/home/hero";
import { HowItWorksSection } from "@/components/home/how-it-works-section";
import { ProblemSection } from "@/components/home/problem-section";
import { ProductPreview } from "@/components/home/product-preview";
import { UseCasesSection } from "@/components/home/use-cases-section";
import { JsonLd } from "@/components/seo/json-ld";
import { faqs } from "@/content/features";
import { faqJsonLd } from "@/lib/seo";

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <Hero />
      <ProductPreview />
      <ProblemSection />
      <FeaturesSection />
      <HowItWorksSection />
      <UseCasesSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
