export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-border/30" data-testid="footer">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Abhishek Sharma. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Built with passion for <span className="text-primary">Fintech</span> & <span className="text-accent">AI</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
