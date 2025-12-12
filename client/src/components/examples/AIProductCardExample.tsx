import AIProductCard from '../AIProductCard';
import { Bot } from 'lucide-react';

export default function AIProductCardExample() {
  return (
    <div className="max-w-md">
      <AIProductCard
        icon={Bot}
        title="AI Chroney"
        description="Conversational AI business assistant that automates lead generation and support."
        features={['Automated lead qualification', 'Natural language support', '24/7 automation']}
        accentColor="primary"
        index={0}
      />
    </div>
  );
}
