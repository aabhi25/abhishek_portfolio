import AchievementCard from '../AchievementCard';
import { Shield } from 'lucide-react';

export default function AchievementCardExample() {
  return (
    <div className="max-w-md">
      <AchievementCard
        icon={Shield}
        title="RBI Regulatory Sandbox Selection"
        description="Led development of PaySe, an offline payments product selected by RBI among the top 6 innovations."
        index={0}
      />
    </div>
  );
}
