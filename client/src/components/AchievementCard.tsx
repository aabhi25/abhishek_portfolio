import { LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface AchievementCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
}

export default function AchievementCard({ icon: Icon, title, description, index }: AchievementCardProps) {
  return (
    <Card
      className="group relative p-6 bg-card/40 backdrop-blur-sm border-border/50 transition-all duration-300 hover:-translate-y-2"
      style={{ animationDelay: `${index * 100}ms` }}
      data-testid={`card-achievement-${index}`}
    >
      <div className="absolute inset-0 rounded-md bg-gradient-to-r from-primary/0 via-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="absolute inset-0 rounded-md border border-primary/0 group-hover:border-primary/30 transition-colors" />
      <div className="absolute inset-0 rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
        style={{ boxShadow: '0 0 30px rgba(0, 217, 255, 0.15)' }}
      />
      
      <div className="relative z-10">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-10 h-10 rounded-md bg-primary/10 border border-primary/30 flex items-center justify-center">
            <Icon className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground mb-2 leading-tight" data-testid={`text-achievement-title-${index}`}>
              {title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed" data-testid={`text-achievement-desc-${index}`}>
              {description}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
