import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "sonner";
import { Mail, Lock, Facebook, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LumenLogo } from "@/components/LumenLogo";
import { ThemeToggle } from "@/components/ThemeToggle";
import glow from "@/assets/lumen-glow.jpg";
import { auth } from "../firebase";
import { signInWithPopup, GoogleAuthProvider, FacebookAuthProvider, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";

const GoogleIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.4 29.3 35.5 24 35.5c-6.4 0-11.5-5.1-11.5-11.5S17.6 12.5 24 12.5c2.9 0 5.6 1.1 7.6 2.9l5.7-5.7C33.6 6.3 29.1 4.5 24 4.5 13.2 4.5 4.5 13.2 4.5 24S13.2 43.5 24 43.5 43.5 34.8 43.5 24c0-1.2-.1-2.3-.4-3.5z"/>
    <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 16 19 12.5 24 12.5c2.9 0 5.6 1.1 7.6 2.9l5.7-5.7C33.6 6.3 29.1 4.5 24 4.5 16.3 4.5 9.7 8.9 6.3 14.7z"/>
    <path fill="#4CAF50" d="M24 43.5c5 0 9.5-1.7 13-4.6l-6-5.1c-2 1.4-4.4 2.2-7 2.2-5.3 0-9.7-3.1-11.3-7.5l-6.5 5C9.6 39 16.2 43.5 24 43.5z"/>
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4 5.4l6 5.1C40.9 35.7 43.5 30.3 43.5 24c0-1.2-.1-2.3-.4-3.5z"/>
  </svg>
);

const Signup = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleEmailSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) return;
    
    try {
      setIsLoading(true);
      const result = await createUserWithEmailAndPassword(auth, email, password);
      
      // Update profile with the provided name
      await updateProfile(result.user, { displayName: name });
      
      const idToken = await result.user.getIdToken();
      
      const res = await fetch("/api/user/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken })
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Backend auth failed");
      
      localStorage.setItem("token", data.token);
      toast.success("Account created successfully!");
      navigate("/onboarding");
    } catch (error: any) {
      console.error("Signup error:", error);
      let message = "An error occurred during signup. Please try again.";
      if (error.code === "auth/email-already-in-use") {
        message = "This email is already registered.";
      } else if (error.code === "auth/weak-password") {
        message = "Password should be at least 6 characters.";
      } else if (error.message) {
        message = error.message;
      }
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const idToken = await result.user.getIdToken();
      
      const res = await fetch("/api/user/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken })
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Backend auth failed");
      
      localStorage.setItem("token", data.token);
      toast.success("Account created successfully!");
      navigate("/onboarding");
    } catch (error: any) {
      console.error("Google Signup error:", error);
      if (error.code !== "auth/popup-closed-by-user") {
        toast.error("Failed to sign up with Google. " + (error.message || ""));
      }
    }
  };

  const handleFacebookLogin = async () => {
    try {
      const provider = new FacebookAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const idToken = await result.user.getIdToken();
      
      const res = await fetch("/api/user/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken })
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Backend auth failed");
      
      localStorage.setItem("token", data.token);
      toast.success("Account created successfully!");
      navigate("/onboarding");
    } catch (error: any) {
      console.error("Facebook Signup error:", error);
      if (error.code !== "auth/popup-closed-by-user") {
        toast.error("Failed to sign up with Facebook. " + (error.message || ""));
      }
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center relative overflow-hidden p-6">
      <img
        src={glow}
        alt=""
        aria-hidden="true"
        width={1024}
        height={1024}
        className="absolute inset-0 w-full h-full object-cover opacity-30 dark:opacity-50 pointer-events-none"
      />
      <div className="absolute top-6 right-6 z-10">
        <ThemeToggle />
      </div>

      <section className="relative z-10 w-full max-w-md glass-card rounded-3xl p-8 shadow-elegant animate-fade-in-up">
        <div className="flex flex-col items-center mb-8">
          <div className="animate-float mb-4">
            <LumenLogo size={56} />
          </div>
          <h1 className="text-2xl font-semibold text-center">Create your Account</h1>
          <p className="text-sm text-muted-foreground mt-2 text-center">
            Join Lumen to start your journey.
          </p>
        </div>

        <form
          onSubmit={handleEmailSignup}
          className="space-y-4"
        >
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                className="pl-10 rounded-xl"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@calm.com"
                className="pl-10 rounded-xl"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="pl-10 rounded-xl"
                required
                minLength={6}
              />
            </div>
          </div>

          <Button type="submit" disabled={isLoading} className="w-full rounded-xl bg-gradient-primary glow-primary h-11 text-base font-semibold">
            {isLoading ? "Signing Up..." : "Sign Up"}
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-primary hover:underline font-medium">
            Sign in
          </Link>
        </p>

        <div className="flex items-center gap-3 my-6">
          <div className="h-px flex-1 bg-border" />
          <span className="text-xs text-muted-foreground">or sign up with</span>
          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="space-y-3">
          <Button onClick={handleGoogleLogin} variant="outline" className="w-full rounded-xl h-11 glass">
            <GoogleIcon />
            <span className="ml-2">Sign up with Google</span>
          </Button>
          <Button onClick={handleFacebookLogin} variant="outline" className="w-full rounded-xl h-11 glass">
            <Facebook className="h-5 w-5 text-[#1877F2]" />
            <span className="ml-2">Sign up with Facebook</span>
          </Button>
        </div>

        <p className="text-xs text-center text-muted-foreground mt-6">
          By signing up you agree to Lumen's privacy-first terms.
        </p>
      </section>
    </main>
  );
};

export default Signup;
