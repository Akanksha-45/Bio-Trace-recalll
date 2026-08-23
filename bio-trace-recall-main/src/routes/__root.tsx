import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";

import appCss from "../styles.css?url";
import { supabase } from "@/integrations/supabase/client";
import { Toaster } from "@/components/ui/sonner";
import { FlaskConical } from "lucide-react";

type Theme = "light" | "dark";
const ThemeContext = createContext<{
  theme: Theme;
  toggle: () => void;
}>({ theme: "light", toggle: () => {} });
export const useTheme = () => useContext(ThemeContext);

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "light";
  const stored = document.documentElement.getAttribute("data-theme") as Theme | null;
  if (stored) return stored;
  const ls = localStorage.getItem("biotrace-theme") as Theme | null;
  if (ls) return ls;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="max-w-md text-center"
      >
        <p className="label-eyebrow">Error / 404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground">
          Record not found
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          The recall notice or page you requested is not in the registry.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center justify-center rounded-sm bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20"
        >
          Return to registry
        </Link>
      </motion.div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="max-w-md text-center"
      >
        <p className="label-eyebrow">System fault</p>
        <h1 className="mt-3 text-2xl font-semibold text-foreground">
          This page didn't load
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          A downstream service returned an error. Retry or return to the registry home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-sm bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20"
          >
            Retry
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-sm border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-all duration-300 hover:bg-accent hover:shadow-sm"
          >
            Registry home
          </a>
        </div>
      </motion.div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "BioTrace · Food Recall Management System" },
      {
        name: "description",
        content:
          "BioTrace is a food recall management system for tracking, classifying, and communicating food safety recalls — batch codes, hazard type, severity class, and distribution area in one registry.",
      },
      { name: "author", content: "BioTrace" },
      { property: "og:title", content: "BioTrace · Food Recall Management System" },
      {
        property: "og:description",
        content:
          "Track and communicate food safety recalls with hazard classification, batch codes and distribution area.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@300;400;500;600;700&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const themeScript = `
    (function() {
      try {
        var t = localStorage.getItem('biotrace-theme');
        if (!t) t = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        document.documentElement.classList.toggle('dark', t === 'dark');
        document.documentElement.setAttribute('data-theme', t);
      } catch(e) {}
    })()
  `;
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function ThreeDBackground() {
  return (
    <div className="three-d-bg" aria-hidden="true">
      <div className="three-d-orb" />
      <div className="three-d-orb" />
      <div className="three-d-orb" />
    </div>
  );
}

function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <motion.button
      whileHover={{ scale: 1.1, rotate: 15 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggle}
      className="relative flex h-9 w-9 items-center justify-center rounded-sm border border-border bg-card/60 backdrop-blur-sm text-muted-foreground transition-colors hover:text-foreground hover:border-foreground/30"
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
    >
      <AnimatePresence mode="wait">
        {theme === "light" ? (
          <motion.div
            key="moon"
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Moon className="h-4 w-4" />
          </motion.div>
        ) : (
          <motion.div
            key="sun"
            initial={{ rotate: 90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: -90, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Sun className="h-4 w-4" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

function SiteHeader() {
  const [isAuthed, setIsAuthed] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setIsAuthed(!!data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setIsAuthed(!!session);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  async function signOut() {
    await supabase.auth.signOut();
  }

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`border-b border-border sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass-card shadow-sm"
          : "bg-card/70 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-3 group">
          <motion.div
            whileHover={{ rotate: -8, scale: 1.05 }}
            transition={{ duration: 0.2 }}
            className="flex h-9 w-9 items-center justify-center rounded-sm bg-primary text-primary-foreground"
          >
            <FlaskConical className="h-4 w-4" strokeWidth={2.25} />
          </motion.div>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-tight">BioTrace</div>
            <div className="label-eyebrow" style={{ fontSize: 9 }}>
              Food Recall Registry
            </div>
          </div>
        </Link>

        <nav className="flex items-center gap-5 text-sm">
          <Link
            to="/"
            className="text-muted-foreground transition-all duration-200 hover:text-foreground relative after:absolute after:bottom-[-2px] after:left-0 after:h-[1.5px] after:w-0 after:bg-lab after:transition-all after:duration-300 hover:after:w-full"
            activeProps={{ className: "text-foreground font-medium after:w-full after:bg-lab" }}
            activeOptions={{ exact: true }}
          >
            Registry
          </Link>
          <AnimatePresence mode="wait">
            {isAuthed ? (
              <motion.div
                key="authed"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-4"
              >
                <Link
                  to="/admin"
                  className="text-muted-foreground transition-all duration-200 hover:text-foreground relative after:absolute after:bottom-[-2px] after:left-0 after:h-[1.5px] after:w-0 after:bg-lab after:transition-all after:duration-300 hover:after:w-full"
                  activeProps={{ className: "text-foreground font-medium after:w-full after:bg-lab" }}
                >
                  Admin
                </Link>
                <button
                  onClick={signOut}
                  className="rounded-sm border border-input px-3 py-1.5 text-xs font-medium text-foreground transition-all duration-200 hover:bg-accent hover:shadow-sm active:scale-[0.98]"
                >
                  Sign out
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="unauthed"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
              >
                <Link
                  to="/auth"
                  className="rounded-sm bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-all duration-200 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98]"
                >
                  Staff sign in
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
          <ThemeToggle />
        </nav>
      </div>
    </motion.header>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = getInitialTheme();
    setTheme(t);
    document.documentElement.classList.toggle("dark", t === "dark");
    requestAnimationFrame(() => setMounted(true));
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      localStorage.setItem("biotrace-theme", next);
      document.documentElement.classList.toggle("dark", next === "dark");
      return next;
    });
  };

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      router.invalidate();
      if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
    });
    return () => sub.subscription.unsubscribe();
  }, [router, queryClient]);

  if (!mounted) {
    return (
      <QueryClientProvider client={queryClient}>
        <ThreeDBackground />
        <div className="min-h-screen flex flex-col">
          <div className="h-16 border-b border-border bg-card/70" />
          <div className="flex-1" />
        </div>
      </QueryClientProvider>
    );
  }

  return (
    <ThemeContext.Provider value={{ theme, toggle: toggleTheme }}>
      <QueryClientProvider client={queryClient}>
        <ThreeDBackground />
        <div className="min-h-screen flex flex-col relative">
          <SiteHeader />
          <div className="flex-1">
            <Outlet />
          </div>
          <footer className="border-t border-border bg-card/50 backdrop-blur-sm mt-16 relative z-10">
            <div className="mx-auto max-w-7xl px-6 py-6 flex items-center justify-between text-xs text-muted-foreground">
              <span>
                <span className="mono">BIOTRACE//v1.0</span> — food recall registry
              </span>
              <span className="mono">
                Registry updated {new Date().toISOString().slice(0, 10)}
              </span>
            </div>
          </footer>
        </div>
        <Toaster richColors position="top-right" />
      </QueryClientProvider>
    </ThemeContext.Provider>
  );
}
