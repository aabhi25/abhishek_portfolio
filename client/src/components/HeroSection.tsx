import { Button } from '@/components/ui/button';
import { ChevronDown, Sparkles, Briefcase } from 'lucide-react';

export default function HeroSection() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center relative px-6 py-20"
      data-testid="section-hero"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />
      
      <div className="text-center z-10 animate-fade-in-up">
        <h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
          data-testid="text-hero-name"
        >
          <span className="bg-gradient-to-r from-white via-white to-primary bg-clip-text text-transparent">
            Abhishek Sharma
          </span>
        </h1>
        
        <p
          className="text-lg md:text-xl lg:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto"
          data-testid="text-hero-subtitle"
        >
          Product Manager
          <span className="mx-3 text-primary">•</span>
          Fintech & AI Automation Specialist
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            className="group relative bg-primary/10 border border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            onClick={() => scrollToSection('#achievements')}
            data-testid="button-view-work"
          >
            <Briefcase className="w-4 h-4 mr-2" />
            View My Work
            <span className="absolute inset-0 rounded-md bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
          </Button>
          
          <Button
            size="lg"
            variant="outline"
            className="group relative border-accent/50 text-accent hover:bg-accent hover:text-accent-foreground transition-all duration-300"
            onClick={() => scrollToSection('#products')}
            data-testid="button-explore-ai"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            Explore AI Products
            <span className="absolute inset-0 rounded-md bg-accent/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
          </Button>
        </div>
      </div>

      <button
        onClick={() => scrollToSection('#achievements')}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 text-muted-foreground animate-bounce-slow"
        data-testid="button-scroll-down"
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </section>
  );
}
