// app/tile/shower-tile-calculator/shower-tile-calculator-visuals.tsx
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

export function ShowerTileCalculatorVisual() {
  return (
    <Figure caption="Shower tile quantity = (Floor Area + Total Wall Area - Deductions) ÷ Tile Area × (1 + Waste %). Measure each wall individually (Length × Height) and add them together. Deduct the shower door or window area. Always round up to the next whole tile or box.">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            SHOWER GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Calculating Shower Tile
          </h3>
        </div>

        {/* Figure 1 — Shower Layout */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — SHOWER ENCLOSURE
            </span>
            <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
              FLOOR + 3 WALLS
            </span>
          </div>

          <svg
            viewBox="0 0 620 310"
            className="block h-auto w-full"
            role="img"
            aria-label="3D isometric cutaway of a shower enclosure showing the blue tiled floor and three teal tiled walls"
          >
            <defs>
              {/* Subtle Tile Grid Pattern for Walls */}
              <pattern
                id="wallGrid"
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke="#0d9488"
                  strokeWidth="0.6"
                  strokeOpacity="0.18"
                />
              </pattern>

              {/* Subtle Tile Grid Pattern for Floor */}
              <pattern
                id="floorGrid"
                width="18"
                height="18"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 18 0 L 0 0 0 18"
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="0.6"
                  strokeOpacity="0.18"
                />
              </pattern>
            </defs>

            {/* Isometric Coordinates:
                Top-Back-Left: (200, 35)   | Bottom-Back-Left: (200, 165)
                Top-Back-Right: (420, 35)  | Bottom-Back-Right: (420, 165)
                Top-Front-Left: (125, 105) | Bottom-Front-Left: (125, 235)
                Top-Front-Right: (495, 105)| Bottom-Front-Right: (495, 235)
            */}

            {/* Floor Base (Blue) */}
            <polygon
              points="200,165 420,165 495,235 125,235"
              fill="#eff6ff"
              stroke="#2563eb"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <polygon
              points="200,165 420,165 495,235 125,235"
              fill="url(#floorGrid)"
            />

            {/* Shower Drain */}
            <ellipse
              cx="310"
              cy="200"
              rx="14"
              ry="7"
              fill="#dbeafe"
              stroke="#3b82f6"
              strokeWidth="1.5"
            />
            <circle cx="310" cy="200" r="2.5" fill="#2563eb" />

            {/* Wall 1 — Back Wall (Teal) */}
            <polygon
              points="200,35 420,35 420,165 200,165"
              fill="#f0fdfa"
              stroke="#0d9488"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <polygon
              points="200,35 420,35 420,165 200,165"
              fill="url(#wallGrid)"
            />

            {/* Wall 2 — Left Wall (Teal, slightly shaded for depth) */}
            <polygon
              points="125,105 200,35 200,165 125,235"
              fill="#ccfbf1"
              stroke="#0d9488"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <polygon
              points="125,105 200,35 200,165 125,235"
              fill="url(#wallGrid)"
            />

            {/* Wall 3 — Right Wall (Teal, slightly shaded for depth) */}
            <polygon
              points="420,35 495,105 495,235 420,165"
              fill="#ccfbf1"
              stroke="#0d9488"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <polygon
              points="420,35 495,105 495,235 420,165"
              fill="url(#wallGrid)"
            />

            {/* Front Curb / Threshold Line */}
            <line
              x1="125"
              y1="235"
              x2="495"
              y2="235"
              stroke="#2563eb"
              strokeWidth="2.5"
              strokeDasharray="6 4"
            />

            {/* Wall Badges */}
            <g transform="translate(310, 96)">
              <rect
                x="-36"
                y="-12"
                width="72"
                height="22"
                rx="6"
                fill="#ffffff"
                stroke="#99f6e4"
                strokeWidth="1.5"
              />
              <text
                y="3"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#0f766e"
              >
                WALL 1
              </text>
            </g>

            <g transform="translate(162, 135)">
              <rect
                x="-32"
                y="-11"
                width="64"
                height="20"
                rx="6"
                fill="#ffffff"
                stroke="#5eead4"
                strokeWidth="1.5"
              />
              <text
                y="3"
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill="#0f766e"
              >
                WALL 2
              </text>
            </g>

            <g transform="translate(458, 135)">
              <rect
                x="-32"
                y="-11"
                width="64"
                height="20"
                rx="6"
                fill="#ffffff"
                stroke="#5eead4"
                strokeWidth="1.5"
              />
              <text
                y="3"
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill="#0f766e"
              >
                WALL 3
              </text>
            </g>

            {/* Floor Badge */}
            <g transform="translate(310, 222)">
              <rect
                x="-34"
                y="-10"
                width="68"
                height="19"
                rx="5"
                fill="#ffffff"
                stroke="#bfdbfe"
                strokeWidth="1.5"
              />
              <text
                y="3"
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill="#1d4ed8"
              >
                FLOOR
              </text>
            </g>

            {/* Height Dimension Callout (Right Side) */}
            <g stroke="#64748b" strokeWidth="1.2">
              <line x1="515" y1="105" x2="515" y2="235" />
              <line x1="510" y1="105" x2="520" y2="105" />
              <line x1="510" y1="235" x2="520" y2="235" />
            </g>
            <text
              x="530"
              y="174"
              fontSize="10"
              fontWeight="700"
              fill="#475569"
            >
              HEIGHT
            </text>

            {/* Length Dimension Callout (Bottom) */}
            <g stroke="#64748b" strokeWidth="1.2">
              <line x1="125" y1="255" x2="495" y2="255" />
              <line x1="125" y1="250" x2="125" y2="260" />
              <line x1="495" y1="250" x2="495" y2="260" />
            </g>
            <text
              x="310"
              y="273"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.8"
              fill="#475569"
            >
              MEASURE EACH WALL: LENGTH × HEIGHT
            </text>
          </svg>
        </div>

        {/* Figure 2 — Deductions */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — DEDUCT OPENINGS
            </span>
            <span className="rounded-full bg-red-100/80 px-2.5 py-0.5 text-[10px] font-semibold text-red-700">
              DOOR / WINDOW / NICHE
            </span>
          </div>

          <svg
            viewBox="0 0 620 175"
            className="block h-auto w-full"
            role="img"
            aria-label="Diagram showing a shower wall in teal with a dashed red door opening to be deducted"
          >
            {/* Tiled Wall (Teal to match legend) */}
            <rect
              x="90"
              y="26"
              width="440"
              height="104"
              rx="4"
              fill="#f0fdfa"
              stroke="#0d9488"
              strokeWidth="2"
            />
            <rect
              x="90"
              y="26"
              width="440"
              height="104"
              rx="4"
              fill="url(#wallGrid)"
            />

            <text
              x="170"
              y="74"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#0f766e"
            >
              TILED WALL
            </text>
            <text
              x="170"
              y="90"
              textAnchor="middle"
              fontSize="10"
              fontWeight="500"
              fill="#14b8a6"
            >
              (Include in total)
            </text>

            {/* Opening (Red to match legend) */}
            <rect
              x="265"
              y="36"
              width="115"
              height="94"
              fill="#fef2f2"
              stroke="#ef4444"
              strokeWidth="2"
              strokeDasharray="6 4"
            />
            {/* Door Handle Detail */}
            <line
              x1="366"
              y1="76"
              x2="366"
              y2="92"
              stroke="#ef4444"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            <text
              x="322"
              y="78"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#b91c1c"
            >
              DOOR OPENING
            </text>
            <text
              x="322"
              y="95"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              fill="#ef4444"
            >
              − Deduct Area
            </text>

            {/* Optional Niche Example */}
            <rect
              x="425"
              y="54"
              width="65"
              height="42"
              rx="2"
              fill="#fef2f2"
              stroke="#f87171"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <text
              x="457"
              y="73"
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fill="#b91c1c"
            >
              WINDOW
            </text>
            <text
              x="457"
              y="85"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="600"
              fill="#ef4444"
            >
              − Deduct
            </text>

            <text
              x="310"
              y="156"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.8"
              fill="#64748b"
            >
              SUBTRACT UNTILED OPENINGS (WIDTH × HEIGHT) FROM TOTAL AREA
            </text>
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-xl border border-blue-200/80 bg-blue-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-blue-600" />
            <p className="text-xs font-bold text-blue-900">Floor</p>
            <p className="mt-0.5 text-[11px] font-medium text-blue-700/80">
              Length × Width
            </p>
          </div>

          <div className="rounded-xl border border-teal-200/80 bg-teal-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-teal-600" />
            <p className="text-xs font-bold text-teal-900">Walls</p>
            <p className="mt-0.5 text-[11px] font-medium text-teal-700/80">
              Length × Height
            </p>
          </div>

          <div className="rounded-xl border border-red-200/80 bg-red-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-red-500" />
            <p className="text-xs font-bold text-red-900">Deductions</p>
            <p className="mt-0.5 text-[11px] font-medium text-red-700/80">
              Door / Window
            </p>
          </div>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/40 p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Shower Tile Formula
          </p>
          <p className="mt-2 font-mono text-sm font-bold text-slate-800 sm:text-lg">
            (
            <span className="text-blue-700">Floor</span> +{" "}
            <span className="text-teal-700">Walls</span> −{" "}
            <span className="text-red-600">Deductions</span>) ÷ Tile Area × (1 + Waste)
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Divide the total tile count by the tiles per box (or net area by box coverage) and round up.
          </p>
        </div>
      </div>
    </Figure>
  );
}