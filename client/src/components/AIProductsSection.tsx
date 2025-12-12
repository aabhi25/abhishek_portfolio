import { Bot, Cpu } from 'lucide-react';
import AIProductCard from './AIProductCard';

const products = [
  {
    icon: Bot,
    title: 'AI Chroney',
    description: 'Conversational AI business assistant that automates lead generation, customer support, and operations. Built from the ground up to transform how businesses interact with customers.',
    features: [
      'Automated lead qualification & nurturing',
      'Natural language customer support',
      '24/7 operational automation',
      'Multi-channel integration',
    ],
    accentColor: 'primary' as const,
  },
  {
    icon: Cpu,
    title: 'AI Experiments Lab',
    description: 'Cutting-edge AI tools and experiments in development. Exploring new frontiers in automation, machine learning, and intelligent systems for enterprise applications.',
    features: [
      'Predictive analytics prototypes',
      'Document intelligence systems',
      'Workflow automation tools',
      'Coming soon...',
    ],
    accentColor: 'accent' as const,
  },
];

export default function AIProductsSection() {
  return (
    <section
      id="products"
      className="py-24 px-6 relative"
      data-testid="section-products"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-products-heading">
            AI <span className="text-primary">Products</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Building the future of business automation with conversational AI and intelligent systems
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {products.map((product, index) => (
            <AIProductCard
              key={index}
              icon={product.icon}
              title={product.title}
              description={product.description}
              features={product.features}
              accentColor={product.accentColor}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
