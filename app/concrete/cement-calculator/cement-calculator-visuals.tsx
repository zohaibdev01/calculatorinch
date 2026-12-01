// app/concrete/cement-calculator/cement-calculator-visuals.tsx
import type { ReactNode } from "react";

type FigureProps = { caption: string; children: ReactNode };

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

export function CementCalculatorVisual() {
  return (
    <Figure caption="Cement volume = Dry volume × (cement part ÷ total parts). Dry volume is wet volume × 1.54 for concrete or × 1.33 for mortar. In imperial, 1 ft³ of cement = 1 bag of 94 lb. In metric, cement weight = volume (m³) × 1,440 kg/m³, and 1 bag = 50 kg. Richer mixes (e.g. 1:1:2) need more cement per volume than leaner mixes (e.g. 1:3:6).">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            CEMENT GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Cement Bag Yield &amp; Mix Comparison
          </h3>
        </div>

        {/* 01 — What one bag makes */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — WHAT ONE BAG MAKES (1 : 2 : 3)
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              94 LB BAG
            </span>
          </div>

          <svg
            viewBox="0 0 620 260"
            className="block h-auto w-full"
            role="img"
            aria-label="One 94 lb bag of cement yields about 3.9 cubic feet of 1:2:3 concrete"
          >
            <defs>
              <marker id="cm-yield-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0 0 L8 4 L0 8" fill="#7c3aed" />
              </marker>
            </defs>

            {/* Cement bag — left */}
            <g>
              <rect x="40" y="50" width="130" height="150" rx="12" fill="#fcd34d" stroke="#b45309" strokeWidth="2.5" />
              <line x1="40" y1="92" x2="170" y2="92" stroke="#b45309" strokeWidth="1.2" opacity="0.4" />
              <line x1="40" y1="162" x2="170" y2="162" stroke="#b45309" strokeWidth="1.2" opacity="0.4" />
              <text x="105" y="71" textAnchor="middle" fontSize="9" fontWeight="700" letterSpacing="1.2" fill="#78350f">
                PORTLAND
              </text>
              <text x="105" y="83" textAnchor="middle" fontSize="9" fontWeight="700" letterSpacing="1.2" fill="#78350f">
                CEMENT
              </text>
              <rect x="65" y="112" width="80" height="38" rx="5" fill="#ffffff" stroke="#b45309" strokeWidth="1" />
              <text x="105" y="137" textAnchor="middle" fontSize="18" fontWeight="800" fill="#b45309">
                94 LB
              </text>
              <text x="105" y="184" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#78350f" opacity="0.8">
                ≈ 1 FT³ DRY
              </text>
            </g>

            {/* Arrow */}
            <line x1="195" y1="125" x2="292" y2="125" stroke="#7c3aed" strokeWidth="3" markerEnd="url(#cm-yield-arrow)" />

            {/* Concrete block — right */}
            <g>
              <path d="M320 90 L500 90 L540 65 L360 65 Z" fill="#f1f5f9" stroke="#475569" strokeWidth="2" strokeLinejoin="round" />
              <path d="M500 90 L540 65 L540 145 L500 170 Z" fill="#cbd5e1" stroke="#475569" strokeWidth="2" strokeLinejoin="round" />
              <path d="M320 90 L500 90 L500 170 L320 170 Z" fill="#e2e8f0" stroke="#475569" strokeWidth="2" strokeLinejoin="round" />
              <text x="410" y="124" textAnchor="middle" fontSize="14" fontWeight="800" fill="#334155">≈ 3.9 ft³</text>
              <text x="410" y="143" textAnchor="middle" fontSize="9" fontWeight="600" fill="#64748b">
                WET CONCRETE @ 1:2:3
              </text>
              <text x="410" y="158" textAnchor="middle" fontSize="9" fontWeight="600" fill="#64748b">
                ≈ 0.14 yd³
              </text>
            </g>

            <text x="310" y="222" textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="1.2" fill="#94a3b8">
              1 BAG OF CEMENT YIELDS ABOUT 3.9 FT³ OF 1:2:3 CONCRETE
            </text>
            <text x="310" y="240" textAnchor="middle" fontSize="9" fontWeight="500" letterSpacing="1" fill="#cbd5e1">
              IMPERIAL — METRIC EQUIVALENTS IN THE CALCULATOR
            </text>
          </svg>
        </div>

        {/* 02 — Bags per cubic yard */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — CEMENT BAGS PER CUBIC YARD
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              94 LB BAGS
            </span>
          </div>

          <svg
            viewBox="0 0 620 365"
            className="block h-auto w-full"
            role="img"
            aria-label="Horizontal bar chart showing cement bags needed per cubic yard of concrete and mortar"
          >
            {/* Section label — Concrete */}
            <text x="30" y="28" fontSize="10" fontWeight="700" letterSpacing="1.2" fill="#1d4ed8">
              CONCRETE MIXES
            </text>

            {/* Row 1 — 1:1:2 — 10.4 bags (max, so 380px wide) */}
            <text x="30" y="62" fontSize="11" fontWeight="700" fill="#334155">1 : 1 : 2</text>
            <text x="30" y="75" fontSize="8" fontWeight="600" fill="#94a3b8">M25</text>
            <rect x="120" y="50" width="380" height="24" rx="4" fill="#1e40af" />
            <text x="510" y="67" fontSize="12" fontWeight="800" fill="#1e40af">10.4</text>

            {/* Row 2 — 1:1.5:3 — 7.6 */}
            <text x="30" y="100" fontSize="11" fontWeight="700" fill="#334155">1 : 1.5 : 3</text>
            <text x="30" y="113" fontSize="8" fontWeight="600" fill="#94a3b8">M20</text>
            <rect x="120" y="88" width={380 * (7.56 / 10.4)} height="24" rx="4" fill="#2563eb" />
            <text x={120 + 380 * (7.56 / 10.4) + 8} y="105" fontSize="12" fontWeight="800" fill="#2563eb">7.6</text>

            {/* Row 3 — 1:2:3 — 6.9 */}
            <text x="30" y="138" fontSize="11" fontWeight="700" fill="#334155">1 : 2 : 3</text>
            <text x="30" y="151" fontSize="8" fontWeight="600" fill="#94a3b8">M15</text>
            <rect x="120" y="126" width={380 * (6.93 / 10.4)} height="24" rx="4" fill="#3b82f6" />
            <text x={120 + 380 * (6.93 / 10.4) + 8} y="143" fontSize="12" fontWeight="800" fill="#3b82f6">6.9</text>

            {/* Row 4 — 1:2:4 — 5.9 */}
            <text x="30" y="176" fontSize="11" fontWeight="700" fill="#334155">1 : 2 : 4</text>
            <text x="30" y="189" fontSize="8" fontWeight="600" fill="#94a3b8">M10</text>
            <rect x="120" y="164" width={380 * (5.94 / 10.4)} height="24" rx="4" fill="#60a5fa" />
            <text x={120 + 380 * (5.94 / 10.4) + 8} y="181" fontSize="12" fontWeight="800" fill="#3b82f6">5.9</text>

            {/* Row 5 — 1:3:6 — 4.2 */}
            <text x="30" y="214" fontSize="11" fontWeight="700" fill="#334155">1 : 3 : 6</text>
            <text x="30" y="227" fontSize="8" fontWeight="600" fill="#94a3b8">M7.5</text>
            <rect x="120" y="202" width={380 * (4.16 / 10.4)} height="24" rx="4" fill="#93c5fd" />
            <text x={120 + 380 * (4.16 / 10.4) + 8} y="219" fontSize="12" fontWeight="800" fill="#1d4ed8">4.2</text>

            {/* Divider */}
            <line x1="30" y1="246" x2="590" y2="246" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3 3" />

            {/* Section label — Mortar */}
            <text x="30" y="270" fontSize="10" fontWeight="700" letterSpacing="1.2" fill="#92400e">
              MORTAR / PLASTER MIXES
            </text>

            {/* Row 6 — 1:3 mortar — 9.0 */}
            <text x="30" y="298" fontSize="11" fontWeight="700" fill="#334155">1 : 3</text>
            <rect x="120" y="284" width={380 * (8.98 / 10.4)} height="20" rx="4" fill="#d97706" />
            <text x={120 + 380 * (8.98 / 10.4) + 8} y="299" fontSize="11" fontWeight="800" fill="#b45309">9.0</text>

            {/* Row 7 — 1:4 mortar — 7.2 */}
            <text x="30" y="328" fontSize="11" fontWeight="700" fill="#334155">1 : 4</text>
            <rect x="120" y="314" width={380 * (7.18 / 10.4)} height="20" rx="4" fill="#f59e0b" />
            <text x={120 + 380 * (7.18 / 10.4) + 8} y="329" fontSize="11" fontWeight="800" fill="#b45309">7.2</text>
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-blue-600" />
            <p className="text-xs font-bold text-blue-800">Concrete</p>
            <p className="mt-1 text-[10px] text-slate-500">C : S : A</p>
          </div>
          <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-amber-500" />
            <p className="text-xs font-bold text-amber-800">Mortar</p>
            <p className="mt-1 text-[10px] text-slate-500">C : S</p>
          </div>
          <div className="rounded-xl border border-green-100 bg-green-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-green-600" />
            <p className="text-xs font-bold text-green-800">Cement</p>
            <p className="mt-1 text-[10px] text-slate-500">94 lb bags</p>
          </div>
        </div>

        {/* Formula card */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Cement Quantity Formula
          </p>
          <p className="mt-2 text-base font-bold text-slate-800 sm:text-xl">
            Wet vol → ×1.54 (or 1.33) → × cement part ÷ total parts → bags
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Imperial: 1 ft³ cement = 1 bag · Metric: 1 m³ cement ≈ 29 bags of 50 kg
          </p>
        </div>
      </div>
    </Figure>
  );
}