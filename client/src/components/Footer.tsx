import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Facebook, Twitter, Linkedin, Instagram, Mail } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export function Footer() {
  const [email, setEmail] = useState('');
  const { toast } = useToast();

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast({
        title: 'Subscribed!',
        description: 'Thank you for subscribing to our newsletter.',
      });
      setEmail('');
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-card border-t border-card-border">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
              GlobalVisa
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your trusted partner for global immigration and company formation services. Helping businesses and individuals achieve their international dreams since 2009.
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="p-2 rounded-lg bg-primary/10 hover-elevate active-elevate-2 transition-all" data-testid="link-facebook">
                <Facebook className="w-5 h-5 text-primary" />
              </button>
              <button className="p-2 rounded-lg bg-primary/10 hover-elevate active-elevate-2 transition-all" data-testid="link-twitter">
                <Twitter className="w-5 h-5 text-primary" />
              </button>
              <button className="p-2 rounded-lg bg-primary/10 hover-elevate active-elevate-2 transition-all" data-testid="link-linkedin">
                <Linkedin className="w-5 h-5 text-primary" />
              </button>
              <button className="p-2 rounded-lg bg-primary/10 hover-elevate active-elevate-2 transition-all" data-testid="link-instagram">
                <Instagram className="w-5 h-5 text-primary" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  data-testid="footer-link-services"
                >
                  Our Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('portfolio')}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  data-testid="footer-link-portfolio"
                >
                  Service Portfolio
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('testimonials')}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  data-testid="footer-link-testimonials"
                >
                  Testimonials
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  data-testid="footer-link-contact"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Services</h4>
            <ul className="space-y-2">
              <li className="text-sm text-muted-foreground">Company Formation</li>
              <li className="text-sm text-muted-foreground">Work Visas</li>
              <li className="text-sm text-muted-foreground">Investor Immigration</li>
              <li className="text-sm text-muted-foreground">Family Visas</li>
              <li className="text-sm text-muted-foreground">Student Visas</li>
              <li className="text-sm text-muted-foreground">Permanent Residency</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Stay Updated</h4>
            <p className="text-sm text-muted-foreground">
              Subscribe to our newsletter for the latest immigration news and insights.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <div className="flex flex-wrap gap-2">
                <Input
                  type="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1"
                  data-testid="input-newsletter"
                />
                <Button type="submit" size="icon" data-testid="button-newsletter">
                  <Mail className="w-4 h-4" />
                </Button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <div>© 2024 GlobalVisa. All rights reserved.</div>
            <div className="flex flex-wrap gap-6">
              <button className="hover:text-primary transition-colors">Privacy Policy</button>
              <button className="hover:text-primary transition-colors">Terms of Service</button>
              <button className="hover:text-primary transition-colors">Cookie Policy</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
