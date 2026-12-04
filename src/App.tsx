import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Layers, LayoutList, Menu, X, Zap } from "lucide-react";
import { PROFILE } from "./data/personalData";
import { SinglePagePersonal } from "./pages/SinglePagePersonal";
import { MultiPagePersonal, type PersonalPageRoute } from "./pages/MultiPagePersonal";
import { SolarBusLayer, type SolarStage } from "./components/SolarBusLayer";

type DemoMode = "single" | "multi";

const VALID_PAGES: PersonalPageRoute[] = [
  "home",
  "builds",
  "experience",
  "sandbox",
  "contact",
];

function parseHash(): { mode: DemoMode; page: PersonalPageRoute; slug: string | null } {
  const raw = window.location.hash.replace(/^#\/?/, "");
  const parts = raw.split("/").filter(Boolean);
  if (parts[0] === "multi") {
    const candidate = parts[1] as PersonalPageRoute | undefined;
    const page = candidate && VALID_PAGES.includes(candidate) ? candidate : "home";
    const slug = page === "builds" && parts[2] ? parts[2] : null;
    return { mode: "multi", page, slug };
  }
  return { mode: "single", page: "home", slug: null };
}

function getCircuitIds(
  mode: DemoMode,
  page: PersonalPageRoute,
  slug: string | null
): string[] {
  if (mode === "single") {
    return [
      "sp-hero",
      "sp-disciplines",
      "sp-builds",
      "sp-sandbox",
      "sp-experience",
      "sp-contact",
    ];
  }
  if (page === "builds" && slug) {
    return ["mp-build-hero", "mp-build-body"];
  }
  switch (page) {
    case "home":
      return [
        "mp-home-hero",
        "mp-home-disciplines",
        "mp-home-builds",
        "mp-home-sandbox",
      ];
    case "builds":
      return ["mp-builds-hero", "mp-builds-grid"];
    case "experience":
      return ["mp-exp-hero", "mp-exp-body"];
    case "sandbox":
      return ["mp-sandbox-hero", "mp-sandbox-tool"];
    case "contact":
      return ["mp-contact-hero", "mp-contact-body"];
  }
}

export default function App() {
  const initial = parseHash();
  const [mode, setMode] = useState<DemoMode>(initial.mode);
  const [page, setPage] = useState<PersonalPageRoute>(initial.page);
  const [buildSlug, setBuildSlug] = useState<string | null>(initial.slug);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  const circuitIds = useMemo(
    () => getCircuitIds(mode, page, buildSlug),
    [mode, page, buildSlug]
  );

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
      if (energizedRef.current.size >= circuitIds.length) {
        setStatusText("GRID ONLINE · 230V AC");
      } else {
        setStatusText("SCROLL TO ENERGIZE");
      }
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
    }, 220);

    const t2 = window.setTimeout(() => {
      processingRef.current = false;
      processQueue();
    }, 420);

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

  // Stage 1-4 hardware startup + scroll-triggered IntersectionObserver for circuits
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

    schedule(50, () => {
      setSolarStage(1);
      setStatusText("PV ARRAY · ONLINE");
    });
    schedule(180, () => {
      setSolarStage(2);
      setStatusText("MPPT · DC LOCK");
    });
    schedule(310, () => {
      setSolarStage(3);
      setStatusText("LiFePO4 · BUS READY");
    });
    schedule(440, () => {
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
      { threshold: 0.16, rootMargin: "0px 0px -40px 0px" }
    );

    const raf = window.requestAnimationFrame(() => {
      const nodes = document.querySelectorAll("[data-circuit-target]");
      nodes.forEach((node) => observer.observe(node));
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
    window.scrollTo({ top: 0, behavior: "smooth" });
    setReplayNonce((n) => n + 1);
  };

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHash();
      setMode(parsed.mode);
      setPage(parsed.page);
      setBuildSlug(parsed.slug);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const switchMode = (nextMode: DemoMode) => {
    setMode(nextMode);
    setMobileMenuOpen(false);
    window.location.hash = nextMode === "single" ? "/single" : `/multi/${page}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateMulti = (nextPage: PersonalPageRoute, slug: string | null = null) => {
    setMode("multi");
    setPage(nextPage);
    setBuildSlug(slug);
    setMobileMenuOpen(false);
    window.location.hash = slug ? `/multi/${nextPage}/${slug}` : `/multi/${nextPage}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const circuits = {
    isEnergized: (id: string) => energizedIds.has(id),
    isActive: (id: string) => activeCircuitId === id,
  };

  const singleNav = [
    { label: "Focus", href: "#sp-disciplines" },
    { label: "Builds", href: "#sp-builds" },
    { label: "Sandbox", href: "#sp-sandbox" },
    { label: "Experience", href: "#sp-experience" },
    { label: "Connect", href: "#sp-contact" },
  ];

  const multiNav: Array<{ label: string; route: PersonalPageRoute }> = [
    { label: "Overview", route: "home" },
    { label: "Builds", route: "builds" },
    { label: "Experience", route: "experience" },
    { label: "Sandbox", route: "sandbox" },
    { label: "Connect", route: "contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#090D12] text-slate-100">
      {/* Compact Single Sticky Header with Inline Mode Toggle */}
      <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-[#090D12]/95 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() =>
              mode === "single"
                ? document.getElementById("sp-top")?.scrollIntoView({ behavior: "smooth" })
                : navigateMulti("home")
            }
            className="flex items-center gap-2.5 text-left cursor-pointer shrink-0"
          >
            <div className="h-7 w-7 rounded-md bg-amber-500 text-slate-950 flex items-center justify-center">
              <Zap className="h-4 w-4 fill-current" />
            </div>
            <div>
              <span className="block font-display text-sm font-extrabold text-white leading-none">
                {PROFILE.name}
              </span>
              <span className="block font-mono text-[9.5px] uppercase tracking-wider text-slate-400 mt-0.5">
                Solar &amp; Electrical Engineer
              </span>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-5">
            {mode === "single"
              ? singleNav.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="text-xs font-medium text-slate-300 hover:text-white transition"
                  >
                    {item.label}
                  </a>
                ))
              : multiNav.map((item) => (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => navigateMulti(item.route)}
                    className={`text-xs font-medium transition cursor-pointer ${
                      page === item.route
                        ? "text-amber-400"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
          </nav>

          <div className="hidden sm:flex items-center gap-2.5">
            {/* Compact inline demo layout switcher */}
            <div className="inline-flex rounded-lg border border-slate-800 bg-slate-900/90 p-0.5">
              <button
                type="button"
                onClick={() => switchMode("single")}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium transition cursor-pointer ${
                  mode === "single"
                    ? "bg-amber-500 text-slate-950 font-semibold"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <LayoutList className="h-3 w-3" />
                Single
              </button>
              <button
                type="button"
                onClick={() => switchMode("multi")}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium transition cursor-pointer ${
                  mode === "multi"
                    ? "bg-amber-500 text-slate-950 font-semibold"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Layers className="h-3 w-3" />
                Multi
              </button>
            </div>

            <a
              href={PROFILE.companyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-[11px] font-semibold text-slate-200 hover:border-amber-500/60 hover:text-white transition"
            >
              Company
              <ArrowUpRight className="h-3 w-3 text-amber-400" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            className="lg:hidden rounded-lg border border-slate-800 p-1.5 text-slate-300 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-800 bg-[#090D12] px-4 py-4 space-y-2">
            <div className="flex gap-2 pb-2 border-b border-slate-800">
              <button
                type="button"
                onClick={() => switchMode("single")}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold cursor-pointer ${
                  mode === "single"
                    ? "bg-amber-500 text-slate-950"
                    : "border border-slate-800 text-slate-300"
                }`}
              >
                <LayoutList className="h-3.5 w-3.5" />
                Single-Page
              </button>
              <button
                type="button"
                onClick={() => switchMode("multi")}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold cursor-pointer ${
                  mode === "multi"
                    ? "bg-amber-500 text-slate-950"
                    : "border border-slate-800 text-slate-300"
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                Multi-Page
              </button>
            </div>
            {mode === "single"
              ? singleNav.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-slate-900"
                  >
                    {item.label}
                  </a>
                ))
              : multiNav.map((item) => (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => navigateMulti(item.route)}
                    className={`block w-full text-left rounded-lg px-3 py-2 text-sm cursor-pointer ${
                      page === item.route
                        ? "bg-amber-500/15 text-amber-400"
                        : "text-slate-200 hover:bg-slate-900"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
            <a
              href={PROFILE.companyUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 flex items-center justify-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs font-semibold text-amber-300"
            >
              Visit {PROFILE.companyName}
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
        {mode === "single" ? (
          <SinglePagePersonal circuits={circuits} />
        ) : (
          <MultiPagePersonal
            page={page}
            buildSlug={buildSlug}
            onNavigate={navigateMulti}
            circuits={circuits}
          />
        )}
      </main>

      <footer className="bg-[#06090D] border-t border-slate-800/90 text-slate-500 py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4 text-xs">
          <span>
            © {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.title}
          </span>
          <a
            href={PROFILE.companyUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono text-amber-400 hover:text-amber-300"
          >
            {PROFILE.companyName}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>
    </div>
  );
}
