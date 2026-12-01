// app/tile/bathroom-tile-calculator/bathroom-tile-calculator-visuals.tsx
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

export function BathroomTileCalculatorVisual() {
  return (
    <Figure caption="Bathroom tile quantity = (Floor Area + Wall Area - Deductions) ÷ Tile Area × (1 + Waste %). Always round up to the next whole tile or box. Measure the floor (length × width) and the walls you plan to tile (length × height), remembering to deduct the area of doors, windows, and built-in cabinets.">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            BATHROOM GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Calculating Bathroom Tile
          </h3>
        </div>

        {/* Figure 1 — Room Layout */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — FLOOR &amp; WALL AREAS
            </span>
            <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
              COMBINED AREA
            </span>
          </div>

          <svg
            viewBox="0 0 620 315"
            className="block h-auto w-full"
            role="img"
            aria-label="3D cutaway of a bathroom showing blue floor area, teal wall areas, and a dashed red door opening deduction"
          >
            <defs>
              {/* Subtle Tile Grid Pattern for Walls (Teal) */}
              <pattern
                id="bathWallGrid"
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

              {/* Subtle Tile Grid Pattern for Floor (Blue) */}
              <pattern
                id="bathFloorGrid"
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

              <marker
                id="bath-dim-blue"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#2563eb" />
              </marker>
              <marker
                id="bath-dim-teal"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#0d9488" />
              </marker>
            </defs>

            {/* Isometric Bathroom Coordinates:
                Top-Back-Left: (195, 36)   | Bottom-Back-Left: (195, 162)
                Top-Back-Right: (435, 36)  | Bottom-Back-Right: (435, 162)
                Top-Front-Left: (120, 106) | Bottom-Front-Left: (120, 232)
                Top-Front-Right: (510, 106)| Bottom-Front-Right: (510, 232)
            */}

            {/* Floor Base (Blue) */}
            <polygon
              points="195,162 435,162 510,232 120,232"
              fill="#eff6ff"
              stroke="#2563eb"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <polygon
              points="195,162 435,162 510,232 120,232"
              fill="url(#bathFloorGrid)"
            />

            {/* Back Wall (Teal) */}
            <polygon
              points="195,36 435,36 435,162 195,162"
              fill="#f0fdfa"
              stroke="#0d9488"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <polygon
              points="195,36 435,36 435,162 195,162"
              fill="url(#bathWallGrid)"
            />

            {/* Left Wall (Teal, shaded for depth) */}
            <polygon
              points="120,106 195,36 195,162 120,232"
              fill="#ccfbf1"
              stroke="#0d9488"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <polygon
              points="120,106 195,36 195,162 120,232"
              fill="url(#bathWallGrid)"
            />

            {/* Right Wall (Teal, shaded for depth) */}
            <polygon
              points="435,36 510,106 510,232 435,162"
              fill="#ccfbf1"
              stroke="#0d9488"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <polygon
              points="435,36 510,106 510,232 435,162"
              fill="url(#bathWallGrid)"
            />

            {/* Door Opening Deduction on Right Wall (Red) */}
            <polygon
              points="454,84 492,119 492,215 454,180"
              fill="#fef2f2"
              stroke="#ef4444"
              strokeWidth="1.8"
              strokeDasharray="5 3"
              strokeLinejoin="round"
            />
            <text
              x="473"
              y="147"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill="#b91c1c"
            >
              DOOR
            </text>
            <text
              x="473"
              y="158"
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="600"
              fill="#ef4444"
            >
              − Deduct
            </text>

            {/* Window Deduction on Back Wall (Red) */}
            <rect
              x="348"
              y="56"
              width="58"
              height="44"
              rx="2"
              fill="#fef2f2"
              stroke="#ef4444"
              strokeWidth="1.8"
              strokeDasharray="5 3"
            />
            <text
              x="377"
              y="76"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill="#b91c1c"
            >
              WINDOW
            </text>
            <text
              x="377"
              y="88"
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="600"
              fill="#ef4444"
            >
              − Deduct
            </text>

            {/* Wall Area Badge */}
            <g transform="translate(272, 96)">
              <rect
                x="-56"
                y="-13"
                width="112"
                height="26"
                rx="6"
                fill="#ffffff"
                fillOpacity="0.95"
                stroke="#5eead4"
                strokeWidth="1.5"
              />
              <text
                y="4"
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                letterSpacing="0.4"
                fill="#0f766e"
              >
                WALLS (L × H)
              </text>
            </g>

            {/* Floor Area Badge */}
            <g transform="translate(315, 198)">
              <rect
                x="-58"
                y="-13"
                width="116"
                height="26"
                rx="6"
                fill="#ffffff"
                fillOpacity="0.95"
                stroke="#93c5fd"
                strokeWidth="1.5"
              />
              <text
                y="4"
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                letterSpacing="0.4"
                fill="#1d4ed8"
              >
                FLOOR (L × W)
              </text>
            </g>

            {/* Wall Height Dimension (Left — Teal) */}
            <g stroke="#0d9488" strokeWidth="1.2" opacity="0.7">
              <line x1="114" y1="106" x2="92" y2="106" />
              <line x1="114" y1="232" x2="92" y2="232" />
            </g>
            <line
              x1="98"
              y1="112"
              x2="98"
              y2="226"
              stroke="#0d9488"
              strokeWidth="2"
              markerStart="url(#bath-dim-teal)"
              markerEnd="url(#bath-dim-teal)"
            />
            <text
              x="86"
              y="173"
              textAnchor="end"
              fontSize="9.5"
              fontWeight="700"
              fill="#0f766e"
            >
              WALL H
            </text>

            {/* Floor Length Dimension (Bottom — Blue) */}
            <g stroke="#2563eb" strokeWidth="1.2" opacity="0.7">
              <line x1="120" y1="238" x2="120" y2="262" />
              <line x1="510" y1="238" x2="510" y2="262" />
            </g>
            <line
              x1="126"
              y1="256"
              x2="504"
              y2="256"
              stroke="#2563eb"
              strokeWidth="2"
              markerStart="url(#bath-dim-blue)"
              markerEnd="url(#bath-dim-blue)"
            />
            <rect
              x="262"
              y="245"
              width="106"
              height="22"
              rx="5"
              fill="#eff6ff"
              stroke="#bfdbfe"
              strokeWidth="1.2"
            />
            <text
              x="315"
              y="259.5"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.4"
              fill="#1d4ed8"
            >
              FLOOR LENGTH
            </text>

            <text
              x="310"
              y="296"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.9"
              fill="#64748b"
            >
              SUM FLOOR + TILED WALLS, THEN SUBTRACT OPENINGS
            </text>
          </svg>
        </div>

        {/* Figure 2 — Combined Coverage */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — COMBINED COVERAGE
            </span>
            <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
              FLOOR + WALLS − OPENINGS
            </span>
          </div>

          <svg
            viewBox="0 0 620 165"
            className="block h-auto w-full"
            role="img"
            aria-label="Visual equation showing blue floor area plus teal wall area minus red opening deductions"
          >
            {/* Card 1: Floor Tiles (Blue) */}
            <rect
              x="44"
              y="26"
              width="148"
              height="86"
              rx="8"
              fill="#eff6ff"
              stroke="#2563eb"
              strokeWidth="1.8"
            />
            <polygon
              points="96,42 150,42 138,66 84,66"
              fill="#dbeafe"
              stroke="#2563eb"
              strokeWidth="1.5"
            />
            <text
              x="118"
              y="86"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#1e3a8a"
            >
              Floor Area
            </text>
            <text
              x="118"
              y="100"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="600"
              fill="#2563eb"
            >
              Length × Width
            </text>

            {/* Plus Symbol */}
            <circle
              cx="213"
              cy="69"
              r="13"
              fill="#ffffff"
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />
            <text
              x="213"
              y="74"
              textAnchor="middle"
              fontSize="17"
              fontWeight="700"
              fill="#475569"
            >
              +
            </text>

            {/* Card 2: Wall Tiles (Teal) */}
            <rect
              x="234"
              y="26"
              width="152"
              height="86"
              rx="8"
              fill="#f0fdfa"
              stroke="#0d9488"
              strokeWidth="1.8"
            />
            <rect
              x="284"
              y="38"
              width="52"
              height="30"
              rx="2"
              fill="#ccfbf1"
              stroke="#0d9488"
              strokeWidth="1.5"
            />
            <text
              x="310"
              y="86"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#115e59"
            >
              Wall Area
            </text>
            <text
              x="310"
              y="100"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="600"
              fill="#0d9488"
            >
              Perimeter × Height
            </text>

            {/* Minus Symbol */}
            <circle
              cx="407"
              cy="69"
              r="13"
              fill="#ffffff"
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />
            <text
              x="407"
              y="74"
              textAnchor="middle"
              fontSize="17"
              fontWeight="700"
              fill="#475569"
            >
              −
            </text>

            {/* Card 3: Deductions (Red) */}
            <rect
              x="428"
              y="26"
              width="148"
              height="86"
              rx="8"
              fill="#fef2f2"
              stroke="#ef4444"
              strokeWidth="1.8"
              strokeDasharray="5 3"
            />
            <rect
              x="484"
              y="38"
              width="36"
              height="30"
              rx="2"
              fill="#fee2e2"
              stroke="#ef4444"
              strokeWidth="1.5"
            />
            <text
              x="502"
              y="86"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#991b1b"
            >
              Openings
            </text>
            <text
              x="502"
              y="100"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="600"
              fill="#ef4444"
            >
              Doors, Windows, Vanity
            </text>

            <text
              x="310"
              y="144"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.9"
              fill="#64748b"
            >
              ADD 10%–15% WASTE ALLOWANCE TO NET COMBINED AREA
            </text>
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-xl border border-blue-200/80 bg-blue-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-blue-600" />
            <p className="text-xs font-bold text-blue-900">Floor Area</p>
            <p className="mt-0.5 text-[11px] font-medium text-blue-700/80">
              Length × Width
            </p>
          </div>

          <div className="rounded-xl border border-teal-200/80 bg-teal-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-teal-600" />
            <p className="text-xs font-bold text-teal-900">Wall Area</p>
            <p className="mt-0.5 text-[11px] font-medium text-teal-700/80">
              Length × Height
            </p>
          </div>

          <div className="rounded-xl border border-red-200/80 bg-red-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-red-500" />
            <p className="text-xs font-bold text-red-900">Deductions &amp; Waste</p>
            <p className="mt-0.5 text-[11px] font-medium text-red-700/80">
              Openings / 10%–15%
            </p>
          </div>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/40 p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Bathroom Tile Formula
          </p>
          <p className="mt-2 font-mono text-sm font-bold text-slate-800 sm:text-lg">
            (
            <span className="text-blue-700">Floor</span> +{" "}
            <span className="text-teal-700">Walls</span> −{" "}
            <span className="text-red-600">Openings</span>) ÷ Tile Area × (1 +{" "}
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