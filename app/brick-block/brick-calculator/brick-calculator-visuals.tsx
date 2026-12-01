// app/brick-block/brick-calculator/brick-calculator-visuals.tsx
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

export function BrickCalculatorVisual() {
  return (
    <Figure caption="Bricks per square foot = 144 ÷ ((brick length + joint) × (brick height + joint)), with all dimensions in inches. A standard modular brick (7⅝ × 2¼ in) with a 3/8-inch joint covers about 6.86 bricks per square foot; a standard brick (8 × 2¼ in) covers about 6.55. Multiply net wall area by the coverage rate, apply any bond-pattern correction, then add a waste allowance and round up.">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            BRICK GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Brick Count in a Wall
          </h3>
        </div>

        {/* Figure 1 — wall elevation */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — WALL ELEVATION
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              MODULAR BRICK SHOWN
            </span>
          </div>

          <svg
            viewBox="0 0 620 340"
            className="block h-auto w-full"
            role="img"
            aria-label="Front elevation of a brick wall with length and height dimensions and a callout showing the brick count calculation"
          >
            <defs>
              <pattern
                id="bc-brick-pattern"
                width="76"
                height="38"
                patternUnits="userSpaceOnUse"
              >
                <rect width="76" height="38" fill="#e2e8f0" />
                <rect x="2" y="2" width="34" height="16" rx="1" fill="#c47752" stroke="#a85d3d" strokeWidth="0.6" />
                <rect x="40" y="2" width="34" height="16" rx="1" fill="#b96846" stroke="#a85d3d" strokeWidth="0.6" />
                <rect x="-17" y="20" width="34" height="16" rx="1" fill="#b96846" stroke="#a85d3d" strokeWidth="0.6" />
                <rect x="21" y="20" width="34" height="16" rx="1" fill="#c47752" stroke="#a85d3d" strokeWidth="0.6" />
                <rect x="59" y="20" width="34" height="16" rx="1" fill="#b96846" stroke="#a85d3d" strokeWidth="0.6" />
              </pattern>

              <marker id="bc-length-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto-start-reverse">
                <path d="M0 0 L7 3.5 L0 7" fill="#2563eb" />
              </marker>
              <marker id="bc-height-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto-start-reverse">
                <path d="M0 0 L7 3.5 L0 7" fill="#0d9488" />
              </marker>
            </defs>

            {/* Length dimension */}
            <g stroke="#2563eb" strokeWidth="1.2" opacity="0.7">
              <line x1="125" y1="95" x2="125" y2="52" />
              <line x1="505" y1="95" x2="505" y2="52" />
            </g>
            <line x1="130" y1="49" x2="500" y2="49" stroke="#2563eb" strokeWidth="2"
              markerStart="url(#bc-length-arrow)" markerEnd="url(#bc-length-arrow)" />
            <rect x="263" y="25" width="104" height="27" rx="6" fill="#eff6ff" />
            <text x="315" y="43" textAnchor="middle" fontSize="12" fontWeight="700" letterSpacing="0.5" fill="#1d4ed8">
              LENGTH
            </text>

            {/* Height dimension */}
            <g stroke="#0d9488" strokeWidth="1.2" opacity="0.7">
              <line x1="125" y1="100" x2="77" y2="100" />
              <line x1="125" y1="255" x2="77" y2="255" />
            </g>
            <line x1="74" y1="105" x2="74" y2="250" stroke="#0d9488" strokeWidth="2"
              markerStart="url(#bc-height-arrow)" markerEnd="url(#bc-height-arrow)" />
            <rect x="12" y="164" width="84" height="27" rx="6" fill="#f0fdfa" />
            <text x="54" y="182" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="0.3" fill="#0f766e">
              HEIGHT
            </text>

            {/* Wall */}
            <rect x="125" y="95" width="380" height="160" fill="url(#bc-brick-pattern)" stroke="#92400e" strokeWidth="2" />

            {/* Callout */}
            <rect x="187" y="148" width="256" height="54" rx="8" fill="#ffffff" fillOpacity="0.94" stroke="#e2e8f0" />
            <text x="315" y="168" textAnchor="middle" fontSize="14" fontWeight="700" fill="#334155">
              NET WALL AREA
            </text>
            <text x="315" y="186" textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="0.8" fill="#64748b">
              × BRICKS PER SQ FT
            </text>

            <text x="315" y="290" textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="1.3" fill="#94a3b8">
              FRONT VIEW — NOT TO SCALE
            </text>
          </svg>
        </div>

        {/* Figure 2 — module diagram */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — BRICK + JOINT = MODULE
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              MODULAR BRICK, 3/8&quot; JOINT
            </span>
          </div>

          <svg
            viewBox="0 0 620 200"
            className="block h-auto w-full"
            role="img"
            aria-label="Diagram showing one modular brick face plus the mortar joint forming a module of 8 by 2 and two-thirds inches"
          >
            {/* Brick face */}
            <rect x="150" y="55" width="260" height="80" rx="4" fill="#c47752" stroke="#a85d3d" strokeWidth="2" />
            <text x="280" y="100" textAnchor="middle" fontSize="12" fontWeight="700" fill="#783f2c">
              BRICK FACE
            </text>

            {/* Joint (right) */}
            <rect x="410" y="55" width="18" height="80" fill="#f59e0b" stroke="#d97706" strokeWidth="1" />
            {/* Joint (bottom) */}
            <rect x="150" y="135" width="278" height="18" fill="#f59e0b" stroke="#d97706" strokeWidth="1" />

            {/* Module outline */}
            <rect x="150" y="55" width="278" height="98" rx="4" fill="none" stroke="#334155" strokeWidth="2" strokeDasharray="6 4" />

            {/* Module label */}
            <rect x="430" y="55" width="160" height="46" rx="6" fill="#f8fafc" stroke="#e2e8f0" />
            <text x="510" y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">
              MODULE
            </text>
            <text x="510" y="91" textAnchor="middle" fontSize="9" fill="#64748b">
              8 × 2⅔ in
            </text>

            {/* Dimension labels */}
            <text x="280" y="48" textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748b">
              7⅝ in brick + ⅜ in joint
            </text>
            <text x="130" y="100" textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748b" transform="rotate(-90 130 100)">
              2¼ in + ⅜ in
            </text>

            <text x="310" y="180" textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="1.2" fill="#94a3b8">
              MODULE AREA = 21 SQ IN → 6.86 BRICKS / SQ FT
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
            <p className="text-xs font-bold text-teal-800">Height</p>
            <p className="mt-1 text-[10px] text-slate-500">ft / m</p>
          </div>
          <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-amber-500" />
            <p className="text-xs font-bold text-amber-800">Mortar joint</p>
            <p className="mt-1 text-[10px] text-slate-500">in / mm</p>
          </div>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Brick Count Formula
          </p>
          <p className="mt-2 text-lg font-bold text-slate-800 sm:text-2xl">
            Net Area × Coverage × (1 + Waste %)
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Coverage = 144 ÷ ((brick length + joint) × (brick height + joint)).
            Apply any bond-pattern correction before waste. Round up to the next
            whole brick.
          </p>
        </div>
      </div>
    </Figure>
  );
}