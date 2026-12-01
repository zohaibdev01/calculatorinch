// app/brick-block/brick-wall-calculator/brick-wall-calculator-visuals.tsx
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

export function BrickWallCalculatorVisual() {
  return (
    <Figure caption="Brick wall measurement guide: Wall area = Length × Height. Multiply the net wall area (after deducting openings) by the bricks-per-area rate for your selected wall type (veneer = 1 wythe, solid/cavity = 2 wythes). This calculator assumes a user-selectable mortar joint (default 3/8 in) and estimates mortar bags from coverage assumptions.">
      <div className="mx-auto w-full max-w-3xl">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            DIMENSION GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">Brick Wall Measurement</h3>
        </div>

        {/* Front Elevation */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">01 — FRONT ELEVATION</span>
            <span className="text-[10px] font-medium text-slate-400">LENGTH × HEIGHT</span>
          </div>

          <svg
            viewBox="0 0 620 340"
            className="block h-auto w-full"
            role="img"
            aria-label="Front elevation of a brick wall showing length and height dimensions"
          >
            <defs>
              <pattern id="bwc-brick-pattern" width="76" height="38" patternUnits="userSpaceOnUse">
                <rect width="76" height="38" fill="#e8d8c8" />
                <rect x="1" y="1" width="36" height="17" rx="1.5" fill="#c47752" stroke="#a85d3d" strokeWidth="0.8" />
                <rect x="39" y="1" width="36" height="17" rx="1.5" fill="#b96846" stroke="#a85d3d" strokeWidth="0.8" />
                <rect x="-18" y="20" width="36" height="17" rx="1.5" fill="#b96846" stroke="#a85d3d" strokeWidth="0.8" />
                <rect x="20" y="20" width="36" height="17" rx="1.5" fill="#c47752" stroke="#a85d3d" strokeWidth="0.8" />
                <rect x="58" y="20" width="36" height="17" rx="1.5" fill="#b96846" stroke="#a85d3d" strokeWidth="0.8" />
              </pattern>
              <marker id="bwc-length-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto-start-reverse">
                <path d="M0 0 L7 3.5 L0 7" fill="#2563eb" />
              </marker>
              <marker id="bwc-height-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto-start-reverse">
                <path d="M0 0 L7 3.5 L0 7" fill="#0d9488" />
              </marker>
            </defs>

            <g stroke="#2563eb" strokeWidth="1.2" opacity="0.7">
              <line x1="125" y1="95" x2="125" y2="52" />
              <line x1="505" y1="95" x2="505" y2="52" />
            </g>
            <line x1="130" y1="49" x2="500" y2="49" stroke="#2563eb" strokeWidth="2" markerStart="url(#bwc-length-arrow)" markerEnd="url(#bwc-length-arrow)" />
            <rect x="263" y="25" width="104" height="27" rx="6" fill="#eff6ff" />
            <text x="315" y="43" textAnchor="middle" fontSize="12" fontWeight="700" letterSpacing="0.5" fill="#1d4ed8">LENGTH</text>

            <g stroke="#0d9488" strokeWidth="1.2" opacity="0.7">
              <line x1="125" y1="100" x2="77" y2="100" />
              <line x1="125" y1="255" x2="77" y2="255" />
            </g>
            <line x1="74" y1="105" x2="74" y2="250" stroke="#0d9488" strokeWidth="2" markerStart="url(#bwc-height-arrow)" markerEnd="url(#bwc-height-arrow)" />
            <rect x="12" y="164" width="84" height="27" rx="6" fill="#f0fdfa" />
            <text x="54" y="182" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="0.3" fill="#0f766e">HEIGHT</text>

            <rect x="125" y="95" width="380" height="160" fill="url(#bwc-brick-pattern)" stroke="#9a5b42" strokeWidth="2" rx="1" />
            <rect x="130" y="100" width="370" height="150" fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.5" />
            <rect x="209" y="154" width="212" height="45" rx="8" fill="#ffffff" fillOpacity="0.92" stroke="#e2e8f0" />
            <text x="315" y="173" textAnchor="middle" fontSize="15" fontWeight="700" fill="#334155">LENGTH × HEIGHT</text>
            <text x="315" y="188" textAnchor="middle" fontSize="9" fontWeight="600" letterSpacing="1" fill="#64748b">WALL AREA</text>
            <text x="315" y="290" textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="1.3" fill="#94a3b8">FRONT VIEW — NOT TO SCALE</text>
          </svg>
        </div>

        {/* Wall Type Cross-Sections */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">02 — WALL TYPE CROSS-SECTIONS</span>
            <span className="text-[10px] font-medium text-slate-400">THICKNESS</span>
          </div>

          <svg
            viewBox="0 0 620 230"
            className="block h-auto w-full"
            role="img"
            aria-label="Cross-sections comparing veneer, solid double wythe, and cavity brick walls"
          >
            <defs>
              <pattern id="bwc-veneer-pattern" width="40" height="28" patternUnits="userSpaceOnUse">
                <rect width="40" height="28" fill="#e8d8c8" />
                <rect x="1" y="1" width="38" height="26" rx="1.5" fill="#c47752" stroke="#a85d3d" strokeWidth="0.8" />
              </pattern>
              <pattern id="bwc-double-pattern" width="40" height="28" patternUnits="userSpaceOnUse">
                <rect width="40" height="28" fill="#e8d8c8" />
                <rect x="1" y="1" width="18" height="26" rx="1.5" fill="#c47752" stroke="#a85d3d" strokeWidth="0.8" />
                <rect x="21" y="1" width="18" height="26" rx="1.5" fill="#b96846" stroke="#a85d3d" strokeWidth="0.8" />
              </pattern>
              <pattern id="bwc-cavity-pattern" width="60" height="28" patternUnits="userSpaceOnUse">
                <rect width="60" height="28" fill="#e8d8c8" />
                <rect x="1" y="1" width="20" height="26" rx="1.5" fill="#c47752" stroke="#a85d3d" strokeWidth="0.8" />
                <rect x="39" y="1" width="20" height="26" rx="1.5" fill="#c47752" stroke="#a85d3d" strokeWidth="0.8" />
                <rect x="23" y="1" width="14" height="26" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="0.5" />
              </pattern>
            </defs>

            {/* Veneer */}
            <g>
              <rect x="40" y="40" width="160" height="120" fill="url(#bwc-veneer-pattern)" stroke="#9a5b42" strokeWidth="2" rx="2" />
              <text x="120" y="185" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">VENEER</text>
              <text x="120" y="200" textAnchor="middle" fontSize="10" fill="#64748b">~3.5 in / 1 wythe</text>
            </g>

            {/* Solid */}
            <g>
              <rect x="230" y="40" width="160" height="120" fill="url(#bwc-double-pattern)" stroke="#9a5b42" strokeWidth="2" rx="2" />
              <text x="310" y="185" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">SOLID</text>
              <text x="310" y="200" textAnchor="middle" fontSize="10" fill="#64748b">~7.5 in / 2 wythes</text>
            </g>

            {/* Cavity */}
            <g>
              <rect x="420" y="40" width="160" height="120" fill="url(#bwc-cavity-pattern)" stroke="#9a5b42" strokeWidth="2" rx="2" />
              <text x="500" y="185" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">CAVITY</text>
              <text x="500" y="200" textAnchor="middle" fontSize="10" fill="#64748b">~11 in / 2 wythes + gap</text>
            </g>

            <text x="310" y="222" textAnchor="middle" fontSize="9" fontWeight="600" letterSpacing="1.2" fill="#94a3b8">CROSS-SECTIONS — NOT TO SCALE</text>
          </svg>
        </div>

        {/* Brick detail with joint */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">03 — BRICK + MORTAR JOINT</span>
            <span className="text-[10px] font-medium text-slate-400">COVERAGE</span>
          </div>

          <svg viewBox="0 0 620 170" className="block h-auto w-full" role="img" aria-label="Brick face with mortar joint showing nominal coverage">
            <defs>
              <marker id="bwc-bw-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto-start-reverse">
                <path d="M0 0 L7 3.5 L0 7" fill="#7c3aed" />
              </marker>
              <marker id="bwc-bh-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto-start-reverse">
                <path d="M0 0 L7 3.5 L0 7" fill="#7c3aed" />
              </marker>
            </defs>

            {/* Brick face */}
            <rect x="220" y="40" width="180" height="60" rx="3" fill="#c47752" stroke="#a85d3d" strokeWidth="2" />
            <text x="310" y="78" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fef3c7">BRICK FACE</text>

            {/* Mortar joint shading */}
            <rect x="200" y="20" width="220" height="20" rx="2" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1" />
            <rect x="200" y="100" width="220" height="20" rx="2" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1" />
            <text x="310" y="15" textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748b">MORTAR JOINT</text>
            <text x="310" y="135" textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748b">MORTAR JOINT</text>

            {/* Width dimension */}
            <line x1="220" y1="150" x2="400" y2="150" stroke="#7c3aed" strokeWidth="2" markerStart="url(#bwc-bw-arrow)" markerEnd="url(#bwc-bw-arrow)" />
            <text x="310" y="165" textAnchor="middle" fontSize="10" fontWeight="700" fill="#6d28d9">BRICK LENGTH + JOINT</text>

            <text x="310" y="30" textAnchor="middle" fontSize="9" fontWeight="600" fill="#94a3b8" letterSpacing="0.6">NOMINAL COVERAGE = (LENGTH + JOINT) × (HEIGHT + JOINT)</text>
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
            <p className="text-xs font-bold text-teal-800">Height</p>
            <p className="mt-1 text-[10px] text-slate-500">ft / m</p>
          </div>
          <div className="rounded-xl border border-violet-100 bg-violet-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-violet-600" />
            <p className="text-xs font-bold text-violet-800">Joint</p>
            <p className="mt-1 text-[10px] text-slate-500">in / mm</p>
          </div>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Brick Wall Formula</p>
          <p className="mt-2 text-lg font-bold text-slate-800 sm:text-2xl">Net Area × Rate × Wythes</p>
          <p className="mt-2 text-xs text-slate-500">
            Bricks = (Length × Height − Openings) × bricks per unit area × wall layers, plus waste.
          </p>
        </div>
      </div>
    </Figure>
  );
}