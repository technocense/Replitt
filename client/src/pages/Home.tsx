import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { ServicesShowcase } from '@/components/ServicesShowcase';
import { ClientTypes } from '@/components/ClientTypes';
import { GlobalReach } from '@/components/GlobalReach';
import { ServicePortfolio } from '@/components/ServicePortfolio';
import { PartnerCarousel } from '@/components/PartnerCarousel';
import { TestimonialCarousel } from '@/components/TestimonialCarousel';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { ContactForm } from '@/components/ContactForm';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <ServicesShowcase />
      <ClientTypes />
      <GlobalReach />
      <ServicePortfolio />
      <WhyChooseUs />
      <PartnerCarousel />
      <TestimonialCarousel />
      <ContactForm />
      <Footer />
    </div>
  );
}
