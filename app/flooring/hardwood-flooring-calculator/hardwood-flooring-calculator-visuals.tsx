// app/flooring/hardwood-flooring-calculator/hardwood-flooring-calculator-visuals.tsx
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

/**
 * Generate varied-length planks to mimic the random lengths (RL) that
 * hardwood flooring is actually sold in. Each row starts at a different
 * offset so the end joints stagger naturally like a real hardwood floor.
 */
function generateHardwoodPlanks(
  roomStart: number,
  roomEnd: number,
  roomY: number,
  rowHeight: number,
  numRows: number,
) {
  const plankLengths = [128, 96, 112, 84, 120, 100, 76, 108];
  const startOffsets = [0, 44, 22, 60, 12, 52, 32, 68];
  const planks: ReactNode[] = [];

  for (let row = 0; row < numRows; row++) {
    const y = roomY + row * rowHeight;
    const rowOffset = startOffsets[row % startOffsets.length];
    let x = roomStart - rowOffset;
    let idx = 0;
    while (x < roomEnd) {
      const plankLen = plankLengths[(row + idx) % plankLengths.length];
      const start = Math.max(x, roomStart);
      const end = Math.min(x + plankLen, roomEnd);
      if (end > start) {
        const isCut = x < roomStart || x + plankLen > roomEnd;
        planks.push(
          <g key={`${row}-${idx}`}>
            <rect
              x={start + 0.4}
              y={y + 0.4}
              width={end - start - 0.8}
              height={rowHeight - 0.8}
              fill={isCut ? "#fecaca" : "#c69c6d"}
              stroke={isCut ? "#ef4444" : "#8b6a42"}
              strokeWidth={isCut ? 1.5 : 1}
              strokeDasharray={isCut ? "3 2" : undefined}
            />
            {!isCut && (
              <>
                <line
                  x1={start + 3}
                  y1={y + rowHeight * 0.3}
                  x2={end - 3}
                  y2={y + rowHeight * 0.3}
                  stroke="#a67c52"
                  strokeWidth="0.4"
                  opacity="0.55"
                />
                <line
                  x1={start + 5}
                  y1={y + rowHeight * 0.55}
                  x2={end - 5}
                  y2={y + rowHeight * 0.55}
                  stroke="#a67c52"
                  strokeWidth="0.4"
                  opacity="0.45"
                />
                <line
                  x1={start + 4}
                  y1={y + rowHeight * 0.78}
                  x2={end - 4}
                  y2={y + rowHeight * 0.78}
                  stroke="#a67c52"
                  strokeWidth="0.35"
                  opacity="0.35"
                />
              </>
            )}
          </g>,
        );
      }
      x += plankLen;
      idx++;
    }
  }
  return planks;
}

