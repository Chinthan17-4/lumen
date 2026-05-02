import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Palette, Wind, ShieldAlert, Lock, MessageSquareHeart, Activity, Stethoscope } from "lucide-react";
import { LumenLogo } from "@/components/LumenLogo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { TrustBar } from "@/components/TrustBar";
import { FloatingChatbot } from "@/components/FloatingChatbot";
import { useAppTheme } from "@/context/ThemeContext";

const tiles = [
  { to: "/feature/personalized-ui", title: "Personalized UI", desc: "Tailored visuals & tone for you.", Icon: Palette, grad: "from-indigo-500 via-purple-500 to-fuchsia-500" },
  { to: "/feature/guided-breathing", title: "Guided Breathing", desc: "4-2-4 box breath with bubble visual.", Icon: Wind, grad: "from-cyan-400 via-sky-500 to-blue-600" },
  { to: "/feature/crisis-ready", title: "Crisis Ready", desc: "One-tap verified helplines.", Icon: ShieldAlert, urgent: true, grad: "from-rose-500 via-pink-500 to-orange-500" },
  { to: "/feature/private", title: "100% Private", desc: "Anonymous. No card. No trace.", Icon: Lock, grad: "from-violet-500 via-purple-600 to-indigo-700" },
  { to: "/feature/mood-chat", title: "Mood AI Chat", desc: "Describe feelings, get insight.", Icon: MessageSquareHeart, grad: "from-fuchsia-500 via-pink-500 to-rose-500" },
  { to: "/feature/emotion-detection", title: "Emotion Detection", desc: "AI mood patterns over time.", Icon: Activity, grad: "from-emerald-400 via-teal-500 to-cyan-600" },
];

const greeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
};

const Dashboard = () => {
  const { userName } = useAppTheme();

  useEffect(() => {
    const testEmotionAPI = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("/api/emotion/analyze", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({ text: "I feel happy" })
        });
        
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to analyze emotion");
        
        console.log("✅ Emotion API Response:", data);
      } catch (error: any) {
        console.error("❌ Emotion API Error:", error.message);
      }
    };
    
    testEmotionAPI();
  }, []);

  return (
    <main className="min-h-screen p-6 pb-32">
      <header className="flex items-center justify-between max-w-6xl mx-auto">
        <LumenLogo size={36} />
        <div className="flex items-center gap-2">
          <Link
            to="/consultation"
            className="hidden sm:inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-sm font-medium hover:glow-primary transition-smooth"
          >
            <Stethoscope className="h-4 w-4 text-primary" />
            Consult
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <section className="max-w-6xl mx-auto mt-10 mb-10 animate-fade-in-up">
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
          {greeting()}, <span className="text-gradient">{userName}</span>
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">How can Lumen support you today?</p>
      </section>

      <section className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {tiles.map((t, i) => (
          <Link
            key={t.to}
            to={t.to}
            style={{ animationDelay: `${i * 80}ms` }}
            className="group relative glass-card card-gradient-border rounded-2xl p-6 overflow-hidden hover:scale-[1.03] hover:glow-primary transition-smooth animate-fade-in-up"
          >
            <div className={`absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gradient-to-br ${t.grad} opacity-20 blur-2xl group-hover:opacity-40 transition-smooth`} />
            <div
              className={`relative h-12 w-12 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br ${t.grad} text-white shadow-lg group-hover:scale-110 transition-smooth`}
            >
              <t.Icon className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold relative">{t.title}</h3>
            <p className="text-sm text-muted-foreground mt-1 relative">{t.desc}</p>
            {t.urgent && (
              <span className="absolute top-4 right-4 text-[10px] font-semibold uppercase tracking-wider px-2 py-1 rounded-full bg-destructive/20 text-destructive">
                SOS
              </span>
            )}
          </Link>
        ))}
      </section>

      <section className="max-w-6xl mx-auto mt-10">
        <TrustBar />
      </section>

      <FloatingChatbot />
    </main>
  );
};

export default Dashboard;
