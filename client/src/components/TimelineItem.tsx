import { LucideIcon } from 'lucide-react';

interface TimelineItemProps {
  icon: LucideIcon;
  company: string;
  role: string;
  duration: string;
  description: string;
  index: number;
  isLast?: boolean;
}

export default function TimelineItem({
  icon: Icon,
  company,
  role,
  duration,
  description,
  index,
  isLast = false,
}: TimelineItemProps) {
  const isEven = index % 2 === 0;

  return (
    <div
      className={`relative flex flex-col md:flex-row items-center gap-6 md:gap-8 ${
        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
      data-testid={`timeline-item-${index}`}
    >
      <div className={`flex-1 ${isEven ? 'md:text-right' : 'md:text-left'}`}>
        <div
          className={`group p-6 bg-card/40 backdrop-blur-sm border border-border/50 rounded-md transition-all duration-300 hover:-translate-y-1 ${
            isEven ? 'md:mr-8' : 'md:ml-8'
          }`}
          style={{ animationDelay: `${index * 150}ms` }}
        >
          <div className="absolute inset-0 rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
            style={{ boxShadow: '0 0 25px rgba(139, 92, 246, 0.1)' }}
          />
          
          <div className="flex items-center gap-3 mb-3 flex-wrap">
            <span className="text-xs text-accent font-medium bg-accent/10 px-2 py-1 rounded-md">
              {duration}
            </span>
          </div>
          
          <h3 className="font-semibold text-lg text-foreground mb-1" data-testid={`text-timeline-role-${index}`}>
            {role}
          </h3>
          <p className="text-primary text-sm mb-3" data-testid={`text-timeline-company-${index}`}>
            {company}
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed" data-testid={`text-timeline-desc-${index}`}>
            {description}
          </p>
        </div>
      </div>

      <div className="relative z-10 flex-shrink-0">
        <div className="w-12 h-12 rounded-full bg-card border-2 border-accent flex items-center justify-center">
          <Icon className="w-5 h-5 text-accent" />
        </div>
        {!isLast && (
          <div className="absolute top-12 left-1/2 -translate-x-1/2 w-0.5 h-16 md:h-24 bg-gradient-to-b from-accent/50 to-transparent" />
        )}
      </div>

      <div className="flex-1 hidden md:block" />
    </div>
  );
}
