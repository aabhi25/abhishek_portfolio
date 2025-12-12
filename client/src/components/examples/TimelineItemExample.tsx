import TimelineItem from '../TimelineItem';
import { Rocket } from 'lucide-react';

export default function TimelineItemExample() {
  return (
    <div className="max-w-2xl mx-auto">
      <TimelineItem
        icon={Rocket}
        company="AI Chroney"
        role="Founder"
        duration="2024 – Present"
        description="Built AI assistant platform that automates sales, support & ops."
        index={0}
        isLast
      />
    </div>
  );
}
