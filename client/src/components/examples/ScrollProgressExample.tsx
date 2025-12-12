import ScrollProgress from '../ScrollProgress';

export default function ScrollProgressExample() {
  return (
    <div className="relative w-full h-4 bg-muted rounded-md overflow-hidden">
      <div className="h-full w-1/2 bg-gradient-to-r from-primary via-accent to-primary" />
      <p className="absolute inset-0 flex items-center justify-center text-xs text-muted-foreground">
        Scroll progress indicator preview
      </p>
    </div>
  );
}
