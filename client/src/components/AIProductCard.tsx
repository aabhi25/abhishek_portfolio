import { LucideIcon, ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface AIProductCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  accentColor: 'primary' | 'accent';
  index: number;
}

export default function AIProductCard({
  icon: Icon,
  title,
  description,
  features,
  accentColor,
  index,
}: AIProductCardProps) {
  const colorClasses = {
    primary: {
      iconBg: 'bg-primary/10 border-primary/30',
      iconText: 'text-primary',
      glow: 'rgba(0, 217, 255, 0.2)',
      border: 'group-hover:border-primary/40',
    },
    accent: {
      iconBg: 'bg-accent/10 border-accent/30',
      iconText: 'text-accent',
      glow: 'rgba(139, 92, 246, 0.2)',
      border: 'group-hover:border-accent/40',
    },
  };

  const colors = colorClasses[accentColor];

  return (
    <Card
      className={`group relative p-8 bg-card/40 backdrop-blur-sm border-border/50 transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] ${colors.border}`}
      data-testid={`card-product-${index}`}
    >
      <div
        className="absolute inset-0 rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
        style={{ boxShadow: `0 0 40px ${colors.glow}` }}
      />
      
      <div className="relative z-10">
        <div className={`w-14 h-14 rounded-md ${colors.iconBg} border flex items-center justify-center mb-6`}>
          <Icon className={`w-7 h-7 ${colors.iconText}`} />
        </div>

        <h3 className="text-2xl font-bold mb-3" data-testid={`text-product-title-${index}`}>
          {title}
        </h3>
        
        <p className="text-muted-foreground mb-6 leading-relaxed" data-testid={`text-product-desc-${index}`}>
          {description}
        </p>

        <ul className="space-y-2 mb-6">
          {features.map((feature, i) => (
            <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className={`w-1.5 h-1.5 rounded-full ${accentColor === 'primary' ? 'bg-primary' : 'bg-accent'}`} />
              {feature}
            </li>
          ))}
        </ul>

        <Button
          variant="ghost"
          className={`group/btn ${accentColor === 'primary' ? 'text-primary hover:text-primary' : 'text-accent hover:text-accent'}`}
          data-testid={`button-product-learn-${index}`}
        >
          Learn More
          <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
        </Button>
      </div>
    </Card>
  );
}
