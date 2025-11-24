import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-[var(--gradient-primary)] opacity-50" />
      
      {/* Glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px] animate-pulse delay-700" />
      
      {/* Content */}
      <div className="relative z-10 text-center space-y-8 px-6 animate-in fade-in duration-1000">
        <div className="space-y-4">
          <h1 className="text-7xl md:text-9xl font-black tracking-tight text-foreground leading-none">
            Walid
            <span className="block text-primary drop-shadow-[0_0_30px_var(--hero-glow)]">
              Fendi
            </span>
          </h1>
          
          <p className="text-muted-foreground text-lg md:text-xl max-w-md mx-auto animate-in fade-in duration-1000 delay-300">
            Creative Developer & Designer
          </p>
        </div>
        
        <div className="animate-in fade-in duration-1000 delay-500">
          <Button 
            variant="hero" 
            size="lg"
            className="text-base px-10 py-6 h-auto"
          >
            View My Projects
          </Button>
        </div>
      </div>
      
      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--border)) 1px, transparent 1px),
                           linear-gradient(90deg, hsl(var(--border)) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />
    </div>
  );
};

export default Index;
