// app/concrete/concrete-calculator/concrete-calculator-visuals.tsx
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

export function ConcreteCalculatorVisual() {
  return (
    <Figure caption="Concrete volume = Length × Width × Thickness (all in the same unit). Multiply by the number of identical pours. Add a waste allowance, then multiply by the dry‑volume factor (1.54) to get the dry mix volume. Split the dry volume by the chosen mix ratio (cement : sand : aggregate) to size each ingredient.">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            CONCRETE GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Concrete Volume Measurement
          </h3>
        </div>

        {/* 01 — 3D Slab */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — SLAB / FOOTING / WALL
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              LENGTH × WIDTH × THICKNESS
            </span>
          </div>

          <svg
            viewBox="0 0 620 380"
            className="block h-auto w-full"
            role="img"
            aria-label="Three-dimensional slab showing length, width, and thickness used to calculate concrete volume"
          >
            <defs>
              <marker id="cc-length-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto-start-reverse">
                <path d="M0 0 L7 3.5 L0 7" fill="#2563eb" />
              </marker>
              <marker id="cc-width-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto-start-reverse">
                <path d="M0 0 L7 3.5 L0 7" fill="#0d9488" />
              </marker>
              <marker id="cc-thick-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto-start-reverse">
                <path d="M0 0 L7 3.5 L0 7" fill="#7c3aed" />
              </marker>
            </defs>

            {/* Top face */}
            <path d="M130 185 L430 185 L520 130 L220 130 Z" fill="#f1f5f9" stroke="#475569" strokeWidth="2" strokeLinejoin="round" />
            {/* Right face */}
            <path d="M430 185 L520 130 L520 165 L430 220 Z" fill="#cbd5e1" stroke="#475569" strokeWidth="2" strokeLinejoin="round" />
            {/* Front face */}
            <path d="M130 185 L430 185 L430 220 L130 220 Z" fill="#e2e8f0" stroke="#475569" strokeWidth="2" strokeLinejoin="round" />

            {/* Center volume label */}
            <rect x="235" y="155" width="140" height="34" rx="8" fill="#ffffff" fillOpacity="0.94" stroke="#475569" />
            <text x="305" y="172" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">CONCRETE</text>
            <text x="305" y="183" textAnchor="middle" fontSize="8" fontWeight="600" letterSpacing="1" fill="#64748b">VOLUME</text>

            {/* LENGTH dimension (front bottom) */}
            <g stroke="#2563eb" strokeWidth="1.2" opacity="0.7">
              <line x1="130" y1="220" x2="130" y2="258" />
              <line x1="430" y1="220" x2="430" y2="258" />
            </g>
            <line x1="135" y1="255" x2="425" y2="255" stroke="#2563eb" strokeWidth="2" markerStart="url(#cc-length-arrow)" markerEnd="url(#cc-length-arrow)" />
            <rect x="232" y="262" width="100" height="24" rx="6" fill="#eff6ff" />
            <text x="282" y="278" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="0.5" fill="#1d4ed8">LENGTH</text>

            {/* WIDTH dimension (top-right edge) */}
            <g stroke="#0d9488" strokeWidth="1.2" opacity="0.7">
              <line x1="430" y1="185" x2="440" y2="175" />
              <line x1="520" y1="130" x2="530" y2="120" />
            </g>
            <line x1="444" y1="172" x2="526" y2="117" stroke="#0d9488" strokeWidth="2" markerStart="url(#cc-width-arrow)" markerEnd="url(#cc-width-arrow)" />
            <rect x="470" y="82" width="86" height="24" rx="6" fill="#f0fdfa" />
            <text x="513" y="98" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="0.3" fill="#0f766e">WIDTH</text>

            {/* THICKNESS dimension (left vertical) */}
            <g stroke="#7c3aed" strokeWidth="1.2" opacity="0.7">
              <line x1="130" y1="185" x2="100" y2="185" />
              <line x1="130" y1="220" x2="100" y2="220" />
            </g>
            <line x1="106" y1="185" x2="106" y2="220" stroke="#7c3aed" strokeWidth="2" markerStart="url(#cc-thick-arrow)" markerEnd="url(#cc-thick-arrow)" />
            <rect x="8" y="190" width="84" height="24" rx="6" fill="#faf5ff" />
            <text x="50" y="206" textAnchor="middle" fontSize="9" fontWeight="700" letterSpacing="0.3" fill="#6d28d9">THICKNESS</text>

            <text x="310" y="320" textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="1.3" fill="#94a3b8">
              PERSPECTIVE — NOT TO SCALE
            </text>
          </svg>
        </div>

        {/* 02 — Mix components */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — MIX COMPONENTS (e.g. 1 : 2 : 3)
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              ÷ TOTAL PARTS
            </span>
          </div>

          <svg viewBox="0 0 620 200" className="block h-auto w-full" role="img" aria-label="Stacked bar showing cement, sand, and aggregate proportions in a concrete mix">
            {/* Stacked bar */}
            <rect x="110" y="60" width="66.67" height="40" fill="#94a3b8" stroke="#475569" strokeWidth="1.5" />
            <rect x="176.67" y="60" width="133.33" height="40" fill="#fbbf24" stroke="#475569" strokeWidth="1.5" />
            <rect x="310" y="60" width="200" height="40" fill="#64748b" stroke="#475569" strokeWidth="1.5" />

            {/* Labels inside bar */}
            <text x="143" y="85" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">1</text>
            <text x="243" y="85" textAnchor="middle" fontSize="10" fontWeight="700" fill="#78350f">2</text>
            <text x="410" y="85" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">3</text>

            {/* Name labels below */}
            <rect x="110" y="115" width="66.67" height="22" rx="4" fill="#f1f5f9" stroke="#cbd5e1" />
            <text x="143" y="130" textAnchor="middle" fontSize="9" fontWeight="700" fill="#475569">CEMENT</text>

            <rect x="176.67" y="115" width="133.33" height="22" rx="4" fill="#fef3c7" stroke="#fcd34d" />
            <text x="243" y="130" textAnchor="middle" fontSize="9" fontWeight="700" fill="#92400e">SAND</text>

            <rect x="310" y="115" width="200" height="22" rx="4" fill="#e2e8f0" stroke="#94a3b8" />
            <text x="410" y="130" textAnchor="middle" fontSize="9" fontWeight="700" fill="#334155">AGGREGATE</text>

            {/* Water indicator */}
            <rect x="110" y="160" width="400" height="14" rx="7" fill="#dbeafe" stroke="#93c5fd" />
            <text x="310" y="171" textAnchor="middle" fontSize="8" fontWeight="700" letterSpacing="1" fill="#1d4ed8">
              WATER ≈ 0.5 × CEMENT WEIGHT (w/c = 0.5)
            </text>

            <text x="310" y="195" textAnchor="middle" fontSize="9" fontWeight="500" letterSpacing="1" fill="#94a3b8">
              PROPORTIONS BY VOLUME — NOT TO SCALE
            </text>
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
            Concrete Volume Formula
          </p>
          <p className="mt-2 text-lg font-bold text-slate-800 sm:text-2xl">
            (L × W × T × Count) × (1 + Waste) × 1.54 ÷ Mix Parts
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Wet volume → add waste → dry volume → split by mix ratio → cement bags
          </p>
        </div>
      </div>
    </Figure>
  );
}