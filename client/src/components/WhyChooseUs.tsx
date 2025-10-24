import { AnimatedSection } from './AnimatedSection';
import { Card } from '@/components/ui/card';
import { Smile, TrendingUp, Shield } from 'lucide-react';

const benefits = [
  {
    icon: Smile,
    title: 'For Your Success',
    features: [
      'Personalized approach tailored to your goals',
      'Enhanced customer experience at every step',
      'Dedicated support throughout your journey',
      'One-stop solution for all your needs',
    ],
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: TrendingUp,
    title: 'For Your Business',
    features: [
      'Single integration to access global services',
      'Expert team focused on achieving results',
      'Innovative solutions for complex challenges',
      'Strategic guidance for growth',
    ],
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Shield,
    title: 'For Peace of Mind',
    features: [
      'Proven track record of success',
      'Competitive and transparent pricing',
      'Ongoing support and yield management',
      'Reduced complexity and stress',
    ],
    gradient: 'from-green-500 to-emerald-500',
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <AnimatedSection className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Why Choose Us?
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            We deliver value across every aspect of your immigration and business journey
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <AnimatedSection key={benefit.title} delay={index * 150}>
                <Card className="p-8 h-full hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 hover-elevate" data-testid={`benefit-card-${index}`}>
                  <div className="space-y-6">
                    {/* Icon with gradient */}
                    <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${benefit.gradient}`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-semibold">{benefit.title}</h3>

                    {/* Features */}
                    <ul className="space-y-3">
                      {benefit.features.map((feature) => (
                        <li key={feature} className="flex flex-wrap items-start gap-3">
                          <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${benefit.gradient} mt-2 flex-shrink-0`} />
                          <span className="text-sm text-muted-foreground leading-relaxed">
                            {feature}
                          </span>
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
