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
import { FieldPhotoAccordion } from "../components/StudioMotion";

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
      {/* Hero: Obsidian control room + founder portrait */}
      <CircuitBlock
        circuitId="sp-hero"
        circuitCode="CKT-01 · PROFILE"
        voltageLabel="48V DC / 230V AC"
        energized={circuits.isEnergized("sp-hero")}
        active={circuits.isActive("sp-hero")}
      >
        <section id="sp-top" className="relative overflow-hidden bg-[#070A0F] spec-grid-bg">
          <div aria-hidden="true" className="hero-shafts pointer-events-none absolute inset-0" />
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute -right-10 top-6 font-display text-[120px] sm:text-[190px] font-extrabold uppercase leading-none tracking-tight text-white/[0.025]"
          >
            230V · 50Hz
          </div>

          <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-18 lg:pb-22">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <h1
                  className="font-extrabold uppercase text-white leading-[0.97] mb-4"
                  style={{ fontSize: "clamp(2.5rem, 5.4vw, 4.35rem)" }}
                >
                  {PROFILE.fullName}
                </h1>
                <p className="text-sm sm:text-base font-medium text-[#EAB308] mb-5">
                  {PROFILE.title} · Field-commissioned since 2018
                </p>

                <p className="text-sm sm:text-base lg:text-[17px] text-slate-300 leading-relaxed max-w-[64ch] mb-8">
                  {PROFILE.bio}
                </p>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4">
                  <a
                    href="#sp-sandbox"
                    className="press-cta trim-label inline-flex items-center justify-center gap-2 rounded-lg bg-[#EAB308] px-6 py-3.5 text-sm font-bold text-[#070A0F] hover:bg-[#FACC15]"
                  >
                    Size my solar system
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#sp-builds"
                    className="inline-flex items-center justify-center gap-1.5 px-2 py-2.5 text-sm font-medium text-slate-200 hover:text-[#EAB308] hover:underline transition-colors duration-150"
                  >
                    Inspect build logs
                  </a>
                  <a
                    href={PROFILE.companyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1 px-2 py-2.5 text-sm font-medium text-slate-400 hover:text-white hover:underline transition-colors duration-150"
                  >
                    {PROFILE.companyName}
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#EAB308]" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="control-panel relative mx-auto max-w-[320px] sm:max-w-md lg:max-w-none rounded-2xl overflow-hidden">
                  <img
                    src={portraitUrl}
                    alt={PROFILE.fullName}
                    loading="eager"
                    decoding="sync"
                    fetchPriority="high"
                    className="w-full aspect-[4/5] object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#070A0F]/92 via-[#070A0F]/35 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-white/12 bg-[#070A0F]/90 backdrop-blur-md p-3 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-[#EAB308] truncate">
                        Founder &amp; CEO
                      </p>
                      <p className="text-xs font-semibold text-white truncate">
                        {PROFILE.companyName}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] text-emerald-300 shrink-0 tabular-data">
                      Est. 2018
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {METRICS.map((m) => (
                <div key={m.label} className="control-panel rounded-xl p-4 sm:p-5">
                  <p className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-white leading-none tabular-data">
                    {m.value}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1.5">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </CircuitBlock>

      {/* Engineering Focus */}
      <CircuitBlock
        circuitId="sp-disciplines"
        circuitCode="CKT-02 · DISCIPLINES"
        energized={circuits.isEnergized("sp-disciplines")}
        active={circuits.isActive("sp-disciplines")}
      >
        <section id="sp-disciplines" className="relative py-16 sm:py-22 bg-[#0A0E16] border-t border-white/10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <h2
                className="font-extrabold uppercase text-white leading-[1.02] mb-3"
                style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
              >
                What I design, test, and commission
              </h2>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-[64ch]">
                My work sits where solar power electronics meet practical electrical installation.
                Every build is engineered for clean wiring, predictable autonomy, and verifiable
                safety.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {DISCIPLINES.map((item, idx) => {
                const Icon = DISCIPLINE_ICONS[idx % DISCIPLINE_ICONS.length];
                return (
                  <div
                    key={item.id}
                    className="control-panel control-panel-interactive rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <Icon className="h-5 w-5 text-[#EAB308]" />
                        <span className="font-mono text-[11px] text-slate-400">
                          {item.standardsTag}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold uppercase text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="narrow-copy text-sm text-slate-400 leading-relaxed mb-5">
                        {item.summary}
                      </p>
                    </div>
                    <ul className="space-y-2 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300">
                      {item.focusPoints.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-[#EAB308] shrink-0 mt-0.5" />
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

      {/* Interactive Expanding Field Photo Gallery */}
      <CircuitBlock
        circuitId="sp-gallery"
        circuitCode="CKT-03 · FIELD GALLERY"
        voltageLabel="SITE ARCHIVE"
        energized={circuits.isEnergized("sp-gallery")}
        active={circuits.isActive("sp-gallery")}
      >
        <section id="sp-gallery" className="py-16 sm:py-22 bg-[#070A0F] border-t border-white/10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
              <h2
                className="font-extrabold uppercase text-white leading-[1.02]"
                style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
              >
                Real site installations, up close
              </h2>
              <p className="text-xs text-slate-400">Hover to expand · Click any frame to inspect</p>
            </div>

            <FieldPhotoAccordion />
          </div>
        </section>
      </CircuitBlock>

      {/* Selected Builds — Cohesive Dark Graphite Control Band */}
      <CircuitBlock
        circuitId="sp-builds"
        circuitCode="CKT-04 · BUILD LOG"
        energized={circuits.isEnergized("sp-builds")}
        active={circuits.isActive("sp-builds")}
      >
        <section id="sp-builds" className="py-16 sm:py-22 bg-[#0A0E16] border-t border-white/10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <h2
                className="font-extrabold uppercase text-white leading-[1.02] max-w-xl"
                style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
              >
                Field logs and commissioned architectures
              </h2>

              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    data-label={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`nav-stable trim-label rounded-lg px-3.5 py-2 text-xs transition-colors duration-150 cursor-pointer ${
                      activeCategory === cat
                        ? "bg-[#EAB308] text-[#070A0F] font-bold"
                        : "border border-white/12 bg-[#0E131B] text-slate-300 font-medium hover:border-[#EAB308]/50"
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
                  className="control-panel control-panel-interactive group cursor-pointer rounded-2xl overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/4] sm:aspect-[4/3] bg-slate-950 overflow-hidden relative">
                    <img
                      src={build.image}
                      alt={build.title}
                      loading="eager"
                      decoding="sync"
                      fetchPriority="high"
                      className="h-full w-full object-cover object-center group-hover:scale-[1.025] transition-transform duration-300 ease-out"
                    />
                    <span className="trim-label absolute top-3 left-3 rounded bg-[#070A0F]/90 border border-white/12 px-2.5 py-1 font-mono text-[11px] text-[#EAB308] tabular-data">
                      {build.category} · {build.year}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-400 mb-2">
                        <span className="font-medium text-[#EAB308]">{build.role}</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {build.location}
                        </span>
                      </div>

                      <h3 className="card-title-clamp text-2xl font-bold uppercase text-white group-hover:text-[#EAB308] transition-colors duration-150 mb-2 leading-tight">
                        {build.title}
                      </h3>
                      <p className="narrow-copy text-sm text-slate-400 mb-5">{build.summary}</p>
                    </div>

                    <div>
                      <div className="grid grid-cols-3 gap-2 rounded-xl border border-white/8 bg-[#070A0F] p-3 font-mono text-xs mb-4 tabular-data">
                        <div>
                          <span className="block text-[10px] font-sans text-slate-400">
                            Inverter
                          </span>
                          <span className="font-semibold text-white">{build.inverterSpec}</span>
                        </div>
                        <div>
                          <span className="block text-[10px] font-sans text-slate-400">
                            Storage
                          </span>
                          <span className="font-semibold text-white">{build.storageSpec}</span>
                        </div>
                        <div>
                          <span className="block text-[10px] font-sans text-slate-400">
                            Outcome
                          </span>
                          <span className="font-semibold text-emerald-400">
                            {build.outcomeMetric}
                          </span>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EAB308]">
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
        <section id="sp-sandbox" className="py-16 sm:py-22 bg-[#070A0F] border-t border-white/10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <h2
                className="font-extrabold uppercase text-white leading-[1.02] mb-3"
                style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
              >
                Explore how I size hybrid solar plants
              </h2>
              <p className="text-slate-400 text-sm sm:text-base max-w-[64ch]">
                Adjust connected appliances and backup autonomy to inspect peak load, diversity
                factor, inverter rating, 48V LiFePO4 storage, solar array capacity, and DC cable
                gauge.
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
        <section id="sp-experience" className="py-16 sm:py-22 bg-[#0A0E16] border-t border-white/10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12">
              <div className="lg:col-span-7">
                <h2
                  className="font-extrabold uppercase text-white leading-[1.02] mb-4"
                  style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
                >
                  Eight+ years in the field, from panels to full hybrid plants
                </h2>
                <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-[64ch] mb-10">
                  {PROFILE.extendedBio}
                </p>

                <div className="space-y-8 border-l border-white/15 pl-6">
                  {CAREER_TIMELINE.map((item) => (
                    <div key={item.period} className="relative">
                      <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#EAB308] ring-4 ring-[#0A0E16]" />
                      <p className="font-mono text-xs text-[#EAB308] tabular-data">{item.period}</p>
                      <h3 className="text-2xl font-bold uppercase text-white mt-1">{item.role}</h3>
                      <p className="text-xs text-slate-400 mb-2">{item.organization}</p>
                      <p className="text-sm text-slate-300 leading-relaxed max-w-[60ch] mb-3">
                        {item.summary}
                      </p>
                      <ul className="space-y-1.5 text-xs text-slate-400">
                        {item.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <span className="text-[#EAB308] mt-0.5">›</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div className="control-panel rounded-2xl overflow-hidden">
                  <img
                    src={HERO_SOLAR_IMG}
                    alt="Solar field installation by Aderoju Energy Systems LTD"
                    loading="eager"
                    decoding="sync"
                    fetchPriority="high"
                    className="w-full aspect-[4/4] object-cover"
                  />
                </div>

                <div className="control-panel rounded-2xl p-6">
                  <div className="flex items-center gap-2 text-[#EAB308] mb-4">
                    <Award className="h-4 w-4" />
                    <h3 className="text-sm font-semibold text-white">Credentials and standards</h3>
                  </div>
                  <ul className="space-y-3 text-sm text-slate-300">
                    {CREDENTIALS.map((cred) => (
                      <li key={cred} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-[#EAB308] shrink-0 mt-0.5" />
                        <span>{cred}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="control-panel rounded-2xl p-6">
                  <div className="flex items-center gap-2 text-[#EAB308] mb-4">
                    <Cpu className="h-4 w-4" />
                    <h3 className="text-sm font-semibold text-white">Hardware ecosystem</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {HARDWARE_ECOSYSTEM.map((brand) => (
                      <span
                        key={brand}
                        className="rounded-md border border-white/10 bg-[#070A0F] px-2.5 py-1 font-mono text-[11px] text-slate-300"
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

      {/* Direct Contact + Company Handoff */}
      <CircuitBlock
        circuitId="sp-contact"
        circuitCode="CKT-07 · CONNECT"
        energized={circuits.isEnergized("sp-contact")}
        active={circuits.isActive("sp-contact")}
      >
        <section id="sp-contact" className="py-16 sm:py-22 bg-[#070A0F] border-t border-white/10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-8 items-stretch">
              <div className="control-panel lg:col-span-7 rounded-2xl p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <h2
                    className="font-extrabold uppercase text-white leading-tight mb-3"
                    style={{ fontSize: "clamp(1.85rem, 3.4vw, 2.5rem)" }}
                  >
                    Connect with {PROFILE.name} directly
                  </h2>
                  <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-[60ch] mb-7">
                    Open to engineering consultations, technical partnerships, speaking invitations,
                    and complex residential or commercial power advisory.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="press-cta trim-label inline-flex items-center justify-center gap-2 rounded-lg bg-[#EAB308] px-5 py-3 text-sm font-bold text-[#070A0F] hover:bg-[#FACC15]"
                  >
                    <Mail className="h-4 w-4" />
                    {PROFILE.email}
                  </a>
                  <a
                    href={`https://wa.me/${PROFILE.whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-2 py-2.5 text-sm font-medium text-emerald-300 hover:underline transition-colors duration-150"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                  <a
                    href={PROFILE.tiktokUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-2 py-2.5 text-sm font-medium text-slate-300 hover:text-white hover:underline transition-colors duration-150"
                  >
                    <PlayCircle className="h-4 w-4 text-[#EAB308]" />
                    TikTok ({PROFILE.tiktokHandle})
                  </a>
                </div>
              </div>

              <div className="control-panel lg:col-span-5 rounded-2xl p-7 sm:p-9 border-[#EAB308]/30 flex flex-col justify-between">
                <div>
                  <Building2 className="h-5 w-5 text-[#EAB308] mb-4" />
                  <h3 className="text-2xl font-bold uppercase text-white mb-2">
                    Need an installation or formal quote?
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    Site audits, commercial proposals, and turnkey installations are handled through
                    my company, {PROFILE.companyName}.
                  </p>
                </div>

                <a
                  href={PROFILE.companyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="press-cta trim-label inline-flex items-center justify-center gap-2 rounded-lg border border-[#EAB308]/50 bg-[#070A0F] px-5 py-3 text-sm font-semibold text-[#EAB308] hover:bg-[#EAB308] hover:text-[#070A0F]"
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
