// app/flooring/flooring-cost-calculator/flooring-cost-calculator-visuals.tsx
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

export function FlooringCostCalculatorVisual() {
  return (
    <Figure caption="Total flooring cost = Material (net area × (1 + Waste %) × price) + Labor (per sq ft or hourly) + Supplies + Tax + Contingency. Material is charged on area with waste because you buy whole boxes or rolls; labor is usually charged on net area. Add 5–10% contingency for unexpected subfloor repairs, trim, or transitions.">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            FLOORING COST GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Understanding Flooring Costs
          </h3>
        </div>

        {/* Figure 1 — Cost Breakdown Stacked Bar */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — COST BREAKDOWN
            </span>
            <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
              WHERE YOUR MONEY GOES
            </span>
          </div>

          <svg
            viewBox="0 0 620 240"
            className="block h-auto w-full"
            role="img"
            aria-label="Stacked bar chart showing a typical flooring project cost breakdown of 50 percent materials, 40 percent labor, and 10 percent supplies and extras"
          >
            {/* Example total */}
            <text
              x="310"
              y="26"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#334155"
            >
              EXAMPLE: $5,000 FLOORING PROJECT
            </text>

            {/* Stacked bar background */}
            <rect
              x="60"
              y="46"
              width="500"
              height="56"
              rx="4"
              fill="#f1f5f9"
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />

            {/* Materials — 50% (red/copper) */}
            <rect
              x="60"
              y="46"
              width="250"
              height="56"
              rx="4"
              fill="#dc2626"
            />
            <text
              x="185"
              y="72"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#ffffff"
            >
              MATERIALS
            </text>
            <text
              x="185"
              y="88"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              fill="#fecaca"
            >
              50% · $2,500
            </text>

            {/* Labor — 40% (blue) */}
            <rect
              x="310"
              y="46"
              width="200"
              height="56"
              fill="#2563eb"
            />
            <text
              x="410"
              y="72"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#ffffff"
            >
              LABOR
            </text>
            <text
              x="410"
              y="88"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              fill="#bfdbfe"
            >
              40% · $2,000
            </text>

            {/* Extras — 10% (amber) */}
            <rect
              x="510"
              y="46"
              width="50"
              height="56"
              rx="4"
              fill="#d97706"
            />
            <text
              x="535"
              y="72"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#ffffff"
            >
              EXTRAS
            </text>
            <text
              x="535"
              y="88"
              textAnchor="middle"
              fontSize="9"
              fontWeight="600"
              fill="#fef3c7"
            >
              10% · $500
            </text>

            {/* Under-bar labels */}
            <text
              x="185"
              y="120"
              textAnchor="middle"
              fontSize="9"
              fontWeight="600"
              fill="#64748b"
            >
              flooring · underlayment
            </text>
            <text
              x="410"
              y="120"
              textAnchor="middle"
              fontSize="9"
              fontWeight="600"
              fill="#64748b"
            >
              install · removal
            </text>
            <text
              x="535"
              y="120"
              textAnchor="middle"
              fontSize="9"
              fontWeight="600"
              fill="#64748b"
            >
              trim · tax
            </text>

            {/* Variability note */}
            <rect
              x="60"
              y="148"
              width="500"
              height="72"
              rx="8"
              fill="#fef9c3"
              stroke="#facc15"
              strokeWidth="1"
            />
            <text
              x="310"
              y="170"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.4"
              fill="#854d0e"
            >
              HOW THE SPLIT CHANGES
            </text>
            <text
              x="310"
              y="188"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="500"
              fill="#92400e"
            >
              DIY projects: ~80% materials, ~20% extras
            </text>
            <text
              x="310"
              y="204"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="500"
              fill="#92400e"
            >
              Complex installs (herringbone, stairs): labor can exceed 50%
            </text>
          </svg>
        </div>

        {/* Figure 2 — Installed Cost per Sq Ft by Flooring Type */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — INSTALLED COST BY MATERIAL
            </span>
            <span className="rounded-full bg-emerald-100/80 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
              TYPICAL RANGES
            </span>
          </div>

          <svg
            viewBox="0 0 620 360"
            className="block h-auto w-full"
            role="img"
            aria-label="Horizontal bar chart showing typical installed cost per square foot for carpet, laminate, vinyl, engineered hardwood, ceramic tile, solid hardwood, and natural stone tile"
          >
            {/* Header */}
            <text
              x="310"
              y="20"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              letterSpacing="0.6"
              fill="#334155"
            >
              TYPICAL INSTALLED COST PER SQ FT (USD, 2024)
            </text>

            {/* Axis scale at bottom — 0 to 30 */}
            {[0, 5, 10, 15, 20, 25, 30].map((tick) => {
              const x = 170 + (tick / 30) * 400;
              return (
                <g key={tick}>
                  <line
                    x1={x}
                    y1="42"
                    x2={x}
                    y2="318"
                    stroke="#e2e8f0"
                    strokeWidth="1"
                    strokeDasharray="2 3"
                  />
                  <text
                    x={x}
                    y="336"
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="600"
                    fill="#64748b"
                  >
                    ${tick}
                  </text>
                </g>
              );
            })}

            {/* Rows: [label, low, high, mid, color] */}
            {(
              [
                ["Carpet", 2, 8, 5, "#0d9488"],
                ["Laminate", 2, 8, 5, "#0891b2"],
                ["Vinyl (LVP/LVT)", 3, 10, 6.5, "#2563eb"],
                ["Engineered Hardwood", 5, 12, 8.5, "#7c3aed"],
                ["Ceramic / Porcelain", 5, 15, 10, "#c026d3"],
                ["Solid Hardwood", 8, 15, 11.5, "#dc2626"],
                ["Natural Stone Tile", 10, 25, 17.5, "#92400e"],
              ] as const
            ).map(([label, low, high, mid, color], i) => {
              const yTop = 50 + i * 38;
              const rowMid = yTop + 11;
              const xLow = 170 + (low / 30) * 400;
              const xHigh = 170 + (high / 30) * 400;
              const xMid = 170 + (mid / 30) * 400;
              return (
                <g key={label}>
                  {/* Label */}
                  <text
                    x="158"
                    y={rowMid + 3.5}
                    textAnchor="end"
                    fontSize="10"
                    fontWeight="700"
                    fill="#334155"
                  >
                    {label}
                  </text>

                  {/* Range bar */}
                  <rect
                    x={xLow}
                    y={yTop}
                    width={xHigh - xLow}
                    height="22"
                    rx="11"
                    fill={color}
                    fillOpacity="0.25"
                    stroke={color}
                    strokeWidth="1.2"
                  />

                  {/* Mid marker */}
                  <circle cx={xMid} cy={rowMid} r="5" fill={color} />
                  <circle cx={xMid} cy={rowMid} r="2" fill="#ffffff" />

                  {/* Price label above midpoint */}
                  <text
                    x={xMid}
                    y={yTop - 3}
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="700"
                    fill={color}
                  >
                    ${mid}
                  </text>
                </g>
              );
            })}

            {/* Footer note */}
            <text
              x="310"
              y="352"
              textAnchor="middle"
              fontSize="9"
              fontWeight="500"
              fill="#64748b"
            >
              Ranges include material + professional install. DIY cuts labor
              20–40%.
            </text>
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-xl border border-red-200/80 bg-red-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-red-600" />
            <p className="text-xs font-bold text-red-900">Materials</p>
            <p className="mt-0.5 text-[11px] font-medium text-red-700/80">
              Flooring + underlayment
            </p>
          </div>

          <div className="rounded-xl border border-blue-200/80 bg-blue-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-blue-600" />
            <p className="text-xs font-bold text-blue-900">Labor</p>
            <p className="mt-0.5 text-[11px] font-medium text-blue-700/80">
              Install + removal
            </p>
          </div>

          <div className="rounded-xl border border-amber-200/80 bg-amber-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-amber-500" />
            <p className="text-xs font-bold text-amber-900">Extras</p>
            <p className="mt-0.5 text-[11px] font-medium text-amber-700/80">
              Tax + contingency
            </p>
          </div>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/40 p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Flooring Cost Formula
          </p>
          <p className="mt-2 font-mono text-sm font-bold text-slate-800 sm:text-lg">
            <span className="text-red-700">Material</span> +{" "}
            <span className="text-blue-700">Labor</span> + Tax +{" "}
            <span className="text-amber-700">Contingency</span>
          </p>
          <p className="mt-2 font-mono text-xs font-semibold text-slate-700 sm:text-sm">
            Material ={" "}
            <span className="text-blue-700">Net Area</span> × (1 + Waste %) ×
            Price/sq ft
          </p>
          <p className="mt-1 font-mono text-xs font-semibold text-slate-700 sm:text-sm">
            Labor = Net Area × Rate/sq ft &nbsp;OR&nbsp; Hours × Hourly Rate
          </p>
        </div>
      </div>
    </Figure>
  );
}