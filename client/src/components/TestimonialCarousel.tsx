import { useState, useEffect } from 'react';
import { AnimatedSection } from './AnimatedSection';
import { Card } from '@/components/ui/card';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';

const testimonials = [
  {
    quote: "The team made our company formation process incredibly smooth. Their expertise in international business law saved us months of work and countless headaches.",
    author: "Sarah Chen",
    company: "TechStart Innovation",
    country: "Singapore",
  },
  {
    quote: "Our family visa application was handled with such professionalism and care. We're now happily settled in our new home, and it's all thanks to their dedicated support.",
    author: "Michael Rodriguez",
    company: "Marketing Director",
    country: "Canada",
  },
  {
    quote: "As an investor, I needed a reliable partner for my expansion plans. They delivered exceptional service, helping me establish presence in three countries seamlessly.",
    author: "James Thompson",
    company: "Global Investments Ltd",
    country: "United Kingdom",
  },
  {
    quote: "The startup visa program seemed complex, but their team guided us every step of the way. We launched our business in record time with all legal requirements met.",
    author: "Priya Sharma",
    company: "AI Innovations Inc",
    country: "United States",
  },
];

export function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-gradient-to-br from-primary/5 to-chart-2/5">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <AnimatedSection className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Client Success Stories
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Hear from those who've achieved their dreams with our support
          </p>
        </AnimatedSection>

        <AnimatedSection delay={200}>
          <div className="max-w-4xl mx-auto">
            <Card className="p-8 md:p-12 shadow-2xl relative overflow-hidden">
              {/* Quote Icon */}
              <div className="absolute top-8 right-8 opacity-10">
                <Quote className="w-24 h-24 text-primary" />
              </div>

              {/* Testimonial Content */}
              <div className="relative z-10 space-y-8">
                <p className="text-xl md:text-2xl leading-relaxed text-foreground/90">
                  "{testimonials[currentIndex].quote}"
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-chart-2 flex items-center justify-center">
                    <span className="text-xl font-bold text-white">
                      {testimonials[currentIndex].author.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-lg" data-testid={`testimonial-author-${currentIndex}`}>
                      {testimonials[currentIndex].author}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonials[currentIndex].company}
                    </div>
                    <div className="text-sm text-primary">
                      {testimonials[currentIndex].country}
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex flex-wrap items-center justify-between gap-4 mt-8">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={goToPrevious}
                  data-testid="button-testimonial-previous"
                >
                  <ChevronLeft className="w-5 h-5" />
                </Button>

                {/* Dots */}
                <div className="flex flex-wrap gap-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        index === currentIndex
                          ? 'bg-primary w-8'
                          : 'bg-muted-foreground/30'
                      }`}
                      data-testid={`dot-${index}`}
                    />
                  ))}
                </div>

                <Button
                  variant="outline"
                  size="icon"
                  onClick={goToNext}
                  data-testid="button-testimonial-next"
                >
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </div>
            </Card>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
