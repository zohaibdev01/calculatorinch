// app/concrete/concrete-footing-calculator/concrete-footing-calculator-visuals.tsx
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

const MAX_BAR_WIDTH = 360;
const MAX_BAGS = 90;
const BAR_X = 120;

function bagBarWidth(bags: number) {
  return (MAX_BAR_WIDTH * bags) / MAX_BAGS;
}

export function ConcreteFootingVisual() {
  const bags80 = 45;
  const bags60 = 60;
  const bags40 = 90;

  const width80 = bagBarWidth(bags80);
  const width60 = bagBarWidth(bags60);
  const width40 = bagBarWidth(bags40);

  return (
    <Figure caption="Footing concrete volume = length × width × depth × number of footings. Strip footings run continuously under walls; pad footings sit under individual columns. Imperial ready-mix is ordered in cubic yards (1 yd³ = 27 ft³). Bagged concrete yields: 80 lb = 0.60 ft³, 60 lb = 0.45 ft³, 40 lb = 0.30 ft³. Metric ready-mix is ordered in m³.">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            FOOTING GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Footing Types &amp; Concrete Bag Yield
          </h3>
        </div>

        {/* 01 — Strip vs Pad footing */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — STRIP vs PAD FOOTING
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              CROSS-SECTION VIEW
            </span>
          </div>

          <svg
            viewBox="0 0 660 320"
            className="block h-auto w-full"
            role="img"
            aria-label="Cross-section diagrams of a strip footing and a pad footing with dimension labels"
          >
            <title>Strip Footing vs Pad Footing Cross-Section</title>
            <desc>
              Compares a continuous strip footing supporting a wall with an
              isolated pad footing supporting a column, showing width and depth
              dimensions relative to grade.
            </desc>
            {/* ================= STRIP FOOTING ================= */}
            <g>
              <text
                x="160"
                y="18"
                textAnchor="middle"
                fontSize="11"
                fontWeight="800"
                letterSpacing="1"
                fill="#1e40af"
              >
                STRIP FOOTING
              </text>
              <text
                x="160"
                y="33"
                textAnchor="middle"
                fontSize="8.5"
                letterSpacing="0.5"
                fill="#64748b"
              >
                CONTINUOUS — WALL SUPPORT
              </text>

              {/* Grade line */}
              <line
                x1="30"
                y1="170"
                x2="295"
                y2="170"
                stroke="#78716c"
                strokeWidth="1.5"
                strokeDasharray="4 2"
              />
              <text x="32" y="166" fontSize="7.5" fill="#78716c">
                GRADE
              </text>

              {/* Footing */}
              <rect
                x="40"
                y="170"
                width="230"
                height="40"
                fill="#94a3b8"
                stroke="#334155"
                strokeWidth="2"
              />
              <text
                x="155"
                y="194"
                textAnchor="middle"
                fontSize="9"
                fontWeight="700"
                fill="#1e293b"
              >
                FOOTING
              </text>

              {/* Wall */}
              <rect
                x="120"
                y="70"
                width="70"
                height="100"
                fill="#cbd5e1"
                stroke="#475569"
                strokeWidth="2"
              />
              <text
                x="155"
                y="124"
                textAnchor="middle"
                fontSize="9"
                fontWeight="700"
                fill="#334155"
              >
                WALL
              </text>

              {/* Width dimension */}
              <line
                x1="40"
                y1="245"
                x2="270"
                y2="245"
                stroke="#dc2626"
                strokeWidth="1.5"
              />
              <line
                x1="40"
                y1="240"
                x2="40"
                y2="250"
                stroke="#dc2626"
                strokeWidth="1.5"
              />
              <line
                x1="270"
                y1="240"
                x2="270"
                y2="250"
                stroke="#dc2626"
                strokeWidth="1.5"
              />
              <text
                x="155"
                y="265"
                textAnchor="middle"
                fontSize="9"
                fontWeight="700"
                fill="#dc2626"
              >
                WIDTH
              </text>

              {/* Depth dimension */}
              <line
                x1="280"
                y1="170"
                x2="280"
                y2="210"
                stroke="#dc2626"
                strokeWidth="1.5"
              />
              <line
                x1="275"
                y1="170"
                x2="285"
                y2="170"
                stroke="#dc2626"
                strokeWidth="1.5"
              />
              <line
                x1="275"
                y1="210"
                x2="285"
                y2="210"
                stroke="#dc2626"
                strokeWidth="1.5"
              />
              <text x="290" y="193" fontSize="8" fontWeight="700" fill="#dc2626">
                DEPTH
              </text>

              <text
                x="155"
                y="298"
                textAnchor="middle"
                fontSize="8"
                fill="#64748b"
                fontStyle="italic"
              >
                LENGTH RUNS ALONG WALL (PERPENDICULAR TO VIEW)
              </text>
            </g>

            {/* ================= PAD FOOTING ================= */}
            <g transform="translate(330, 0)">
              <text
                x="160"
                y="18"
                textAnchor="middle"
                fontSize="11"
                fontWeight="800"
                letterSpacing="1"
                fill="#b45309"
              >
                PAD FOOTING
              </text>
              <text
                x="160"
                y="33"
                textAnchor="middle"
                fontSize="8.5"
                letterSpacing="0.5"
                fill="#64748b"
              >
                ISOLATED — COLUMN SUPPORT
              </text>

              {/* Grade line */}
              <line
                x1="30"
                y1="170"
                x2="295"
                y2="170"
                stroke="#78716c"
                strokeWidth="1.5"
                strokeDasharray="4 2"
              />
              <text x="32" y="166" fontSize="7.5" fill="#78716c">
                GRADE
              </text>

              {/* Pad */}
              <rect
                x="40"
                y="170"
                width="230"
                height="55"
                fill="#fcd34d"
                stroke="#b45309"
                strokeWidth="2"
              />
              <text
                x="155"
                y="201"
                textAnchor="middle"
                fontSize="9"
                fontWeight="700"
                fill="#78350f"
              >
                PAD
              </text>

              {/* Column */}
              <rect
                x="130"
                y="80"
                width="50"
                height="90"
                fill="#cbd5e1"
                stroke="#475569"
                strokeWidth="2"
              />
              <text
                x="155"
                y="129"
                textAnchor="middle"
                fontSize="8.5"
                fontWeight="700"
                fill="#334155"
              >
                COL
              </text>

              {/* Length × width dimension */}
              <line
                x1="40"
                y1="260"
                x2="270"
                y2="260"
                stroke="#dc2626"
                strokeWidth="1.5"
              />
              <line
                x1="40"
                y1="255"
                x2="40"
                y2="265"
                stroke="#dc2626"
                strokeWidth="1.5"
              />
              <line
                x1="270"
                y1="255"
                x2="270"
                y2="265"
                stroke="#dc2626"
                strokeWidth="1.5"
              />
              <text
                x="155"
                y="280"
                textAnchor="middle"
                fontSize="9"
                fontWeight="700"
                fill="#dc2626"
              >
                LENGTH × WIDTH
              </text>

              {/* Depth dimension */}
              <line
                x1="280"
                y1="170"
                x2="280"
                y2="225"
                stroke="#dc2626"
                strokeWidth="1.5"
              />
              <line
                x1="275"
                y1="170"
                x2="285"
                y2="170"
                stroke="#dc2626"
                strokeWidth="1.5"
              />
              <line
                x1="275"
                y1="225"
                x2="285"
                y2="225"
                stroke="#dc2626"
                strokeWidth="1.5"
              />
              <text x="290" y="201" fontSize="8" fontWeight="700" fill="#dc2626">
                DEPTH
              </text>

              <text
                x="155"
                y="300"
                textAnchor="middle"
                fontSize="8"
                fill="#64748b"
                fontStyle="italic"
              >
                MULTIPLY BY NUMBER OF IDENTICAL PADS
              </text>
            </g>
          </svg>
        </div>

        {/* 02 — Concrete bags per cubic yard */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — BAGS OF CONCRETE PER CUBIC YARD
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              IMPERIAL
            </span>
          </div>

          <svg
            viewBox="0 0 620 300"
            className="block h-auto w-full"
            role="img"
            aria-label="Bar chart showing how many 80 lb, 60 lb, and 40 lb bags of concrete mix are needed to make one cubic yard"
          >
            <title>Concrete Bags per Cubic Yard &amp; Metric Equivalents</title>
            <desc>
              Shows 45 bags of 80 lb mix (0.60 ft³ each), 60 bags of 60 lb mix
              (0.45 ft³ each), or 90 bags of 40 lb mix (0.30 ft³ each) per 1
              yd³ (27 ft³), plus metric 25 kg bag yield (0.0125 m³).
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
              x={BAR_X + width80 + 10}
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
              x={BAR_X + width60 + 10}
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
              x={BAR_X + width40 + 10}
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

            {/* Metric ready-mix */}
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
              1 m³ = 35.31 ft³ · Concrete density ≈ 150 lb/ft³ (2,400 kg/m³)
            </text>
            <text x="30" y="264" fontSize="10" fontWeight="600" fill="#334155">
              25 kg bag of concrete mix yields ≈ 0.0125 m³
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
            <p className="text-xs font-bold text-blue-800">Strip</p>
            <p className="mt-1 text-[10px] text-slate-500">Wall footing</p>
          </div>
          <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-amber-500" />
            <p className="text-xs font-bold text-amber-800">Pad</p>
            <p className="mt-1 text-[10px] text-slate-500">Column footing</p>
          </div>
          <div className="rounded-xl border border-green-100 bg-green-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-green-600" />
            <p className="text-xs font-bold text-green-800">Volume</p>
            <p className="mt-1 text-[10px] text-slate-500">yd³ or m³</p>
          </div>
        </div>

        {/* Formula card */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Footing Concrete Formula
          </p>
          <p className="mt-2 text-base font-bold text-slate-800 sm:text-xl">
            Volume = L × W × D × count (ft³ ÷ 27 = yd³ · m³ = m³)
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Imperial: 1 yd³ = 27 ft³ · Metric: 1 m³ = 35.31 ft³ · Always add
            5–10% waste before ordering
          </p>
        </div>
      </div>
    </Figure>
  );
}