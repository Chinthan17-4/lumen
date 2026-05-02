import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { LumenLogo } from "@/components/LumenLogo";
import { ArrowRight, Shield, Heart, Zap, Lock, Sparkles } from "lucide-react";
import heroBg from "@/assets/lumen-landing.png";

const Index = () => {
  return (
    <div className="min-h-screen bg-background selection:bg-primary/20">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <LumenLogo size={32} />
            <span className="text-xl font-bold tracking-tight">Lumen</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-sm font-medium hover:text-primary transition-colors">
              Sign In
            </Link>
            <Button asChild className="rounded-full bg-primary hover:glow-primary transition-smooth">
              <Link to="/signup">Get Started</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={heroBg}
            alt=""
            className="w-full h-full object-cover opacity-40 dark:opacity-60 blur-sm scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/50 to-background" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-6 animate-fade-in">
            <Sparkles className="h-3 w-3" />
            <span>AI-Powered Mental Wellness</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 animate-fade-in-up">
            Your Private <br />
            <span className="text-gradient">Mental Companion</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in-up delay-100">
            Lumen is a safe, anonymous space to listen, breathe, and heal. 
            AI-driven insights meets human-centric support.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-200">
            <Button asChild size="lg" className="rounded-full h-14 px-8 text-lg bg-primary hover:glow-primary transition-smooth">
              <Link to="/signup" className="flex items-center gap-2">
                Start Journey <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full h-14 px-8 text-lg glass">
              <Link to="/login">Sign In</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-12 border-y border-white/5 bg-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-sm font-medium text-muted-foreground uppercase tracking-widest mb-8">
            Built for Privacy & Peace
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-60 grayscale hover:grayscale-0 transition-smooth">
            <div className="flex items-center justify-center gap-2">
              <Lock className="h-5 w-5" /> <span className="font-semibold">Encrypted</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Shield className="h-5 w-5" /> <span className="font-semibold">Anonymous</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Heart className="h-5 w-5" /> <span className="font-semibold">Compassionate</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Zap className="h-5 w-5" /> <span className="font-semibold">Instant AI</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">How Lumen Helps</h2>
          <p className="text-muted-foreground text-lg">Modern tools for a calmer mind.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<Sparkles />} 
            title="AI Mood Chat" 
            desc="Speak your mind 24/7. Lumen listens with empathy and provides actionable insights."
          />
          <FeatureCard 
            icon={<Zap />} 
            title="Real-time Detection" 
            desc="Subtle AI patterns help identify emotional shifts before they become overwhelming."
          />
          <FeatureCard 
            icon={<Shield />} 
            title="Crisis Ready" 
            desc="One tap connection to verified emergency support, tailored to your location."
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <LumenLogo size={24} />
          <span className="font-bold">Lumen</span>
        </div>
        <p className="text-sm text-muted-foreground">
          © 2026 Lumen. Your privacy is our priority.
        </p>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <div className="glass-card rounded-3xl p-8 hover:glow-primary transition-smooth group border border-white/5">
    <div className="h-12 w-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-smooth">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="text-muted-foreground leading-relaxed">{desc}</p>
  </div>
);

export default Index;
