import { Rocket, Building2, LineChart, Megaphone } from 'lucide-react';
import TimelineItem from './TimelineItem';

const experiences = [
  {
    icon: Rocket,
    company: 'AI Chroney',
    role: 'Founder',
    duration: '2024 – Present',
    description: 'Built AI assistant platform that automates sales, support & ops; onboarded 30+ pilot clients with conversational AI technology.',
  },
  {
    icon: Building2,
    company: 'Manipal Business Solutions',
    role: 'Product Manager',
    duration: '2022 – 2024',
    description: 'Built & launched D2C neo-banking app; scaled to 15k users; built credit score feature; boosted engagement by 30%.',
  },
  {
    icon: LineChart,
    company: 'Nucleus Software',
    role: 'Senior Product Analyst',
    duration: '2018 – 2022',
    description: 'Built rural SHG app, KYC/AML system, regulatory compliance under PPI license. Received Spot Award for innovation.',
  },
  {
    icon: Megaphone,
    company: 'LG Electronics',
    role: 'Digital Marketing Intern',
    duration: '2017',
    description: 'SEO optimization & UI enhancements for e-commerce platform, driving improved user engagement and visibility.',
  },
];

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-24 px-6 relative"
      data-testid="section-experience"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent pointer-events-none" />
      
      <div className="max-w-4xl mx-auto relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-experience-heading">
            Work <span className="text-accent">Experience</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A journey through fintech innovation, product leadership, and AI-driven solutions
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent/30 via-accent/20 to-transparent hidden md:block" />
          
          <div className="space-y-12 md:space-y-0">
            {experiences.map((exp, index) => (
              <TimelineItem
                key={index}
                icon={exp.icon}
                company={exp.company}
                role={exp.role}
                duration={exp.duration}
                description={exp.description}
                index={index}
                isLast={index === experiences.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
