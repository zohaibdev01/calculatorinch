// app/paint/paint-calculator/paint-calculator-visuals.tsx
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

export function PaintCalculatorVisual() {
  return (
    <Figure caption="Room wall area = Perimeter × Height. Perimeter = 2 × (Length + Width). Deduct doors, windows, and other openings to get the net paintable area. Multiply by the number of coats, then divide by the paint coverage rate to estimate how much paint you need.">
      <div className="mx-auto w-full max-w-3xl">

        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            PAINTING GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Room Wall Measurement
          </h3>
        </div>

        {/* 01 — Room Plan */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — ROOM PLAN
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              LENGTH × WIDTH (TOP VIEW)
            </span>
          </div>

          <svg
            viewBox="0 0 620 340"
            className="block h-auto w-full"
            role="img"
            aria-label="Top-down plan view of a room showing four walls to be painted, with length and width dimensions"
          >
            <defs>
              <marker
                id="paint-length-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#2563eb" />
              </marker>

              <marker
                id="paint-width-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#0d9488" />
              </marker>
            </defs>

            {/* Outer wall (painted surface) */}
            <rect
              x="130"
              y="80"
              width="360"
              height="180"
              fill="#bae6fd"
              stroke="#0369a1"
              strokeWidth="2"
              rx="1"
            />

            {/* Interior (floor) */}
            <rect
              x="146"
              y="96"
              width="328"
              height="148"
              fill="#f8fafc"
              stroke="#cbd5e1"
              strokeWidth="1"
              strokeDasharray="3 3"
            />

            {/* Door gap on the left wall */}
            <rect
              x="130"
              y="150"
              width="16"
              height="40"
              fill="#ffffff"
              stroke="#f59e0b"
              strokeWidth="1.5"
              strokeDasharray="3 2"
            />
            <text
              x="112"
              y="172"
              textAnchor="middle"
              fontSize="9"
              fontWeight="600"
              fill="#b45309"
            >
              DOOR
            </text>

            {/* Window gap on top wall */}
            <rect
              x="280"
              y="80"
              width="70"
              height="16"
              fill="#ffffff"
              stroke="#f59e0b"
              strokeWidth="1.5"
              strokeDasharray="3 2"
            />
            <text
              x="315"
              y="70"
              textAnchor="middle"
              fontSize="9"
              fontWeight="600"
              fill="#b45309"
            >
              WINDOW
            </text>

            {/* Length dimension */}
            <g stroke="#2563eb" strokeWidth="1.2" opacity="0.75">
              <line x1="130" y1="80" x2="130" y2="285" />
              <line x1="490" y1="80" x2="490" y2="285" />
            </g>

            <line
              x1="135"
              y1="282"
              x2="485"
              y2="282"
              stroke="#2563eb"
              strokeWidth="2"
              markerStart="url(#paint-length-arrow)"
              markerEnd="url(#paint-length-arrow)"
            />

            <rect x="263" y="268" width="94" height="26" rx="6" fill="#eff6ff" />

            <text
              x="310"
              y="285"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#1d4ed8"
            >
              LENGTH
            </text>

            {/* Width dimension */}
            <g stroke="#0d9488" strokeWidth="1.2" opacity="0.75">
              <line x1="490" y1="80" x2="545" y2="80" />
              <line x1="490" y1="260" x2="545" y2="260" />
            </g>

            <line
              x1="542"
              y1="85"
              x2="542"
              y2="255"
              stroke="#0d9488"
              strokeWidth="2"
              markerStart="url(#paint-width-arrow)"
              markerEnd="url(#paint-width-arrow)"
            />

            <rect x="520" y="158" width="76" height="26" rx="6" fill="#f0fdfa" />

            <text
              x="558"
              y="175"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.3"
              fill="#0f766e"
            >
              WIDTH
            </text>

            {/* Center label */}
            <rect
              x="237"
              y="152"
              width="146"
              height="36"
              rx="6"
              fill="#ffffff"
              fillOpacity="0.94"
              stroke="#e2e8f0"
            />
            <text
              x="310"
              y="170"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill="#334155"
            >
              4 WALLS
            </text>
            <text
              x="310"
              y="182"
              textAnchor="middle"
              fontSize="8"
              fontWeight="600"
              letterSpacing="1"
              fill="#64748b"
            >
              PAINTED SURFACE
            </text>

            <text
              x="310"
              y="318"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              letterSpacing="1.3"
              fill="#94a3b8"
            >
              TOP VIEW — NOT TO SCALE
            </text>
          </svg>
        </div>

        {/* 02 — Wall Elevation with deductions */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — WALL ELEVATION
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              HEIGHT × PERIMETER
            </span>
          </div>

          <svg
            viewBox="0 0 620 220"
            className="block h-auto w-full"
            role="img"
            aria-label="Single wall elevation showing wall height, perimeter length, and doors and windows to be deducted from the paintable area"
          >
            <defs>
              <marker
                id="paint-height-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#0d9488" />
              </marker>

              <marker
                id="paint-perimeter-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#2563eb" />
              </marker>
            </defs>

            {/* Wall surface */}
            <rect
              x="100"
              y="55"
              width="420"
              height="130"
              fill="#bae6fd"
              stroke="#0369a1"
              strokeWidth="2"
              rx="1"
            />

            {/* Height dimension */}
            <g stroke="#0d9488" strokeWidth="1.2" opacity="0.75">
              <line x1="100" y1="55" x2="60" y2="55" />
              <line x1="100" y1="185" x2="60" y2="185" />
            </g>

            <line
              x1="62"
              y1="60"
              x2="62"
              y2="180"
              stroke="#0d9488"
              strokeWidth="2"
              markerStart="url(#paint-height-arrow)"
              markerEnd="url(#paint-height-arrow)"
            />

            <rect x="14" y="103" width="82" height="26" rx="6" fill="#f0fdfa" />

            <text
              x="55"
              y="121"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.3"
              fill="#0f766e"
            >
              HEIGHT
            </text>

            {/* Perimeter dimension (top) */}
            <line
              x1="105"
              y1="42"
              x2="515"
              y2="42"
              stroke="#2563eb"
              strokeWidth="2"
              markerStart="url(#paint-perimeter-arrow)"
              markerEnd="url(#paint-perimeter-arrow)"
            />

            <rect x="248" y="28" width="124" height="24" rx="6" fill="#eff6ff" />

            <text
              x="310"
              y="44"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#1d4ed8"
            >
              PERIMETER
            </text>

            {/* Door deduction */}
            <rect
              x="160"
              y="140"
              width="36"
              height="45"
              fill="#ffffff"
              stroke="#f59e0b"
              strokeWidth="1.5"
              strokeDasharray="3 2"
            />
            <text
              x="178"
              y="167"
              textAnchor="middle"
              fontSize="8"
              fontWeight="700"
              fill="#b45309"
            >
              DOOR
            </text>
            <text
              x="178"
              y="178"
              textAnchor="middle"
              fontSize="7"
              fill="#b45309"
            >
              −21 sq ft
            </text>

            {/* Window deduction */}
            <rect
              x="300"
              y="80"
              width="70"
              height="45"
              fill="#ffffff"
              stroke="#f59e0b"
              strokeWidth="1.5"
              strokeDasharray="3 2"
            />
            <text
              x="335"
              y="100"
              textAnchor="middle"
              fontSize="8"
              fontWeight="700"
              fill="#b45309"
            >
              WINDOW
            </text>
            <text
              x="335"
              y="112"
              textAnchor="middle"
              fontSize="7"
              fill="#b45309"
            >
              −15 sq ft
            </text>

            {/* Paint area label */}
            <rect
              x="405"
              y="100"
              width="95"
              height="36"
              rx="6"
              fill="#ffffff"
              fillOpacity="0.94"
              stroke="#0369a1"
            />

            <text
              x="452"
              y="116"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#0369a1"
            >
              PAINT AREA
            </text>
            <text
              x="452"
              y="128"
              textAnchor="middle"
              fontSize="7"
              fontWeight="600"
              letterSpacing="1"
              fill="#64748b"
            >
              AFTER DEDUCTIONS
            </text>

            <text
              x="310"
              y="210"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              letterSpacing="1.2"
              fill="#94a3b8"
            >
              FRONT VIEW — NOT TO SCALE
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

          <div className="rounded-xl border border-sky-100 bg-sky-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-sky-500" />
            <p className="text-xs font-bold text-sky-800">Height</p>
            <p className="mt-1 text-[10px] text-slate-500">ft / m</p>
          </div>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Paint Volume Formula
          </p>

          <p className="mt-2 text-lg font-bold text-slate-800 sm:text-2xl">
            2 × (L + W) × H = Wall Area
          </p>

          <p className="mt-2 text-xs text-slate-500">
            (Wall Area − Openings) × Coats ÷ Coverage = Paint Volume
          </p>
        </div>

      </div>
    </Figure>
  );
}