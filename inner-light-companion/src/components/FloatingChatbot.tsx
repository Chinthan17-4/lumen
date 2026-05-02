import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Msg { role: "user" | "lumen"; text: string; }

const seedReplies = [
  "I hear you. Take a slow breath with me — in for 4, hold for 2, out for 4.",
  "That sounds heavy. You're not alone in this. Want to try a grounding exercise?",
  "Thank you for sharing. Your feelings are valid. What would feel supportive right now?",
  "I'm here, 100% private. If things feel urgent, the Crisis Ready button is one tap away.",
];

export const FloatingChatbot = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<Msg[]>([
    { role: "lumen", text: "Hi, I'm Lumen — your private companion. How are you feeling right now?" },
  ]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const send = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMsg: Msg = { role: "user", text: input };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    
    try {
      setIsLoading(true);
      const token = localStorage.getItem("token");
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ message: input })
      });

      if (!res.ok) throw new Error("Failed to reach Lumen");
      
      const data = await res.json();
      const lumenMsg: Msg = { role: "lumen", text: data.reply };
      setMessages((m) => [...m, lumenMsg]);
    } catch (err: any) {
      console.error("Chat error:", err);
      const errorMsg: Msg = { role: "lumen", text: "I'm having a little trouble connecting right now. But I'm still here for you. Try again in a moment?" };
      setMessages((m) => [...m, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {!open && (
        <button
          id="lumen-floating-button"
          onClick={() => setOpen(true)}
          aria-label="Open Lumen chat"
          className="fixed bottom-6 right-6 z-50 h-16 w-16 rounded-full bg-gradient-vibrant glow-neon animate-pulse-glow flex items-center justify-center text-white hover:scale-110 transition-smooth"
        >
          <MessageCircle className="h-7 w-7" />
        </button>
      )}

      {open && (
        <div className="fixed bottom-6 right-6 z-50 w-[calc(100vw-3rem)] max-w-sm h-[520px] glass-card rounded-3xl flex flex-col overflow-hidden animate-fade-in-up">
          <div className="flex items-center justify-between p-4 border-b border-border/50">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-full bg-gradient-primary flex items-center justify-center glow-primary">
                <Sparkles className="h-4 w-4 text-primary-foreground" />
              </div>
              <div>
                <p className="text-sm font-semibold">Lumen</p>
                <p className="text-xs text-muted-foreground">100% private · 24/7</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setOpen(false)} aria-label="Close chat">
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${
                    m.role === "user"
                      ? "bg-gradient-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-secondary text-secondary-foreground max-w-[80%] rounded-2xl px-4 py-2 text-sm flex items-center gap-2">
                  <Loader2 className="h-3 w-3 animate-spin" />
                  Lumen is thinking...
                </div>
              </div>
            )}
          </div>

          <div className="p-3 border-t border-border/50 flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Share what's on your mind…"
              className="rounded-full"
            />
            <Button onClick={send} disabled={isLoading} size="icon" className="rounded-full bg-gradient-primary">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </>
  );
};
