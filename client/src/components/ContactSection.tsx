import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, Send } from 'lucide-react';
import { SiLinkedin } from 'react-icons/si';
import { useToast } from '@/hooks/use-toast';

export default function ContactSection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      toast({
        title: 'Message sent!',
        description: "Thanks for reaching out. I'll get back to you soon.",
      });
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section
      id="contact"
      className="py-24 px-6 relative"
      data-testid="section-contact"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-contact-heading">
            Get in <span className="text-primary">Touch</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Interested in collaborating or have a project in mind? Let's connect.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <Card className="p-6 bg-card/40 backdrop-blur-sm border-border/50 group transition-all duration-300 hover:-translate-y-1">
              <a
                href="mailto:abhikas2@gmail.com"
                className="flex items-center gap-4"
                data-testid="link-email"
              >
                <div className="w-12 h-12 rounded-md bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:border-primary/50 transition-colors">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium text-foreground">abhikas2@gmail.com</p>
                </div>
              </a>
            </Card>

            <Card className="p-6 bg-card/40 backdrop-blur-sm border-border/50 group transition-all duration-300 hover:-translate-y-1">
              <a
                href="tel:+919810560800"
                className="flex items-center gap-4"
                data-testid="link-phone"
              >
                <div className="w-12 h-12 rounded-md bg-accent/10 border border-accent/30 flex items-center justify-center group-hover:border-accent/50 transition-colors">
                  <Phone className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="font-medium text-foreground">+91-9810560800</p>
                </div>
              </a>
            </Card>

            <Card className="p-6 bg-card/40 backdrop-blur-sm border-border/50 group transition-all duration-300 hover:-translate-y-1">
              <a
                href="https://linkedin.com/in/abhisheksharma"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4"
                data-testid="link-linkedin"
              >
                <div className="w-12 h-12 rounded-md bg-[#0077b5]/10 border border-[#0077b5]/30 flex items-center justify-center group-hover:border-[#0077b5]/50 transition-colors">
                  <SiLinkedin className="w-5 h-5 text-[#0077b5]" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">LinkedIn</p>
                  <p className="font-medium text-foreground">Connect on LinkedIn</p>
                </div>
              </a>
            </Card>
          </div>

          <Card className="p-6 bg-card/40 backdrop-blur-sm border-border/50">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Input
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="bg-background/50 border-border/50 focus:border-primary/50 transition-colors"
                  data-testid="input-name"
                />
              </div>
              <div>
                <Input
                  name="email"
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="bg-background/50 border-border/50 focus:border-primary/50 transition-colors"
                  data-testid="input-email"
                />
              </div>
              <div>
                <Textarea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="bg-background/50 border-border/50 focus:border-primary/50 transition-colors resize-none"
                  data-testid="input-message"
                />
              </div>
              <Button
                type="submit"
                className="w-full"
                disabled={isSubmitting}
                data-testid="button-send-message"
              >
                {isSubmitting ? (
                  'Sending...'
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}
