import { AnimatedSection } from './AnimatedSection';

// Simulated partner logos (using text for demo)
const partners = [
  'TechCorp Global',
  'Innovation Partners',
  'Enterprise Solutions',
  'Global Ventures',
  'StartUp Accelerator',
  'Business Network',
  'Investment Group',
  'Legal Associates',
];

export function PartnerCarousel() {
  return (
    <section className="py-24 md:py-32 bg-accent/10">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <AnimatedSection className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Trusted by Leading Organizations
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Join thousands of businesses and individuals who trust us
          </p>
        </AnimatedSection>

        <AnimatedSection delay={200}>
          <div className="relative overflow-hidden flex flex-wrap">
            <div className="flex gap-12 animate-scroll flex-nowrap">
              {[...partners, ...partners].map((partner, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 flex items-center justify-center min-w-[200px] h-24 px-8 bg-background rounded-lg border border-border hover:shadow-lg transition-all duration-300 group hover-elevate"
                  data-testid={`partner-${index}`}
                >
                  <span className="text-lg font-semibold text-muted-foreground group-hover:text-foreground transition-colors">
                    {partner}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>

      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