export function HardwoodFlooringCalculatorVisual() {
  return (
    <Figure caption="Hardwood flooring quantity = (Room Length × Width − Deductions) × (1 + Waste %) ÷ Box Coverage. Round up to the next whole box. Use 10% waste for a straight lay, 15% for diagonal or multiple rooms, and 20% for herringbone. Hardwood is sold as random-length boards, so also estimate linear feet = total sq ft × 12 ÷ board width (inches).">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            HARDWOOD FLOORING GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Calculating Hardwood Flooring
          </h3>
        </div>

        {/* Figure 1 — Hardwood Floor Plan */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — HARDWOOD FLOOR PLAN
            </span>
            <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
              RANDOM-LENGTH LAYOUT
            </span>
          </div>

          <svg
            viewBox="0 0 620 380"
            className="block h-auto w-full"
            role="img"
            aria-label="Top-down floor plan of a rectangular room laid with randomly staggered hardwood planks of varied lengths, showing room length and width dimensions and a deducted area for a kitchen island"
          >
            <defs>
              <marker
                id="hw-length-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#2563eb" />
              </marker>
              <marker
                id="hw-width-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#0d9488" />
              </marker>
            </defs>

            {/* Room base */}
            <rect
              x="170"
              y="50"
              width="320"
              height="200"
              fill="#e8d9c0"
              stroke="#475569"
              strokeWidth="2"
            />

            {/* Staggered random-length hardwood planks */}
            {generateHardwoodPlanks(170, 490, 50, 25, 8)}

            {/* Deduction (island / cabinet) */}
            <rect
              x="400"
              y="62"
              width="80"
              height="58"
              rx="3"
              fill="#fef2f2"
              stroke="#ef4444"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <text
              x="440"
              y="86"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill="#b91c1c"
            >
              DEDUCT
            </text>
            <text
              x="440"
              y="98"
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="600"
              fill="#ef4444"
            >
              Island / Cabinet
            </text>

            {/* Length dimension (bottom — blue) */}
            <g stroke="#2563eb" strokeWidth="1.2" opacity="0.65">
              <line x1="170" y1="250" x2="170" y2="300" />
              <line x1="490" y1="250" x2="490" y2="300" />
            </g>
            <line
              x1="176"
              y1="295"
              x2="484"
              y2="295"
              stroke="#2563eb"
              strokeWidth="2"
              markerStart="url(#hw-length-arrow)"
              markerEnd="url(#hw-length-arrow)"
            />
            <rect
              x="282"
              y="282"
              width="96"
              height="26"
              rx="6"
              fill="#eff6ff"
              stroke="#bfdbfe"
              strokeWidth="1.5"
            />
            <text
              x="330"
              y="299"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#1d4ed8"
            >
              LENGTH
            </text>

            {/* Width dimension (left — teal) */}
            <g stroke="#0d9488" strokeWidth="1.2" opacity="0.65">
              <line x1="170" y1="50" x2="120" y2="50" />
              <line x1="170" y1="250" x2="120" y2="250" />
            </g>
            <line
              x1="150"
              y1="56"
              x2="150"
              y2="244"
              stroke="#0d9488"
              strokeWidth="2"
              markerStart="url(#hw-width-arrow)"
              markerEnd="url(#hw-width-arrow)"
            />
            <rect
              x="44"
              y="137"
              width="72"
              height="26"
              rx="6"
              fill="#f0fdfa"
              stroke="#99f6e4"
              strokeWidth="1.5"
            />
            <text
              x="80"
              y="154"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.4"
              fill="#0f766e"
            >
              WIDTH
            </text>

            <text
              x="330"
              y="355"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="1"
              fill="#64748b"
            >
              FLOOR PLAN — MEASURE LENGTH × WIDTH
            </text>
          </svg>
        </div>

        {/* Figure 2 — Solid vs Engineered Hardwood */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — SOLID vs ENGINEERED HARDWOOD
            </span>
            <span className="rounded-full bg-amber-100/80 px-2.5 py-0.5 text-[10px] font-semibold text-amber-800">
              SAME MATH, DIFFERENT CONSTRUCTION
            </span>
          </div>

          <svg
            viewBox="0 0 620 220"
            className="block h-auto w-full"
            role="img"
            aria-label="Cross-sections of solid hardwood (single piece of solid wood) and engineered hardwood (thin wood wear layer over plywood core)"
          >
            {/* SOLID HARDWOOD */}
            <text
              x="155"
              y="30"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.6"
              fill="#78350f"
            >
              SOLID HARDWOOD
            </text>

            {/* Solid wood body */}
            <rect
              x="40"
              y="42"
              width="230"
              height="120"
              fill="#c69c6d"
              stroke="#8b6a42"
              strokeWidth="2"
            />
            {/* Grain lines */}
            <line
              x1="52"
              y1="60"
              x2="258"
              y2="60"
              stroke="#a67c52"
              strokeWidth="0.6"
              opacity="0.6"
            />
            <line
              x1="52"
              y1="78"
              x2="258"
              y2="78"
              stroke="#a67c52"
              strokeWidth="0.6"
              opacity="0.6"
            />
            <line
              x1="52"
              y1="96"
              x2="258"
              y2="96"
              stroke="#a67c52"
              strokeWidth="0.6"
              opacity="0.6"
            />
            <line
              x1="52"
              y1="114"
              x2="258"
              y2="114"
              stroke="#a67c52"
              strokeWidth="0.6"
              opacity="0.6"
            />
            <line
              x1="52"
              y1="132"
              x2="258"
              y2="132"
              stroke="#a67c52"
              strokeWidth="0.6"
              opacity="0.6"
            />
            <line
              x1="52"
              y1="150"
              x2="258"
              y2="150"
              stroke="#a67c52"
              strokeWidth="0.6"
              opacity="0.6"
            />
            {/* Tongue & groove profile */}
            <path
              d="M 40 90 L 32 90 L 32 105 L 40 105"
              fill="#c69c6d"
              stroke="#8b6a42"
              strokeWidth="1.5"
            />
            <path
              d="M 270 90 L 278 90 L 278 105 L 270 105"
              fill="#c69c6d"
              stroke="#8b6a42"
              strokeWidth="1.5"
            />
            <text
              x="155"
              y="107"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#3f2612"
            >
              ONE SOLID PIECE OF WOOD
            </text>
            <text
              x="155"
              y="122"
              textAnchor="middle"
              fontSize="9"
              fontWeight="500"
              fill="#5a3a1f"
            >
              18 – 20 mm thick
            </text>

            <text
              x="155"
              y="182"
              textAnchor="middle"
              fontSize="9"
              fontWeight="600"
              fill="#64748b"
            >
              Refinishable many times — 3/4&quot; typical
            </text>
            <text
              x="155"
              y="196"
              textAnchor="middle"
              fontSize="9"
              fontWeight="500"
              fill="#94a3b8"
            >
              Nail-down or staple-down installation
            </text>

            {/* ENGINEERED HARDWOOD */}
            <text
              x="465"
              y="30"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.6"
              fill="#78350f"
            >
              ENGINEERED HARDWOOD
            </text>

            {/* Wear layer (top) */}
            <rect
              x="350"
              y="42"
              width="230"
              height="22"
              fill="#c69c6d"
              stroke="#8b6a42"
              strokeWidth="1.5"
            />
            <line
              x1="360"
              y1="52"
              x2="570"
              y2="52"
              stroke="#a67c52"
              strokeWidth="0.5"
              opacity="0.6"
            />
            <text
              x="465"
              y="57"
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fill="#3f2612"
            >
              REAL WOOD WEAR LAYER
            </text>

            {/* Plywood core layers */}
            {[64, 80, 96, 112, 128].map((y, i) => (
              <g key={i}>
                <rect
                  x="350"
                  y={y}
                  width="230"
                  height="14"
                  fill="#b89968"
                  stroke="#7a5a35"
                  strokeWidth="1"
                />
                <line
                  x1="356"
                  y1={y + 7}
                  x2="574"
                  y2={y + 7}
                  stroke="#8b6a42"
                  strokeWidth="0.4"
                  opacity="0.6"
                />
              </g>
            ))}

            <text
              x="465"
              y="105"
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fill="#3f2612"
            >
              PLYWOOD CROSS-PLY CORE
            </text>
            <text
              x="465"
              y="118"
              textAnchor="middle"
              fontSize="8"
              fontWeight="500"
              fill="#5a3a1f"
            >
              (3 – 9 layers, stable &amp; moisture-resistant)
            </text>

            <text
              x="465"
              y="155"
              textAnchor="middle"
              fontSize="9"
              fontWeight="600"
              fill="#64748b"
            >
              10 – 20 mm total — wear layer 2 – 6 mm
            </text>
            <text
              x="465"
              y="182"
              textAnchor="middle"
              fontSize="9"
              fontWeight="600"
              fill="#64748b"
            >
              Refinishable 1 – 3 times
            </text>
            <text
              x="465"
              y="196"
              textAnchor="middle"
              fontSize="9"
              fontWeight="500"
              fill="#94a3b8"
            >
              Nail, staple, glue, or float — works over concrete
            </text>
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-xl border border-blue-200/80 bg-blue-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-blue-600" />
            <p className="text-xs font-bold text-blue-900">Length</p>
            <p className="mt-0.5 text-[11px] font-medium text-blue-700/80">
              ft / m
            </p>
          </div>

          <div className="rounded-xl border border-teal-200/80 bg-teal-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-teal-600" />
            <p className="text-xs font-bold text-teal-900">Width</p>
            <p className="mt-0.5 text-[11px] font-medium text-teal-700/80">
              ft / m
            </p>
          </div>

          <div className="rounded-xl border border-amber-200/80 bg-amber-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-amber-500" />
            <p className="text-xs font-bold text-amber-900">Board Width</p>
            <p className="mt-0.5 text-[11px] font-medium text-amber-700/80">
              2.25&quot; – 8&quot;
            </p>
          </div>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/40 p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Hardwood Flooring Formula
          </p>
          <p className="mt-2 font-mono text-sm font-bold text-slate-800 sm:text-lg">
            ( <span className="text-blue-700">Length</span> ×{" "}
            <span className="text-teal-700">Width</span> − Deductions ) × (1 +{" "}
            <span className="text-red-600">Waste</span>) ÷ Box Coverage
          </p>
          <p className="mt-2 font-mono text-xs font-semibold text-slate-700 sm:text-sm">
            Linear feet ={" "}
            <span className="text-amber-700">Total sq ft × 12 ÷ Board width</span>{" "}
            (inches)
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Divide the total area with waste by the sq ft per box and round up.
            Linear feet tells you how much board length to shop for — useful
            because hardwood ships as random-length boards.
          </p>
        </div>
      </div>
    </Figure>
  );
}   