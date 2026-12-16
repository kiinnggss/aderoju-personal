import { useEffect } from "react";
import { CheckCircle2, MapPin, ShieldCheck, X } from "lucide-react";
import type { EngineeringBuild } from "../data/personalData";

interface BuildLogModalProps {
  build: EngineeringBuild | null;
  onClose: () => void;
}

export function BuildLogModal({ build, onClose }: BuildLogModalProps) {
  useEffect(() => {
    if (!build) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [build, onClose]);

  if (!build) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="modal-enter control-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close build log"
          className="absolute right-4 top-4 z-10 rounded-full bg-[#070A0F]/85 border border-white/15 p-2 text-slate-200 hover:text-white cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-[4/4] sm:aspect-[4/3] max-h-[420px] w-full overflow-hidden bg-slate-950">
          <img
            src={build.image}
            alt={build.title}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="h-full w-full object-cover object-center"
          />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-2">
            <span className="font-semibold text-[#EAB308]">{build.category}</span>
            <span>·</span>
            <span className="text-slate-300">{build.role}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#EAB308]" />
              {build.location}
            </span>
            <span>·</span>
            <span className="font-mono tabular-data">{build.year}</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-bold uppercase text-white mb-5">
            {build.title}
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
              { label: "Inverter / Main", value: build.inverterSpec },
              { label: "Storage / Gear", value: build.storageSpec },
              { label: "Solar / Scope", value: build.solarSpec },
              { label: "Outcome", value: build.outcomeMetric },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-lg border border-white/10 bg-[#070A0F] p-3"
              >
                <p className="text-[11px] text-slate-400">{s.label}</p>
                <p className="font-mono text-xs sm:text-sm font-semibold text-white mt-1 tabular-data">
                  {s.value}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-4 text-sm text-slate-300 leading-relaxed max-w-[64ch] mb-6">
            <div>
              <h4 className="text-sm font-semibold text-[#EAB308] mb-1">Site constraints</h4>
              <p>{build.constraints}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#EAB308] mb-1">Engineering decisions</h4>
              <p>{build.engineeringDecisions}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#EAB308] mb-1">Measured result</h4>
              <p>{build.measuredResult}</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 pt-5 border-t border-white/10">
            <div>
              <h4 className="text-xs font-semibold text-slate-400 mb-3">Hardware stack</h4>
              <ul className="space-y-2 text-sm text-slate-300">
                {build.hardwareStack.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#EAB308] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-slate-400 mb-3">Commissioning sign-off</h4>
              <ul className="space-y-2 text-sm text-slate-300">
                {build.commissioningChecks.map((check) => (
                  <li key={check} className="flex items-start gap-2">
                    <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{check}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
