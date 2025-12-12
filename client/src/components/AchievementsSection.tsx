import { Shield, Smartphone, Bot, GraduationCap, Award, Users } from 'lucide-react';
import AchievementCard from './AchievementCard';

const achievements = [
  {
    icon: Shield,
    title: 'RBI Regulatory Sandbox Selection',
    description: 'Led development of PaySe, an offline payments product selected by RBI among the top 6 innovations for the Regulatory Sandbox.',
  },
  {
    icon: Smartphone,
    title: 'D2C Neo-Banking App Success',
    description: 'Built & scaled a D2C neo-banking app to 15,000+ downloads; drove 150+ loan cross-sells with innovative credit features.',
  },
  {
    icon: Bot,
    title: 'AI Chroney Launch',
    description: 'Onboarded 30+ pilot clients for AI Chroney and built the entire conversational AI product from scratch.',
  },
  {
    icon: GraduationCap,
    title: 'RBI Ombudsman Training',
    description: 'Conducted nationwide training on PPI grievance redressal for RBI Ombudsman (2020), impacting regulatory compliance.',
  },
  {
    icon: Award,
    title: 'Nucleus Software Spot Award',
    description: 'Received prestigious Spot Award at Nucleus Software for boosting digital visibility and driving innovation.',
  },
  {
    icon: Users,
    title: 'Founded Socioteria',
    description: 'Founded Socioteria, a social enterprise incubated by Amity University; successfully led a team of 30 interns.',
  },
];

export default function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="py-24 px-6 relative"
      data-testid="section-achievements"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-achievements-heading">
            Major <span className="text-primary">Achievements</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Key milestones and accomplishments across fintech, AI automation, and product leadership
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {achievements.map((achievement, index) => (
            <AchievementCard
              key={index}
              icon={achievement.icon}
              title={achievement.title}
              description={achievement.description}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
