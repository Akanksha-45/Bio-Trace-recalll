import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { FlaskConical, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Staff sign in · BioTrace" },
      {
        name: "description",
        content:
          "Sign in to the BioTrace food recall management console to issue, classify, and update recall notices.",
      },
      { property: "og:title", content: "Staff sign in · BioTrace" },
      {
        property: "og:description",
        content: "Sign in to manage food recall notices in the BioTrace registry.",
      },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/admin", replace: true });
    });
  }, [navigate]);

  async function handleEmailAuth(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin },
        });
        if (error) throw error;
        toast.success("Account created. Ask an admin to grant recall management access.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("Signed in");
        navigate({ to: "/admin" });
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin },
    });
    if (error) {
      toast.error(error.message ?? "Google sign in failed");
    }
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-16 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="grid grid-cols-1 md:grid-cols-2 glass-card rounded-lg border border-border overflow-hidden"
      >
        <aside className="hidden md:block border-r border-border p-10 bg-muted/40 relative overflow-hidden">
          {/* Decorative floating element */}
          <motion.div
            animate={{ y: [-8, 8, -8], rotate: [0, 5, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-8 right-8 opacity-[0.05]"
          >
            <FlaskConical className="h-40 w-40" strokeWidth={0.5} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-primary text-primary-foreground">
              <FlaskConical className="h-5 w-5" strokeWidth={2.25} />
            </div>
            <p className="label-eyebrow mt-8">Restricted / Staff</p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight">
              Recall management console
            </h1>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              The BioTrace console lets accredited food-safety officers issue new
              recall notices, escalate hazard class, and update lifecycle status
              in real time.
            </p>
            <ul className="mt-8 space-y-3 text-xs text-muted-foreground">
              {[
                { num: "01", text: "Issue Class I–III recalls" },
                { num: "02", text: "Track batch codes & distribution" },
                { num: "03", text: "Terminate resolved notices" },
              ].map((item, i) => (
                <motion.li
                  key={item.num}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex gap-2 items-center"
                >
                  <span className="mono text-lab">{item.num}</span>
                  <span>{item.text}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </aside>

        <div className="p-8 md:p-10">
          <div className="flex items-center gap-1 border-b border-border">
            {(["signin", "signup"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`relative px-4 py-2 text-sm transition-colors ${
                  mode === m
                    ? "text-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {m === "signin" ? "Sign in" : "Create account"}
                {mode === m && (
                  <motion.div
                    layoutId="auth-tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary -mb-px"
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.form
              key={mode}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              onSubmit={handleEmailAuth}
              className="mt-6 space-y-4"
            >
              <div>
                <Label htmlFor="email" className="label-eyebrow">
                  Work email
                </Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-2 h-10 rounded-sm font-mono text-sm transition-all duration-200 focus:ring-2 focus:ring-lab/20"
                  placeholder="officer@agency.gov"
                />
              </div>
              <div>
                <Label htmlFor="password" className="label-eyebrow">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-2 h-10 rounded-sm font-mono text-sm transition-all duration-200 focus:ring-2 focus:ring-lab/20"
                  placeholder="••••••••"
                />
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="w-full h-10 rounded-sm transition-all duration-200 hover:shadow-lg hover:shadow-primary/20 active:scale-[0.99]"
              >
                {loading ? (
                  <motion.span
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                  >
                    Working…
                  </motion.span>
                ) : (
                  <span className="flex items-center gap-2">
                    {mode === "signin" ? "Sign in to console" : "Create account"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                )}
              </Button>
            </motion.form>
          </AnimatePresence>

          <div className="my-6 flex items-center gap-3 text-[10px] tracking-widest text-muted-foreground">
            <div className="h-px flex-1 bg-border" />
            OR
            <div className="h-px flex-1 bg-border" />
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={handleGoogle}
            className="w-full h-10 rounded-sm transition-all duration-200 hover:shadow-sm active:scale-[0.99]"
          >
            Continue with Google
          </Button>

          <p className="mt-6 text-xs text-muted-foreground">
            New accounts don't get admin access automatically — an existing
            admin must grant the <span className="mono">admin</span> role.
          </p>
        </div>
      </motion.div>
    </main>
  );
}
