import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Target, Lightbulb } from 'lucide-react';

const skills = [
  'Product Strategy',
  'Fintech',
  'AI/ML',
  'Neo-Banking',
  'Regulatory Compliance',
  'UX Design',
  'Agile',
  'Team Leadership',
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 px-6 relative"
      data-testid="section-about"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />
      
      <div className="max-w-4xl mx-auto relative">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-about-heading">
            About <span className="text-primary">Me</span>
          </h2>
        </div>

        <Card className="p-8 bg-card/40 backdrop-blur-sm border-border/50">
          <div className="space-y-6">
            <p className="text-lg text-foreground leading-relaxed" data-testid="text-about-intro">
              I'm a Product Manager with deep expertise in <span className="text-primary font-medium">Fintech</span> and <span className="text-accent font-medium">AI Automation</span>. 
              With a track record of building products from 0-to-1 and scaling them to thousands of users, 
              I specialize in turning complex regulatory and technical challenges into user-friendly solutions.
            </p>

            <p className="text-muted-foreground leading-relaxed" data-testid="text-about-body">
              From pioneering offline payment solutions selected by RBI's Regulatory Sandbox to building 
              AI-powered business assistants, my work sits at the intersection of innovation and impact. 
              I believe in creating products that not only solve problems but transform how businesses operate.
            </p>

            <div className="grid md:grid-cols-3 gap-6 pt-6 border-t border-border/50">
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-md bg-primary/10 border border-primary/30 flex items-center justify-center">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-medium mb-1">Mission-Driven</h4>
                <p className="text-sm text-muted-foreground">Building products that create real impact</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-md bg-accent/10 border border-accent/30 flex items-center justify-center">
                  <Lightbulb className="w-6 h-6 text-accent" />
                </div>
                <h4 className="font-medium mb-1">Innovation-First</h4>
                <p className="text-sm text-muted-foreground">Pushing boundaries with AI & fintech</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-md bg-primary/10 border border-primary/30 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-medium mb-1">User-Centric</h4>
                <p className="text-sm text-muted-foreground">Designing for people, not just metrics</p>
              </div>
            </div>

            <div className="pt-6 border-t border-border/50">
              <h4 className="font-medium mb-4 text-center">Core Skills</h4>
              <div className="flex flex-wrap justify-center gap-2">
                {skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="bg-secondary/50"
                    data-testid={`badge-skill-${skill.toLowerCase().replace(/\//g, '-')}`}
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
