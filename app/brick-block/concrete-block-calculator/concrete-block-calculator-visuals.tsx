// app/brick-block/concrete-block-calculator/concrete-block-calculator-visuals.tsx
import type { ReactNode } from "react";

type FigureProps = {
  caption: string;
  children: ReactNode;
};

function Figure({ caption, children }: FigureProps) {
  return (
    <figure className="my-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="p-4 sm:p-7">{children}</div>
      <figcaption className="border-t border-slate-100 bg-slate-50 px-4 py-3 text-center text-xs leading-relaxed text-slate-500 sm:text-sm">
        {caption}
      </figcaption>
    </figure>
  );
}

export function ConcreteBlockCalculatorVisual() {
  return (
    <Figure caption="Concrete masonry unit (CMU) guide: a standard 8 × 8 × 16 inch block with 3/8 inch joints covers 1.125 blocks per square foot. Wall thickness equals the block depth. Hollow cells may be fully or partially grouted, and reinforcement includes vertical rebar, horizontal bond beams, and bed-joint (ladder) reinforcement. Diagrams are not to scale.">
      <div className="mx-auto w-full max-w-3xl">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            CMU GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Concrete Block Wall Measurement &amp; Materials
          </h3>
        </div>

        {/* Front elevation */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">01 — FRONT ELEVATION</span>
            <span className="text-[10px] font-medium text-slate-400">LENGTH × HEIGHT</span>
          </div>

          <svg
            viewBox="0 0 620 340"
            className="block h-auto w-full"
            role="img"
            aria-label="Front elevation of a concrete block wall showing length and height dimensions"
          >
            <defs>
              <pattern id="cmu-grid" width="64" height="32" patternUnits="userSpaceOnUse">
                <rect width="64" height="32" fill="#e2e8f0" />
                <rect x="1" y="1" width="28" height="14" fill="#a3b1c2" stroke="#64748b" strokeWidth="0.8" />
                <rect x="33" y="1" width="30" height="14" fill="#94a3b8" stroke="#64748b" strokeWidth="0.8" />
                <rect x="-15" y="17" width="30" height="14" fill="#94a3b8" stroke="#64748b" strokeWidth="0.8" />
                <rect x="17" y="17" width="30" height="14" fill="#a3b1c2" stroke="#64748b" strokeWidth="0.8" />
                <rect x="49" y="17" width="30" height="14" fill="#94a3b8" stroke="#64748b" strokeWidth="0.8" />
              </pattern>
              <marker id="cmu-len-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto-start-reverse">
                <path d="M0 0 L7 3.5 L0 7" fill="#2563eb" />
              </marker>
              <marker id="cmu-height-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto-start-reverse">
                <path d="M0 0 L7 3.5 L0 7" fill="#0d9488" />
              </marker>
            </defs>

            {/* Length dimension */}
            <line x1="140" y1="49" x2="480" y2="49" stroke="#2563eb" strokeWidth="2" markerStart="url(#cmu-len-arrow)" markerEnd="url(#cmu-len-arrow)" />
            <rect x="240" y="25" width="140" height="27" rx="6" fill="#eff6ff" />
            <text x="310" y="43" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1d4ed8">LENGTH</text>

            {/* Height dimension */}
            <line x1="115" y1="95" x2="115" y2="255" stroke="#0d9488" strokeWidth="2" markerStart="url(#cmu-height-arrow)" markerEnd="url(#cmu-height-arrow)" />
            <rect x="30" y="160" width="94" height="27" rx="6" fill="#f0fdfa" />
            <text x="77" y="178" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f766e">HEIGHT</text>

            {/* CMU grid */}
            <rect x="140" y="95" width="340" height="160" fill="url(#cmu-grid)" stroke="#475569" strokeWidth="2" rx="1" />
            <rect x="145" y="100" width="330" height="150" fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.4" />

            {/* Area label */}
            <rect x="215" y="155" width="190" height="45" rx="8" fill="#ffffff" fillOpacity="0.94" stroke="#e2e8f0" />
            <text x="310" y="175" textAnchor="middle" fontSize="14" fontWeight="700" fill="#334155">1.125 BLOCKS / SQ FT</text>
            <text x="310" y="190" textAnchor="middle" fontSize="9" fontWeight="600" letterSpacing="1" fill="#64748b">8 × 16 IN NOMINAL FACE</text>

            <text x="310" y="290" textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="1.3" fill="#94a3b8">FRONT VIEW — NOT TO SCALE</text>
          </svg>
        </div>

        {/* Cross-sections: grout levels */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">02 — BLOCK CROSS-SECTIONS</span>
            <span className="text-[10px] font-medium text-slate-400">GROUTING</span>
          </div>

          <svg
            viewBox="0 0 620 220"
            className="block h-auto w-full"
            role="img"
            aria-label="Cross-sections of concrete block walls showing no grout, partial grout, and full grout"
          >
            {/* None */}
            <g>
              <rect x="30" y="30" width="170" height="120" fill="#e2e8f0" stroke="#475569" strokeWidth="2" rx="2" />
              {/* Hollow cells */}
              <rect x="45" y="55" width="55" height="70" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" rx="2" />
              <rect x="130" y="55" width="55" height="70" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" rx="2" />
              <text x="115" y="178" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">NO GROUT</text>
              <text x="115" y="195" textAnchor="middle" fontSize="10" fill="#64748b">Hollow block only</text>
            </g>

            {/* Partial */}
            <g>
              <rect x="225" y="30" width="170" height="120" fill="#e2e8f0" stroke="#475569" strokeWidth="2" rx="2" />
              {/* One grouted cell, one hollow */}
              <rect x="240" y="55" width="55" height="70" fill="#94a3b8" stroke="#475569" strokeWidth="1.5" rx="2" />
              <circle cx="267" cy="90" r="4" fill="#1e293b" />
              <rect x="325" y="55" width="55" height="70" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" rx="2" />
              <text x="310" y="178" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">PARTIAL GROUT</text>
              <text x="310" y="195" textAnchor="middle" fontSize="10" fill="#64748b">Verticals + bond beam</text>
            </g>

            {/* Full */}
            <g>
              <rect x="420" y="30" width="170" height="120" fill="#e2e8f0" stroke="#475569" strokeWidth="2" rx="2" />
              {/* Both cells grouted */}
              <rect x="435" y="55" width="55" height="70" fill="#94a3b8" stroke="#475569" strokeWidth="1.5" rx="2" />
              <circle cx="462" cy="90" r="4" fill="#1e293b" />
              <rect x="520" y="55" width="55" height="70" fill="#94a3b8" stroke="#475569" strokeWidth="1.5" rx="2" />
              <circle cx="547" cy="90" r="4" fill="#1e293b" />
              <text x="505" y="178" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">FULLY GROUTED</text>
              <text x="505" y="195" textAnchor="middle" fontSize="10" fill="#64748b">All cells filled</text>
            </g>

            <text x="310" y="215" textAnchor="middle" fontSize="9" fontWeight="600" letterSpacing="1.2" fill="#94a3b8">CROSS-SECTIONS — NOT TO SCALE</text>
          </svg>
        </div>

        {/* Reinforcement diagram */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">03 — REINFORCEMENT LAYOUT</span>
            <span className="text-[10px] font-medium text-slate-400">VERTICALS · BOND BEAM · LADDER</span>
          </div>

          <svg viewBox="0 0 620 220" className="block h-auto w-full" role="img" aria-label="Typical concrete block wall reinforcement: vertical bars, horizontal bond beam, and ladder reinforcement">
            <defs>
              <marker id="cmu-rebar-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto-start-reverse">
                <path d="M0 0 L7 3.5 L0 7" fill="#7c3aed" />
              </marker>
            </defs>

            {/* Wall with courses */}
            <rect x="70" y="20" width="480" height="180" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
            {[1, 2, 3, 4, 5].map((i) => (
              <line key={i} x1="70" y1={20 + i * 30} x2="550" y2={20 + i * 30} stroke="#94a3b8" strokeWidth="1" />
            ))}

            {/* Vertical rebar dots */}
            {[110, 190, 270, 350, 430, 510].map((x) => (
              <g key={x}>
                <circle cx={x} cy="90" r="4" fill="#7c3aed" />
                <line x1={x} y1="30" x2={x} y2="195" stroke="#7c3aed" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.5" />
              </g>
            ))}

            {/* Bond beam at top */}
            <rect x="70" y="20" width="480" height="30" fill="#c7d2fe" fillOpacity="0.5" stroke="#7c3aed" strokeWidth="2" />
            <line x1="75" y1="35" x2="545" y2="35" stroke="#7c3aed" strokeWidth="2.5" markerStart="url(#cmu-rebar-arrow)" markerEnd="url(#cmu-rebar-arrow)" />
            <text x="560" y="38" fontSize="10" fontWeight="700" fill="#6d28d9">BOND BEAM</text>

            {/* Ladder reinforcement lines (every other course) */}
            {[2, 4].map((i) => (
              <line key={`lad-${i}`} x1="75" y1={20 + i * 30} x2="545" y2={20 + i * 30} stroke="#f59e0b" strokeWidth="2" strokeDasharray="6 3" />
            ))}
            <text x="560" y="98" fontSize="10" fontWeight="700" fill="#b45309">LADDER</text>

            <text x="310" y="212" textAnchor="middle" fontSize="9" fontWeight="600" letterSpacing="1.2" fill="#94a3b8">ELEVATION VIEW — NOT TO SCALE</text>
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-5 grid grid-cols-4 gap-2 sm:gap-3">
          <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-blue-600" />
            <p className="text-[11px] font-bold text-blue-800">Length</p>
            <p className="mt-1 text-[10px] text-slate-500">ft / m</p>
          </div>
          <div className="rounded-xl border border-teal-100 bg-teal-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-teal-600" />
            <p className="text-[11px] font-bold text-teal-800">Height</p>
            <p className="mt-1 text-[10px] text-slate-500">ft / m</p>
          </div>
          <div className="rounded-xl border border-violet-100 bg-violet-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-violet-600" />
            <p className="text-[11px] font-bold text-violet-800">Rebar</p>
            <p className="mt-1 text-[10px] text-slate-500">#4</p>
          </div>
          <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-amber-500" />
            <p className="text-[11px] font-bold text-amber-800">Ladder</p>
            <p className="mt-1 text-[10px] text-slate-500">Every 2nd course</p>
          </div>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Concrete Block Formula</p>
          <p className="mt-2 text-lg font-bold text-slate-800 sm:text-2xl">Net Area × 1.125 blocks/sq ft</p>
          <p className="mt-2 text-xs text-slate-500">
            Grout volume, mortar bags, and reinforcement are estimated separately from wall depth, grouting, and rebar options.
          </p>
        </div>
      </div>
    </Figure>
  );
}