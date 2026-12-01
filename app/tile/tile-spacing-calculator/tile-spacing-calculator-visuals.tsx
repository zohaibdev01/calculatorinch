// app/tile/tile-spacing-calculator/tile-spacing-calculator-visuals.tsx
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

export function TileSpacingCalculatorVisual() {
  return (
    <Figure caption="Tile layout and spacing determines how large the cut tiles will be at the edges. An 'Edge Start' layout begins with a full tile, pushing the remainder to one side. A 'Centered' layout splits the remainder between both ends, which usually looks better as long as the cuts are larger than half a tile.">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            LAYOUT GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Tile Spacing &amp; Layout Comparison
          </h3>
        </div>

        {/* Figure 1 — Edge Start Layout */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — EDGE START LAYOUT
            </span>
            <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
              FULL TILE AT START
            </span>
          </div>

          <svg
            viewBox="0 0 620 145"
            className="block h-auto w-full"
            role="img"
            aria-label="Diagram showing an edge start layout flush from left wall to right wall with three full blue tiles, amber grout gaps, and one narrow red cut tile on the right"
          >
            {/* Amber Grout / Spacer Backing (Wall-to-Wall: x=60 to x=560) */}
            <rect
              x="60"
              y="32"
              width="500"
              height="76"
              rx="3"
              fill="#fef3c7"
              stroke="#d97706"
              strokeWidth="1.5"
            />

            {/* Full Tile 1 (Blue) */}
            <rect
              x="64"
              y="36"
              width="136"
              height="68"
              rx="2"
              fill="#eff6ff"
              stroke="#2563eb"
              strokeWidth="2"
            />
            <text
              x="132"
              y="74"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#1e3a8a"
            >
              FULL TILE
            </text>

            {/* Full Tile 2 (Blue) */}
            <rect
              x="206"
              y="36"
              width="136"
              height="68"
              rx="2"
              fill="#eff6ff"
              stroke="#2563eb"
              strokeWidth="2"
            />
            <text
              x="274"
              y="74"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#1e3a8a"
            >
              FULL TILE
            </text>

            {/* Full Tile 3 (Blue) */}
            <rect
              x="348"
              y="36"
              width="136"
              height="68"
              rx="2"
              fill="#eff6ff"
              stroke="#2563eb"
              strokeWidth="2"
            />
            <text
              x="416"
              y="74"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#1e3a8a"
            >
              FULL TILE
            </text>

            {/* Narrow Edge Cut Tile (Red — pushed to right wall) */}
            <rect
              x="490"
              y="36"
              width="66"
              height="68"
              rx="2"
              fill="#fef2f2"
              stroke="#ef4444"
              strokeWidth="2"
              strokeDasharray="5 3"
            />
            <text
              x="523"
              y="74"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.4"
              fill="#b91c1c"
            >
              CUT
            </text>

            {/* Left & Right Wall Boundaries */}
            <line
              x1="60"
              y1="22"
              x2="60"
              y2="118"
              stroke="#334155"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <line
              x1="560"
              y1="22"
              x2="560"
              y2="118"
              stroke="#334155"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <text
              x="60"
              y="14"
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#475569"
            >
              START WALL
            </text>
            <text
              x="560"
              y="14"
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#475569"
            >
              END WALL
            </text>

            <text
              x="310"
              y="135"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.8"
              fill="#64748b"
            >
              REMAINDER IS PUSHED TO ONE END (CAN CREATE SLIVER CUTS)
            </text>
          </svg>
        </div>

        {/* Figure 2 — Centered Layout */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — CENTERED LAYOUT
            </span>
            <span className="rounded-full bg-blue-100/80 px-2.5 py-0.5 text-[10px] font-semibold text-blue-800">
              BALANCED EDGE CUTS
            </span>
          </div>

          <svg
            viewBox="0 0 620 155"
            className="block h-auto w-full"
            role="img"
            aria-label="Diagram showing a centered layout with a dashed centerline, three full blue tiles in the middle, and equal red cut tiles on both left and right walls"
          >
            {/* Amber Grout / Spacer Backing (Wall-to-Wall: x=60 to x=560) */}
            <rect
              x="60"
              y="36"
              width="500"
              height="76"
              rx="3"
              fill="#fef3c7"
              stroke="#d97706"
              strokeWidth="1.5"
            />

            {/* Left Balanced Cut Tile (Red) */}
            <rect
              x="64"
              y="40"
              width="32"
              height="68"
              rx="2"
              fill="#fef2f2"
              stroke="#ef4444"
              strokeWidth="2"
              strokeDasharray="5 3"
            />
            <text
              x="80"
              y="78"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fill="#b91c1c"
            >
              CUT
            </text>

            {/* Full Tile 1 (Blue) */}
            <rect
              x="102"
              y="40"
              width="134"
              height="68"
              rx="2"
              fill="#eff6ff"
              stroke="#2563eb"
              strokeWidth="2"
            />
            <text
              x="169"
              y="78"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#1e3a8a"
            >
              FULL TILE
            </text>

            {/* Full Tile 2 (Blue — Centered) */}
            <rect
              x="243"
              y="40"
              width="134"
              height="68"
              rx="2"
              fill="#eff6ff"
              stroke="#2563eb"
              strokeWidth="2"
            />
            <text
              x="310"
              y="78"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#1e3a8a"
            >
              FULL TILE
            </text>

            {/* Full Tile 3 (Blue) */}
            <rect
              x="384"
              y="40"
              width="134"
              height="68"
              rx="2"
              fill="#eff6ff"
              stroke="#2563eb"
              strokeWidth="2"
            />
            <text
              x="451"
              y="78"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#1e3a8a"
            >
              FULL TILE
            </text>

            {/* Right Balanced Cut Tile (Red) */}
            <rect
              x="524"
              y="40"
              width="32"
              height="68"
              rx="2"
              fill="#fef2f2"
              stroke="#ef4444"
              strokeWidth="2"
              strokeDasharray="5 3"
            />
            <text
              x="540"
              y="78"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fill="#b91c1c"
            >
              CUT
            </text>

            {/* Centerline Reference */}
            <line
              x1="310"
              y1="22"
              x2="310"
              y2="124"
              stroke="#0f172a"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <rect
              x="266"
              y="6"
              width="88"
              height="16"
              rx="4"
              fill="#0f172a"
            />
            <text
              x="310"
              y="17"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              letterSpacing="0.6"
              fill="#ffffff"
            >
              CENTERLINE
            </text>

            {/* Left & Right Wall Boundaries */}
            <line
              x1="60"
              y1="26"
              x2="60"
              y2="122"
              stroke="#334155"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <line
              x1="560"
              y1="26"
              x2="560"
              y2="122"
              stroke="#334155"
              strokeWidth="4"
              strokeLinecap="round"
            />

            <text
              x="310"
              y="143"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.8"
              fill="#64748b"
            >
              SYMMETRICAL CUTS AT BOTH WALLS — AIM FOR CUTS &gt; 50% TILE WIDTH
            </text>
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-xl border border-blue-200/80 bg-blue-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-blue-600" />
            <p className="text-xs font-bold text-blue-900">Full Tiles</p>
            <p className="mt-0.5 text-[11px] font-medium text-blue-700/80">
              Uncut field tiles
            </p>
          </div>

          <div className="rounded-xl border border-red-200/80 bg-red-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-red-500" />
            <p className="text-xs font-bold text-red-900">Cut Tiles</p>
            <p className="mt-0.5 text-[11px] font-medium text-red-700/80">
              Edge perimeter
            </p>
          </div>

          <div className="rounded-xl border border-amber-200/80 bg-amber-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-amber-500" />
            <p className="text-xs font-bold text-amber-900">Gaps</p>
            <p className="mt-0.5 text-[11px] font-medium text-amber-700/80">
              Grout spacing
            </p>
          </div>
        </div>

        {/* Layout Rule */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/40 p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Pro Layout Rule
          </p>
          <p className="mt-2 font-mono text-sm font-bold text-slate-800 sm:text-base">
            If <span className="text-red-600">Edge Cut</span> &lt; ½{" "}
            <span className="text-blue-700">Tile Width</span> → Shift Centerline
            by ½ Tile
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Shifting your starting line from the center of a tile to a grout joint turns narrow sliver cuts into wide, balanced border tiles.
          </p>
        </div>
      </div>
    </Figure>
  );
}