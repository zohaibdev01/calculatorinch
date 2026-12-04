// app/tile/tile-adhesive-calculator/tile-adhesive-calculator-visuals.tsx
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

export function TileAdhesiveCalculatorVisual() {
  return (
    <Figure caption="Adhesive quantity = Total Area ÷ Trowel Coverage × (1 + Waste %). A larger trowel notch leaves thicker ridges of thinset, covering less area per bag. When a tile is pressed into the thinset, the ridges flatten and fill the space beneath the tile. Always back-butter large format tiles for maximum coverage.">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            ADHESIVE GUIDE
          </p>
          <p className="mt-1 text-lg font-bold text-slate-800">
            Calculating Tile Adhesive (Thinset)
          </p>
        </div>

        {/* Figure 1 — Trowel Notches */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — SQUARE TROWEL NOTCH SIZES
            </span>
            <span className="rounded-full bg-teal-100/80 px-2.5 py-0.5 text-[10px] font-semibold text-teal-800">
              DETERMINES COVERAGE
            </span>
          </div>

          <svg
            viewBox="0 0 620 195"
            className="block h-auto w-full"
            role="img"
            aria-label="Cross-section comparison of 1/4 inch, 3/8 inch, and 1/2 inch square-notch trowels showing increasing mortar depth"
          >
            {/* Card 1: 1/4" Notch */}
            <rect
              x="35"
              y="18"
              width="164"
              height="156"
              rx="10"
              fill="#ffffff"
              stroke="#e2e8f0"
              strokeWidth="1.5"
            />
            {/* Trowel Blade 1 (1/4" shallow teeth) */}
            <path
              d="M 55 44 H 179 V 62 H 167 V 76 H 153 V 62 H 139 V 76 H 125 V 62 H 111 V 76 H 97 V 62 H 83 V 76 H 69 V 62 H 55 Z"
              fill="#cbd5e1"
              stroke="#475569"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            {/* Notch Depth Indicator */}
            <line
              x1="184"
              y1="62"
              x2="184"
              y2="76"
              stroke="#0d9488"
              strokeWidth="2"
            />
            <rect
              x="75"
              y="98"
              width="84"
              height="22"
              rx="5"
              fill="#f0fdfa"
              stroke="#99f6e4"
              strokeWidth="1.2"
            />
            <text
              x="117"
              y="113"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#0f766e"
            >
              1/4&quot; Notch
            </text>
            <text
              x="117"
              y="138"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill="#334155"
            >
              Small Tiles (&lt; 8&quot;)
            </text>
            <text
              x="117"
              y="154"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="600"
              fill="#0d9488"
            >
              ~80–95 sq ft / bag
            </text>

            {/* Card 2: 3/8" Notch */}
            <rect
              x="228"
              y="18"
              width="164"
              height="156"
              rx="10"
              fill="#ffffff"
              stroke="#e2e8f0"
              strokeWidth="1.5"
            />
            {/* Trowel Blade 2 (3/8" medium teeth) */}
            <path
              d="M 248 44 H 372 V 60 H 356 V 81 H 338 V 60 H 320 V 81 H 302 V 60 H 284 V 81 H 266 V 60 H 248 Z"
              fill="#cbd5e1"
              stroke="#475569"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            {/* Notch Depth Indicator */}
            <line
              x1="377"
              y1="60"
              x2="377"
              y2="81"
              stroke="#0d9488"
              strokeWidth="2"
            />
            <rect
              x="268"
              y="98"
              width="84"
              height="22"
              rx="5"
              fill="#f0fdfa"
              stroke="#99f6e4"
              strokeWidth="1.2"
            />
            <text
              x="310"
              y="113"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#0f766e"
            >
              3/8&quot; Notch
            </text>
            <text
              x="310"
              y="138"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill="#334155"
            >
              Medium Tiles (8&quot;–15&quot;)
            </text>
            <text
              x="310"
              y="154"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="600"
              fill="#0d9488"
            >
              ~60–75 sq ft / bag
            </text>

            {/* Card 3: 1/2" Notch */}
            <rect
              x="421"
              y="18"
              width="164"
              height="156"
              rx="10"
              fill="#ffffff"
              stroke="#e2e8f0"
              strokeWidth="1.5"
            />
            {/* Trowel Blade 3 (1/2" deep teeth) */}
            <path
              d="M 441 44 H 565 V 58 H 545 V 86 H 523 V 58 H 501 V 86 H 479 V 58 H 457 V 86 H 441 Z"
              fill="#cbd5e1"
              stroke="#475569"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            {/* Notch Depth Indicator */}
            <line
              x1="570"
              y1="58"
              x2="570"
              y2="86"
              stroke="#0d9488"
              strokeWidth="2"
            />
            <rect
              x="461"
              y="98"
              width="84"
              height="22"
              rx="5"
              fill="#f0fdfa"
              stroke="#99f6e4"
              strokeWidth="1.2"
            />
            <text
              x="503"
              y="113"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#0f766e"
            >
              1/2&quot; Notch
            </text>
            <text
              x="503"
              y="138"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill="#334155"
            >
              Large Tiles (16&quot;+)
            </text>
            <text
              x="503"
              y="154"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="600"
              fill="#0d9488"
            >
              ~45–55 sq ft / bag
            </text>
          </svg>
        </div>

        {/* Figure 2 — Trowel Ridges */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — ADHESIVE RIDGES &amp; COVERAGE
            </span>
            <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
              HOW IT WORKS
            </span>
          </div>

          <svg
            viewBox="0 0 620 175"
            className="block h-auto w-full"
            role="img"
            aria-label="Two-step diagram showing combed thinset ridges on the left and a tile pressed down to collapse the ridges into a solid bed on the right"
          >
            <defs>
              <marker
                id="adhesive-step-arrow"
                markerWidth="8"
                markerHeight="8"
                refX="4"
                refY="4"
                orient="auto"
              >
                <path d="M0 0 L8 4 L0 8 Z" fill="#64748b" />
              </marker>
              <marker
                id="adhesive-press-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto"
              >
                <path d="M0 0 L7 3.5 L0 7 Z" fill="#2563eb" />
              </marker>
            </defs>

            {/* STEP 1: Combed Ridges */}
            <text
              x="160"
              y="22"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.6"
              fill="#0f766e"
            >
              1. COMBED RIDGES
            </text>

            {/* Substrate Left */}
            <rect
              x="60"
              y="112"
              width="200"
              height="18"
              rx="2"
              fill="#94a3b8"
              stroke="#64748b"
              strokeWidth="1.5"
            />
            <text
              x="160"
              y="145"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              letterSpacing="0.6"
              fill="#64748b"
            >
              SUBSTRATE
            </text>

            {/* Uniform Thinset Ridges (Teal) */}
            <rect
              x="74"
              y="88"
              width="18"
              height="24"
              rx="1.5"
              fill="#ccfbf1"
              stroke="#0d9488"
              strokeWidth="1.5"
            />
            <rect
              x="108"
              y="88"
              width="18"
              height="24"
              rx="1.5"
              fill="#ccfbf1"
              stroke="#0d9488"
              strokeWidth="1.5"
            />
            <rect
              x="142"
              y="88"
              width="18"
              height="24"
              rx="1.5"
              fill="#ccfbf1"
              stroke="#0d9488"
              strokeWidth="1.5"
            />
            <rect
              x="176"
              y="88"
              width="18"
              height="24"
              rx="1.5"
              fill="#ccfbf1"
              stroke="#0d9488"
              strokeWidth="1.5"
            />
            <rect
              x="210"
              y="88"
              width="18"
              height="24"
              rx="1.5"
              fill="#ccfbf1"
              stroke="#0d9488"
              strokeWidth="1.5"
            />

            {/* Transition Arrow */}
            <line
              x1="282"
              y1="96"
              x2="332"
              y2="96"
              stroke="#64748b"
              strokeWidth="2"
              strokeDasharray="4 3"
              markerEnd="url(#adhesive-step-arrow)"
            />

            {/* STEP 2: Pressed Tile */}
            <text
              x="460"
              y="22"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.6"
              fill="#1d4ed8"
            >
              2. PRESS TILE TO COLLAPSE
            </text>

            {/* Downward Pressure Arrows */}
            <line
              x1="415"
              y1="34"
              x2="415"
              y2="52"
              stroke="#2563eb"
              strokeWidth="2"
              markerEnd="url(#adhesive-press-arrow)"
            />
            <line
              x1="460"
              y1="34"
              x2="460"
              y2="52"
              stroke="#2563eb"
              strokeWidth="2"
              markerEnd="url(#adhesive-press-arrow)"
            />
            <line
              x1="505"
              y1="34"
              x2="505"
              y2="52"
              stroke="#2563eb"
              strokeWidth="2"
              markerEnd="url(#adhesive-press-arrow)"
            />

            {/* Bedded Tile (Blue) */}
            <rect
              x="368"
              y="60"
              width="184"
              height="36"
              rx="2"
              fill="#eff6ff"
              stroke="#2563eb"
              strokeWidth="2"
            />
            <text
              x="460"
              y="82"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.6"
              fill="#1e3a8a"
            >
              TILE
            </text>

            {/* Collapsed Solid Mortar Bed (Teal) */}
            <rect
              x="368"
              y="96"
              width="184"
              height="16"
              fill="#99f6e4"
              stroke="#0d9488"
              strokeWidth="1.5"
            />
            <text
              x="460"
              y="107"
              textAnchor="middle"
              fontSize="8"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#115e59"
            >
              SOLID MORTAR BED
            </text>

            {/* Substrate Right */}
            <rect
              x="360"
              y="112"
              width="200"
              height="18"
              rx="2"
              fill="#94a3b8"
              stroke="#64748b"
              strokeWidth="1.5"
            />
            <text
              x="460"
              y="145"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              letterSpacing="0.6"
              fill="#64748b"
            >
              SUBSTRATE
            </text>

            <text
              x="310"
              y="168"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.8"
              fill="#64748b"
            >
              DEEPER NOTCHES = THICKER MORTAR BED &amp; MORE BAGS NEEDED
            </text>
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-xl border border-blue-200/80 bg-blue-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-blue-600" />
            <p className="text-xs font-bold text-blue-900">Total Area</p>
            <p className="mt-0.5 text-[11px] font-medium text-blue-700/80">
              Length × Width
            </p>
          </div>

          <div className="rounded-xl border border-teal-200/80 bg-teal-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-teal-600" />
            <p className="text-xs font-bold text-teal-900">Trowel Size</p>
            <p className="mt-0.5 text-[11px] font-medium text-teal-700/80">
              Coverage per bag
            </p>
          </div>

          <div className="rounded-xl border border-red-200/80 bg-red-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-red-500" />
            <p className="text-xs font-bold text-red-900">Waste</p>
            <p className="mt-0.5 text-[11px] font-medium text-red-700/80">
              ~10% allowance
            </p>
          </div>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/40 p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Adhesive Formula
          </p>
          <p className="mt-2 font-mono text-sm font-bold text-slate-800 sm:text-lg">
            (<span className="text-blue-700">Area</span> ÷{" "}
            <span className="text-teal-700">Trowel Coverage</span>) × (1 +{" "}
            <span className="text-red-600">Waste</span>)
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Divide total area by your trowel&apos;s coverage rate per bag (typically 45–95 sq ft per 50 lb bag) and round up.
          </p>
        </div>
      </div>
    </Figure>
  );
}