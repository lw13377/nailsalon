import { Hero } from '@/components/Hero';
import { ServicesPreview } from '@/components/ServicesPreview';
import { Gallery } from '@/components/Gallery';
import { Testimonials } from '@/components/Testimonials';
import { CTASection } from '@/components/CTASection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <Gallery />
      <Testimonials />
      <CTASection />
    </>
  );
}
