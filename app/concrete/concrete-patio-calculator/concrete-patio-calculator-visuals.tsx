// app/concrete/concrete-patio-calculator/concrete-patio-calculator-visuals.tsx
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

const MAX_BAR_WIDTH = 280;
const MAX_BAGS = 90;
const BAR_X = 120;

function bagBarWidth(bags: number) {
  return (MAX_BAR_WIDTH * bags) / MAX_BAGS;
}

export function ConcretePatioVisual() {
  const bags80 = 45;
  const bags60 = 60;
  const bags40 = 90;

  const width80 = bagBarWidth(bags80);
  const width60 = bagBarWidth(bags60);
  const width40 = bagBarWidth(bags40);

  return (
    <Figure caption="Patio concrete volume = length × width × thickness. Imperial ready-mix is ordered in cubic yards (1 yd³ = 27 ft³). Bagged concrete yields: 80 lb = 0.60 ft³, 60 lb = 0.45 ft³, 40 lb = 0.30 ft³. Metric ready-mix is ordered in m³; a 25 kg bag of concrete mix yields about 0.0125 m³. Add 5–10% waste for uneven subgrade and form flex, and keep slabs at 4 in minimum with a compacted 4–6 in gravel base.">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            PATIO GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Patio Dimensions &amp; Concrete Bag Yield
          </h3>
        </div>

        {/* 01 — Plan view + cross-section */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — HOW TO MEASURE A PATIO
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              PLAN + SECTION VIEW
            </span>
          </div>

          <svg
            viewBox="0 0 630 290"
            className="block h-auto w-full"
            role="img"
            aria-label="Plan view and cross-section of a concrete patio showing length, width, and thickness dimensions with control joints"
          >
            <title>Concrete Patio Plan View and Cross-Section</title>
            <desc>
              Shows top-down patio length, width, and control joints alongside a
              cross-section showing slab thickness, 1–2% drainage slope, and
              compacted gravel base.
            </desc>
            {/* ============ LEFT: PLAN VIEW ============ */}
            <g>
              <text
                x="160"
                y="18"
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="800"
                letterSpacing="1"
                fill="#1e40af"
              >
                PLAN VIEW
              </text>
              <text
                x="160"
                y="32"
                textAnchor="middle"
                fontSize="8"
                letterSpacing="0.5"
                fill="#64748b"
              >
                TOP-DOWN
              </text>

              {/* Patio rectangle */}
              <rect
                x="40"
                y="50"
                width="240"
                height="140"
                fill="#e2e8f0"
                stroke="#475569"
                strokeWidth="2"
              />

              {/* Control joints — grid pattern (saw cuts) */}
              <line
                x1="120"
                y1="50"
                x2="120"
                y2="190"
                stroke="#94a3b8"
                strokeWidth="1"
                strokeDasharray="4 3"
              />
              <line
                x1="200"
                y1="50"
                x2="200"
                y2="190"
                stroke="#94a3b8"
                strokeWidth="1"
                strokeDasharray="4 3"
              />
              <line
                x1="40"
                y1="120"
                x2="280"
                y2="120"
                stroke="#94a3b8"
                strokeWidth="1"
                strokeDasharray="4 3"
              />

              <text
                x="160"
                y="112"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#334155"
              >
                PATIO
              </text>
              <text
                x="160"
                y="140"
                textAnchor="middle"
                fontSize="7.5"
                fontWeight="500"
                fill="#64748b"
              >
                CONTROL JOINTS
              </text>

              {/* LENGTH dimension (bottom) */}
              <line
                x1="40"
                y1="216"
                x2="280"
                y2="216"
                stroke="#dc2626"
                strokeWidth="1.5"
              />
              <line
                x1="40"
                y1="211"
                x2="40"
                y2="221"
                stroke="#dc2626"
                strokeWidth="1.5"
              />
              <line
                x1="280"
                y1="211"
                x2="280"
                y2="221"
                stroke="#dc2626"
                strokeWidth="1.5"
              />
              <text
                x="160"
                y="233"
                textAnchor="middle"
                fontSize="9"
                fontWeight="700"
                fill="#dc2626"
              >
                LENGTH
              </text>

              {/* WIDTH dimension (right) */}
              <line
                x1="296"
                y1="50"
                x2="296"
                y2="190"
                stroke="#dc2626"
                strokeWidth="1.5"
              />
              <line
                x1="291"
                y1="50"
                x2="301"
                y2="50"
                stroke="#dc2626"
                strokeWidth="1.5"
              />
              <line
                x1="291"
                y1="190"
                x2="301"
                y2="190"
                stroke="#dc2626"
                strokeWidth="1.5"
              />
              <text
                x="308"
                y="124"
                fontSize="9"
                fontWeight="700"
                fill="#dc2626"
              >
                WIDTH
              </text>
            </g>

            {/* ============ RIGHT: CROSS-SECTION ============ */}
            <g>
              <text
                x="460"
                y="18"
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="800"
                letterSpacing="1"
                fill="#b45309"
              >
                CROSS-SECTION
              </text>
              <text
                x="460"
                y="32"
                textAnchor="middle"
                fontSize="8"
                letterSpacing="0.5"
                fill="#64748b"
              >
                SIDE VIEW
              </text>

              {/* Concrete slab */}
              <rect
                x="355"
                y="60"
                width="195"
                height="35"
                fill="#94a3b8"
                stroke="#334155"
                strokeWidth="2"
              />
              <text
                x="452"
                y="81"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fill="#1e293b"
              >
                CONCRETE SLAB
              </text>

              {/* Sub-base (gravel) */}
              <rect
                x="355"
                y="95"
                width="195"
                height="22"
                fill="#d6d3d1"
                stroke="#78716c"
                strokeWidth="1.5"
              />
              <text
                x="452"
                y="109"
                textAnchor="middle"
                fontSize="7.5"
                fontWeight="600"
                fill="#57534e"
              >
                COMPACTED GRAVEL (4–6 IN)
              </text>

              {/* Subgrade line */}
              <line
                x1="340"
                y1="117"
                x2="565"
                y2="117"
                stroke="#78716c"
                strokeWidth="1.5"
                strokeDasharray="4 2"
              />
              <text x="342" y="130" fontSize="7" fill="#78716c">
                SUBGRADE
              </text>

              {/* Thickness dimension */}
              <line
                x1="560"
                y1="60"
                x2="560"
                y2="95"
                stroke="#dc2626"
                strokeWidth="1.5"
              />
              <line
                x1="555"
                y1="60"
                x2="565"
                y2="60"
                stroke="#dc2626"
                strokeWidth="1.5"
              />
              <line
                x1="555"
                y1="95"
                x2="565"
                y2="95"
                stroke="#dc2626"
                strokeWidth="1.5"
              />
              <text
                x="572"
                y="80"
                fontSize="7"
                fontWeight="700"
                fill="#dc2626"
              >
                THICKNESS
              </text>

              {/* Slope indicator */}
              <line
                x1="365"
                y1="70"
                x2="540"
                y2="70"
                stroke="#0ea5e9"
                strokeWidth="1.5"
                markerEnd="url(#cm-patio-slope-arrow)"
              />
              <text
                x="452"
                y="55"
                textAnchor="middle"
                fontSize="7"
                fontWeight="600"
                fill="#0369a1"
              >
                1–2% SLOPE AWAY FROM HOUSE
              </text>
              <defs>
                <marker
                  id="cm-patio-slope-arrow"
                  markerWidth="8"
                  markerHeight="8"
                  refX="7"
                  refY="4"
                  orient="auto"
                >
                  <path d="M0 0 L8 4 L0 8" fill="#0ea5e9" />
                </marker>
              </defs>
            </g>

            {/* Bottom text */}
            <text
              x="315"
              y="258"
              textAnchor="middle"
              fontSize="9"
              fontWeight="600"
              letterSpacing="0.8"
              fill="#64748b"
            >
              VOLUME = LENGTH × WIDTH × THICKNESS
            </text>
            <text
              x="315"
              y="276"
              textAnchor="middle"
              fontSize="8"
              letterSpacing="0.5"
              fill="#94a3b8"
            >
              USE 4 IN MINIMUM · 5–6 IN FOR HOT TUBS OR HEAVY FURNITURE
            </text>
          </svg>
        </div>

        {/* 02 — Bag yield */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — BAGS OF CONCRETE MIX PER CUBIC YARD
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              IMPERIAL
            </span>
          </div>

          <svg
            viewBox="0 0 620 296"
            className="block h-auto w-full"
            role="img"
            aria-label="Bar chart showing how many 80 lb, 60 lb, and 40 lb bags of concrete mix are needed to make one cubic yard"
          >
            <title>Concrete Bag Yield per Cubic Yard</title>
            <desc>
              Bar chart comparing 45 bags of 80 lb mix (0.60 ft³ each), 60 bags
              of 60 lb mix (0.45 ft³ each), and 90 bags of 40 lb mix (0.30 ft³
              each) per 1 yd³ (27 ft³).
            </desc>
            <text
              x="30"
              y="28"
              fontSize="10"
              fontWeight="700"
              letterSpacing="1.2"
              fill="#1d4ed8"
            >
              BAGGED CONCRETE MIX PER 1 YD³ (27 FT³)
            </text>

            {/* Row 1 — 80 lb — 45 bags */}
            <text x="30" y="62" fontSize="11" fontWeight="700" fill="#334155">
              80 LB BAG
            </text>
            <text x="30" y="75" fontSize="8" fontWeight="600" fill="#94a3b8">
              0.60 ft³ yield
            </text>
            <rect
              x={BAR_X}
              y="50"
              width={width80}
              height="24"
              rx="4"
              fill="#1e40af"
            />
            <text
              x={BAR_X + width80 + 8}
              y="66"
              fontSize="12"
              fontWeight="800"
              fill="#1e40af"
            >
              {bags80} bags
            </text>

            {/* Row 2 — 60 lb — 60 bags */}
            <text x="30" y="100" fontSize="11" fontWeight="700" fill="#334155">
              60 LB BAG
            </text>
            <text x="30" y="113" fontSize="8" fontWeight="600" fill="#94a3b8">
              0.45 ft³ yield
            </text>
            <rect
              x={BAR_X}
              y="88"
              width={width60}
              height="24"
              rx="4"
              fill="#2563eb"
            />
            <text
              x={BAR_X + width60 + 8}
              y="104"
              fontSize="12"
              fontWeight="800"
              fill="#2563eb"
            >
              {bags60} bags
            </text>

            {/* Row 3 — 40 lb — 90 bags */}
            <text x="30" y="138" fontSize="11" fontWeight="700" fill="#334155">
              40 LB BAG
            </text>
            <text x="30" y="151" fontSize="8" fontWeight="600" fill="#94a3b8">
              0.30 ft³ yield
            </text>
            <rect
              x={BAR_X}
              y="126"
              width={width40}
              height="24"
              rx="4"
              fill="#3b82f6"
            />
            <text
              x={BAR_X + width40 + 8}
              y="142"
              fontSize="12"
              fontWeight="800"
              fill="#3b82f6"
            >
              {bags40} bags
            </text>

            {/* Divider */}
            <line
              x1="30"
              y1="178"
              x2="590"
              y2="178"
              stroke="#e2e8f0"
              strokeWidth="1"
              strokeDasharray="3 3"
            />

            {/* Metric / ready-mix reference */}
            <text
              x="30"
              y="200"
              fontSize="10"
              fontWeight="700"
              letterSpacing="1.2"
              fill="#92400e"
            >
              METRIC &amp; READY-MIX
            </text>
            <text x="30" y="224" fontSize="10" fontWeight="600" fill="#334155">
              1 cubic yard = 27 cubic feet = 0.7646 m³
            </text>
            <text x="30" y="244" fontSize="10" fontWeight="600" fill="#334155">
              25 kg bag of concrete mix yields ≈ 0.0125 m³ (≈ 80 bags per m³)
            </text>
            <text x="30" y="264" fontSize="10" fontWeight="600" fill="#334155">
              Concrete density ≈ 150 lb/ft³ (2,400 kg/m³)
            </text>
            <text x="30" y="284" fontSize="9" fontWeight="500" fill="#94a3b8">
              Ready-mix is ordered in whole or partial yards — always round up.
            </text>
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-blue-600" />
            <p className="text-xs font-bold text-blue-800">Slab</p>
            <p className="mt-1 text-[10px] text-slate-500">L × W × T</p>
          </div>
          <div className="rounded-xl border border-green-100 bg-green-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-green-600" />
            <p className="text-xs font-bold text-green-800">Volume</p>
            <p className="mt-1 text-[10px] text-slate-500">yd³ or m³</p>
          </div>
          <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-amber-500" />
            <p className="text-xs font-bold text-amber-800">Ready-mix</p>
            <p className="mt-1 text-[10px] text-slate-500">Ordered in yd³</p>
          </div>
        </div>

        {/* Formula card */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Patio Concrete Formula
          </p>
          <p className="mt-2 text-base font-bold text-slate-800 sm:text-xl">
            Volume = L × W × T × count (ft³ ÷ 27 = yd³ · m³ = m³)
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Imperial: 1 yd³ = 27 ft³ · Metric: 1 m³ = 35.31 ft³ · Add 5–10%
            waste before ordering
          </p>
        </div>
      </div>
    </Figure>
  );
}