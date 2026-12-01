// app/concrete/concrete-column-calculator/concrete-column-calculator-visuals.tsx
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

export function ConcreteColumnCalculatorVisual() {
  return (
    <Figure caption="Column volume = cross-section area × height. Square: V = side² × height. Rectangular: V = length × width × height. Round: V = π × (diameter ÷ 2)² × height. Formwork wraps the full perimeter — square perimeter = 4 × side; rectangular = 2 × (length + width); round = π × diameter. Multiply by count, add waste. Tall columns should be poured in ≈ 4 ft (1.2 m) lifts.">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            CONCRETE GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Column Volume · Formwork · Shapes
          </h3>
        </div>

        {/* 01 — Column elevation */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — COLUMN ELEVATION
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              HEIGHT × CROSS-SECTION
            </span>
          </div>

          <svg
            viewBox="0 0 620 400"
            className="block h-auto w-full"
            role="img"
            aria-label="Concrete column elevation showing height, cross-section shape on top, and formwork wrap"
          >
            <defs>
              <marker id="cc-height-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto-start-reverse">
                <path d="M0 0 L7 3.5 L0 7" fill="#0d9488" />
              </marker>
              <marker id="cc-side-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto-start-reverse">
                <path d="M0 0 L7 3.5 L0 7" fill="#7c3aed" />
              </marker>
            </defs>

            {/* Ground line */}
            <line x1="60" y1="320" x2="580" y2="320" stroke="#78350f" strokeWidth="2" opacity="0.4" />
            <text x="580" y="338" textAnchor="end" fontSize="9" fontWeight="600" fill="#78350f" opacity="0.6">
              GROUND / FOOTING
            </text>

            {/* Column shaft front face */}
            <rect x="230" y="110" width="160" height="210" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />

            {/* Column right side face */}
            <path d="M390 110 L430 90 L430 300 L390 320 Z" fill="#cbd5e1" stroke="#475569" strokeWidth="2" strokeLinejoin="round" />

            {/* Column top face — cross section */}
            <path d="M230 110 L390 110 L430 90 L270 90 Z" fill="#f1f5f9" stroke="#475569" strokeWidth="2" strokeLinejoin="round" />

            {/* Formwork dashed outline — front */}
            <line x1="230" y1="110" x2="230" y2="320" stroke="#0369a1" strokeWidth="3" opacity="0.55" />
            <line x1="230" y1="110" x2="230" y2="320" stroke="#0369a1" strokeWidth="1" opacity="0.9" strokeDasharray="6 3" />

            {/* Formwork dashed outline — right */}
            <line x1="390" y1="110" x2="390" y2="320" stroke="#0369a1" strokeWidth="3" opacity="0.55" />
            <line x1="390" y1="110" x2="390" y2="320" stroke="#0369a1" strokeWidth="1" opacity="0.9" strokeDasharray="6 3" />

            {/* Center label */}
            <rect x="270" y="205" width="80" height="24" rx="6" fill="#ffffff" fillOpacity="0.94" stroke="#475569" />
            <text x="310" y="221" textAnchor="middle" fontSize="10" fontWeight="700" letterSpacing="0.5" fill="#334155">
              COLUMN
            </text>

            {/* HEIGHT dimension */}
            <g stroke="#0d9488" strokeWidth="1.2" opacity="0.7">
              <line x1="230" y1="110" x2="150" y2="110" />
              <line x1="230" y1="320" x2="150" y2="320" />
            </g>
            <line x1="156" y1="110" x2="156" y2="320" stroke="#0d9488" strokeWidth="2" markerStart="url(#cc-height-arrow)" markerEnd="url(#cc-height-arrow)" />
            <rect x="60" y="203" width="90" height="24" rx="6" fill="#f0fdfa" />
            <text x="105" y="219" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="0.4" fill="#0f766e">
              HEIGHT
            </text>

            {/* Cross-section side dimension — top */}
            <line x1="240" y1="82" x2="380" y2="82" stroke="#7c3aed" strokeWidth="2" markerStart="url(#cc-side-arrow)" markerEnd="url(#cc-side-arrow)" />
            <rect x="266" y="60" width="88" height="18" rx="5" fill="#faf5ff" />
            <text x="310" y="73" textAnchor="middle" fontSize="10" fontWeight="700" letterSpacing="0.3" fill="#6d28d9">
              SIDE
            </text>

            {/* Formwork indicator */}
            <rect x="230" y="30" width="200" height="20" rx="5" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1" />
            <text x="330" y="44" textAnchor="middle" fontSize="9" fontWeight="700" letterSpacing="0.8" fill="#1e40af">
              ⟵ FORMWORK WRAPS ALL SIDES ⟶
            </text>

            {/* Top-down view note */}
            <g>
              <rect x="470" y="150" width="120" height="90" rx="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />
              <text x="530" y="166" textAnchor="middle" fontSize="8" fontWeight="700" fill="#64748b">
                TOP VIEW
              </text>
              <rect x="495" y="175" width="70" height="55" fill="none" stroke="#475569" strokeWidth="2" />
              <text x="530" y="207" textAnchor="middle" fontSize="9" fontWeight="700" fill="#334155">
                SIDE
              </text>
              <text x="530" y="220" textAnchor="middle" fontSize="9" fontWeight="700" fill="#334155">
                × SIDE
              </text>
            </g>

            <text x="310" y="378" textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="1.3" fill="#94a3b8">
              FRONT VIEW — NOT TO SCALE
            </text>
          </svg>
        </div>

        {/* 02 — Three cross-section shapes */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — CROSS-SECTION SHAPES
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              AREA &amp; PERIMETER
            </span>
          </div>

          <svg viewBox="0 0 620 260" className="block h-auto w-full" role="img" aria-label="Three column cross-sections — square, rectangular, circular — with area and perimeter formulas">
            {/* SQUARE cell */}
            <rect x="20" y="20" width="180" height="220" rx="10" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1.5" />
            <rect x="65" y="55" width="90" height="90" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="2" />
            <text x="110" y="105" textAnchor="middle" fontSize="16" fontWeight="800" fill="#1d4ed8">S</text>
            <text x="110" y="175" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e40af">SQUARE</text>
            <text x="110" y="198" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1e40af" fontFamily="monospace">A = S²</text>
            <text x="110" y="214" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1e40af" fontFamily="monospace">P = 4S</text>
            <text x="110" y="232" textAnchor="middle" fontSize="8" fontWeight="500" fill="#64748b">posts · piers · columns</text>

            {/* RECTANGULAR cell */}
            <rect x="220" y="20" width="180" height="220" rx="10" fill="#f0fdfa" stroke="#99f6e4" strokeWidth="1.5" />
            <rect x="255" y="55" width="110" height="70" fill="#5eead4" stroke="#0f766e" strokeWidth="2" />
            <text x="310" y="95" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f766e">A × B</text>
            <text x="310" y="175" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f766e">RECTANGULAR</text>
            <text x="310" y="198" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0f766e" fontFamily="monospace">A = L × W</text>
            <text x="310" y="214" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0f766e" fontFamily="monospace">P = 2(L + W)</text>
            <text x="310" y="232" textAnchor="middle" fontSize="8" fontWeight="500" fill="#64748b">structural columns</text>

            {/* CIRCULAR cell */}
            <rect x="420" y="20" width="180" height="220" rx="10" fill="#faf5ff" stroke="#e9d5ff" strokeWidth="1.5" />
            <circle cx="510" cy="100" r="45" fill="#c4b5fd" stroke="#6d28d9" strokeWidth="2" />
            <line x1="465" y1="100" x2="555" y2="100" stroke="#6d28d9" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
            <text x="510" y="98" textAnchor="middle" fontSize="14" fontWeight="800" fill="#6d28d9">D</text>
            <text x="510" y="175" textAnchor="middle" fontSize="12" fontWeight="700" fill="#6d28d9">ROUND</text>
            <text x="510" y="198" textAnchor="middle" fontSize="10" fontWeight="600" fill="#6d28d9" fontFamily="monospace">A = πr²</text>
            <text x="510" y="214" textAnchor="middle" fontSize="10" fontWeight="600" fill="#6d28d9" fontFamily="monospace">P = πD</text>
            <text x="510" y="232" textAnchor="middle" fontSize="8" fontWeight="500" fill="#64748b">decorative · caissons</text>
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-xl border border-teal-100 bg-teal-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-teal-600" />
            <p className="text-xs font-bold text-teal-800">Height</p>
            <p className="mt-1 text-[10px] text-slate-500">ft / m</p>
          </div>
          <div className="rounded-xl border border-violet-100 bg-violet-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-violet-600" />
            <p className="text-xs font-bold text-violet-800">Cross-section</p>
            <p className="mt-1 text-[10px] text-slate-500">in / cm</p>
          </div>
          <div className="rounded-xl border border-sky-100 bg-sky-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-sky-600" />
            <p className="text-xs font-bold text-sky-800">Formwork</p>
            <p className="mt-1 text-[10px] text-slate-500">P × H</p>
          </div>
        </div>

        {/* Formula card */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Concrete Column Formula
          </p>
          <p className="mt-2 text-lg font-bold text-slate-800 sm:text-2xl">
            Cross-section area × Height × Columns
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Plus formwork = perimeter × height · pour in ≈ 4 ft lifts
          </p>
        </div>
      </div>
    </Figure>
  );
}