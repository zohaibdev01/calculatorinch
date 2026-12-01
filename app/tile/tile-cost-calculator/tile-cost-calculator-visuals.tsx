// app/tile/tile-cost-calculator/tile-cost-calculator-visuals.tsx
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

/** Illustrative cost shares for the stacked bar */
const COST_SEGMENTS = [
  { key: "tile", label: "TILE ~55%", share: 0.55, color: "#2563eb", x: 60, w: 275 },
  { key: "labor", label: "LABOR ~35%", share: 0.35, color: "#059669", x: 335, w: 175 },
  { key: "supplies", label: "~10%", share: 0.10, color: "#f59e0b", x: 510, w: 50 },
];

export function TileCostCalculatorVisual() {
  return (
    <Figure caption="Total tile cost = Tile Cost + Labor Cost + Materials Cost. Tile cost is calculated by dividing the total area (including waste) by the box coverage, rounding up to the next box, and multiplying by the price per box. Labor and materials are usually estimated per square foot of net area.">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            COST GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Tile Project Cost Breakdown
          </h3>
        </div>

        {/* Figure 1 — Cost Breakdown Bar */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — COST BREAKDOWN
            </span>
            <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
              ILLUSTRATIVE SHARES
            </span>
          </div>

          <svg
            viewBox="0 0 620 155"
            className="block h-auto w-full"
            role="img"
            aria-label="Stacked bar chart showing typical project cost shares: 55% tile materials, 35% labor, and 10% thinset and grout"
          >
            <defs>
              <clipPath id="cost-bar-clip">
                <rect x="60" y="26" width="500" height="46" rx="8" />
              </clipPath>
            </defs>

            {/* Track */}
            <rect x="60" y="26" width="500" height="46" rx="8" fill="#e2e8f0" />

            {/* Clipped Stacked Segments (clean outer corners, crisp inner seams) */}
            <g clipPath="url(#cost-bar-clip)">
              {COST_SEGMENTS.map((seg, idx) => (
                <g key={seg.key}>
                  <rect
                    x={seg.x}
                    y={26}
                    width={seg.w}
                    height={46}
                    fill={seg.color}
                  />
                  {idx > 0 && (
                    <line
                      x1={seg.x}
                      y1={26}
                      x2={seg.x}
                      y2={72}
                      stroke="#ffffff"
                      strokeWidth="2"
                    />
                  )}
                  <text
                    x={seg.x + seg.w / 2}
                    y={53}
                    textAnchor="middle"
                    fontSize={seg.key === "supplies" ? "10" : "11.5"}
                    fontWeight="700"
                    letterSpacing="0.4"
                    fill="#ffffff"
                  >
                    {seg.label}
                  </text>
                </g>
              ))}
            </g>

            {/* Callout Ticks & Labels Below */}
            <line
              x1="197.5"
              y1="76"
              x2="197.5"
              y2="88"
              stroke="#2563eb"
              strokeWidth="1.5"
            />
            <text
              x="197.5"
              y="103"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#1d4ed8"
            >
              Tile (By Box)
            </text>

            <line
              x1="422.5"
              y1="76"
              x2="422.5"
              y2="88"
              stroke="#059669"
              strokeWidth="1.5"
            />
            <text
              x="422.5"
              y="103"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#047857"
            >
              Labor (By Area)
            </text>

            <line
              x1="535"
              y1="76"
              x2="535"
              y2="88"
              stroke="#d97706"
              strokeWidth="1.5"
            />
            <text
              x="535"
              y="103"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill="#b45309"
            >
              Thinset &amp; Grout
            </text>

            <text
              x="310"
              y="138"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.9"
              fill="#64748b"
            >
              ACTUAL SHARES VARY BY ROOM, TILE MATERIAL &amp; LOCAL RATES
            </text>
          </svg>
        </div>

        {/* Figure 2 — Box Calculation */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — CALCULATING TILE BOXES
            </span>
            <span className="rounded-full bg-blue-100/80 px-2.5 py-0.5 text-[10px] font-semibold text-blue-800">
              AREA TO BOXES
            </span>
          </div>

          <svg
            viewBox="0 0 620 165"
            className="block h-auto w-full"
            role="img"
            aria-label="Diagram showing net area plus waste percentage divided by box coverage and rounded up to determine boxes to purchase"
          >
            <defs>
              <marker
                id="cost-flow-arrow"
                markerWidth="8"
                markerHeight="8"
                refX="4"
                refY="4"
                orient="auto"
              >
                <path d="M0 0 L8 4 L0 8 Z" fill="#64748b" />
              </marker>
            </defs>

            {/* Step 1: Net Area */}
            <rect
              x="38"
              y="30"
              width="112"
              height="68"
              rx="8"
              fill="#ffffff"
              stroke="#94a3b8"
              strokeWidth="1.8"
            />
            <text
              x="94"
              y="60"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#1e293b"
            >
              NET AREA
            </text>
            <text
              x="94"
              y="76"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="600"
              fill="#64748b"
            >
              Length × Width
            </text>

            {/* Plus Symbol */}
            <text
              x="168"
              y="70"
              textAnchor="middle"
              fontSize="18"
              fontWeight="700"
              fill="#64748b"
            >
              +
            </text>

            {/* Step 2: Waste Allowance */}
            <rect
              x="186"
              y="30"
              width="102"
              height="68"
              rx="8"
              fill="#fef2f2"
              stroke="#ef4444"
              strokeWidth="1.8"
              strokeDasharray="5 3"
            />
            <text
              x="237"
              y="60"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#b91c1c"
            >
              + WASTE %
            </text>
            <text
              x="237"
              y="76"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="600"
              fill="#ef4444"
            >
              10% – 15% extra
            </text>

            {/* Flow Arrow */}
            <line
              x1="300"
              y1="64"
              x2="342"
              y2="64"
              stroke="#64748b"
              strokeWidth="2"
              strokeDasharray="4 3"
              markerEnd="url(#cost-flow-arrow)"
            />
            <text
              x="321"
              y="52"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill="#475569"
            >
              ÷ COV.
            </text>

            {/* Step 3: Boxes to Buy */}
            <rect
              x="356"
              y="22"
              width="226"
              height="84"
              rx="10"
              fill="#eff6ff"
              stroke="#2563eb"
              strokeWidth="2"
            />
            <text
              x="469"
              y="47"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="800"
              letterSpacing="0.4"
              fill="#1e3a8a"
            >
              BOXES TO PURCHASE
            </text>
            <text
              x="469"
              y="66"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              fill="#1d4ed8"
            >
              Gross Area ÷ Box Coverage
            </text>
            <rect
              x="413"
              y="75"
              width="112"
              height="20"
              rx="5"
              fill="#dbeafe"
            />
            <text
              x="469"
              y="88.5"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fill="#1e40af"
            >
              Always Round UP
            </text>

            <text
              x="310"
              y="142"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.9"
              fill="#64748b"
            >
              MULTIPLY WHOLE BOXES BY PRICE PER BOX FOR TILE COST
            </text>
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-xl border border-blue-200/80 bg-blue-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-blue-600" />
            <p className="text-xs font-bold text-blue-900">Tile Price</p>
            <p className="mt-0.5 text-[11px] font-medium text-blue-700/80">
              $ per box
            </p>
          </div>

          <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-emerald-600" />
            <p className="text-xs font-bold text-emerald-900">Labor Rate</p>
            <p className="mt-0.5 text-[11px] font-medium text-emerald-700/80">
              $ per sq ft / m²
            </p>
          </div>

          <div className="rounded-xl border border-amber-200/80 bg-amber-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-amber-500" />
            <p className="text-xs font-bold text-amber-900">Materials</p>
            <p className="mt-0.5 text-[11px] font-medium text-amber-700/80">
              $ per sq ft / m²
            </p>
          </div>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/40 p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Total Tile Cost Formula
          </p>
          <p className="mt-2 font-mono text-xs font-bold text-slate-800 sm:text-base">
            (<span className="text-blue-700">Boxes × Price</span>) + (
            <span className="text-emerald-700">Area × Labor</span>) + (
            <span className="text-amber-700">Area × Materials</span>)
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Boxes = ceil((Area × (1 + Waste%)) ÷ Box Coverage). Excludes sales tax, delivery, and subfloor prep.
          </p>
        </div>
      </div>
    </Figure>
  );
}