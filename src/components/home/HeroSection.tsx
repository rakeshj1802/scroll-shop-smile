import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-b from-secondary to-background py-12 px-4">
      <div className="container text-center">
        <h1 className="text-hero-sm md:text-hero text-foreground mb-4 animate-fade-up">
          Trending Products That<br />
          <span className="text-primary">Actually Help</span>
        </h1>
        
        <p className="text-body-lg text-muted-foreground mb-6 animate-fade-up" style={{ animationDelay: '100ms' }}>
          Seen on social • Easy checkout • Delivered to you
        </p>

        <div className="animate-fade-up" style={{ animationDelay: '200ms' }}>
          <Button asChild variant="cta" size="lg">
            <Link to="/collections">
              Shop Trending
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
