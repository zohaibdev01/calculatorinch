// app/paint/exterior-paint-calculator/exterior-paint-calculator-visuals.tsx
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

export function ExteriorPaintCalculatorVisual() {
  return (
    <Figure caption="Exterior wall area = Total wall length × Average wall height + Gable area. Deduct doors, windows, garage doors, and other openings to get the net paintable area. Exterior paint coverage is typically lower than interior — smooth siding 300–350 sq ft/gal, stucco/brick 200–250 sq ft/gal.">
      <div className="mx-auto w-full max-w-3xl">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            EXTERIOR GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Exterior Wall Measurement
          </h3>
        </div>

        {/* 01 — House elevation with gable */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — HOUSE ELEVATION
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              WALLS + GABLE − OPENINGS
            </span>
          </div>

          <svg
            viewBox="0 0 620 340"
            className="block h-auto w-full"
            role="img"
            aria-label="Front elevation of an exterior house wall showing the rectangular wall, triangular gable, doors, and windows to be painted or deducted"
          >
            <defs>
              <marker
                id="ep-length-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#2563eb" />
              </marker>

              <marker
                id="ep-height-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#0891b2" />
              </marker>
            </defs>

            {/* Roof gable (triangle) */}
            <polygon
              points="125,110 315,35 505,110"
              fill="#fde68a"
              stroke="#b45309"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <text
              x="315"
              y="80"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#78350f"
            >
              GABLE (TRIANGLE)
            </text>
            <text
              x="315"
              y="94"
              textAnchor="middle"
              fontSize="8"
              fontWeight="600"
              fill="#78350f"
            >
              AREA = 0.5 × BASE × HEIGHT
            </text>

            {/* Rectangular wall */}
            <rect
              x="125"
              y="110"
              width="380"
              height="150"
              fill="#bae6fd"
              stroke="#0369a1"
              strokeWidth="2"
              rx="1"
            />

            {/* Front door */}
            <rect
              x="170"
              y="185"
              width="38"
              height="75"
              fill="#ffffff"
              stroke="#f59e0b"
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
            <text
              x="189"
              y="222"
              textAnchor="middle"
              fontSize="8"
              fontWeight="700"
              fill="#b45309"
            >
              DOOR
            </text>
            <text
              x="189"
              y="234"
              textAnchor="middle"
              fontSize="7"
              fill="#b45309"
            >
              −21 sq ft
            </text>

            {/* Window 1 */}
            <rect
              x="245"
              y="145"
              width="55"
              height="45"
              fill="#ffffff"
              stroke="#f59e0b"
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
            <text
              x="272"
              y="166"
              textAnchor="middle"
              fontSize="8"
              fontWeight="700"
              fill="#b45309"
            >
              WINDOW
            </text>
            <text
              x="272"
              y="178"
              textAnchor="middle"
              fontSize="7"
              fill="#b45309"
            >
              −15 sq ft
            </text>

            {/* Window 2 */}
            <rect
              x="325"
              y="145"
              width="55"
              height="45"
              fill="#ffffff"
              stroke="#f59e0b"
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
            <text
              x="352"
              y="166"
              textAnchor="middle"
              fontSize="8"
              fontWeight="700"
              fill="#b45309"
            >
              WINDOW
            </text>
            <text
              x="352"
              y="178"
              textAnchor="middle"
              fontSize="7"
              fill="#b45309"
            >
              −15 sq ft
            </text>

            {/* Length dimension */}
            <g stroke="#2563eb" strokeWidth="1.2" opacity="0.7">
              <line x1="125" y1="260" x2="125" y2="298" />
              <line x1="505" y1="260" x2="505" y2="298" />
            </g>

            <line
              x1="130"
              y1="295"
              x2="500"
              y2="295"
              stroke="#2563eb"
              strokeWidth="2"
              markerStart="url(#ep-length-arrow)"
              markerEnd="url(#ep-length-arrow)"
            />

            <rect x="263" y="282" width="104" height="26" rx="6" fill="#eff6ff" />

            <text
              x="315"
              y="299"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#1d4ed8"
            >
              LENGTH
            </text>

            {/* Height dimension */}
            <g stroke="#0891b2" strokeWidth="1.2" opacity="0.7">
              <line x1="125" y1="110" x2="80" y2="110" />
              <line x1="125" y1="260" x2="80" y2="260" />
            </g>

            <line
              x1="77"
              y1="115"
              x2="77"
              y2="255"
              stroke="#0891b2"
              strokeWidth="2"
              markerStart="url(#ep-height-arrow)"
              markerEnd="url(#ep-height-arrow)"
            />

            <rect x="12" y="172" width="76" height="26" rx="6" fill="#ecfeff" />

            <text
              x="50"
              y="189"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.3"
              fill="#0e7490"
            >
              HEIGHT
            </text>

            <text
              x="315"
              y="325"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              letterSpacing="1.3"
              fill="#94a3b8"
            >
              FRONT ELEVATION — NOT TO SCALE
            </text>
          </svg>
        </div>

        {/* 02 — Plan perimeter */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — BUILDING PERIMETER
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              TOTAL WALL LENGTH
            </span>
          </div>

          <svg
            viewBox="0 0 620 220"
            className="block h-auto w-full"
            role="img"
            aria-label="Plan view of a rectangular house showing four exterior walls whose lengths are summed to give total wall length"
          >
            {/* House footprint */}
            <rect
              x="170"
              y="55"
              width="280"
              height="130"
              fill="#bae6fd"
              stroke="#0369a1"
              strokeWidth="2"
              rx="1"
            />

            <rect
              x="190"
              y="75"
              width="240"
              height="90"
              fill="#f8fafc"
              stroke="#cbd5e1"
              strokeWidth="1"
              strokeDasharray="3 3"
            />

            <text
              x="310"
              y="125"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#0369a1"
            >
              HOUSE
            </text>

            {/* Wall labels */}
            <text
              x="310"
              y="35"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              fill="#2563eb"
            >
              WALL 1
            </text>
            <text
              x="310"
              y="205"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              fill="#2563eb"
            >
              WALL 3
            </text>
            <text
              x="145"
              y="125"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              fill="#0d9488"
            >
              WALL 4
            </text>
            <text
              x="475"
              y="125"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              fill="#0d9488"
            >
              WALL 2
            </text>

            {/* Perimeter label */}
            <text
              x="310"
              y="192"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              letterSpacing="0.5"
              fill="#334155"
            >
              TOTAL LENGTH = W1 + W2 + W3 + W4
            </text>

            <text
              x="310"
              y="218"
              textAnchor="middle"
              fontSize="9"
              fontWeight="500"
              letterSpacing="1"
              fill="#94a3b8"
            >
              PLAN VIEW — NOT TO SCALE
            </text>
          </svg>
        </div>

        {/* Coverage note */}
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/60 p-3 sm:p-4">
          <p className="text-[10px] font-bold uppercase tracking-wider text-amber-800">
            Exterior Coverage Varies With Surface
          </p>
          <div className="mt-2 grid gap-2 text-[11px] sm:grid-cols-3">
            <div className="rounded border border-amber-200 bg-white p-2 text-center">
              <p className="font-bold text-slate-800">Smooth siding</p>
              <p className="text-slate-600">300–350 sq ft/gal</p>
            </div>
            <div className="rounded border border-amber-200 bg-white p-2 text-center">
              <p className="font-bold text-slate-800">Stucco / brick</p>
              <p className="text-slate-600">200–250 sq ft/gal</p>
            </div>
            <div className="rounded border border-amber-200 bg-white p-2 text-center">
              <p className="font-bold text-slate-800">Rough wood / concrete</p>
              <p className="text-slate-600">150–200 sq ft/gal</p>
            </div>
          </div>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Exterior Paint Volume Formula
          </p>

          <p className="mt-2 text-lg font-bold text-slate-800 sm:text-2xl">
            (Total Length × Height + Gable) × Coats ÷ Coverage
          </p>

          <p className="mt-2 text-xs text-slate-500">
            Deduct openings, add waste, round up to whole containers
          </p>
        </div>
      </div>
    </Figure>
  );
}