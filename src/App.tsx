import { Header } from './components/layout/Header';
import { Hero } from './components/hero/Hero';
import { SocialProof } from './components/sections/SocialProof';
import { FeatureShowcase } from './components/features/FeatureShowcase';
import { WorkflowSection } from './components/workflow/WorkflowSection';
import { IntegrationsSection } from './components/integrations/IntegrationsSection';
import { AnalyticsSection } from './components/analytics/AnalyticsSection';
import { PricingSection } from './components/pricing/PricingSection';
import { TestimonialsSection } from './components/testimonials/TestimonialsSection';
import { FaqSection } from './components/faq/FaqSection';
import { FinalCta } from './components/cta/FinalCta';
import { Footer } from './components/layout/Footer';
import { LeadModal } from './components/common/LeadModal';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0d1a21] text-[#F1F6F4] flex flex-col antialiased overflow-x-hidden">
      <LeadModal />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 bg-[#FFC801] text-[#172B36] font-bold px-4 py-2.5 rounded-xl shadow-lg"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        <Hero />
        <SocialProof />
        <FeatureShowcase />
        <WorkflowSection />
        <IntegrationsSection />
        <AnalyticsSection />
        <PricingSection />
        <TestimonialsSection />
        <FaqSection />
        <FinalCta />
      </main>

      <Footer />
    </div>
  );
}
