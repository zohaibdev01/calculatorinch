// app/brick-block/brick-cost-calculator/brick-cost-calculator-visuals.tsx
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

/** Illustrative cost shares for the stacked bar (not tied to user input). */
const COST_SEGMENTS = [
  { key: "bricks", label: "Bricks", share: 0.60, color: "#dc2626", x: 60, w: 300 },
  { key: "mortar", label: "Mortar", share: 0.15, color: "#f59e0b", x: 360, w: 75 },
  { key: "labor", label: "Labor", share: 0.25, color: "#2563eb", x: 435, w: 125 },
];

export function BrickCostCalculatorVisual() {
  return (
    <Figure caption="Brick cost = brick quantity × price per brick, plus mortar and labor. Brick quantity = net wall area × bricks per square foot for your brick size, increased by the waste allowance. Mortar is estimated from the wall area (≈3 bags per 100 sq ft for single-wythe brick with 3/8-inch joints). Labor is usually quoted per square foot of wall face. Totals are in your chosen currency and exclude tax, delivery, scaffolding, and site prep.">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            COST GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Brick Wall Cost Breakdown
          </h3>
        </div>

        {/* Figure 1 — wall area & brick count */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — WALL AREA &amp; BRICK COUNT
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              MODULAR BRICK SHOWN
            </span>
          </div>

          <svg
            viewBox="0 0 620 340"
            className="block h-auto w-full"
            role="img"
            aria-label="Front elevation of a brick wall with length and height dimensions and a callout showing approximately six point eight six modular bricks per square foot"
          >
            <defs>
              <pattern
                id="bc-brick-pattern"
                width="76"
                height="38"
                patternUnits="userSpaceOnUse"
              >
                <rect width="76" height="38" fill="#e2e8f0" />
                <rect x="2" y="2" width="34" height="16" rx="1" fill="#c47752" stroke="#a85d3d" strokeWidth="0.6" />
                <rect x="40" y="2" width="34" height="16" rx="1" fill="#b96846" stroke="#a85d3d" strokeWidth="0.6" />
                <rect x="-17" y="20" width="34" height="16" rx="1" fill="#b96846" stroke="#a85d3d" strokeWidth="0.6" />
                <rect x="21" y="20" width="34" height="16" rx="1" fill="#c47752" stroke="#a85d3d" strokeWidth="0.6" />
                <rect x="59" y="20" width="34" height="16" rx="1" fill="#b96846" stroke="#a85d3d" strokeWidth="0.6" />
              </pattern>

              <marker id="bc-length-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto-start-reverse">
                <path d="M0 0 L7 3.5 L0 7" fill="#2563eb" />
              </marker>
              <marker id="bc-height-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto-start-reverse">
                <path d="M0 0 L7 3.5 L0 7" fill="#0d9488" />
              </marker>
            </defs>

            {/* Length extension lines */}
            <g stroke="#2563eb" strokeWidth="1.2" opacity="0.7">
              <line x1="125" y1="95" x2="125" y2="52" />
              <line x1="505" y1="95" x2="505" y2="52" />
            </g>

            {/* Length dimension */}
            <line x1="130" y1="49" x2="500" y2="49" stroke="#2563eb" strokeWidth="2"
              markerStart="url(#bc-length-arrow)" markerEnd="url(#bc-length-arrow)" />
            <rect x="263" y="25" width="104" height="27" rx="6" fill="#eff6ff" />
            <text x="315" y="43" textAnchor="middle" fontSize="12" fontWeight="700" letterSpacing="0.5" fill="#1d4ed8">
              LENGTH
            </text>

            {/* Height extension lines */}
            <g stroke="#0d9488" strokeWidth="1.2" opacity="0.7">
              <line x1="125" y1="100" x2="77" y2="100" />
              <line x1="125" y1="255" x2="77" y2="255" />
            </g>

            {/* Height dimension */}
            <line x1="74" y1="105" x2="74" y2="250" stroke="#0d9488" strokeWidth="2"
              markerStart="url(#bc-height-arrow)" markerEnd="url(#bc-height-arrow)" />
            <rect x="12" y="164" width="84" height="27" rx="6" fill="#f0fdfa" />
            <text x="54" y="182" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="0.3" fill="#0f766e">
              HEIGHT
            </text>

            {/* Brick wall */}
            <rect x="125" y="95" width="380" height="160" fill="url(#bc-brick-pattern)" stroke="#92400e" strokeWidth="2" />

            {/* Center callout */}
            <rect x="197" y="150" width="236" height="50" rx="8" fill="#ffffff" fillOpacity="0.94" stroke="#e2e8f0" />
            <text x="315" y="169" textAnchor="middle" fontSize="14" fontWeight="700" fill="#334155">
              NET WALL AREA
            </text>
            <text x="315" y="186" textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="0.8" fill="#64748b">
              × 6.86 bricks / sq ft (modular)
            </text>

            {/* Brick count badge */}
            <rect x="240" y="214" width="150" height="26" rx="13" fill="#fef2f2" stroke="#fecaca" />
            <text x="315" y="232" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b91c1c">
              = TOTAL BRICKS
            </text>

            <text x="315" y="290" textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="1.3" fill="#94a3b8">
              FRONT VIEW — NOT TO SCALE
            </text>
          </svg>
        </div>

        {/* Figure 2 — cost breakdown bar */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — COST BREAKDOWN
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              ILLUSTRATIVE SHARES
            </span>
          </div>

          <svg
            viewBox="0 0 620 200"
            className="block h-auto w-full"
            role="img"
            aria-label="Horizontal stacked bar showing illustrative cost shares of about sixty percent bricks, fifteen percent mortar, and twenty-five percent labor"
          >
            {/* Track */}
            <rect x="60" y="60" width="500" height="52" rx="8" fill="#f1f5f9" />

            {COST_SEGMENTS.map((seg, i) => (
              <g key={seg.key}>
                <rect
                  x={seg.x}
                  y={60}
                  width={seg.w}
                  height={52}
                  fill={seg.color}
                  rx={i === 0 || i === COST_SEGMENTS.length - 1 ? 8 : 0}
                />
                {seg.key === "bricks" && (
                  <text x={seg.x + seg.w / 2} y={92} textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
                    BRICKS ~60%
                  </text>
                )}
                {seg.key === "mortar" && (
                  <text x={seg.x + seg.w / 2} y={92} textAnchor="middle" fontSize="9" fontWeight="700" fill="#ffffff">
                    15%
                  </text>
                )}
                {seg.key === "labor" && (
                  <text x={seg.x + seg.w / 2} y={92} textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">
                    LABOR ~25%
                  </text>
                )}
              </g>
            ))}

            {/* Labels below */}
            <text x="210" y="140" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b91c1c">
              Bricks
            </text>
            <text x="397" y="140" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b45309">
              Mortar
            </text>
            <text x="497" y="140" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1d4ed8">
              Labor
            </text>

            <text x="310" y="180" textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="1.2" fill="#94a3b8">
              ACTUAL SHARES VARY BY BRICK TYPE, LOCATION &amp; RATES
            </text>
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-xl border border-red-100 bg-red-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-red-600" />
            <p className="text-xs font-bold text-red-800">Bricks</p>
            <p className="mt-1 text-[10px] text-slate-500">qty × price</p>
          </div>

          <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-amber-500" />
            <p className="text-xs font-bold text-amber-800">Mortar</p>
            <p className="mt-1 text-[10px] text-slate-500">bags × bag price</p>
          </div>

          <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-blue-600" />
            <p className="text-xs font-bold text-blue-800">Labor</p>
            <p className="mt-1 text-[10px] text-slate-500">area × rate</p>
          </div>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Total Brick Wall Cost Formula
          </p>
          <p className="mt-2 text-base font-bold text-slate-800 sm:text-xl">
            (Bricks × Price) + (Mortar bags × Bag price) + (Area × Labor rate)
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Bricks = Net wall area × Bricks per sq ft × (1 + Waste %). Round
            bricks up, add tax/delivery separately, and confirm the actual
            yield on the product label.
          </p>
        </div>
      </div>
    </Figure>
  );
}