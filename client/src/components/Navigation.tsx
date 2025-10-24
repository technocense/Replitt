import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'backdrop-blur-lg bg-background/90 shadow-sm border-b border-border'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 h-20">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('hero')}
            className="text-2xl font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent hover-elevate active-elevate-2 transition-all"
            data-testid="link-logo"
          >
            GlobalVisa
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex flex-wrap items-center gap-8">
            <button
              onClick={() => scrollToSection('services')}
              className="text-foreground/80 hover:text-foreground transition-colors font-medium"
              data-testid="link-services"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('clients')}
              className="text-foreground/80 hover:text-foreground transition-colors font-medium"
              data-testid="link-clients"
            >
              For Clients
            </button>
            <button
              onClick={() => scrollToSection('portfolio')}
              className="text-foreground/80 hover:text-foreground transition-colors font-medium"
              data-testid="link-portfolio"
            >
              Portfolio
            </button>
            <button
              onClick={() => scrollToSection('testimonials')}
              className="text-foreground/80 hover:text-foreground transition-colors font-medium"
              data-testid="link-testimonials"
            >
              Testimonials
            </button>
            <Button
              onClick={() => scrollToSection('contact')}
              variant="default"
              data-testid="button-consultation"
            >
              Get Consultation
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 hover-elevate active-elevate-2 rounded-md"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden backdrop-blur-lg bg-background/95 border-t border-border">
          <div className="px-6 py-4 space-y-4">
            <button
              onClick={() => scrollToSection('services')}
              className="block w-full text-left text-foreground/80 hover:text-foreground transition-colors font-medium py-2"
              data-testid="link-services-mobile"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('clients')}
              className="block w-full text-left text-foreground/80 hover:text-foreground transition-colors font-medium py-2"
              data-testid="link-clients-mobile"
            >
              For Clients
            </button>
            <button
              onClick={() => scrollToSection('portfolio')}
              className="block w-full text-left text-foreground/80 hover:text-foreground transition-colors font-medium py-2"
              data-testid="link-portfolio-mobile"
            >
              Portfolio
            </button>
            <button
              onClick={() => scrollToSection('testimonials')}
              className="block w-full text-left text-foreground/80 hover:text-foreground transition-colors font-medium py-2"
              data-testid="link-testimonials-mobile"
            >
              Testimonials
            </button>
            <Button
              onClick={() => scrollToSection('contact')}
              className="w-full"
              data-testid="button-consultation-mobile"
            >
              Get Consultation
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
