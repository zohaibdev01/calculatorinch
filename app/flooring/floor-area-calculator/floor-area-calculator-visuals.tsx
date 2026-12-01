// app/flooring/floor-area-calculator/floor-area-calculator-visuals.tsx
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

export function FloorAreaCalculatorVisual() {
  return (
    <Figure caption="Floor area is calculated by multiplying the length × width of each shape and adding the areas together. Rectangle: A = L × W. L-Shape: A = (Outer L × Outer W) − (Cutout L × Cutout W). Circle: A = π/4 × D². Triangle: A = ½ × Base × Height. Subtract areas you won't cover (islands, columns, stairwells) to get the net floor area.">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            FLOOR AREA GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Calculating Floor Area
          </h3>
        </div>

        {/* Figure 1 — Shape Reference */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — SHAPE REFERENCE
            </span>
            <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
              4 COMMON SHAPES
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {/* Rectangle */}
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-blue-900">
                  RECTANGLE
                </span>
                <span className="text-[10px] font-semibold text-blue-700/70">
                  Most common
                </span>
              </div>
              <svg
                viewBox="0 0 200 100"
                className="mt-2 block h-auto w-full"
                role="img"
                aria-label="Rectangle with length and width dimensions"
              >
                <rect
                  x="40"
                  y="20"
                  width="120"
                  height="60"
                  fill="#dbeafe"
                  stroke="#1d4ed8"
                  strokeWidth="2"
                />
                {/* Length arrow */}
                <line
                  x1="40"
                  y1="88"
                  x2="160"
                  y2="88"
                  stroke="#1d4ed8"
                  strokeWidth="1.5"
                  markerEnd="url(#rect-len-arrow)"
                  markerStart="url(#rect-len-arrow)"
                />
                <defs>
                  <marker
                    id="rect-len-arrow"
                    markerWidth="6"
                    markerHeight="6"
                    refX="3"
                    refY="3"
                    orient="auto-start-reverse"
                  >
                    <path d="M0 0 L6 3 L0 6" fill="#1d4ed8" />
                  </marker>
                </defs>
                <text
                  x="100"
                  y="100"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fill="#1d4ed8"
                >
                  LENGTH
                </text>
                <text
                  x="28"
                  y="55"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fill="#1d4ed8"
                  transform="rotate(-90, 28, 55)"
                >
                  WIDTH
                </text>
              </svg>
              <p className="mt-2 rounded bg-blue-50 p-1.5 text-center font-mono text-xs font-bold text-blue-900">
                A = L × W
              </p>
            </div>

            {/* L-Shape */}
            <div className="rounded-lg border border-teal-200 bg-white p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-teal-900">
                  L-SHAPE
                </span>
                <span className="text-[10px] font-semibold text-teal-700/70">
                  Cutout from corner
                </span>
              </div>
              <svg
                viewBox="0 0 200 100"
                className="mt-2 block h-auto w-full"
                role="img"
                aria-label="L-shaped room formed by an outer rectangle minus a corner cutout"
              >
                {/* Outer bounding box (dashed) */}
                <rect
                  x="40"
                  y="20"
                  width="120"
                  height="60"
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
                {/* L-shape fill */}
                <path
                  d="M 40 20 H 130 V 50 H 160 V 80 H 40 Z"
                  fill="#ccfbf1"
                  stroke="#0d9488"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                {/* Cutout highlight */}
                <rect
                  x="130"
                  y="50"
                  width="30"
                  height="30"
                  fill="#fef2f2"
                  stroke="#ef4444"
                  strokeWidth="1.5"
                  strokeDasharray="3 2"
                />
                <text
                  x="145"
                  y="68"
                  textAnchor="middle"
                  fontSize="7"
                  fontWeight="700"
                  fill="#b91c1c"
                >
                  CUTOUT
                </text>
                {/* Outer dims */}
                <line
                  x1="40"
                  y1="90"
                  x2="160"
                  y2="90"
                  stroke="#0d9488"
                  strokeWidth="1.2"
                  markerEnd="url(#l-out-len)"
                  markerStart="url(#l-out-len)"
                />
                <defs>
                  <marker
                    id="l-out-len"
                    markerWidth="6"
                    markerHeight="6"
                    refX="3"
                    refY="3"
                    orient="auto-start-reverse"
                  >
                    <path d="M0 0 L6 3 L0 6" fill="#0d9488" />
                  </marker>
                </defs>
                <text
                  x="100"
                  y="88"
                  textAnchor="middle"
                  fontSize="8"
                  fontWeight="700"
                  fill="#0f766e"
                >
                  OUTER L
                </text>
              </svg>
              <p className="mt-2 rounded bg-teal-50 p-1.5 text-center font-mono text-[11px] font-bold leading-tight text-teal-900">
                A = (Outer L × Outer W)
                <br />− (Cutout L × Cutout W)
              </p>
            </div>

            {/* Circle */}
            <div className="rounded-lg border border-amber-200 bg-white p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-900">
                  CIRCLE
                </span>
                <span className="text-[10px] font-semibold text-amber-700/70">
                  Round rooms, turrets
                </span>
              </div>
              <svg
                viewBox="0 0 200 100"
                className="mt-2 block h-auto w-full"
                role="img"
                aria-label="Circle with diameter dimension"
              >
                <circle
                  cx="100"
                  cy="50"
                  r="35"
                  fill="#fef3c7"
                  stroke="#d97706"
                  strokeWidth="2"
                />
                {/* Diameter line */}
                <line
                  x1="65"
                  y1="50"
                  x2="135"
                  y2="50"
                  stroke="#d97706"
                  strokeWidth="1.5"
                  markerEnd="url(#circ-diam)"
                  markerStart="url(#circ-diam)"
                />
                <defs>
                  <marker
                    id="circ-diam"
                    markerWidth="6"
                    markerHeight="6"
                    refX="3"
                    refY="3"
                    orient="auto-start-reverse"
                  >
                    <path d="M0 0 L6 3 L0 6" fill="#d97706" />
                  </marker>
                </defs>
                <text
                  x="100"
                  y="44"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fill="#92400e"
                >
                  DIAMETER (D)
                </text>
              </svg>
              <p className="mt-2 rounded bg-amber-50 p-1.5 text-center font-mono text-xs font-bold text-amber-900">
                A = π/4 × D²
              </p>
            </div>

            {/* Triangle */}
            <div className="rounded-lg border border-purple-200 bg-white p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-purple-900">
                  TRIANGLE
                </span>
                <span className="text-[10px] font-semibold text-purple-700/70">
                  Angled corners
                </span>
              </div>
              <svg
                viewBox="0 0 200 100"
                className="mt-2 block h-auto w-full"
                role="img"
                aria-label="Triangle with base and height dimensions"
              >
                <polygon
                  points="40,80 160,80 100,20"
                  fill="#f3e8ff"
                  stroke="#7c3aed"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                {/* Height line */}
                <line
                  x1="100"
                  y1="20"
                  x2="100"
                  y2="80"
                  stroke="#7c3aed"
                  strokeWidth="1.2"
                  strokeDasharray="3 2"
                  markerEnd="url(#tri-h)"
                />
                <defs>
                  <marker
                    id="tri-h"
                    markerWidth="6"
                    markerHeight="6"
                    refX="3"
                    refY="3"
                    orient="auto-start-reverse"
                  >
                    <path d="M0 0 L6 3 L0 6" fill="#7c3aed" />
                  </marker>
                </defs>
                <text
                  x="110"
                  y="55"
                  textAnchor="start"
                  fontSize="8"
                  fontWeight="700"
                  fill="#6b21a8"
                >
                  HEIGHT
                </text>
                {/* Base line */}
                <line
                  x1="40"
                  y1="90"
                  x2="160"
                  y2="90"
                  stroke="#7c3aed"
                  strokeWidth="1.2"
                  markerEnd="url(#tri-b)"
                  markerStart="url(#tri-b)"
                />
                <defs>
                  <marker
                    id="tri-b"
                    markerWidth="6"
                    markerHeight="6"
                    refX="3"
                    refY="3"
                    orient="auto-start-reverse"
                  >
                    <path d="M0 0 L6 3 L0 6" fill="#7c3aed" />
                  </marker>
                </defs>
                <text
                  x="100"
                  y="99"
                  textAnchor="middle"
                  fontSize="8"
                  fontWeight="700"
                  fill="#6b21a8"
                >
                  BASE
                </text>
              </svg>
              <p className="mt-2 rounded bg-purple-50 p-1.5 text-center font-mono text-xs font-bold text-purple-900">
                A = ½ × Base × Height
              </p>
            </div>
          </div>
        </div>

        {/* Figure 2 — Multi-Room Floor Plan */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — MULTI-ROOM FLOOR PLAN
            </span>
            <span className="rounded-full bg-emerald-100/80 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
              ADD &amp; SUBTRACT
            </span>
          </div>

          <svg
            viewBox="0 0 620 340"
            className="block h-auto w-full"
            role="img"
            aria-label="Floor plan with three rooms of different sizes and one deducted area, showing how total floor area equals the sum of room areas minus the deduction"
          >
            {/* Room 1 — top left (blue) */}
            <rect
              x="110"
              y="50"
              width="200"
              height="120"
              fill="#dbeafe"
              stroke="#1d4ed8"
              strokeWidth="2"
            />
            <text
              x="210"
              y="85"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#1e3a8a"
            >
              ROOM 1
            </text>
            <text
              x="210"
              y="105"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              fill="#1d4ed8"
            >
              12 ft × 8 ft
            </text>
            <text
              x="210"
              y="122"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#1e3a8a"
            >
              = 96 sq ft
            </text>
            {/* Plus sign */}
            <text
              x="320"
              y="118"
              textAnchor="middle"
              fontSize="20"
              fontWeight="700"
              fill="#64748b"
            >
              +
            </text>

            {/* Room 2 — top right (teal) */}
            <rect
              x="330"
              y="50"
              width="180"
              height="120"
              fill="#ccfbf1"
              stroke="#0d9488"
              strokeWidth="2"
            />
            <text
              x="420"
              y="85"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#115e59"
            >
              ROOM 2
            </text>
            <text
              x="420"
              y="105"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              fill="#0f766e"
            >
              10 ft × 8 ft
            </text>
            <text
              x="420"
              y="122"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#115e59"
            >
              = 80 sq ft
            </text>

            {/* Room 3 — bottom left (amber) */}
            <rect
              x="110"
              y="170"
              width="200"
              height="100"
              fill="#fef3c7"
              stroke="#d97706"
              strokeWidth="2"
            />
            <text
              x="210"
              y="205"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#78350f"
            >
              ROOM 3
            </text>
            <text
              x="210"
              y="223"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              fill="#92400e"
            >
              12 ft × 6.5 ft
            </text>
            <text
              x="210"
              y="240"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#78350f"
            >
              = 78 sq ft
            </text>

            {/* Deduct — bottom right (red) */}
            <rect
              x="330"
              y="170"
              width="180"
              height="100"
              fill="#fef2f2"
              stroke="#ef4444"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <text
              x="420"
              y="205"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#b91c1c"
            >
              DEDUCT
            </text>
            <text
              x="420"
              y="223"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="600"
              fill="#dc2626"
            >
              Column / Stairwell
            </text>
            <text
              x="420"
              y="240"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fill="#b91c1c"
            >
              − 12 sq ft
            </text>

            {/* Minus sign */}
            <text
              x="320"
              y="225"
              textAnchor="middle"
              fontSize="20"
              fontWeight="700"
              fill="#64748b"
            >
              −
            </text>

            {/* Total bar */}
            <rect
              x="110"
              y="288"
              width="400"
              height="36"
              rx="8"
              fill="#eff6ff"
              stroke="#2563eb"
              strokeWidth="2"
            />
            <text
              x="310"
              y="311"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#1e3a8a"
            >
              TOTAL = 96 + 80 + 78 − 12 = 242 sq ft
            </text>
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-xl border border-blue-200/80 bg-blue-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-blue-600" />
            <p className="text-xs font-bold text-blue-900">Add Areas</p>
            <p className="mt-0.5 text-[11px] font-medium text-blue-700/80">
              Rooms
            </p>
          </div>

          <div className="rounded-xl border border-teal-200/80 bg-teal-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-teal-600" />
            <p className="text-xs font-bold text-teal-900">Shapes</p>
            <p className="mt-0.5 text-[11px] font-medium text-teal-700/80">
              4 supported
            </p>
          </div>

          <div className="rounded-xl border border-red-200/80 bg-red-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-red-500" />
            <p className="text-xs font-bold text-red-900">Deduct</p>
            <p className="mt-0.5 text-[11px] font-medium text-red-700/80">
              Columns
            </p>
          </div>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/40 p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Floor Area Formula
          </p>
          <p className="mt-2 font-mono text-sm font-bold text-slate-800 sm:text-lg">
            Total Area = <span className="text-blue-700">Σ Shapes</span> × Count −{" "}
            <span className="text-red-600">Deductions</span>
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Cross-convert between sq ft, sq m, and sq yd. Perimeter of a
            rectangle = 2 × (L + W), used for baseboards and trim.
          </p>
        </div>
      </div>
    </Figure>
  );
}