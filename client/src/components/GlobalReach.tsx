import { AnimatedSection } from './AnimatedSection';
import { Globe, MapPin, Users, Award } from 'lucide-react';

const stats = [
  { icon: MapPin, value: '50+', label: 'Countries Covered', color: 'text-primary' },
  { icon: Users, value: '10,000+', label: 'Clients Served', color: 'text-chart-2' },
  { icon: Award, value: '98%', label: 'Success Rate', color: 'text-chart-3' },
  { icon: Globe, value: '24/7', label: 'Global Support', color: 'text-chart-4' },
];

export function GlobalReach() {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-br from-primary/5 via-background to-chart-2/5 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 border-2 border-primary rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 border-2 border-chart-2 rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        <AnimatedSection className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Our Global Reach
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Connecting businesses and individuals with opportunities worldwide
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <AnimatedSection key={stat.label} delay={index * 100}>
                <div className="text-center space-y-4 p-8 rounded-2xl bg-background/50 backdrop-blur-sm border border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-2 hover-elevate" data-testid={`stat-${index}`}>
                  <div className="inline-flex p-4 rounded-2xl bg-primary/10">
                    <Icon className={`w-8 h-8 ${stat.color}`} />
                  </div>
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm font-medium text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>

        <AnimatedSection delay={400} className="mt-16 text-center">
          <div className="inline-block p-8 rounded-2xl bg-primary/5 border border-primary/20">
            <p className="text-lg md:text-xl text-foreground max-w-4xl">
              Why work with multiple service providers when you can access a <span className="font-semibold text-primary">global network of immigration and business formation experts</span> through one trusted partner?
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
