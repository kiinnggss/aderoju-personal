import type { ReactNode } from "react";

interface CircuitBlockProps {
  circuitId: string;
  circuitCode: string;
  energized: boolean;
  active: boolean;
  voltageLabel?: string;
  children: ReactNode;
  className?: string;
}

export function CircuitBlock({
  circuitId,
  circuitCode,
  energized,
  active,
  voltageLabel = "230V AC",
  children,
  className = "",
}: CircuitBlockProps) {
  return (
    <div
      data-circuit-target={circuitId}
      className={`relative transition-all duration-500 ${
        !energized && !active ? "circuit-standby" : ""
      } ${active ? "circuit-energizing" : ""} ${className}`}
    >
      {active && (
        <>
          <span className="pointer-events-none absolute top-0 left-0 z-30 h-2.5 w-2.5 border-t-2 border-l-2 border-amber-400" />
          <span className="pointer-events-none absolute top-0 right-0 z-30 h-2.5 w-2.5 border-t-2 border-r-2 border-amber-400" />
          <span className="pointer-events-none absolute bottom-0 left-0 z-30 h-2.5 w-2.5 border-b-2 border-l-2 border-amber-400" />
          <span className="pointer-events-none absolute bottom-0 right-0 z-30 h-2.5 w-2.5 border-b-2 border-r-2 border-amber-400" />
        </>
      )}

      {active && (
        <div
          className="pointer-events-none absolute top-3 right-4 z-30 inline-flex items-center gap-1.5 rounded border border-amber-400 bg-amber-400 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-slate-950 shadow-sm"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-slate-950" />
          {`${circuitCode} · ENERGIZING · ${voltageLabel}`}
        </div>
      )}

      <div
        className={`transition-all duration-300 ease-out ${
          energized || active
            ? "opacity-100 translate-y-0"
            : "opacity-85 translate-y-0.5"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
