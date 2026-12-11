import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BatteryCharging,
  Building2,
  CheckCircle2,
  Cpu,
  Mail,
  MapPin,
  MessageCircle,
  PlayCircle,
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
import { HERO_SOLAR_IMG } from "../data/bundledAssets";
import { useLivePortfolio } from "../data/useLivePortfolio";
import { CircuitBlock } from "../components/CircuitBlock";
import { SizingSandbox } from "../components/SizingSandbox";
import { BuildLogModal } from "../components/BuildLogModal";
import { FieldPhotoAccordion, SpotlightCard } from "../components/StudioMotion";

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
      {/* Hero: Grounded solar directional lighting, architectural grid, and founder portrait */}
      <CircuitBlock
        circuitId="sp-hero"
        circuitCode="CKT-01 · PROFILE"
        voltageLabel="48V DC / 230V AC"
        energized={circuits.isEnergized("sp-hero")}
        active={circuits.isActive("sp-hero")}
      >
        <section id="sp-top" className="relative overflow-hidden bg-[#06090D] spec-grid-bg">
          <div aria-hidden="true" className="hero-shafts pointer-events-none absolute inset-0" />
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute -right-10 top-6 font-display text-[120px] sm:text-[190px] font-extrabold uppercase leading-none tracking-tight text-white/[0.025]"
          >
            230V · 50Hz
          </div>

          <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-14 pb-16 lg:pt-20 lg:pb-24">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/10 px-3.5 py-1 text-[11px] font-mono uppercase tracking-wider text-amber-300 mb-6 backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  {PROFILE.subtitle}
                </div>

                <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-extrabold uppercase text-white leading-[0.98] mb-4">
                  {PROFILE.fullName}
                </h1>
                <p className="font-mono text-xs sm:text-sm uppercase tracking-widest text-amber-400 mb-5">
                  {PROFILE.title} · Field-Commissioned Since 2018
                </p>

                <p className="text-sm sm:text-base lg:text-[17px] text-slate-300 leading-relaxed max-w-[64ch] mb-8">
                  {PROFILE.bio}
                </p>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                  <a
                    href="#sp-builds"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_10px_28px_rgba(245,158,11,0.24)] hover:bg-amber-400 transition"
                  >
                    Inspect Engineering Builds
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.companyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-slate-100 hover:border-amber-400/60 hover:text-white transition"
                  >
                    Visit {PROFILE.companyName}
                    <ArrowUpRight className="h-4 w-4 text-amber-400" />
                  </a>
                  <a
                    href="#sp-contact"
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-sm font-medium text-slate-400 hover:text-white transition"
                  >
                    Direct Contact
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative mx-auto max-w-[320px] sm:max-w-md lg:max-w-none rounded-2xl overflow-hidden border border-white/15 bg-[#0C1219] shadow-[0_24px_64px_rgba(0,0,0,0.6)]">
                  <img
                    src={portraitUrl}
                    alt={PROFILE.fullName}
                    loading="eager"
                    decoding="sync"
                    fetchPriority="high"
                    className="w-full aspect-[4/5] object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#06090D]/90 via-[#06090D]/30 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-white/15 bg-[#06090D]/88 backdrop-blur-md p-3 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-amber-400 truncate">
                        Founder &amp; CEO
                      </p>
                      <p className="text-xs font-semibold text-white truncate">
                        {PROFILE.companyName}
                      </p>
                    </div>
                    <span className="rounded bg-emerald-500/15 border border-emerald-400/35 px-2 py-0.5 font-mono text-[10px] text-emerald-300 shrink-0">
                      EST. 2018
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {METRICS.map((m, idx) => (
                <SpotlightCard
                  key={m.label}
                  className="rounded-xl border border-white/10 bg-white/[0.025] p-4 sm:p-5"
                >
                  <p className="font-mono text-[10px] uppercase tracking-widest text-amber-400/80 mb-1">
                    0{idx + 1}
                  </p>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-white leading-none">
                    {m.value}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1.5">{m.label}</p>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>
      </CircuitBlock>

      {/* Engineering Focus — Dark Cursor-Spotlight Band */}
      <CircuitBlock
        circuitId="sp-disciplines"
        circuitCode="CKT-02 · DISCIPLINES"
        energized={circuits.isEnergized("sp-disciplines")}
        active={circuits.isActive("sp-disciplines")}
      >
        <section id="sp-disciplines" className="relative py-16 sm:py-22 bg-[#0A0F16] border-t border-white/10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
                01 · Engineering Focus
              </p>
              <h2 className="text-4xl sm:text-5xl font-extrabold uppercase text-white leading-[1.02] mb-3">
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
                  <SpotlightCard
                    key={item.id}
                    className="rounded-2xl border border-white/10 bg-[#06090D] p-6 sm:p-7 hover:border-amber-400/35 transition"
                  >
                    <div className="flex flex-col justify-between h-full">
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-5">
                          <div className="h-10 w-10 rounded-lg bg-amber-500/10 border border-amber-400/30 text-amber-400 flex items-center justify-center">
                            <Icon className="h-5 w-5" />
                          </div>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                            {item.standardsTag}
                          </span>
                        </div>
                        <h3 className="text-2xl font-bold uppercase text-white mb-2">
                          {item.title}
                        </h3>
                        <p className="text-sm text-slate-400 leading-relaxed mb-5">
                          {item.summary}
                        </p>
                      </div>
                      <ul className="space-y-2 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300">
                        {item.focusPoints.map((pt) => (
                          <li key={pt} className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>
          </div>
        </section>
      </CircuitBlock>

      {/* Interactive Expanding Field Photo Gallery */}
      <CircuitBlock
        circuitId="sp-gallery"
        circuitCode="CKT-03 · FIELD GALLERY"
        voltageLabel="SITE ARCHIVE"
        energized={circuits.isEnergized("sp-gallery")}
        active={circuits.isActive("sp-gallery")}
      >
        <section id="sp-gallery" className="py-16 sm:py-22 bg-[#06090D] border-t border-white/10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
                  02 · Field Archive
                </p>
                <h2 className="text-4xl sm:text-5xl font-extrabold uppercase text-white leading-[1.02]">
                  Real site installations, up close.
                </h2>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Hover to expand · Click any frame to inspect
              </p>
            </div>

            <FieldPhotoAccordion />
          </div>
        </section>
      </CircuitBlock>

      {/* Selected Builds — High-Contrast Warm Editorial Light Band */}
      <CircuitBlock
        circuitId="sp-builds"
        circuitCode="CKT-04 · BUILD LOG"
        energized={circuits.isEnergized("sp-builds")}
        active={circuits.isActive("sp-builds")}
      >
        <section id="sp-builds" className="py-16 sm:py-22 bg-[#F5F3EE] text-slate-950 border-y border-stone-300/80">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-700 mb-2">
                  03 · Selected Engineering Builds
                </p>
                <h2 className="text-4xl sm:text-5xl font-extrabold uppercase text-slate-950 leading-[1.02]">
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
                        : "border border-stone-300 bg-white text-slate-700 hover:border-slate-600"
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
                  className="group cursor-pointer rounded-2xl border border-stone-300 bg-white overflow-hidden hover:border-slate-500 hover:shadow-lg transition flex flex-col"
                >
                  <div className="aspect-[4/4] sm:aspect-[4/3] bg-slate-900 overflow-hidden relative">
                    <img
                      src={build.image}
                      alt={build.title}
                      loading="eager"
                      decoding="sync"
                      fetchPriority="high"
                      className="h-full w-full object-cover object-center group-hover:scale-[1.025] transition duration-500"
                    />
                    <span className="absolute top-3 left-3 rounded bg-slate-950/90 px-2.5 py-1 font-mono text-[10px] uppercase text-amber-400">
                      {build.category} · {build.year}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                        <span className="font-mono font-semibold text-amber-700">
                          {build.role}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {build.location}
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold uppercase text-slate-950 group-hover:text-amber-700 transition mb-2 leading-tight">
                        {build.title}
                      </h3>
                      <p className="text-sm text-slate-600 mb-5">{build.summary}</p>
                    </div>

                    <div>
                      <div className="grid grid-cols-3 gap-2 rounded-xl border border-stone-200 bg-stone-50 p-3 font-mono text-xs mb-4">
                        <div>
                          <span className="block text-[10px] uppercase text-slate-600">
                            Inverter
                          </span>
                          <span className="font-semibold text-slate-900">
                            {build.inverterSpec}
                          </span>
                        </div>
                        <div>
                          <span className="block text-[10px] uppercase text-slate-600">
                            Storage
                          </span>
                          <span className="font-semibold text-slate-900">
                            {build.storageSpec}
                          </span>
                        </div>
                        <div>
                          <span className="block text-[10px] uppercase text-slate-600">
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
        circuitCode="CKT-05 · SIZING SANDBOX"
        voltageLabel="MPPT CALC"
        energized={circuits.isEnergized("sp-sandbox")}
        active={circuits.isActive("sp-sandbox")}
      >
        <section id="sp-sandbox" className="py-16 sm:py-22 bg-[#0A0F16] border-t border-white/10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
                04 · Interactive Reference Tool
              </p>
              <h2 className="text-4xl sm:text-5xl font-extrabold uppercase text-white leading-[1.02] mb-3">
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
        circuitCode="CKT-06 · EXPERIENCE"
        energized={circuits.isEnergized("sp-experience")}
        active={circuits.isActive("sp-experience")}
      >
        <section id="sp-experience" className="py-16 sm:py-22 bg-[#06090D] border-t border-white/10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
                  05 · Experience &amp; Background
                </p>
                <h2 className="text-4xl sm:text-5xl font-extrabold uppercase text-white leading-[1.02] mb-4">
                  Eight+ years in the field, from panels to full hybrid plants.
                </h2>
                <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-[64ch] mb-10">
                  {PROFILE.extendedBio}
                </p>

                <div className="space-y-8 border-l border-white/15 pl-6">
                  {CAREER_TIMELINE.map((item) => (
                    <div key={item.period} className="relative">
                      <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-amber-400 ring-4 ring-[#06090D]" />
                      <p className="font-mono text-xs text-amber-400">{item.period}</p>
                      <h3 className="text-2xl font-bold uppercase text-white mt-1">
                        {item.role}
                      </h3>
                      <p className="text-xs font-mono text-slate-400 mb-2">
                        {item.organization}
                      </p>
                      <p className="text-sm text-slate-300 leading-relaxed mb-3">
                        {item.summary}
                      </p>
                      <ul className="space-y-1.5 text-xs text-slate-400">
                        {item.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <span className="text-amber-400 mt-0.5">›</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#0C1219]">
                  <img
                    src={HERO_SOLAR_IMG}
                    alt="Solar field installation by Aderoju Energy Systems LTD"
                    loading="eager"
                    decoding="sync"
                    fetchPriority="high"
                    className="w-full aspect-[4/4] object-cover"
                  />
                </div>

                <SpotlightCard className="rounded-2xl border border-white/10 bg-[#0C1219] p-6">
                  <div className="flex items-center gap-2 text-amber-400 mb-4">
                    <Award className="h-4 w-4" />
                    <h3 className="font-mono text-xs uppercase tracking-wider">
                      Credentials &amp; Standards
                    </h3>
                  </div>
                  <ul className="space-y-3 text-sm text-slate-300">
                    {CREDENTIALS.map((cred) => (
                      <li key={cred} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                        <span>{cred}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>

                <SpotlightCard className="rounded-2xl border border-white/10 bg-[#0C1219] p-6">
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
                        className="rounded-md border border-white/10 bg-[#06090D] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {brand}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </div>
            </div>
          </div>
        </section>
      </CircuitBlock>

      {/* Direct Contact + Clean Company Handoff */}
      <CircuitBlock
        circuitId="sp-contact"
        circuitCode="CKT-07 · CONNECT"
        energized={circuits.isEnergized("sp-contact")}
        active={circuits.isActive("sp-contact")}
      >
        <section id="sp-contact" className="py-16 sm:py-22 bg-[#0A0F16] border-t border-white/10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-8 items-stretch">
              <SpotlightCard className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#06090D] p-7 sm:p-9">
                <div className="flex flex-col justify-between h-full">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
                      06 · Direct Contact
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-extrabold uppercase text-white leading-tight mb-3">
                      Connect with {PROFILE.name} directly.
                    </h2>
                    <p className="text-sm sm:text-base text-slate-400 leading-relaxed mb-7">
                      Open to engineering consultations, technical partnerships, speaking
                      invitations, and complex residential or commercial power advisory.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition"
                    >
                      <Mail className="h-4 w-4" />
                      {PROFILE.email}
                    </a>
                    <a
                      href={`https://wa.me/${PROFILE.whatsappNumber}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-400/40 bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-300 hover:bg-emerald-500/20 transition"
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp
                    </a>
                    <a
                      href={PROFILE.tiktokUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-slate-200 hover:border-amber-400/60 transition"
                    >
                      <PlayCircle className="h-4 w-4 text-amber-400" />
                      TikTok ({PROFILE.tiktokHandle})
                    </a>
                  </div>
                </div>
              </SpotlightCard>

              <SpotlightCard className="lg:col-span-5 rounded-2xl border border-amber-400/35 bg-amber-500/[0.06] p-7 sm:p-9">
                <div className="flex flex-col justify-between h-full">
                  <div>
                    <div className="h-10 w-10 rounded-lg bg-amber-500/15 border border-amber-400/35 text-amber-400 flex items-center justify-center mb-4">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <p className="font-mono text-xs uppercase tracking-wider text-amber-400 mb-2">
                      Company &amp; Project Bookings
                    </p>
                    <h3 className="text-2xl font-bold uppercase text-white mb-2">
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
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-amber-400/50 bg-[#06090D] px-5 py-3 text-sm font-semibold text-amber-300 hover:bg-amber-500 hover:text-slate-950 transition"
                  >
                    Visit {PROFILE.companyName}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </SpotlightCard>
            </div>
          </div>
        </section>
      </CircuitBlock>

      <BuildLogModal build={selectedBuild} onClose={() => setSelectedBuild(null)} />
    </div>
  );
}
