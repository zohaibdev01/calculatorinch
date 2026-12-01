// app/tile/tile-calculator/tile-calculator-visuals.tsx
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

export function TileCalculatorVisual() {
  return (
    <Figure caption="Tile quantity = Total area ÷ Tile area × (1 + Waste %). Always round up to the next whole tile. For boxes, divide the total tile count by the number of tiles per box and round up. A standard waste allowance is 10% for straight lay, and 15% for diagonal or herringbone patterns.">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            TILE GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Calculating Tile Quantity
          </h3>
        </div>

        {/* Figure 1 — Room Area & Tile Layout */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — AREA &amp; TILE LAYOUT
            </span>
            <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
              STRAIGHT LAY
            </span>
          </div>

          <svg
            viewBox="0 0 620 295"
            className="block h-auto w-full"
            role="img"
            aria-label="Top-down view of a tiled area showing length in blue, width in teal, and a straight-lay tile grid"
          >
            <defs>
              {/* Aligned Tile Grid Pattern starting at (140, 85) */}
              <pattern
                id="tile-grid-pattern"
                x="140"
                y="85"
                width="36"
                height="36"
                patternUnits="userSpaceOnUse"
              >
                <rect width="36" height="36" fill="#f8fafc" />
                <rect
                  x="1.5"
                  y="1.5"
                  width="33"
                  height="33"
                  rx="2"
                  fill="#e2e8f0"
                  stroke="#cbd5e1"
                  strokeWidth="1"
                />
              </pattern>

              <marker
                id="tile-length-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#2563eb" />
              </marker>
              <marker
                id="tile-width-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#0d9488" />
              </marker>
            </defs>

            {/* Length Dimension (Top — Blue) */}
            <g stroke="#2563eb" strokeWidth="1.2" opacity="0.65">
              <line x1="140" y1="78" x2="140" y2="42" />
              <line x1="500" y1="78" x2="500" y2="42" />
            </g>
            <line
              x1="146"
              y1="48"
              x2="494"
              y2="48"
              stroke="#2563eb"
              strokeWidth="2"
              markerStart="url(#tile-length-arrow)"
              markerEnd="url(#tile-length-arrow)"
            />
            <rect
              x="272"
              y="34"
              width="96"
              height="26"
              rx="6"
              fill="#eff6ff"
              stroke="#bfdbfe"
              strokeWidth="1.5"
            />
            <text
              x="320"
              y="51"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.6"
              fill="#1d4ed8"
            >
              LENGTH
            </text>

            {/* Width Dimension (Left — Teal, cleanly separated from arrow) */}
            <g stroke="#0d9488" strokeWidth="1.2" opacity="0.65">
              <line x1="133" y1="85" x2="96" y2="85" />
              <line x1="133" y1="245" x2="96" y2="245" />
            </g>
            <line
              x1="102"
              y1="91"
              x2="102"
              y2="239"
              stroke="#0d9488"
              strokeWidth="2"
              markerStart="url(#tile-width-arrow)"
              markerEnd="url(#tile-width-arrow)"
            />
            <rect
              x="16"
              y="152"
              width="74"
              height="26"
              rx="6"
              fill="#f0fdfa"
              stroke="#99f6e4"
              strokeWidth="1.5"
            />
            <text
              x="53"
              y="169"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#0f766e"
            >
              WIDTH
            </text>

            {/* Room Area Grid */}
            <rect
              x="140"
              y="85"
              width="360"
              height="160"
              rx="4"
              fill="url(#tile-grid-pattern)"
              stroke="#64748b"
              strokeWidth="2"
            />

            {/* Color-coded edge highlights linking to dimensions */}
            <line
              x1="142"
              y1="85"
              x2="498"
              y2="85"
              stroke="#2563eb"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <line
              x1="140"
              y1="87"
              x2="140"
              y2="243"
              stroke="#0d9488"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Center Callout */}
            <rect
              x="212"
              y="138"
              width="216"
              height="54"
              rx="8"
              fill="#ffffff"
              fillOpacity="0.96"
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />
            <text
              x="320"
              y="160"
              textAnchor="middle"
              fontSize="13"
              fontWeight="700"
              fill="#1e293b"
            >
              TOTAL AREA
            </text>
            <text
              x="320"
              y="178"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.8"
              fill="#64748b"
            >
              LENGTH × WIDTH
            </text>

            <text
              x="320"
              y="274"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="1"
              fill="#64748b"
            >
              TOP VIEW — MEASURE ENTIRE TILED SURFACE
            </text>
          </svg>
        </div>

        {/* Figure 2 — Waste Allowance */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — WASTE ALLOWANCE
            </span>
            <span className="rounded-full bg-red-100/80 px-2.5 py-0.5 text-[10px] font-semibold text-red-700">
              10% – 15% EXTRA
            </span>
          </div>

          <svg
            viewBox="0 0 620 175"
            className="block h-auto w-full"
            role="img"
            aria-label="Diagram showing full net area tiles on the left plus red waste tiles representing edge cuts, trim cuts, and spare tiles on the right"
          >
            {/* Full Tiles Group (Centered around x=175) */}
            <rect
              x="76"
              y="32"
              width="60"
              height="60"
              rx="3"
              fill="#e2e8f0"
              stroke="#94a3b8"
              strokeWidth="1.8"
            />
            <rect
              x="145"
              y="32"
              width="60"
              height="60"
              rx="3"
              fill="#e2e8f0"
              stroke="#94a3b8"
              strokeWidth="1.8"
            />
            <rect
              x="214"
              y="32"
              width="60"
              height="60"
              rx="3"
              fill="#e2e8f0"
              stroke="#94a3b8"
              strokeWidth="1.8"
            />

            <text
              x="175"
              y="114"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#334155"
            >
              Net Area Tiles
            </text>
            <text
              x="175"
              y="128"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="500"
              fill="#64748b"
            >
              (Area ÷ Tile Area)
            </text>

            {/* Plus Sign (Centered at x=310) */}
            <circle
              cx="310"
              cy="62"
              r="14"
              fill="#ffffff"
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />
            <text
              x="310"
              y="68"
              textAnchor="middle"
              fontSize="18"
              fontWeight="700"
              fill="#475569"
            >
              +
            </text>

            {/* Waste Tiles Group (Centered around x=445) */}
            {/* Vertical Half Cut */}
            <rect
              x="352"
              y="32"
              width="34"
              height="60"
              rx="3"
              fill="#fef2f2"
              stroke="#ef4444"
              strokeWidth="1.8"
            />
            <text
              x="369"
              y="65"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill="#b91c1c"
            >
              CUT
            </text>

            {/* Horizontal Trim Cut */}
            <rect
              x="398"
              y="58"
              width="62"
              height="34"
              rx="3"
              fill="#fef2f2"
              stroke="#ef4444"
              strokeWidth="1.8"
            />
            <text
              x="429"
              y="78"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill="#b91c1c"
            >
              TRIM
            </text>

            {/* Spare / Breakage Tile */}
            <rect
              x="472"
              y="32"
              width="60"
              height="60"
              rx="3"
              fill="#fef2f2"
              stroke="#ef4444"
              strokeWidth="1.8"
              strokeDasharray="5 3"
            />
            <text
              x="502"
              y="65"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill="#b91c1c"
            >
              SPARE
            </text>

            <text
              x="442"
              y="114"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#b91c1c"
            >
              Waste Allowance
            </text>
            <text
              x="442"
              y="128"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="500"
              fill="#ef4444"
            >
              10% straight • 15% diagonal
            </text>

            <text
              x="310"
              y="158"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.9"
              fill="#64748b"
            >
              ALWAYS ROUND UP TO THE NEXT WHOLE TILE OR BOX
            </text>
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-xl border border-blue-200/80 bg-blue-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-blue-600" />
            <p className="text-xs font-bold text-blue-900">Length</p>
            <p className="mt-0.5 text-[11px] font-medium text-blue-700/80">
              ft / m
            </p>
          </div>

          <div className="rounded-xl border border-teal-200/80 bg-teal-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-teal-600" />
            <p className="text-xs font-bold text-teal-900">Width</p>
            <p className="mt-0.5 text-[11px] font-medium text-teal-700/80">
              ft / m
            </p>
          </div>

          <div className="rounded-xl border border-red-200/80 bg-red-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-red-500" />
            <p className="text-xs font-bold text-red-900">Waste</p>
            <p className="mt-0.5 text-[11px] font-medium text-red-700/80">
              10% – 15%
            </p>
          </div>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/40 p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Tile Quantity Formula
          </p>
          <p className="mt-2 font-mono text-sm font-bold text-slate-800 sm:text-lg">
            (
            <span className="text-blue-700">Length</span> ×{" "}
            <span className="text-teal-700">Width</span> ÷ Tile Area) × (1 +{" "}
            <span className="text-red-600">Waste %</span>)
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Divide the total tile count by tiles per box (or net area by box coverage) and round up to find the number of boxes to order.
          </p>
        </div>
      </div>
    </Figure>
  );
}