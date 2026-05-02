import { Link, useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { ArrowLeft, Palette, Wind, ShieldAlert, Lock, MessageSquareHeart, Activity, Phone, Loader2 } from "lucide-react";
import { LumenLogo } from "@/components/LumenLogo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { FloatingChatbot } from "@/components/FloatingChatbot";
import { Button } from "@/components/ui/button";

type FeatureContent = {
  title: string;
  desc: string;
  Icon: typeof Palette;
  body: React.ReactNode;
};

const FeaturePage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [moods, setMoods] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (slug === "emotion-detection") {
      const fetchMoods = async () => {
        try {
          setIsLoading(true);
          const token = localStorage.getItem("token");
          const res = await fetch("/api/mood/history", {
            headers: {
              "Authorization": `Bearer ${token}`
            }
          });
          if (res.ok) {
            const data = await res.json();
            setMoods(data.slice(0, 7).reverse()); // Get last 7 entries
          }
        } catch (err) {
          console.error("Failed to fetch moods", err);
        } finally {
          setIsLoading(false);
        }
      };
      fetchMoods();
    }
  }, [slug]);

  const moodToHeight = (mood: string) => {
    const map: Record<string, number> = {
      "happy": 90,
      "neutral": 50,
      "sad": 20,
      "anxious": 30,
      "angry": 40
    };
    return map[mood.toLowerCase()] || 50;
  };

  const map: Record<string, FeatureContent> = {
    "personalized-ui": {
      title: "Personalized UI",
      desc: "Lumen adapts visuals, tone and pace to you.",
      Icon: Palette,
      body: (
        <div className="grid sm:grid-cols-2 gap-4">
          {["Calm", "Focus", "Sleep", "Energy"].map((m) => (
            <div key={m} className="glass-card rounded-2xl p-6">
              <p className="text-lg font-semibold">{m} mode</p>
              <p className="text-sm text-muted-foreground mt-1">Tap to preview the palette.</p>
            </div>
          ))}
        </div>
      ),
    },
    "guided-breathing": {
      title: "Guided Breathing",
      desc: "Box breath · Inhale 4 · Hold 2 · Exhale 4.",
      Icon: Wind,
      body: (
        <div className="flex flex-col items-center py-10">
          <div className="relative h-64 w-64 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-gradient-primary opacity-30 animate-breath" />
            <div className="absolute inset-6 rounded-full bg-gradient-primary opacity-50 animate-breath" style={{ animationDelay: "0.5s" }} />
            <div className="relative h-32 w-32 rounded-full bg-gradient-primary glow-primary flex items-center justify-center text-primary-foreground font-semibold animate-breath">
              Breathe
            </div>
          </div>
          <p className="mt-6 text-muted-foreground">Follow the bubble. 5 cycles recommended.</p>
        </div>
      ),
    },
    "crisis-ready": {
      title: "Crisis Ready",
      desc: "Verified helplines, one tap away.",
      Icon: ShieldAlert,
      body: (
        <div className="space-y-3">
          {[
            { name: "iCall (India)", num: "9152987821" },
            { name: "Vandrevala Foundation", num: "1860-2662-345" },
            { name: "AASRA", num: "9820466726" },
            { name: "Emergency", num: "112" },
          ].map((h) => (
            <a key={h.num} href={`tel:${h.num}`} className="glass-card rounded-2xl p-5 flex items-center justify-between hover:glow-primary transition-smooth">
              <div>
                <p className="font-semibold">{h.name}</p>
                <p className="text-sm text-muted-foreground">{h.num}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-destructive flex items-center justify-center text-destructive-foreground">
                <Phone className="h-5 w-5" />
              </div>
            </a>
          ))}
        </div>
      ),
    },
    private: {
      title: "100% Private",
      desc: "Anonymous. No credit card. Encrypted end-to-end.",
      Icon: Lock,
      body: (
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { t: "No name needed", d: "Use Lumen completely anonymously." },
            { t: "No card required", d: "Free core features, forever." },
            { t: "Encrypted", d: "Your words never leave you unprotected." },
          ].map((p) => (
            <div key={p.t} className="glass-card rounded-2xl p-5">
              <p className="font-semibold">{p.t}</p>
              <p className="text-sm text-muted-foreground mt-1">{p.d}</p>
            </div>
          ))}
        </div>
      ),
    },
    "mood-chat": {
      title: "Mood AI Chat",
      desc: "Lumen listens and reflects your sentiment instantly.",
      Icon: MessageSquareHeart,
      body: (
        <div className="glass-card rounded-2xl p-6 flex flex-col gap-4">
          <p className="text-muted-foreground text-sm">Start a conversation right here. Your mood is analyzed in real-time.</p>
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              document.getElementById("lumen-floating-button")?.click();
            }}
            className="relative flex items-center"
          >
            <input 
              type="text" 
              placeholder="Type your message here..." 
              className="w-full h-12 bg-background/50 border border-border/50 rounded-full pl-4 pr-12 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm transition-smooth"
              onClick={() => document.getElementById("lumen-floating-button")?.click()}
            />
            <Button 
              type="button"
              onClick={() => document.getElementById("lumen-floating-button")?.click()}
              size="icon" 
              className="absolute right-1 h-10 w-10 rounded-full bg-gradient-primary glow-primary"
            >
              <MessageSquareHeart className="h-4 w-4" />
            </Button>
          </form>
        </div>
      ),
    },
    "emotion-detection": {
      title: "Emotion Detection",
      desc: "Mood patterns over time, gentle early intervention.",
      Icon: Activity,
      body: (
        <div className="glass-card rounded-2xl p-6">
          {isLoading ? (
            <div className="flex items-center justify-center h-40">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : moods.length > 0 ? (
            <>
              <div className="flex items-end gap-2 h-40">
                {moods.map((m, i) => (
                  <div 
                    key={i} 
                    className="flex-1 rounded-t-xl bg-gradient-primary group relative" 
                    style={{ height: `${moodToHeight(m.mood)}%` }}
                  >
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 glass px-2 py-1 rounded text-[10px] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {m.mood} ({new Date(m.date).toLocaleDateString()})
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground mt-4">Your recent mood pattern analyzed by AI.</p>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-40 border-2 border-dashed border-white/5 rounded-xl">
              <p className="text-muted-foreground text-sm">No data yet. Start chatting or log your mood!</p>
            </div>
          )}
        </div>
      ),
    },
  };

  const content = (slug && map[slug]) || {
    title: "Coming soon",
    desc: "This feature is being prepared.",
    Icon: Palette,
    body: null,
  };

  return (
    <main className="min-h-screen p-6 pb-32">
      <header className="flex items-center justify-between max-w-4xl mx-auto">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-smooth">
          <ArrowLeft className="h-4 w-4" /> Back
        </button>
        <LumenLogo size={32} />
        <ThemeToggle />
      </header>

      <section className="max-w-4xl mx-auto mt-10 animate-fade-in-up">
        <div className="flex items-center gap-3 mb-2">
          <div className="h-12 w-12 rounded-xl bg-gradient-primary flex items-center justify-center glow-primary">
            <content.Icon className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">{content.title}</h1>
            <p className="text-muted-foreground">{content.desc}</p>
          </div>
        </div>

        <div className="mt-8">{content.body}</div>

        <div className="mt-10 flex gap-3">
          <Button asChild variant="outline" className="rounded-xl glass">
            <Link to="/dashboard">Back to dashboard</Link>
          </Button>
          <Button asChild className="rounded-xl bg-gradient-primary glow-primary">
            <Link to="/consultation">Talk to a professional</Link>
          </Button>
        </div>
      </section>

      <FloatingChatbot />
    </main>
  );
};

export default FeaturePage;
