import { AnimatedSection } from './AnimatedSection';
import { Card } from '@/components/ui/card';
import { Building2, Users, FileCheck, HeadphonesIcon } from 'lucide-react';

const services = [
  {
    icon: Building2,
    title: 'Company Formation',
    description: 'Comprehensive business setup services across multiple jurisdictions with expert legal guidance.',
    features: ['LLC Formation', 'Corporation Setup', 'Offshore Companies'],
  },
  {
    icon: Users,
    title: 'Immigration Services',
    description: 'Full-service immigration support for individuals and families seeking new opportunities abroad.',
    features: ['Work Visas', 'Family Visas', 'Investor Visas'],
  },
  {
    icon: FileCheck,
    title: 'Legal Compliance',
    description: 'Ensure your business meets all regulatory requirements with our compliance expertise.',
    features: ['Tax Planning', 'Corporate Governance', 'Annual Filings'],
  },
  {
    icon: HeadphonesIcon,
    title: 'Business Support',
    description: 'Ongoing support for your international business operations and immigration needs.',
    features: ['Virtual Office', 'Document Services', '24/7 Support'],
  },
];

export function ServicesShowcase() {
  return (
    <section id="services" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <AnimatedSection className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Our Core Services
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive solutions for company formation and immigration needs
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <AnimatedSection key={service.title} delay={index * 100}>
                <Card className="p-8 h-full hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2 hover-elevate" data-testid={`card-service-${index}`}>
                  <div className="space-y-6">
                    {/* Icon */}
                    <div className="inline-flex p-4 rounded-2xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-semibold">{service.title}</h3>

                    {/* Description */}
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>

                    {/* Features */}
                    <ul className="space-y-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="text-sm text-muted-foreground flex flex-wrap items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
