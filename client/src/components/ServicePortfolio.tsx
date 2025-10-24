import { AnimatedSection } from './AnimatedSection';
import { Plane, Briefcase, GraduationCap, Heart, Shield, Home } from 'lucide-react';

const portfolioItems = [
  { icon: Plane, title: 'Work Visas', color: 'bg-blue-500/10 text-blue-600' },
  { icon: Briefcase, title: 'Business Immigration', color: 'bg-purple-500/10 text-purple-600' },
  { icon: GraduationCap, title: 'Student Visas', color: 'bg-green-500/10 text-green-600' },
  { icon: Heart, title: 'Family Visas', color: 'bg-pink-500/10 text-pink-600' },
  { icon: Shield, title: 'Investor Programs', color: 'bg-orange-500/10 text-orange-600' },
  { icon: Home, title: 'Permanent Residency', color: 'bg-teal-500/10 text-teal-600' },
];

export function ServicePortfolio() {
  return (
    <section id="portfolio" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <AnimatedSection className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Our Service Portfolio
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive visa and immigration solutions for every need
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {portfolioItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <AnimatedSection key={item.title} delay={index * 75}>
                <div className="flex flex-col items-center gap-4 p-6 rounded-2xl bg-card border border-card-border hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group hover-elevate" data-testid={`portfolio-${index}`}>
                  <div className={`p-4 rounded-xl ${item.color} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-sm font-semibold text-center leading-tight">
                    {item.title}
                  </h3>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
