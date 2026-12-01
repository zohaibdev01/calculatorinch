// app/tile/tile-grout-calculator/tile-grout-calculator-visuals.tsx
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

export function TileGroutCalculatorVisual() {
  return (
    <Figure caption="Grout volume depends on the total area, the tile dimensions, the tile thickness, and the grout joint width. Thicker tiles and wider joints require significantly more grout. Formula: Grout (lbs) = Area × Tile Thickness × Joint Width × (Tile Length + Tile Width) ÷ (Tile Length × Tile Width) × 8.33.">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            GROUT GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Calculating Tile Grout
          </h3>
        </div>

        {/* Figure 1 — Tile Cross Section */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — TILE CROSS-SECTION
            </span>
            <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
              THICKNESS &amp; JOINT
            </span>
          </div>

          <svg
            viewBox="0 0 620 250"
            className="block h-auto w-full"
            role="img"
            aria-label="Cross-section of two tiles over thinset and substrate showing tile thickness in teal and grout joint width in red"
          >
            <defs>
              <marker
                id="grout-width-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#dc2626" />
              </marker>
              <marker
                id="grout-height-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#0d9488" />
              </marker>
            </defs>

            {/* Subfloor / Substrate */}
            <rect
              x="110"
              y="186"
              width="400"
              height="20"
              rx="2"
              fill="#94a3b8"
              stroke="#64748b"
              strokeWidth="1.5"
            />
            <text
              x="310"
              y="224"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.8"
              fill="#64748b"
            >
              SUBSTRATE / SUBFLOOR
            </text>

            {/* Thinset / Mortar Layer */}
            <rect
              x="110"
              y="174"
              width="400"
              height="12"
              fill="#cbd5e1"
              stroke="#94a3b8"
              strokeWidth="1.2"
            />
            <text
              x="310"
              y="183"
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="700"
              letterSpacing="0.6"
              fill="#475569"
            >
              THINSET MORTAR
            </text>

            {/* Grout Joint (Red highlight) */}
            <rect
              x="298"
              y="84"
              width="24"
              height="90"
              fill="#fef2f2"
              stroke="#ef4444"
              strokeWidth="1.8"
            />
            <text
              x="310"
              y="132"
              textAnchor="middle"
              fontSize="8"
              fontWeight="700"
              fill="#b91c1c"
              transform="rotate(-90 310 132)"
            >
              GROUT
            </text>

            {/* Tile 1 (Blue edge accent) */}
            <rect
              x="110"
              y="84"
              width="188"
              height="90"
              rx="2"
              fill="#eff6ff"
              stroke="#2563eb"
              strokeWidth="2"
            />
            <text
              x="204"
              y="133"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              letterSpacing="0.6"
              fill="#1e3a8a"
            >
              TILE (L × W)
            </text>

            {/* Tile 2 (Blue edge accent) */}
            <rect
              x="322"
              y="84"
              width="188"
              height="90"
              rx="2"
              fill="#eff6ff"
              stroke="#2563eb"
              strokeWidth="2"
            />
            <text
              x="416"
              y="133"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              letterSpacing="0.6"
              fill="#1e3a8a"
            >
              TILE (L × W)
            </text>

            {/* Joint Width Dimension (Top — Red) */}
            <g stroke="#dc2626" strokeWidth="1.2" opacity="0.7">
              <line x1="298" y1="80" x2="298" y2="52" />
              <line x1="322" y1="80" x2="322" y2="52" />
            </g>
            <line
              x1="302"
              y1="56"
              x2="318"
              y2="56"
              stroke="#dc2626"
              strokeWidth="2"
              markerStart="url(#grout-width-arrow)"
              markerEnd="url(#grout-width-arrow)"
            />
            <rect
              x="266"
              y="24"
              width="88"
              height="24"
              rx="6"
              fill="#fef2f2"
              stroke="#fecaca"
              strokeWidth="1.5"
            />
            <text
              x="310"
              y="40"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.4"
              fill="#b91c1c"
            >
              JOINT WIDTH
            </text>

            {/* Thickness Dimension (Left — Teal) */}
            <g stroke="#0d9488" strokeWidth="1.2" opacity="0.7">
              <line x1="104" y1="84" x2="84" y2="84" />
              <line x1="104" y1="174" x2="84" y2="174" />
            </g>
            <line
              x1="89"
              y1="90"
              x2="89"
              y2="168"
              stroke="#0d9488"
              strokeWidth="2"
              markerStart="url(#grout-height-arrow)"
              markerEnd="url(#grout-height-arrow)"
            />
            <rect
              x="10"
              y="116"
              width="70"
              height="26"
              rx="6"
              fill="#f0fdfa"
              stroke="#99f6e4"
              strokeWidth="1.5"
            />
            <text
              x="45"
              y="133"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              letterSpacing="0.3"
              fill="#0f766e"
            >
              THICKNESS
            </text>
          </svg>
        </div>

        {/* Figure 2 — Grout Coverage */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — GROUT COVERAGE &amp; BAG YIELD
            </span>
            <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
              BAG WEIGHT
            </span>
          </div>

          <svg
            viewBox="0 0 620 185"
            className="block h-auto w-full"
            role="img"
            aria-label="Diagram showing a tiled grid with red grout joints connected to a grout bag"
          >
            <defs>
              <marker
                id="grout-yield-arrow"
                markerWidth="8"
                markerHeight="8"
                refX="4"
                refY="4"
                orient="auto"
              >
                <path d="M0 0 L8 4 L0 8 Z" fill="#64748b" />
              </marker>
            </defs>

            {/* Tiled Grid with Grout Lines */}
            <rect
              x="110"
              y="26"
              width="126"
              height="112"
              rx="4"
              fill="#fef2f2"
              stroke="#ef4444"
              strokeWidth="2"
            />
            {/* Tiles inside grid */}
            <rect
              x="116"
              y="32"
              width="54"
              height="47"
              rx="2"
              fill="#eff6ff"
              stroke="#2563eb"
              strokeWidth="1.5"
            />
            <rect
              x="176"
              y="32"
              width="54"
              height="47"
              rx="2"
              fill="#eff6ff"
              stroke="#2563eb"
              strokeWidth="1.5"
            />
            <rect
              x="116"
              y="85"
              width="54"
              height="47"
              rx="2"
              fill="#eff6ff"
              stroke="#2563eb"
              strokeWidth="1.5"
            />
            <rect
              x="176"
              y="85"
              width="54"
              height="47"
              rx="2"
              fill="#eff6ff"
              stroke="#2563eb"
              strokeWidth="1.5"
            />

            <text
              x="173"
              y="153"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#475569"
            >
              Total Joint Length
            </text>

            {/* Arrow from Grid to Bag */}
            <line
              x1="256"
              y1="82"
              x2="318"
              y2="82"
              stroke="#64748b"
              strokeWidth="2"
              strokeDasharray="4 3"
              markerEnd="url(#grout-yield-arrow)"
            />

            {/* Grout Bag */}
            <rect
              x="334"
              y="30"
              width="86"
              height="108"
              rx="8"
              fill="#f1f5f9"
              stroke="#475569"
              strokeWidth="2"
            />
            {/* Crimped Top Seal */}
            <line
              x1="342"
              y1="38"
              x2="412"
              y2="38"
              stroke="#94a3b8"
              strokeWidth="2"
              strokeDasharray="3 2"
            />
            <text
              x="377"
              y="76"
              textAnchor="middle"
              fontSize="12"
              fontWeight="800"
              letterSpacing="0.6"
              fill="#1e293b"
            >
              GROUT
            </text>
            <text
              x="377"
              y="93"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#475569"
            >
              BAG
            </text>
            <rect
              x="352"
              y="106"
              width="50"
              height="18"
              rx="4"
              fill="#e2e8f0"
            />
            <text
              x="377"
              y="118"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill="#334155"
            >
              lbs / kg
            </text>

            <text
              x="377"
              y="153"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#475569"
            >
              Total Grout Weight
            </text>

            <text
              x="310"
              y="175"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.8"
              fill="#64748b"
            >
              DIVIDE TOTAL GROUT WEIGHT BY BAG SIZE &amp; ROUND UP
            </text>
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-xl border border-blue-200/80 bg-blue-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-blue-600" />
            <p className="text-xs font-bold text-blue-900">Tile Size</p>
            <p className="mt-0.5 text-[11px] font-medium text-blue-700/80">
              Length × Width
            </p>
          </div>

          <div className="rounded-xl border border-teal-200/80 bg-teal-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-teal-600" />
            <p className="text-xs font-bold text-teal-900">Thickness</p>
            <p className="mt-0.5 text-[11px] font-medium text-teal-700/80">
              Joint depth
            </p>
          </div>

          <div className="rounded-xl border border-red-200/80 bg-red-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-red-500" />
            <p className="text-xs font-bold text-red-900">Joint Width</p>
            <p className="mt-0.5 text-[11px] font-medium text-red-700/80">
              Line gap
            </p>
          </div>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/40 p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Grout Weight Formula
          </p>
          <p className="mt-2 font-mono text-xs font-bold text-slate-800 sm:text-base">
            Area × <span className="text-teal-700">Thickness</span> ×{" "}
            <span className="text-red-600">Joint</span> × (
            <span className="text-blue-700">L</span> +{" "}
            <span className="text-blue-700">W</span>) ÷ (
            <span className="text-blue-700">L</span> ×{" "}
            <span className="text-blue-700">W</span>) × 8.33
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Keep all length/width/thickness/joint inputs in consistent units (or convert to inches/feet as required by your calculator), then divide total weight by bag size and round up.
          </p>
        </div>
      </div>
    </Figure>
  );
}