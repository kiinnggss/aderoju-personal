import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Menu, RotateCcw, X, Zap } from "lucide-react";
import { useLivePortfolio } from "./data/useLivePortfolio";
import { SinglePagePersonal } from "./pages/SinglePagePersonal";
import { SolarBusLayer, type SolarStage } from "./components/SolarBusLayer";
import { StudioChrome } from "./components/StudioMotion";

const SINGLE_CIRCUIT_IDS = [
  "sp-hero",
  "sp-disciplines",
  "sp-gallery",
  "sp-builds",
  "sp-sandbox",
  "sp-experience",
  "sp-contact",
];

const NAV_ITEMS = [
  { label: "Focus", href: "#sp-disciplines", id: "sp-disciplines" },
  { label: "Gallery", href: "#sp-gallery", id: "sp-gallery" },
  { label: "Builds", href: "#sp-builds", id: "sp-builds" },
  { label: "Sandbox", href: "#sp-sandbox", id: "sp-sandbox" },
  { label: "Experience", href: "#sp-experience", id: "sp-experience" },
  { label: "Connect", href: "#sp-contact", id: "sp-contact" },
];

export default function App() {
  const { profile } = useLivePortfolio();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("");

  const [solarStage, setSolarStage] = useState<SolarStage>(0);
  const [energizedIds, setEnergizedIds] = useState<Set<string>>(new Set());
  const [activeCircuitId, setActiveCircuitId] = useState<string | null>(null);
  const [statusText, setStatusText] = useState("PV ARRAY · 6.6 kWp");
  const [isBusy, setIsBusy] = useState(true);
  const [replayNonce, setReplayNonce] = useState(0);

  const timersRef = useRef<number[]>([]);
  const busReadyRef = useRef(false);
  const queueRef = useRef<string[]>([]);
  const queuedSetRef = useRef<Set<string>>(new Set());
  const energizedRef = useRef<Set<string>>(new Set());
  const processingRef = useRef(false);

  const circuitIds = useMemo(() => SINGLE_CIRCUIT_IDS, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 32);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);

      let current = "";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 165) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const clearTimers = () => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  };

  const processQueue = useCallback(() => {
    if (!busReadyRef.current || processingRef.current) return;
    const nextId = queueRef.current.shift();
    if (!nextId) {
      setActiveCircuitId(null);
      setIsBusy(false);
      setStatusText(
        energizedRef.current.size >= circuitIds.length
          ? "GRID ONLINE · 230V AC"
          : "SCROLL TO ENERGIZE"
      );
      return;
    }

    if (energizedRef.current.has(nextId)) {
      processQueue();
      return;
    }

    processingRef.current = true;
    setIsBusy(true);
    setActiveCircuitId(nextId);
    const idx = Math.max(0, circuitIds.indexOf(nextId)) + 1;
    setStatusText(`ENERGIZING CKT-${String(idx).padStart(2, "0")}`);

    const t1 = window.setTimeout(() => {
      energizedRef.current.add(nextId);
      setEnergizedIds(new Set(energizedRef.current));
    }, 200);

    const t2 = window.setTimeout(() => {
      processingRef.current = false;
      processQueue();
    }, 380);

    timersRef.current.push(t1, t2);
  }, [circuitIds]);

  const enqueueCircuit = useCallback(
    (cid: string) => {
      if (energizedRef.current.has(cid) || queuedSetRef.current.has(cid)) return;
      queuedSetRef.current.add(cid);
      queueRef.current.push(cid);
      processQueue();
    },
    [processQueue]
  );

  useEffect(() => {
    clearTimers();
    busReadyRef.current = false;
    queueRef.current = [];
    queuedSetRef.current = new Set();
    energizedRef.current = new Set();
    processingRef.current = false;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion && replayNonce === 0) {
      busReadyRef.current = true;
      energizedRef.current = new Set(circuitIds);
      setSolarStage(4);
      setEnergizedIds(new Set(circuitIds));
      setActiveCircuitId(null);
      setStatusText("GRID ONLINE · 230V AC");
      setIsBusy(false);
      return;
    }

    setSolarStage(0);
    setEnergizedIds(new Set());
    setActiveCircuitId(null);
    setIsBusy(true);
    setStatusText("PV ARRAY · 6.6 kWp");

    const schedule = (ms: number, fn: () => void) => {
      timersRef.current.push(window.setTimeout(fn, ms));
    };

    schedule(40, () => {
      setSolarStage(1);
      setStatusText("PV ARRAY · ONLINE");
    });
    schedule(160, () => {
      setSolarStage(2);
      setStatusText("MPPT · DC LOCK");
    });
    schedule(280, () => {
      setSolarStage(3);
      setStatusText("LiFePO4 · BUS READY");
    });
    schedule(400, () => {
      setSolarStage(4);
      setStatusText("INVERTER · 230V AC");
      busReadyRef.current = true;
      if (circuitIds[0]) enqueueCircuit(circuitIds[0]);
      processQueue();
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cid = entry.target.getAttribute("data-circuit-target");
            if (cid) enqueueCircuit(cid);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    const raf = window.requestAnimationFrame(() => {
      document.querySelectorAll("[data-circuit-target]").forEach((node) => observer.observe(node));
    });

    return () => {
      window.cancelAnimationFrame(raf);
      observer.disconnect();
      clearTimers();
    };
  }, [circuitIds, replayNonce, enqueueCircuit, processQueue]);

  const handlePowerAll = () => {
    clearTimers();
    busReadyRef.current = true;
    queueRef.current = [];
    processingRef.current = false;
    energizedRef.current = new Set(circuitIds);
    setSolarStage(4);
    setEnergizedIds(new Set(circuitIds));
    setActiveCircuitId(null);
    setIsBusy(false);
    setStatusText("GRID ONLINE · 230V AC");
  };

  const handleReplay = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    setReplayNonce((n) => n + 1);
  };

  const circuits = {
    isEnergized: (id: string) => energizedIds.has(id),
    isActive: (id: string) => activeCircuitId === id,
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#06090D] text-slate-100">
      <StudioChrome />

      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          isScrolled
            ? "border-amber-500/30 bg-[#06090D]/80 backdrop-blur-xl shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
            : "border-white/10 bg-[#06090D]/95 backdrop-blur-md"
        }`}
      >
        <div
          className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 transition-all duration-300 ${
            isScrolled ? "min-h-[56px]" : "min-h-[70px]"
          }`}
        >
          <a href="#sp-top" className="flex items-center gap-2.5 shrink-0 group">
            <div className="h-8 w-8 rounded-md bg-amber-500 text-slate-950 flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.35)]">
              <Zap className="h-4 w-4 fill-current" />
            </div>
            <div>
              <span className="block font-display text-base font-extrabold uppercase tracking-wide text-white leading-none">
                {profile.name}
              </span>
              <span className="block font-mono text-[9.5px] uppercase tracking-widest text-amber-400/90 mt-0.5">
                Solar &amp; Electrical Engineer
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-xs font-medium tracking-wide transition ${
                    active ? "text-amber-300" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-amber-400 transition-transform duration-200 origin-left ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <a
            href={profile.companyUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[11px] font-semibold text-slate-200 hover:border-amber-400/60 hover:text-white transition"
          >
            Company Site
            <ArrowUpRight className="h-3 w-3 text-amber-400" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden rounded-lg border border-white/15 p-1.5 text-slate-300 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Hairline scroll-progress indicator */}
        <div
          aria-hidden="true"
          className="absolute left-0 bottom-0 h-[2px] w-full origin-left bg-gradient-to-r from-amber-600 via-amber-400 to-yellow-200 pointer-events-none"
          style={{ transform: `scaleX(${scrollProgress.toFixed(4)})` }}
        />

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#06090D]/98 px-4 py-4 space-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block rounded-lg px-3 py-2 text-sm ${
                  activeSection === item.id
                    ? "bg-amber-500/15 text-amber-300"
                    : "text-slate-200 hover:bg-white/5"
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href={profile.companyUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 flex items-center justify-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs font-semibold text-amber-300"
            >
              Visit {profile.companyName}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
      </header>

      <SolarBusLayer
        activeCircuitId={activeCircuitId}
        solarStage={solarStage}
        energizedCount={energizedIds.size}
        totalCount={circuitIds.length}
        statusText={statusText}
        isBusy={isBusy}
        onPowerAll={handlePowerAll}
        onReplay={handleReplay}
      />

      <main className="flex-1">
        <SinglePagePersonal circuits={circuits} />
      </main>

      <footer className="bg-[#05070B] border-t border-white/10 text-slate-400 pt-8 pb-20 sm:pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4 text-xs">
          <span>
            © {new Date().getFullYear()} {profile.fullName} · {profile.title}
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-400 hover:text-amber-300 transition cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay Build
            </button>
            <a
              href={profile.companyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-amber-400 hover:text-amber-300"
            >
              {profile.companyName}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
