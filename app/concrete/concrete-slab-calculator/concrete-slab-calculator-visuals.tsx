// app/concrete/concrete-slab-calculator/concrete-slab-calculator-visuals.tsx
import type { ReactNode } from "react";

type FigureProps = { caption: string; children: ReactNode };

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

export function ConcreteSlabCalculatorVisual() {
  return (
    <Figure caption="Slab volume = Length × Width × Thickness (all in the same unit). Multiply by the number of identical slabs, add a waste allowance, then convert to cubic yards (÷ 27) or keep as cubic meters. Multiply the dry volume (× 1.54) by the mix ratio to get cement, sand, and aggregate. Thickness is the single biggest driver of cost — always pick the thinnest slab that suits the use case.">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            CONCRETE GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Concrete Slab Measurement
          </h3>
        </div>

        {/* 01 — Slab 3D */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — SLAB DIMENSIONS
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              LENGTH × WIDTH × THICKNESS
            </span>
          </div>

          <svg
            viewBox="0 0 620 325"
            className="block h-auto w-full"
            role="img"
            aria-label="Three-dimensional slab showing length, width, and thickness used to calculate concrete volume"
          >
            <defs>
              <marker id="cs-length-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto-start-reverse">
                <path d="M0 0 L7 3.5 L0 7" fill="#2563eb" />
              </marker>
              <marker id="cs-width-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto-start-reverse">
                <path d="M0 0 L7 3.5 L0 7" fill="#0d9488" />
              </marker>
              <marker id="cs-thick-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto-start-reverse">
                <path d="M0 0 L7 3.5 L0 7" fill="#7c3aed" />
              </marker>
            </defs>

            {/* Slab — top face (slab base flat on ground) */}
            <path d="M130 185 L430 185 L520 130 L220 130 Z" fill="#f1f5f9" stroke="#475569" strokeWidth="2" strokeLinejoin="round" />
            {/* Slab — front face (thin thickness) */}
            <path d="M130 185 L430 185 L430 205 L130 205 Z" fill="#e2e8f0" stroke="#475569" strokeWidth="2" strokeLinejoin="round" />
            {/* Slab — right side (thin thickness) */}
            <path d="M430 185 L520 130 L520 150 L430 205 Z" fill="#cbd5e1" stroke="#475569" strokeWidth="2" strokeLinejoin="round" />

            {/* Center label */}
            <rect x="255" y="146" width="100" height="26" rx="7" fill="#ffffff" fillOpacity="0.94" stroke="#475569" />
            <text x="305" y="163" textAnchor="middle" fontSize="10" fontWeight="700" letterSpacing="0.5" fill="#334155">
              SLAB
            </text>

            {/* LENGTH dimension */}
            <g stroke="#2563eb" strokeWidth="1.2" opacity="0.7">
              <line x1="130" y1="205" x2="130" y2="245" />
              <line x1="430" y1="205" x2="430" y2="245" />
            </g>
            <line x1="135" y1="240" x2="425" y2="240" stroke="#2563eb" strokeWidth="2" markerStart="url(#cs-length-arrow)" markerEnd="url(#cs-length-arrow)" />
            <rect x="232" y="248" width="100" height="24" rx="6" fill="#eff6ff" />
            <text x="282" y="264" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="0.5" fill="#1d4ed8">
              LENGTH
            </text>

            {/* WIDTH dimension */}
            <g stroke="#0d9488" strokeWidth="1.2" opacity="0.7">
              <line x1="430" y1="185" x2="444" y2="176" />
              <line x1="520" y1="130" x2="534" y2="121" />
            </g>
            <line x1="442" y1="172" x2="530" y2="118" stroke="#0d9488" strokeWidth="2" markerStart="url(#cs-width-arrow)" markerEnd="url(#cs-width-arrow)" />
            <rect x="468" y="84" width="86" height="24" rx="6" fill="#f0fdfa" />
            <text x="511" y="100" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="0.3" fill="#0f766e">
              WIDTH
            </text>

            {/* THICKNESS dimension */}
            <g stroke="#7c3aed" strokeWidth="1.2" opacity="0.7">
              <line x1="130" y1="185" x2="100" y2="185" />
              <line x1="130" y1="205" x2="100" y2="205" />
            </g>
            <line x1="106" y1="185" x2="106" y2="205" stroke="#7c3aed" strokeWidth="2" markerStart="url(#cs-thick-arrow)" markerEnd="url(#cs-thick-arrow)" />
            <rect x="8" y="183" width="84" height="24" rx="6" fill="#faf5ff" />
            <text x="50" y="199" textAnchor="middle" fontSize="9" fontWeight="700" letterSpacing="0.3" fill="#6d28d9">
              THICKNESS
            </text>

            <text x="310" y="302" textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="1.3" fill="#94a3b8">
              PERSPECTIVE — NOT TO SCALE
            </text>
          </svg>
        </div>

        {/* 02 — Thickness guide */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — RECOMMENDED THICKNESS
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              BY SLAB USE
            </span>
          </div>

          <svg viewBox="0 0 620 260" className="block h-auto w-full" role="img" aria-label="Cross-sections of concrete slabs at four different thicknesses showing recommended uses">
            {/* Row 1 — 4 inch */}
            <g>
              <text x="16" y="42" fontSize="11" fontWeight="700" fill="#475569">4 in</text>
              <text x="16" y="57" fontSize="8" fontWeight="600" fill="#94a3b8">10 cm</text>
              <rect x="72" y="28" width="330" height="20" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.5" />
              <text x="416" y="42" fontSize="10" fontWeight="600" fill="#334155">Patio · Walkway · Shed floor</text>
              <text x="416" y="55" fontSize="8" fontWeight="500" fill="#94a3b8">light foot traffic</text>
            </g>

            {/* Row 2 — 5 inch */}
            <g>
              <text x="16" y="102" fontSize="11" fontWeight="700" fill="#475569">5 in</text>
              <text x="16" y="117" fontSize="8" fontWeight="600" fill="#94a3b8">13 cm</text>
              <rect x="72" y="82" width="330" height="30" fill="#7dd3fc" stroke="#0369a1" strokeWidth="1.5" />
              <text x="416" y="102" fontSize="10" fontWeight="600" fill="#334155">Driveway · RV pad</text>
              <text x="416" y="115" fontSize="8" fontWeight="500" fill="#94a3b8">cars and light trucks</text>
            </g>

            {/* Row 3 — 6 inch */}
            <g>
              <text x="16" y="167" fontSize="11" fontWeight="700" fill="#475569">6 in</text>
              <text x="16" y="182" fontSize="8" fontWeight="600" fill="#94a3b8">15 cm</text>
              <rect x="72" y="142" width="330" height="40" fill="#38bdf8" stroke="#0369a1" strokeWidth="1.5" />
              <text x="416" y="167" fontSize="10" fontWeight="600" fill="#334155">Garage floor · Hot tub pad</text>
              <text x="416" y="180" fontSize="8" fontWeight="500" fill="#94a3b8">heavy loads, vehicle storage</text>
            </g>

            {/* Row 4 — 8 inch */}
            <g>
              <text x="16" y="232" fontSize="11" fontWeight="700" fill="#475569">8 in+</text>
              <text x="16" y="247" fontSize="8" fontWeight="600" fill="#94a3b8">20 cm+</text>
              <rect x="72" y="202" width="330" height="50" fill="#0ea5e9" stroke="#0369a1" strokeWidth="1.5" />
              <text x="416" y="228" fontSize="10" fontWeight="600" fill="#334155">Structural · Commercial</text>
              <text x="416" y="241" fontSize="8" fontWeight="500" fill="#94a3b8">design by engineer</text>
            </g>
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-blue-600" />
            <p className="text-xs font-bold text-blue-800">Length</p>
            <p className="mt-1 text-[10px] text-slate-500">ft / m</p>
          </div>
          <div className="rounded-xl border border-teal-100 bg-teal-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-teal-600" />
            <p className="text-xs font-bold text-teal-800">Width</p>
            <p className="mt-1 text-[10px] text-slate-500">ft / m</p>
          </div>
          <div className="rounded-xl border border-violet-100 bg-violet-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-violet-600" />
            <p className="text-xs font-bold text-violet-800">Thickness</p>
            <p className="mt-1 text-[10px] text-slate-500">in / cm</p>
          </div>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Concrete Slab Formula
          </p>
          <p className="mt-2 text-lg font-bold text-slate-800 sm:text-2xl">
            (L × W × T × Slabs) × (1 + Waste) ÷ 27
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Wet volume → add waste → ÷ 27 for yd³ (imperial) · × 1.54 for dry volume → split by mix ratio
          </p>
        </div>
      </div>
    </Figure>
  );
}