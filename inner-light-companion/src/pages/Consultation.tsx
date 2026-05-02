import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Stethoscope, Calendar, Send, ArrowLeft, CreditCard, Smartphone } from "lucide-react";
import { LumenLogo } from "@/components/LumenLogo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { FloatingChatbot } from "@/components/FloatingChatbot";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const doctors = [
  { name: "Dr. Anya Rao", spec: "Clinical Psychologist", price: "₹499 / 30 min" },
  { name: "Dr. Kiran Mehta", spec: "Psychiatrist", price: "₹799 / 30 min" },
  { name: "Dr. Sara Iyer", spec: "Therapist · CBT", price: "₹399 / 30 min" },
];

const upi = [
  { name: "Google Pay", id: "lumen@okicici" },
  { name: "PhonePe", id: "lumen@ybl" },
  { name: "Paytm", id: "lumen@paytm" },
];

const Consultation = () => {
  const [feeling, setFeeling] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  return (
    <main className="min-h-screen p-6 pb-32">
      <header className="flex items-center justify-between max-w-5xl mx-auto">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-smooth">
          <ArrowLeft className="h-4 w-4" /> Back
        </button>
        <LumenLogo size={32} />
        <ThemeToggle />
      </header>

      <section className="max-w-5xl mx-auto mt-10 animate-fade-in-up">
        <div className="flex items-center gap-3 mb-2">
          <Stethoscope className="h-7 w-7 text-primary" />
          <h1 className="text-3xl md:text-4xl font-bold">Doctor Consultancy</h1>
        </div>
        <p className="text-muted-foreground">Talk to verified mental wellness professionals — securely.</p>
      </section>

      <section className="max-w-5xl mx-auto mt-8 glass-card rounded-2xl p-6 animate-fade-in-up">
        <label htmlFor="feeling" className="text-sm font-semibold">How are you feeling right now?</label>
        <Textarea
          id="feeling"
          value={feeling}
          onChange={(e) => setFeeling(e.target.value)}
          placeholder="Share what's on your mind… anything from a single word to a paragraph."
          className="mt-3 min-h-[120px] rounded-xl"
        />
        <Button
          onClick={() => setSubmitted(true)}
          className="mt-3 rounded-xl bg-gradient-primary glow-primary"
          disabled={!feeling.trim()}
        >
          <Send className="h-4 w-4 mr-2" /> Share with Lumen
        </Button>
        {submitted && (
          <p className="mt-3 text-sm text-primary">Thank you for trusting Lumen. A counsellor can reach out anytime.</p>
        )}
      </section>

      <section className="max-w-5xl mx-auto mt-10">
        <h2 className="text-xl font-semibold mb-4">Available professionals</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {doctors.map((d, i) => (
            <div key={d.name} style={{ animationDelay: `${i * 80}ms` }} className="glass-card rounded-2xl p-5 animate-fade-in-up">
              <div className="h-12 w-12 rounded-full bg-gradient-primary flex items-center justify-center mb-3 glow-primary">
                <Stethoscope className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="font-semibold">{d.name}</h3>
              <p className="text-sm text-muted-foreground">{d.spec}</p>
              <p className="text-sm mt-2 font-medium text-primary">{d.price}</p>
              <Button className="w-full mt-4 rounded-xl bg-gradient-primary">
                <Calendar className="h-4 w-4 mr-2" /> Book session
              </Button>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto mt-10">
        <h2 className="text-xl font-semibold mb-4">Pay securely via UPI</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {upi.map((u) => (
            <div key={u.name} className="glass-card rounded-2xl p-5 flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-accent flex items-center justify-center">
                <Smartphone className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold">{u.name}</p>
                <p className="text-xs text-muted-foreground truncate">{u.id}</p>
              </div>
              <CreditCard className="h-5 w-5 text-muted-foreground" />
            </div>
          ))}
        </div>
      </section>

      <FloatingChatbot />
    </main>
  );
};

export default Consultation;
