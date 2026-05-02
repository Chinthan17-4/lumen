import { useNavigate } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { LumenLogo } from "@/components/LumenLogo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useAppTheme } from "@/context/ThemeContext";
import { Button } from "@/components/ui/button";

const options = [
  { id: "female" as const, label: "Female" },
  { id: "male" as const, label: "Male" },
  { id: "neutral" as const, label: "Prefer not to say" },
];

const Onboarding = () => {
  const navigate = useNavigate();
  const { gender, setGender } = useAppTheme();

  const handleContinue = async () => {
    if (!gender) return;
    
    try {
      const token = localStorage.getItem("token");
      await fetch("/api/user/onboarding", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ gender })
      });
    } catch (err) {
      console.error("Failed to save onboarding data", err);
    } finally {
      navigate("/dashboard");
    }
  };

  return (
    <main className="min-h-screen p-6 flex flex-col">
      <header className="flex items-center justify-between">
        <LumenLogo size={36} />
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-gradient-primary flex items-center justify-center glow-primary">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          <ThemeToggle />
        </div>
      </header>

      <section className="flex-1 flex flex-col items-center justify-center max-w-3xl mx-auto w-full">
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            Personalize your <span className="text-gradient">experience</span>
          </h1>
          <p className="text-muted-foreground mt-3 text-lg">
            This helps Lumen tune its tone and visuals just for you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
          {options.map((opt, i) => (
            <button
              key={opt.id}
              onClick={() => setGender(opt.id)}
              style={{ animationDelay: `${i * 100}ms` }}
              className={`glass-card rounded-2xl p-8 text-center transition-smooth hover:scale-105 hover:glow-primary animate-fade-in-up border-2 ${
                gender === opt.id ? "border-primary glow-primary" : "border-transparent"
              }`}
            >
              <p className="text-xl font-semibold">{opt.label}</p>
            </button>
          ))}
        </div>

        <Button
          onClick={handleContinue}
          disabled={!gender}
          className="mt-12 rounded-xl bg-gradient-primary glow-primary h-12 px-10 text-base font-semibold disabled:opacity-50"
        >
          Continue
        </Button>
      </section>
    </main>
  );
};

export default Onboarding;
