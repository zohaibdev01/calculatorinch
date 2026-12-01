// app/concrete/concrete-volume-calculator/concrete-volume-calculator-visuals.tsx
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

export function ConcreteVolumeCalculatorVisual() {
  return (
    <Figure caption="Volume depends on pour shape — rectangular, cylinder, triangular, trapezoidal, stairs, or direct input. All dimensions must share one unit system before multiplying. Convert the result to cubic yards (÷ 27), cubic meters (× 0.0283), liters (× 28.32), and US gallons (× 7.48). Add the waste allowance last, then convert.">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            CONCRETE GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Volume by Shape + Unit Conversion
          </h3>
        </div>

        {/* 01 — Rectangular prism */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — RECTANGULAR PRISM (SLAB · FOOTING · WALL)
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              V = L × W × T
            </span>
          </div>

          <svg
            viewBox="0 0 620 330"
            className="block h-auto w-full"
            role="img"
            aria-label="Three-dimensional rectangular prism with length, width, and thickness callouts"
          >
            <title>Rectangular Prism Concrete Volume Diagram</title>
            <desc>
              Shows length, width, and thickness dimensions for a rectangular
              concrete slab or footing using the formula V = L × W × T.
            </desc>
            <defs>
              <marker id="cv-length-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto-start-reverse">
                <path d="M0 0 L7 3.5 L0 7" fill="#2563eb" />
              </marker>
              <marker id="cv-width-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto-start-reverse">
                <path d="M0 0 L7 3.5 L0 7" fill="#0d9488" />
              </marker>
              <marker id="cv-thick-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto-start-reverse">
                <path d="M0 0 L7 3.5 L0 7" fill="#7c3aed" />
              </marker>
            </defs>

            {/* Faces */}
            <path d="M130 165 L430 165 L530 110 L230 110 Z" fill="#f1f5f9" stroke="#475569" strokeWidth="2" strokeLinejoin="round" />
            <path d="M430 165 L530 110 L530 150 L430 205 Z" fill="#cbd5e1" stroke="#475569" strokeWidth="2" strokeLinejoin="round" />
            <path d="M130 165 L430 165 L430 205 L130 205 Z" fill="#e2e8f0" stroke="#475569" strokeWidth="2" strokeLinejoin="round" />

            {/* Center volume label */}
            <rect x="255" y="138" width="120" height="32" rx="8" fill="#ffffff" fillOpacity="0.94" stroke="#475569" />
            <text x="315" y="151" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">VOLUME</text>
            <text x="315" y="164" textAnchor="middle" fontSize="9" fontWeight="600" fill="#64748b">L × W × T</text>

            {/* Length */}
            <g stroke="#2563eb" strokeWidth="1.2" opacity="0.7">
              <line x1="130" y1="205" x2="130" y2="243" />
              <line x1="430" y1="205" x2="430" y2="243" />
            </g>
            <line x1="135" y1="240" x2="425" y2="240" stroke="#2563eb" strokeWidth="2" markerStart="url(#cv-length-arrow)" markerEnd="url(#cv-length-arrow)" />
            <rect x="232" y="248" width="100" height="24" rx="6" fill="#eff6ff" />
            <text x="282" y="264" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="0.5" fill="#1d4ed8">LENGTH</text>

            {/* Width */}
            <g stroke="#0d9488" strokeWidth="1.2" opacity="0.7">
              <line x1="430" y1="165" x2="446" y2="154" />
              <line x1="530" y1="110" x2="546" y2="99" />
            </g>
            <line x1="444" y1="152" x2="528" y2="96" stroke="#0d9488" strokeWidth="2" markerStart="url(#cv-width-arrow)" markerEnd="url(#cv-width-arrow)" />
            <rect x="468" y="62" width="86" height="24" rx="6" fill="#f0fdfa" />
            <text x="511" y="78" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="0.3" fill="#0f766e">WIDTH</text>

            {/* Thickness */}
            <g stroke="#7c3aed" strokeWidth="1.2" opacity="0.7">
              <line x1="130" y1="165" x2="100" y2="165" />
              <line x1="130" y1="205" x2="100" y2="205" />
            </g>
            <line x1="106" y1="165" x2="106" y2="205" stroke="#7c3aed" strokeWidth="2" markerStart="url(#cv-thick-arrow)" markerEnd="url(#cv-thick-arrow)" />
            <rect x="8" y="173" width="84" height="24" rx="6" fill="#faf5ff" />
            <text x="50" y="189" textAnchor="middle" fontSize="9" fontWeight="700" letterSpacing="0.3" fill="#6d28d9">THICKNESS</text>

            <text x="315" y="302" textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="1.3" fill="#94a3b8">PERSPECTIVE — NOT TO SCALE</text>
          </svg>
        </div>

        {/* 02 — Shape formulas */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — VOLUME FORMULAS BY SHAPE
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              PICK YOUR POUR SHAPE
            </span>
          </div>

          <svg viewBox="0 0 620 355" className="block h-auto w-full" role="img" aria-label="Formula reference grid for six common concrete pour shapes">
            <title>Concrete Volume Formulas by Pour Shape</title>
            <desc>
              Summary of volume formulas for rectangular (L × W × T), cylinder
              (π × r² × h), triangular (½ × b × h × L), trapezoidal
              (½ × (a+b) × h × L), stairs (½ × run × rise × w), and direct volume.
            </desc>
            {/* Row 1 background cells */}
            <rect x="10" y="10" width="195" height="158" rx="10" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1.5" />
            <rect x="212" y="10" width="195" height="158" rx="10" fill="#f0fdfa" stroke="#99f6e4" strokeWidth="1.5" />
            <rect x="415" y="10" width="195" height="158" rx="10" fill="#faf5ff" stroke="#e9d5ff" strokeWidth="1.5" />

            {/* Row 2 background cells */}
            <rect x="10" y="182" width="195" height="158" rx="10" fill="#fef3c7" stroke="#fde68a" strokeWidth="1.5" />
            <rect x="212" y="182" width="195" height="158" rx="10" fill="#fee2e2" stroke="#fca5a5" strokeWidth="1.5" />
            <rect x="415" y="182" width="195" height="158" rx="10" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />

            {/* Box icon (centered at x=107.5) */}
            <g transform="translate(65, 28)">
              <path d="M10 38 L55 38 L75 20 L30 20 Z" fill="#93c5fd" stroke="#1d4ed8" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M55 38 L75 20 L75 40 L55 58 Z" fill="#60a5fa" stroke="#1d4ed8" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M10 38 L55 38 L55 58 L10 58 Z" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="1.5" strokeLinejoin="round" />
            </g>
            <text x="107.5" y="114" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1d4ed8">RECTANGULAR</text>
            <text x="107.5" y="134" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1e40af" fontFamily="monospace">V = L × W × T</text>
            <text x="107.5" y="151" textAnchor="middle" fontSize="8.5" fontWeight="500" fill="#64748b">slab · footing · wall</text>

            {/* Cylinder icon (centered at x=309.5) */}
            <g transform="translate(267.5, 28)">
              <ellipse cx="42" cy="14" rx="28" ry="6.5" fill="#5eead4" stroke="#0f766e" strokeWidth="1.5" />
              <rect x="14" y="14" width="56" height="38" fill="#99f6e4" stroke="#0f766e" strokeWidth="1.5" />
              <ellipse cx="42" cy="52" rx="28" ry="6.5" fill="#5eead4" stroke="#0f766e" strokeWidth="1.5" />
            </g>
            <text x="309.5" y="114" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f766e">CYLINDER</text>
            <text x="309.5" y="134" textAnchor="middle" fontSize="10" fontWeight="600" fill="#115e59" fontFamily="monospace">V = π × r² × h</text>
            <text x="309.5" y="151" textAnchor="middle" fontSize="8.5" fontWeight="500" fill="#64748b">column · pier · post</text>

            {/* Triangle icon (centered at x=512.5) */}
            <g transform="translate(470, 28)">
              <polygon points="42.5,12 12,56 73,56" fill="#c4b5fd" stroke="#6d28d9" strokeWidth="1.5" strokeLinejoin="round" />
              <line x1="42.5" y1="12" x2="42.5" y2="56" stroke="#6d28d9" strokeWidth="1" strokeDasharray="2 2" opacity="0.65" />
            </g>
            <text x="512.5" y="114" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6d28d9">TRIANGULAR</text>
            <text x="512.5" y="134" textAnchor="middle" fontSize="10" fontWeight="600" fill="#5b21b6" fontFamily="monospace">V = ½ × b × h × L</text>
            <text x="512.5" y="151" textAnchor="middle" fontSize="8.5" fontWeight="500" fill="#64748b">gable · wedge footing</text>

            {/* Trapezoid icon (centered at x=107.5) */}
            <g transform="translate(65, 198)">
              <polygon points="22,16 62,16 80,56 4,56" fill="#fcd34d" stroke="#92400e" strokeWidth="1.5" strokeLinejoin="round" />
            </g>
            <text x="107.5" y="286" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400e">TRAPEZOIDAL</text>
            <text x="107.5" y="306" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#78350f" fontFamily="monospace">V = ½ × (a+b) × h × L</text>
            <text x="107.5" y="323" textAnchor="middle" fontSize="8.5" fontWeight="500" fill="#64748b">retaining wall · footing</text>

            {/* Stairs icon (centered at x=309.5) */}
            <g transform="translate(267.5, 198)">
              <path d="M8 56 L8 45 L23 45 L23 34 L38 34 L38 23 L53 23 L53 12 L74 12 L74 56 Z" fill="#fca5a5" stroke="#991b1b" strokeWidth="1.5" strokeLinejoin="round" />
            </g>
            <text x="309.5" y="286" textAnchor="middle" fontSize="11" fontWeight="700" fill="#991b1b">STAIRS</text>
            <text x="309.5" y="306" textAnchor="middle" fontSize="10" fontWeight="600" fill="#7f1d1d" fontFamily="monospace">V = ½ × run × rise × w</text>
            <text x="309.5" y="323" textAnchor="middle" fontSize="8.5" fontWeight="500" fill="#64748b">solid staircase wedge</text>

            {/* Direct volume icon (centered at x=512.5) */}
            <g transform="translate(470, 198)">
              <rect x="10" y="12" width="65" height="46" rx="6" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" strokeDasharray="4 3" />
              <text x="42.5" y="45" textAnchor="middle" fontSize="26" fontWeight="800" fill="#475569">?</text>
            </g>
            <text x="512.5" y="286" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">DIRECT</text>
            <text x="512.5" y="306" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1e293b" fontFamily="monospace">V = enter value</text>
            <text x="512.5" y="323" textAnchor="middle" fontSize="8.5" fontWeight="500" fill="#64748b">already know the volume</text>
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-blue-600" />
            <p className="text-xs font-bold text-blue-800">Dimensions</p>
            <p className="mt-1 text-[10px] text-slate-500">ft · in / m · cm</p>
          </div>
          <div className="rounded-xl border border-teal-100 bg-teal-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-teal-600" />
            <p className="text-xs font-bold text-teal-800">Volume</p>
            <p className="mt-1 text-[10px] text-slate-500">ft³ / m³</p>
          </div>
          <div className="rounded-xl border border-green-100 bg-green-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-green-600" />
            <p className="text-xs font-bold text-green-800">All units</p>
            <p className="mt-1 text-[10px] text-slate-500">yd³ · m³ · L · gal</p>
          </div>
        </div>

        {/* Conversion + formula card */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Universal Volume Conversions
          </p>
          <p className="mt-2 text-sm font-bold text-slate-800">
            1 yd³ = 27 ft³ = 0.7646 m³ = 764.6 L = 202 gal
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Enter dimensions → pick a shape → get volume in every unit at once
          </p>
        </div>
      </div>
    </Figure>
  );
}