import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import {
  AlertTriangle, ShieldAlert, Info, Search, Filter, Zap, Activity,
  ArrowRight, MapPin, FlaskConical, Scan, Radio, Shield, Database,
  Microscope, Beaker, TestTube, Dna, Syringe, Bug,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Recall Registry · BioTrace" },
      {
        name: "description",
        content:
          "Browse active and historical food recall notices. Filter by hazard class, category and status. Batch codes, distribution area and severity in one registry.",
      },
      { property: "og:title", content: "Recall Registry · BioTrace" },
      {
        property: "og:description",
        content:
          "Active food recall notices with hazard class, batch codes, and distribution area.",
      },
    ],
  }),
  component: RegistryPage,
});

type Recall = {
  id: string;
  recall_number: string;
  product_name: string;
  brand: string;
  category: string;
  batch_codes: string;
  distribution_area: string;
  reason: string;
  hazard_type: string;
  severity: "class_i" | "class_ii" | "class_iii";
  status: "active" | "ongoing" | "completed" | "terminated";
  recall_date: string;
  company_contact: string | null;
  image_url: string | null;
};

const SEVERITY_META: Record<
  Recall["severity"],
  { label: string; blurb: string; className: string; Icon: typeof AlertTriangle; glow: string }
> = {
  class_i: {
    label: "Class I",
    blurb: "Reasonable probability of serious health consequence or death",
    className: "bg-class-i text-class-i-foreground",
    Icon: ShieldAlert,
    glow: "0 0 20px oklch(0.55 0.22 27 / 0.3)",
  },
  class_ii: {
    label: "Class II",
    blurb: "Temporary or medically reversible adverse health consequence",
    className: "bg-class-ii text-class-ii-foreground",
    Icon: AlertTriangle,
    glow: "0 0 20px oklch(0.68 0.16 60 / 0.3)",
  },
  class_iii: {
    label: "Class III",
    blurb: "Unlikely to cause adverse health consequence",
    className: "bg-class-iii text-class-iii-foreground",
    Icon: Info,
    glow: "0 0 20px oklch(0.55 0.09 220 / 0.3)",
  },
};

const STATUS_LABEL: Record<Recall["status"], string> = {
  active: "Active",
  ongoing: "Ongoing",
  completed: "Completed",
  terminated: "Terminated",
};

const FEATURES = [
  {
    icon: Scan,
    title: "Real-time Tracking",
    desc: "Recall notices stream live via Supabase Realtime — no refresh needed.",
    color: "from-lab/10 to-lab/5",
    IconBg: Activity,
  },
  {
    icon: Shield,
    title: "Hazard Classification",
    desc: "FDA-grade Class I / II / III severity with batch code indexing.",
    color: "from-class-i/10 to-class-ii/5",
    IconBg: ShieldAlert,
  },
  {
    icon: Database,
    title: "Batch Traceability",
    desc: "Trace affected lots by distribution area, company, and hazard type.",
    color: "from-class-iii/10 to-lab/5",
    IconBg: FlaskConical,
  },
  {
    icon: Radio,
    title: "Live Registry Feed",
    desc: "Public feed with instant updates as regulators issue new notices.",
    color: "from-class-ii/10 to-class-iii/5",
    IconBg: Microscope,
  },
];

function useAnimatedCounter(target: number, duration = 800) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    const startTime = performance.now();
    function step(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }, [target, duration, isInView]);

  return { count, ref };
}

function Stat({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: number;
  tone?: "default" | "lab" | "class_i" | "class_ii";
}) {
  const tones = {
    default: "text-foreground",
    lab: "text-lab",
    class_i: "text-class-i",
    class_ii: "text-class-ii",
  } as const;
  const { count, ref } = useAnimatedCounter(value);
  return (
    <div ref={ref}>
      <div className="label-eyebrow">{label}</div>
      <div className={`mt-1 text-3xl font-semibold tracking-tight mono ${tones[tone]}`}>
        {String(count).padStart(2, "0")}
      </div>
    </div>
  );
}

function AnimatedHeading({ text, className }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <h1 className={`${className} heading-animated heading-glow`}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 25, rotateX: -50 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{
            delay: 0.3 + i * 0.1,
            duration: 0.6,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="heading-word"
          style={{ perspective: "400px" }}
        >
          {word}
        </motion.span>
      ))}
    </h1>
  );
}

function SectionReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function RegistryPage() {
  const [recalls, setRecalls] = useState<Recall[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [severity, setSeverity] = useState<string>("all");
  const [status, setStatus] = useState<string>("all");

  useEffect(() => {
    let alive = true;
    supabase
      .from("recalls")
      .select("*")
      .order("recall_date", { ascending: false })
      .then(({ data, error }) => {
        if (!alive) return;
        if (error) setError(error.message);
        else setRecalls((data as Recall[]) ?? []);
      });

    const channel = supabase
      .channel("recalls-feed")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "recalls" },
        () => {
          supabase
            .from("recalls")
            .select("*")
            .order("recall_date", { ascending: false })
            .then(({ data }) => {
              if (alive && data) setRecalls(data as Recall[]);
            });
        },
      )
      .subscribe();

    return () => {
      alive = false;
      supabase.removeChannel(channel);
    };
  }, []);

  const filtered = useMemo(() => {
    if (!recalls) return [];
    const query = q.trim().toLowerCase();
    return recalls.filter((r) => {
      if (severity !== "all" && r.severity !== severity) return false;
      if (status !== "all" && r.status !== status) return false;
      if (!query) return true;
      return (
        r.product_name.toLowerCase().includes(query) ||
        r.brand.toLowerCase().includes(query) ||
        r.recall_number.toLowerCase().includes(query) ||
        r.batch_codes.toLowerCase().includes(query) ||
        r.hazard_type.toLowerCase().includes(query)
      );
    });
  }, [recalls, q, severity, status]);

  const counts = useMemo(() => {
    const base = { total: 0, i: 0, ii: 0, iii: 0, active: 0 };
    if (!recalls) return base;
    for (const r of recalls) {
      base.total++;
      if (r.severity === "class_i") base.i++;
      if (r.severity === "class_ii") base.ii++;
      if (r.severity === "class_iii") base.iii++;
      if (r.status === "active" || r.status === "ongoing") base.active++;
    }
    return base;
  }, [recalls]);

  return (
    <main className="mx-auto max-w-7xl px-6 py-10 relative z-10">
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass-card rounded-lg overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr]">
          <div className="p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-border relative scan-card">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-class-i via-class-ii to-class-iii opacity-60" />

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="label-eyebrow"
            >
              Registry / Public feed
            </motion.p>

            <AnimatedHeading
              text="Food recall management & hazard registry"
              className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-foreground"
            />

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="mt-4 max-w-2xl text-sm md:text-base text-muted-foreground leading-relaxed"
            >
              A biotechnology-grade traceability registry for food safety recalls.
              Notices are classified by hazard type and severity class, indexed by
              batch code and distribution area, and streamed live as regulators
              update the record.
            </motion.p>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.85, duration: 0.6, ease: "easeOut" }}
              className="mt-6 divider-tick origin-left"
            />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.95, duration: 0.5 }}
              className="mt-6 grid grid-cols-4 gap-4 text-left"
            >
              <Stat label="Notices" value={counts.total} />
              <Stat label="Active" value={counts.active} tone="lab" />
              <Stat label="Class I" value={counts.i} tone="class_i" />
              <Stat label="Class II" value={counts.ii} tone="class_ii" />
            </motion.div>
          </div>
          <div className="p-8 lg:p-10 bg-muted/30 relative overflow-hidden">
            {/* Background lab illustration */}
            <div className="absolute inset-0 opacity-[0.04]">
              <svg viewBox="0 0 400 400" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* DNA Helix */}
                <path d="M120 40 C140 80, 100 120, 120 160 C140 200, 100 240, 120 280 C140 320, 100 360, 120 400" stroke="currentColor" strokeWidth="2" fill="none"/>
                <path d="M160 40 C140 80, 180 120, 160 160 C140 200, 180 240, 160 280 C140 320, 180 360, 160 400" stroke="currentColor" strokeWidth="2" fill="none"/>
                <line x1="125" y1="60" x2="155" y2="60" stroke="currentColor" strokeWidth="1.5"/>
                <line x1="115" y1="100" x2="165" y2="100" stroke="currentColor" strokeWidth="1.5"/>
                <line x1="125" y1="140" x2="155" y2="140" stroke="currentColor" strokeWidth="1.5"/>
                <line x1="115" y1="180" x2="165" y2="180" stroke="currentColor" strokeWidth="1.5"/>
                <line x1="125" y1="220" x2="155" y2="220" stroke="currentColor" strokeWidth="1.5"/>
                <line x1="115" y1="260" x2="165" y2="260" stroke="currentColor" strokeWidth="1.5"/>
                <line x1="125" y1="300" x2="155" y2="300" stroke="currentColor" strokeWidth="1.5"/>
                <line x1="115" y1="340" x2="165" y2="340" stroke="currentColor" strokeWidth="1.5"/>
                {/* Flask */}
                <path d="M300 100 L300 160 L270 220 L330 220 L300 160" stroke="currentColor" strokeWidth="2" fill="none"/>
                <ellipse cx="300" cy="230" rx="35" ry="15" stroke="currentColor" strokeWidth="2" fill="none"/>
                <line x1="285" y1="100" x2="315" y2="100" stroke="currentColor" strokeWidth="2"/>
                {/* Bubbles in flask */}
                <circle cx="290" cy="210" r="4" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                <circle cx="305" cy="205" r="3" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                <circle cx="310" cy="215" r="2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                {/* Molecule */}
                <circle cx="350" cy="60" r="8" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                <circle cx="370" cy="45" r="6" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                <circle cx="340" cy="40" r="5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                <line x1="355" y1="55" x2="365" y2="48" stroke="currentColor" strokeWidth="1.5"/>
                <line x1="346" y1="55" x2="343" y2="44" stroke="currentColor" strokeWidth="1.5"/>
                {/* Hexagonal pattern (molecular structure) */}
                <path d="M50 320 L65 310 L80 320 L80 340 L65 350 L50 340 Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                <path d="M80 320 L95 310 L110 320 L110 340 L95 350 L80 340 Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                <path d="M65 300 L80 290 L95 300" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                {/* Warning triangle */}
                <path d="M340 280 L360 310 L320 310 Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                <line x1="340" y1="290" x2="340" y2="300" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="340" cy="305" r="1.5" fill="currentColor"/>
                {/* Dots pattern */}
                <circle cx="40" cy="80" r="2" fill="currentColor"/>
                <circle cx="60" cy="60" r="1.5" fill="currentColor"/>
                <circle cx="30" cy="140" r="2" fill="currentColor"/>
                <circle cx="50" cy="180" r="1.5" fill="currentColor"/>
                <circle cx="20" cy="240" r="2" fill="currentColor"/>
              </svg>
            </div>

            <motion.div
              animate={{ y: [-5, 5, -5], rotate: [0, 3, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-4 right-4 opacity-[0.06]"
            >
              <Activity className="h-32 w-32" strokeWidth={0.5} />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="label-eyebrow relative z-10"
            >
              Severity classification
            </motion.p>
            <ul className="mt-4 space-y-3 relative z-10">
              {(["class_i", "class_ii", "class_iii"] as const).map((k, i) => {
                const m = SEVERITY_META[k];
                const icons = [ShieldAlert, AlertTriangle, Info];
                const Icon = icons[i];
                const barWidths = ["100%", "70%", "40%"];
                const barColors = [
                  "from-class-i to-class-i/60",
                  "from-class-ii to-class-ii/60",
                  "from-class-iii to-class-iii/60",
                ];
                return (
                  <motion.li
                    key={k}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.12, duration: 0.5 }}
                    whileHover={{ x: 4, transition: { duration: 0.2 } }}
                    className="flex gap-3 p-3 -m-3 rounded-md cursor-default group/item hover:bg-muted/30 transition-colors"
                  >
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-sm transition-all duration-300 group-hover/item:scale-110 ${m.className}`}
                      style={{ boxShadow: "none" }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.boxShadow = m.glow;
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.boxShadow = "none";
                      }}
                    >
                      <Icon className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold tracking-wider">{m.label.toUpperCase()}</span>
                      </div>
                      <span className="text-[11px] leading-relaxed text-muted-foreground block mt-0.5">
                        {m.blurb}
                      </span>
                      <div className="mt-1.5 h-1 rounded-full bg-muted/50 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: barWidths[i] }}
                          transition={{ delay: 0.8 + i * 0.15, duration: 0.8, ease: "easeOut" }}
                          className={`h-full rounded-full bg-gradient-to-r ${barColors[i]}`}
                        />
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        </div>
      </motion.section>

      {/* Feature cards */}
      <SectionReveal delay={0.1}>
        <section className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
              whileHover={{ y: -6, scale: 1.02, transition: { duration: 0.25 } }}
              className="glass-card rounded-lg p-5 border border-border relative overflow-hidden group scan-card"
            >
              {/* Background icon */}
              <div className={`absolute -top-4 -right-4 bg-gradient-to-br ${f.color} rounded-full p-6 opacity-60 transition-all duration-500 group-hover:scale-125 group-hover:opacity-80`}>
                <f.IconBg className="h-10 w-10 text-foreground/10" strokeWidth={1} />
              </div>
              {/* Scan line */}
              <div className="scan-line" aria-hidden="true" />
              <div className="relative z-10">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-sm bg-lab/10 border border-lab/20 transition-all duration-300 group-hover:bg-lab/20 group-hover:border-lab/40 group-hover:shadow-lg group-hover:shadow-lab/10">
                  <f.icon className="h-4.5 w-4.5 text-lab transition-transform duration-300 group-hover:scale-110" />
                </div>
                <h3 className="text-sm font-semibold tracking-tight">{f.title}</h3>
                <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </section>
      </SectionReveal>

      {/* Filters */}
      <SectionReveal delay={0.15}>
        <section className="mt-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 max-w-xl group">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-lab" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search product, brand, batch code, hazard…"
              className="pl-9 h-10 rounded-sm font-mono text-sm transition-all duration-300 focus:ring-2 focus:ring-lab/20 focus:border-lab/50 hover:border-foreground/20 glass-card"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <Select value={severity} onValueChange={setSeverity}>
              <SelectTrigger className="w-[160px] h-10 rounded-sm glass-card transition-all duration-200 hover:border-foreground/20">
                <SelectValue placeholder="Severity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All severities</SelectItem>
                <SelectItem value="class_i">Class I</SelectItem>
                <SelectItem value="class_ii">Class II</SelectItem>
                <SelectItem value="class_iii">Class III</SelectItem>
              </SelectContent>
            </Select>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="w-[160px] h-10 rounded-sm glass-card transition-all duration-200 hover:border-foreground/20">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All statuses</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="ongoing">Ongoing</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="terminated">Terminated</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </section>
      </SectionReveal>

      {/* Feed */}
      <section className="mt-6">
        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive rounded-sm"
          >
            {error}
          </motion.div>
        )}
        {recalls === null && !error && (
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
            {[0, 1, 2, 3].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="h-56 border border-border glass-card rounded-lg overflow-hidden relative scan-card"
              >
                <div className="skeleton-shimmer absolute inset-0" />
              </motion.div>
            ))}
          </div>
        )}
        {recalls !== null && filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="border border-dashed border-border glass-card rounded-lg p-10 text-center text-sm text-muted-foreground"
          >
            <Zap className="h-8 w-8 mx-auto mb-3 text-muted-foreground/40" />
            No recall notices match the current filters.
          </motion.div>
        )}
        <AnimatePresence mode="popLayout">
          <ul className="grid gap-4 grid-cols-1 md:grid-cols-2">
            {filtered.map((r, i) => (
              <RecallCard key={r.id} r={r} index={i} />
            ))}
          </ul>
        </AnimatePresence>
      </section>

      <SectionReveal delay={0.2}>
        <p className="mt-10 text-xs text-muted-foreground">
          Are you a safety officer?{" "}
          <Link
            to="/auth"
            className="inline-flex items-center gap-1 text-foreground underline underline-offset-4 transition-colors hover:text-lab group"
          >
            Sign in
            <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
          </Link>{" "}
          to issue or amend recall notices.
        </p>
      </SectionReveal>
    </main>
  );
}

function RecallCard({ r, index }: { r: Recall; index: number }) {
  const sev = SEVERITY_META[r.severity];
  const isActive = r.status === "active" || r.status === "ongoing";
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 30, rotateX: -5 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      exit={{ opacity: 0, y: -10, scale: 0.98 }}
      transition={{
        duration: 0.5,
        delay: index * 0.06,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      whileHover={{
        y: -6,
        rotateX: 2,
        rotateY: -1,
        scale: 1.01,
        transition: { duration: 0.3 },
      }}
      style={{ perspective: "800px", transformStyle: "preserve-3d" }}
      className="group relative border border-border glass-card rounded-lg transition-all duration-300 hover:border-foreground/30 hover:shadow-2xl hover:shadow-foreground/5 overflow-hidden cursor-default scan-card"
    >
      {/* horizontal scanning line */}
      <div className="scan-line" aria-hidden="true" />

      {/* top severity bar */}
      <div
        className={`absolute top-0 left-0 w-full h-1 ${sev.className} z-20 transition-all duration-300 group-hover:h-1.5`}
      />

      {/* Image section */}
      {r.image_url ? (
        <div className="relative h-44 overflow-hidden">
          <img
            src={r.image_url}
            alt={r.product_name}
            loading="lazy"
            className="h-full w-full object-cover grayscale-[15%] transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
          <div className="absolute top-3 left-3 flex items-center gap-2 z-10">
            <span
              className={`inline-flex items-center gap-1.5 rounded-sm px-2 py-1 text-[10px] font-semibold tracking-wider backdrop-blur-sm ${sev.className}`}
            >
              <sev.Icon className="h-3 w-3" strokeWidth={2.5} />
              {sev.label.toUpperCase()}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-sm border px-2 py-1 text-[10px] font-medium tracking-wider mono backdrop-blur-sm ${
                isActive
                  ? "border-lab/40 text-lab bg-lab/10"
                  : "border-border/50 text-muted-foreground bg-background/30"
              }`}
            >
              {isActive && (
                <span className="h-1.5 w-1.5 rounded-full bg-lab animate-pulse" />
              )}
              {STATUS_LABEL[r.status].toUpperCase()}
            </span>
          </div>
          <div className="absolute bottom-3 left-3 mono text-[11px] text-white/80 drop-shadow-sm z-10">
            {r.recall_number}
          </div>
        </div>
      ) : (
        <div className="relative h-24 bg-muted/40 flex items-center justify-center">
          <FlaskConical className="h-10 w-10 text-muted-foreground/20" />
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-sm px-2 py-1 text-[10px] font-semibold tracking-wider ${sev.className}`}
            >
              <sev.Icon className="h-3 w-3" strokeWidth={2.5} />
              {sev.label.toUpperCase()}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-sm border px-2 py-1 text-[10px] font-medium tracking-wider mono ${
                isActive
                  ? "border-lab/40 text-lab bg-lab/5"
                  : "border-border text-muted-foreground"
              }`}
            >
              {isActive && (
                <span className="h-1.5 w-1.5 rounded-full bg-lab animate-pulse" />
              )}
              {STATUS_LABEL[r.status].toUpperCase()}
            </span>
          </div>
          <div className="absolute bottom-3 left-3 mono text-[11px] text-muted-foreground">
            {r.recall_number}
          </div>
        </div>
      )}

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <p className="label-eyebrow">{r.category}</p>
            <h3 className="mt-1 text-base font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-lab truncate">
              {r.product_name}
            </h3>
            <p className="text-sm text-muted-foreground truncate">{r.brand}</p>
          </div>
          <div className="text-right shrink-0">
            <div className="mono text-[11px] text-muted-foreground">
              {new Date(r.recall_date).toISOString().slice(0, 10)}
            </div>
          </div>
        </div>

        <p className="mt-3 text-sm text-foreground/80 leading-relaxed line-clamp-2">
          {r.reason}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-sm bg-muted/60 px-2 py-0.5 text-[10px] font-medium mono text-muted-foreground">
            <Zap className="h-2.5 w-2.5" />
            {r.hazard_type}
          </span>
          <span className="inline-flex items-center gap-1 rounded-sm bg-muted/60 px-2 py-0.5 text-[10px] font-medium mono text-muted-foreground">
            <MapPin className="h-2.5 w-2.5" />
            {r.distribution_area}
          </span>
          {r.batch_codes && (
            <span className="inline-flex items-center rounded-sm bg-muted/60 px-2 py-0.5 text-[10px] font-medium mono text-muted-foreground">
              {r.batch_codes}
            </span>
          )}
        </div>

        {r.company_contact && (
          <div className="mt-3 pt-3 border-t border-border/50">
            <span className="label-eyebrow" style={{ fontSize: 9 }}>
              Contact
            </span>
            <p className="mt-0.5 mono text-xs text-muted-foreground">
              {r.company_contact}
            </p>
          </div>
        )}
      </div>
    </motion.li>
  );
}
