import { useEffect, useMemo, useRef, useState } from "react";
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
  const [statusText, setStatusText] = useState("INITIALIZING PV ARRAY");
  const [isBusy, setIsBusy] = useState(true);
  const [replayNonce, setReplayNonce] = useState(0);
  const timersRef = useRef<number[]>([]);

  const circuitIds = useMemo(
    () => getCircuitIds(mode, page, buildSlug),
    [mode, page, buildSlug]
  );

  const clearTimers = () => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  };

  useEffect(() => {
    clearTimers();

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion && replayNonce === 0) {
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

    schedule(60, () => {
      setSolarStage(1);
      setStatusText("PV ARRAY · 6.6 kWp ONLINE");
    });
    schedule(210, () => {
      setSolarStage(2);
      setStatusText("MPPT · DC-DC LOCK");
    });
    schedule(360, () => {
      setSolarStage(3);
      setStatusText("LiFePO4 · 48V BUS READY");
    });
    schedule(510, () => {
      setSolarStage(4);
      setStatusText("INVERTER · 230V AC PURE SINE");
    });

    let cursorMs = 660;
    circuitIds.forEach((cid, idx) => {
      const num = String(idx + 1).padStart(2, "0");
      schedule(cursorMs, () => {
        setActiveCircuitId(cid);
        setStatusText(`ENERGIZING CKT-${num}`);
      });
      schedule(cursorMs + 210, () => {
        setEnergizedIds((prev) => {
          const next = new Set(prev);
          next.add(cid);
          return next;
        });
      });
      cursorMs += 330;
    });

    schedule(cursorMs + 140, () => {
      setActiveCircuitId(null);
      setIsBusy(false);
      setStatusText("GRID ONLINE · 230V AC");
    });

    return () => clearTimers();
  }, [circuitIds, replayNonce]);

  const handlePowerAll = () => {
    clearTimers();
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
      {/* Personal Portfolio Mode Switcher */}
      <div className="bg-amber-500 text-slate-950 px-4 py-2 text-xs font-medium">
        <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold uppercase tracking-wider">
              Aderoju Personal Portfolio
            </span>
            <span className="hidden sm:inline text-slate-950/75">
              Compare single-page and multi-page layouts:
            </span>
          </div>

          <div className="inline-flex rounded-lg bg-slate-950/15 p-0.5">
            <button
              type="button"
              onClick={() => switchMode("single")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                mode === "single"
                  ? "bg-slate-950 text-white"
                  : "text-slate-950 hover:bg-slate-950/10"
              }`}
            >
              <LayoutList className="h-3.5 w-3.5" />
              Single-Page
            </button>
            <button
              type="button"
              onClick={() => switchMode("multi")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                mode === "multi"
                  ? "bg-slate-950 text-white"
                  : "text-slate-950 hover:bg-slate-950/10"
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              Multi-Page
            </button>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-[#090D12]/95 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() =>
              mode === "single"
                ? document.getElementById("sp-top")?.scrollIntoView({ behavior: "smooth" })
                : navigateMulti("home")
            }
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <div className="h-8 w-8 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center">
              <Zap className="h-4 w-4 fill-current" />
            </div>
            <div>
              <span className="block font-display text-sm font-extrabold text-white leading-none">
                {PROFILE.name}
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400 mt-0.5">
                Solar &amp; Electrical Engineer
              </span>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-6">
            {mode === "single"
              ? singleNav.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="text-sm font-medium text-slate-300 hover:text-white transition"
                  >
                    {item.label}
                  </a>
                ))
              : multiNav.map((item) => (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => navigateMulti(item.route)}
                    className={`text-sm font-medium transition cursor-pointer ${
                      page === item.route
                        ? "text-amber-400"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
          </nav>

          <div className="hidden md:flex items-center">
            <a
              href={PROFILE.companyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-amber-500/60 hover:text-white transition"
            >
              Company Site
              <ArrowUpRight className="h-3.5 w-3.5 text-amber-400" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden rounded-lg border border-slate-800 p-2 text-slate-300 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-800 bg-[#090D12] px-4 py-4 space-y-2">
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
