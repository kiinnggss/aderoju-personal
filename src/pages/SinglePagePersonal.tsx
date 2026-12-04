import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BatteryCharging,
  Building2,
  CheckCircle2,
  Cpu,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Sun,
  Wrench,
  Zap,
} from "lucide-react";
import {
  DISCIPLINES,
  HARDWARE_ECOSYSTEM,
  type BuildCategory,
  type EngineeringBuild,
} from "../data/personalData";
import { useLivePortfolio } from "../data/useLivePortfolio";
import { CircuitBlock } from "../components/CircuitBlock";
import { SizingSandbox } from "../components/SizingSandbox";
import { BuildLogModal } from "../components/BuildLogModal";

export interface CircuitControl {
  isEnergized: (id: string) => boolean;
  isActive: (id: string) => boolean;
}

interface SinglePagePersonalProps {
  circuits: CircuitControl;
}

const DISCIPLINE_ICONS = [Sun, BatteryCharging, Zap, Wrench];
const CATEGORIES: Array<"All" | BuildCategory> = [
  "All",
  "Solar",
  "Inverters",
  "Electrical",
  "Commercial",
];

export function SinglePagePersonal({ circuits }: SinglePagePersonalProps) {
  const {
    profile: PROFILE,
    portraitUrl,
    metrics: METRICS,
    builds: BUILDS,
    milestones: CAREER_TIMELINE,
    credentials: CREDENTIALS,
  } = useLivePortfolio();
  const [activeCategory, setActiveCategory] = useState<"All" | BuildCategory>("All");
  const [selectedBuild, setSelectedBuild] = useState<EngineeringBuild | null>(null);

  const filteredBuilds =
    activeCategory === "All"
      ? BUILDS
      : BUILDS.filter((b) => b.category === activeCategory);

  return (
    <div>
      {/* Hero: Founder-first personal introduction */}
      <CircuitBlock
        circuitId="sp-hero"
        circuitCode="CKT-01 · PROFILE"
        voltageLabel="48V DC / 230V AC"
        energized={circuits.isEnergized("sp-hero")}
        active={circuits.isActive("sp-hero")}
      >
        <section id="sp-top" className="relative bg-[#090D12] spec-grid-bg">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-14 pb-16 lg:pt-20 lg:pb-20">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-mono uppercase tracking-wider text-amber-300 mb-6">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  {PROFILE.subtitle} · {PROFILE.location}
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.05] mb-4">
                  {PROFILE.fullName}
                </h1>
                <p className="font-mono text-sm sm:text-base text-amber-400 mb-5">
                  {PROFILE.title}
                </p>

                <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mb-8">
                  {PROFILE.bio}
                </p>

                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href="#sp-builds"
                    className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition"
                  >
                    Selected Builds
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.companyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-100 hover:border-amber-500/60 hover:text-white transition"
                  >
                    Visit {PROFILE.companyName}
                    <ArrowUpRight className="h-4 w-4 text-amber-400" />
                  </a>
                  <a
                    href="#sp-contact"
                    className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-slate-400 hover:text-white transition"
                  >
                    Connect
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-[#0E141B] shadow-2xl">
                  <img
                    src="./images/hero-inverter-wall.jpg"
                    alt="Symmetrical 10 kVA hybrid solar inverter and lithium battery wall installation"
                    className="w-full aspect-[4/3] object-cover"
                  />
                  <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-white/10 bg-[#090D12]/90 backdrop-blur-md p-3.5 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-amber-400">
                        Signature Build · Lekki Phase 1
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-white">
                        10 kVA Dual-MPPT Hybrid · 15.36 kWh LiFePO4
                      </p>
                    </div>
                    <span className="rounded bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 font-mono text-[10px] text-emerald-300 shrink-0">
                      6.6 kWp
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-14 pt-8 border-t border-slate-800/90 grid grid-cols-2 lg:grid-cols-4 gap-6">
              {METRICS.map((m) => (
                <div key={m.label}>
                  <p className="font-mono text-2xl font-bold text-white">{m.value}</p>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </CircuitBlock>

      {/* Engineering Focus (not a service price list) */}
      <CircuitBlock
        circuitId="sp-disciplines"
        circuitCode="CKT-02 · DISCIPLINES"
        energized={circuits.isEnergized("sp-disciplines")}
        active={circuits.isActive("sp-disciplines")}
      >
        <section id="sp-disciplines" className="py-16 sm:py-20 bg-[#0C1118] border-t border-slate-800/90">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
                Engineering Focus
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
                What I design, test, and commission.
              </h2>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                My work sits where solar power electronics meet practical electrical installation.
                Every build is engineered for clean wiring, predictable autonomy, and verifiable safety.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {DISCIPLINES.map((item, idx) => {
                const Icon = DISCIPLINE_ICONS[idx % DISCIPLINE_ICONS.length];
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-slate-800 bg-[#090D12] p-6 sm:p-7 flex flex-col justify-between hover:border-slate-700 transition"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <div className="h-10 w-10 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-400 flex items-center justify-center">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                          {item.standardsTag}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-sm text-slate-400 leading-relaxed mb-5">
                        {item.summary}
                      </p>
                    </div>
                    <ul className="space-y-2 pt-4 border-t border-slate-800/80 text-xs sm:text-sm text-slate-300">
                      {item.focusPoints.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </CircuitBlock>

      {/* Selected Builds — Crisp Light Editorial Band for Visual Contrast */}
      <CircuitBlock
        circuitId="sp-builds"
        circuitCode="CKT-03 · BUILD LOG"
        energized={circuits.isEnergized("sp-builds")}
        active={circuits.isActive("sp-builds")}
      >
        <section id="sp-builds" className="py-16 sm:py-20 bg-[#F4F5F7] text-slate-950 border-y border-slate-200">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-700 mb-2">
                  Selected Engineering Builds
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-950">
                  Field logs and commissioned architectures.
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-lg px-3.5 py-2 font-mono text-xs transition cursor-pointer ${
                      activeCategory === cat
                        ? "bg-slate-950 text-white font-semibold"
                        : "border border-slate-300 bg-white text-slate-700 hover:border-slate-500"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-7">
              {filteredBuilds.map((build) => (
                <article
                  key={build.slug}
                  onClick={() => setSelectedBuild(build)}
                  className="group cursor-pointer rounded-2xl border border-slate-200 bg-white overflow-hidden hover:border-slate-400 hover:shadow-lg transition"
                >
                  <div className="aspect-[16/10] bg-slate-900 overflow-hidden relative">
                    <img
                      src={build.image}
                      alt={build.title}
                      className="h-full w-full object-cover group-hover:scale-[1.03] transition duration-500"
                    />
                    <span className="absolute top-3 left-3 rounded bg-slate-950/90 px-2.5 py-1 font-mono text-[10px] uppercase text-amber-400">
                      {build.category} · {build.year}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                      <span className="font-mono font-semibold text-amber-700">{build.role}</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {build.location}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-950 group-hover:text-amber-700 transition mb-2">
                      {build.title}
                    </h3>
                    <p className="text-sm text-slate-600 mb-5">{build.summary}</p>

                    <div className="grid grid-cols-3 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-xs mb-4">
                      <div>
                        <span className="block text-[10px] uppercase text-slate-400">
                          Inverter
                        </span>
                        <span className="font-semibold text-slate-900">
                          {build.inverterSpec}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase text-slate-400">
                          Storage
                        </span>
                        <span className="font-semibold text-slate-900">
                          {build.storageSpec}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase text-slate-400">
                          Outcome
                        </span>
                        <span className="font-semibold text-emerald-700">
                          {build.outcomeMetric}
                        </span>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider font-semibold text-slate-950 group-hover:text-amber-700">
                      Open engineering log
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </CircuitBlock>

      {/* Engineering Sizing Sandbox */}
      <CircuitBlock
        circuitId="sp-sandbox"
        circuitCode="CKT-04 · SIZING SANDBOX"
        voltageLabel="MPPT CALC"
        energized={circuits.isEnergized("sp-sandbox")}
        active={circuits.isActive("sp-sandbox")}
      >
        <section id="sp-sandbox" className="py-16 sm:py-20 bg-[#0C1118] border-t border-slate-800/90">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
                Interactive Reference Tool
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
                Explore how I size hybrid solar plants.
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                Adjust connected appliances and backup autonomy to inspect peak load, diversity
                factor, inverter rating, 48V LiFePO4 storage, solar array capacity, and DC cable gauge.
              </p>
            </div>
            <SizingSandbox />
          </div>
        </section>
      </CircuitBlock>

      {/* Experience & Credentials */}
      <CircuitBlock
        circuitId="sp-experience"
        circuitCode="CKT-05 · EXPERIENCE"
        energized={circuits.isEnergized("sp-experience")}
        active={circuits.isActive("sp-experience")}
      >
        <section id="sp-experience" className="py-16 sm:py-20 bg-[#090D12] border-t border-slate-800/90">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
                  Experience &amp; Background
                </p>
                <h2 className="text-3xl font-bold text-white mb-4">
                  Nine years in the field, from panels to full hybrid plants.
                </h2>
                <p className="text-sm sm:text-base text-slate-400 leading-relaxed mb-10">
                  {PROFILE.extendedBio}
                </p>

                <div className="space-y-8 border-l border-slate-800 pl-6">
                  {CAREER_TIMELINE.map((item) => (
                    <div key={item.period} className="relative">
                      <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-amber-400 ring-4 ring-[#090D12]" />
                      <p className="font-mono text-xs text-amber-400">{item.period}</p>
                      <h3 className="text-lg font-bold text-white mt-1">{item.role}</h3>
                      <p className="text-xs font-mono text-slate-400 mb-2">
                        {item.organization}
                      </p>
                      <p className="text-sm text-slate-300 leading-relaxed mb-3">
                        {item.summary}
                      </p>
                      <ul className="space-y-1.5 text-xs text-slate-400">
                        {item.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <span className="text-amber-500 mt-0.5">›</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6">
                {portraitUrl ? (
                  <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0E141B]">
                    <img
                      src={portraitUrl}
                      alt={PROFILE.fullName}
                      className="w-full aspect-[4/5] object-cover"
                    />
                  </div>
                ) : (
                  <div className="rounded-2xl border border-dashed border-slate-700 bg-[#0E141B] p-6 flex items-center gap-4">
                    <div className="h-14 w-14 rounded-xl border border-amber-500/30 bg-amber-500/10 flex items-center justify-center font-display text-lg font-bold text-amber-400 shrink-0">
                      EA
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-amber-400">
                        Portrait Slot
                      </p>
                      <p className="text-sm font-semibold text-white">
                        {PROFILE.fullName} · Real Headshot
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Upload your headshot in the Admin Studio to display it here.
                      </p>
                    </div>
                  </div>
                )}

                <div className="rounded-2xl border border-slate-800 bg-[#0E141B] p-6">
                  <div className="flex items-center gap-2 text-amber-400 mb-4">
                    <Award className="h-4 w-4" />
                    <h3 className="font-mono text-xs uppercase tracking-wider">
                      Credentials &amp; Standards
                    </h3>
                  </div>
                  <ul className="space-y-3 text-sm text-slate-300">
                    {CREDENTIALS.map((cred) => (
                      <li key={cred} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                        <span>{cred}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-[#0E141B] p-6">
                  <div className="flex items-center gap-2 text-amber-400 mb-4">
                    <Cpu className="h-4 w-4" />
                    <h3 className="font-mono text-xs uppercase tracking-wider">
                      Hardware Ecosystem
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {HARDWARE_ECOSYSTEM.map((brand) => (
                      <span
                        key={brand}
                        className="rounded-md border border-slate-800 bg-[#090D12] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </CircuitBlock>

      {/* Personal Contact + Clean Company Handoff */}
      <CircuitBlock
        circuitId="sp-contact"
        circuitCode="CKT-06 · CONNECT"
        energized={circuits.isEnergized("sp-contact")}
        active={circuits.isActive("sp-contact")}
      >
        <section id="sp-contact" className="py-16 sm:py-20 bg-[#0C1118] border-t border-slate-800/90">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-[#090D12] p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
                    Direct Contact
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                    Connect with {PROFILE.name} directly.
                  </h2>
                  <p className="text-sm sm:text-base text-slate-400 leading-relaxed mb-7">
                    Open to engineering consultations, technical partnerships, speaking
                    invitations, and complex residential or commercial power advisory.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition"
                  >
                    <Mail className="h-4 w-4" />
                    {PROFILE.email}
                  </a>
                  <a
                    href={`https://wa.me/${PROFILE.whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-300 hover:bg-emerald-500/20 transition"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-sm font-semibold text-slate-200 hover:border-slate-500 transition"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <div className="h-10 w-10 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center mb-4">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <p className="font-mono text-xs uppercase tracking-wider text-amber-400 mb-2">
                    Company &amp; Project Bookings
                  </p>
                  <h3 className="text-xl font-bold text-white mb-2">
                    Need an installation or formal quote?
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    Site audits, commercial proposals, and turnkey installations are handled
                    through my company, {PROFILE.companyName}.
                  </p>
                </div>

                <a
                  href={PROFILE.companyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-amber-500/50 bg-[#090D12] px-5 py-3 text-sm font-semibold text-amber-300 hover:bg-amber-500 hover:text-slate-950 transition"
                >
                  Visit {PROFILE.companyName}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </CircuitBlock>

      <BuildLogModal build={selectedBuild} onClose={() => setSelectedBuild(null)} />
    </div>
  );
}
