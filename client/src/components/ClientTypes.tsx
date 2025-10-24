import { useState } from 'react';
import { AnimatedSection } from './AnimatedSection';
import { Card } from '@/components/ui/card';
import { Briefcase, Rocket, TrendingUp, Home } from 'lucide-react';

const clientTypes = [
  {
    id: 'entrepreneurs',
    label: 'Entrepreneurs',
    icon: Briefcase,
    services: [
      { name: 'Business Visa', description: 'Fast-track visa for business owners' },
      { name: 'Company Registration', description: 'Quick business setup services' },
      { name: 'Tax Optimization', description: 'Strategic tax planning' },
      { name: 'Banking Setup', description: 'International business accounts' },
    ],
  },
  {
    id: 'startups',
    label: 'Startups',
    icon: Rocket,
    services: [
      { name: 'Startup Visa', description: 'Specialized visa programs' },
      { name: 'Incorporation Services', description: 'Delaware C-Corp and more' },
      { name: 'Legal Framework', description: 'Compliance and contracts' },
      { name: 'Funding Support', description: 'Investor connection services' },
    ],
  },
  {
    id: 'investors',
    label: 'Investors',
    icon: TrendingUp,
    services: [
      { name: 'Investor Visa', description: 'Residency through investment' },
      { name: 'Asset Protection', description: 'Offshore structures' },
      { name: 'Citizenship Programs', description: 'Golden visa options' },
      { name: 'Portfolio Management', description: 'International diversification' },
    ],
  },
  {
    id: 'families',
    label: 'Families',
    icon: Home,
    services: [
      { name: 'Family Immigration', description: 'Spouse and dependent visas' },
      { name: 'Education Visas', description: 'Student visa support' },
      { name: 'Relocation Services', description: 'Complete move assistance' },
      { name: 'Healthcare Access', description: 'International health coverage' },
    ],
  },
];

export function ClientTypes() {
  const [activeTab, setActiveTab] = useState(clientTypes[0].id);

  const activeClientType = clientTypes.find((type) => type.id === activeTab)!;

  return (
    <section id="clients" className="py-24 md:py-32 bg-accent/20">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <AnimatedSection className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Personalized Solutions for Every Client
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Tailored services based on your unique needs and goals
          </p>
        </AnimatedSection>

        <AnimatedSection delay={200}>
          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {clientTypes.map((type) => {
              const Icon = type.icon;
              const isActive = activeTab === type.id;
              return (
                <button
                  key={type.id}
                  onClick={() => setActiveTab(type.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                    isActive
                      ? 'bg-primary text-primary-foreground shadow-lg'
                      : 'bg-background hover-elevate active-elevate-2'
                  }`}
                  data-testid={`tab-${type.id}`}
                >
                  <Icon className="w-5 h-5" />
                  {type.label}
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {activeClientType.services.map((service, index) => (
              <Card
                key={service.name}
                className="p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover-elevate"
                style={{ animationDelay: `${index * 50}ms` }}
                data-testid={`card-service-${activeTab}-${index}`}
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <div className="w-6 h-6 rounded-full bg-primary" />
                  </div>
                  <h3 className="text-lg font-semibold">{service.name}</h3>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
