import ParticleBackground from '../ParticleBackground';

export default function ParticleBackgroundExample() {
  return (
    <div className="relative w-full h-64 bg-background overflow-hidden">
      <ParticleBackground />
      <div className="absolute inset-0 flex items-center justify-center">
        <p className="text-muted-foreground">Particle animation background</p>
      </div>
    </div>
  );
}
