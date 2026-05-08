import { useTranslation } from 'react-i18next';
import HeroSection from '../components/home/HeroSection';
import ServicesSection from '../components/home/ServicesSection';
import ProcessSection from '../components/home/ProcessSection';
import PricingSection from '../components/home/PricingSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import CTASection from '../components/home/CTASection';
import { GradientLine } from '../components/shared/Animations';

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      <HeroSection />
      <GradientLine />
      <ServicesSection />
      <GradientLine />
      <ProcessSection />
      <GradientLine />
      <PricingSection />
      <GradientLine />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
}
