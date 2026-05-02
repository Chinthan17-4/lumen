import { Sparkles } from "lucide-react";

export const LumenLogo = ({ size = 40 }: { size?: number }) => (
  <div className="flex items-center gap-2">
    <div
      className="relative flex items-center justify-center rounded-full bg-gradient-primary glow-primary animate-pulse-glow"
      style={{ width: size, height: size }}
    >
      <Sparkles className="text-primary-foreground" style={{ width: size * 0.5, height: size * 0.5 }} />
    </div>
    <span className="text-2xl font-bold tracking-tight text-gradient">Lumen</span>
  </div>
);
