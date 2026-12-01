// app/tile/floor-tile-calculator/floor-tile-calculator-visuals.tsx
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

export function FloorTileCalculatorVisual() {
  return (
    <Figure caption="Floor tile quantity = Room area ÷ Tile area × (1 + Waste %). Always round up to the next whole tile or box. A standard waste allowance is 10% for a straight lay, and 15% for diagonal or herringbone patterns. Remember to subtract the area of any permanent floor fixtures like a bathtub or kitchen island.">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            FLOOR GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Calculating Floor Tile
          </h3>
        </div>

        {/* Figure 1 — Floor Plan View */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — FLOOR PLAN VIEW
            </span>
            <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
              ROOM DIMENSIONS
            </span>
          </div>

          <svg
            viewBox="0 0 620 295"
            className="block h-auto w-full"
            role="img"
            aria-label="Top-down floor plan showing room length in blue, room width in teal, and a grid of floor tiles"
          >
            <defs>
              {/* Aligned Tile Grid Pattern starting at (140, 85) */}
              <pattern
                id="floor-tile-grid"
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
                id="fl-length-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#2563eb" />
              </marker>
              <marker
                id="fl-width-arrow"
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
              markerStart="url(#fl-length-arrow)"
              markerEnd="url(#fl-length-arrow)"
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
              markerStart="url(#fl-width-arrow)"
              markerEnd="url(#fl-width-arrow)"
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

            {/* Floor Area Grid */}
            <rect
              x="140"
              y="85"
              width="360"
              height="160"
              rx="4"
              fill="url(#floor-tile-grid)"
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
              FLOOR AREA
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
              TOP VIEW — MEASURE WALL TO WALL
            </text>
          </svg>
        </div>

        {/* Figure 2 — Edge Cuts */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — EDGE CUTS &amp; WASTE
            </span>
            <span className="rounded-full bg-red-100/80 px-2.5 py-0.5 text-[10px] font-semibold text-red-700">
              WHY YOU NEED EXTRA
            </span>
          </div>

          <svg
            viewBox="0 0 620 165"
            className="block h-auto w-full"
            role="img"
            aria-label="Diagram showing full floor tiles meeting a wall boundary where the last tile must be cut, creating usable tile and discarded waste"
          >
            {/* Full Tiles */}
            <rect
              x="95"
              y="34"
              width="68"
              height="68"
              rx="3"
              fill="#e2e8f0"
              stroke="#94a3b8"
              strokeWidth="1.5"
            />
            <rect
              x="169"
              y="34"
              width="68"
              height="68"
              rx="3"
              fill="#e2e8f0"
              stroke="#94a3b8"
              strokeWidth="1.5"
            />
            <rect
              x="243"
              y="34"
              width="68"
              height="68"
              rx="3"
              fill="#e2e8f0"
              stroke="#94a3b8"
              strokeWidth="1.5"
            />

            {/* Kept Portion of Cut Tile */}
            <path
              d="M 320 34 H 353 V 102 H 320 A 3 3 0 0 1 317 99 V 37 A 3 3 0 0 1 320 34 Z"
              fill="#cbd5e1"
              stroke="#64748b"
              strokeWidth="1.5"
            />

            {/* Room Wall Boundary */}
            <line
              x1="355"
              y1="20"
              x2="355"
              y2="116"
              stroke="#334155"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <rect
              x="333"
              y="4"
              width="44"
              height="16"
              rx="4"
              fill="#334155"
            />
            <text
              x="355"
              y="15"
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              letterSpacing="0.6"
              fill="#ffffff"
            >
              WALL
            </text>

            {/* Discarded Offcut (Waste — Red) */}
            <path
              d="M 361 34 H 388 A 3 3 0 0 1 391 37 V 99 A 3 3 0 0 1 388 102 H 361 V 34 Z"
              fill="#fef2f2"
              stroke="#ef4444"
              strokeWidth="1.8"
              strokeDasharray="5 3"
            />

            {/* Callout Pointer for Waste */}
            <line
              x1="395"
              y1="68"
              x2="420"
              y2="68"
              stroke="#ef4444"
              strokeWidth="1.5"
            />
            <circle cx="395" cy="68" r="2.5" fill="#ef4444" />

            <text
              x="428"
              y="64"
              textAnchor="start"
              fontSize="11"
              fontWeight="700"
              fill="#b91c1c"
            >
              Offcut Waste
            </text>
            <text
              x="428"
              y="79"
              textAnchor="start"
              fontSize="10"
              fontWeight="500"
              fill="#ef4444"
            >
              Trimmed at wall edge
            </text>

            {/* Label under Full Tiles */}
            <text
              x="203"
              y="122"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill="#475569"
            >
              Full Field Tiles
            </text>

            <text
              x="310"
              y="150"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.8"
              fill="#64748b"
            >
              ORDER 10%–15% EXTRA TO COVER EDGE CUTS &amp; BREAKAGE
            </text>
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-xl border border-blue-200/80 bg-blue-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-blue-600" />
            <p className="text-xs font-bold text-blue-900">Room Length</p>
            <p className="mt-0.5 text-[11px] font-medium text-blue-700/80">
              ft / m
            </p>
          </div>

          <div className="rounded-xl border border-teal-200/80 bg-teal-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-teal-600" />
            <p className="text-xs font-bold text-teal-900">Room Width</p>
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
            Floor Tile Formula
          </p>
          <p className="mt-2 font-mono text-sm font-bold text-slate-800 sm:text-lg">
            (
            <span className="text-blue-700">Length</span> ×{" "}
            <span className="text-teal-700">Width</span> ÷ Tile Area) × (1 +{" "}
            <span className="text-red-600">Waste</span>)
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Divide the total tile count by the tiles per box (or net area by box coverage) and round up.
          </p>
        </div>
      </div>
    </Figure>
  );
}