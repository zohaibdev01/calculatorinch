// app/flooring/carpet-calculator/carpet-calculator-visuals.tsx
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
 * Faux carpet pile texture — small diagonal tufts in a soft, muted tone.
 */
function CarpetTexture({
  x,
  y,
  width,
  height,
  id,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  id: string;
}) {
  return (
    <>
      <rect x={x} y={y} width={width} height={height} fill={`url(#${id})`} />
    </>
  );
}

export function CarpetCalculatorVisual() {
  return (
    <Figure caption="Carpet quantity = (Room Length × Width − Deductions) ÷ 9 × (1 + Waste %). Carpet is sold by the square yard (1 sq yd = 9 sq ft) on 12 ft or 15 ft wide rolls. Linear feet of roll = ceil(Room Width ÷ Roll Width) × Room Length × (1 + Waste %). Use 10% waste for straight lay, 15% for patterned carpet or complex rooms, and 20% for stairs.">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            CARPET GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Calculating Carpet Quantity
          </h3>
        </div>

        {/* Figure 1 — Carpet Floor Plan */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — CARPET FLOOR PLAN
            </span>
            <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
              PILE DIRECTION
            </span>
          </div>

          <svg
            viewBox="0 0 620 380"
            className="block h-auto w-full"
            role="img"
            aria-label="Top-down floor plan of a rectangular room with carpet, showing length and width dimensions, pile direction arrows, and a deducted area for an island"
          >
            <defs>
              {/* Carpet tuft texture */}
              <pattern
                id="carpet-tufts"
                x="0"
                y="0"
                width="10"
                height="10"
                patternUnits="userSpaceOnUse"
              >
                <rect width="10" height="10" fill="#d6b896" />
                <circle cx="2" cy="2" r="0.9" fill="#c4a37e" />
                <circle cx="7" cy="3" r="0.7" fill="#c4a37e" />
                <circle cx="4" cy="7" r="0.8" fill="#b89268" />
                <circle cx="8" cy="8" r="0.6" fill="#b89268" />
                <circle cx="1" cy="6" r="0.5" fill="#c4a37e" />
              </pattern>

              <marker
                id="carpet-length-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#2563eb" />
              </marker>
              <marker
                id="carpet-width-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#0d9488" />
              </marker>
              <marker
                id="carpet-pile-arrow"
                markerWidth="6"
                markerHeight="6"
                refX="3"
                refY="3"
                orient="auto"
              >
                <path d="M0 0 L6 3 L0 6 Z" fill="#6b4f2c" />
              </marker>
            </defs>

            {/* Room base — carpet texture */}
            <CarpetTexture x={170} y={50} width={320} height={200} id="carpet-tufts" />
            <rect
              x="170"
              y="50"
              width="320"
              height="200"
              fill="none"
              stroke="#475569"
              strokeWidth="2"
            />

            {/* Pile direction arrows (running left → right) */}
            {[70, 100, 130, 160, 190, 220].map((py) => (
              <g key={py}>
                <line
                  x1="185"
                  y1={py}
                  x2="465"
                  y2={py}
                  stroke="#6b4f2c"
                  strokeWidth="0.8"
                  strokeDasharray="3 4"
                  opacity="0.35"
                />
                <line
                  x1="240"
                  y1={py}
                  x2="250"
                  y2={py}
                  stroke="#6b4f2c"
                  strokeWidth="1.2"
                  markerEnd="url(#carpet-pile-arrow)"
                  opacity="0.55"
                />
                <line
                  x1="400"
                  y1={py}
                  x2="410"
                  y2={py}
                  stroke="#6b4f2c"
                  strokeWidth="1.2"
                  markerEnd="url(#carpet-pile-arrow)"
                  opacity="0.55"
                />
              </g>
            ))}

            {/* Pile direction label */}
            <rect
              x="222"
              y="28"
              width="216"
              height="18"
              rx="9"
              fill="#fef9f3"
              stroke="#d6b896"
              strokeWidth="1"
            />
            <text
              x="330"
              y="41"
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              letterSpacing="0.6"
              fill="#6b4f2c"
            >
              PILE DIRECTION →
            </text>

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
              markerStart="url(#carpet-length-arrow)"
              markerEnd="url(#carpet-length-arrow)"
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
              markerStart="url(#carpet-width-arrow)"
              markerEnd="url(#carpet-width-arrow)"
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
              FLOOR PLAN — ALL PIECES MUST RUN SAME PILE DIRECTION
            </text>
          </svg>
        </div>

        {/* Figure 2 — Roll Layout & Seam */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — ROLL LAYOUT &amp; SEAM
            </span>
            <span className="rounded-full bg-amber-100/80 px-2.5 py-0.5 text-[10px] font-semibold text-amber-800">
              WHY ROLL WIDTH MATTERS
            </span>
          </div>

          <svg
            viewBox="0 0 620 260"
            className="block h-auto w-full"
            role="img"
            aria-label="Diagram showing a 12-foot wide carpet roll being cut for a room. A 10-foot wide room fits in one piece; a 15-foot wide room needs two pieces with a seam."
          >
            <defs>
              <marker
                id="roll-dim-arrow"
                markerWidth="6"
                markerHeight="6"
                refX="3"
                refY="3"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L6 3 L0 6" fill="#475569" />
              </marker>
            </defs>

            {/* ——— Example A: Room fits in one piece ——— */}
            <text
              x="155"
              y="22"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#166534"
            >
              ROOM FITS IN ONE PIECE
            </text>
            <text
              x="155"
              y="36"
              textAnchor="middle"
              fontSize="9"
              fontWeight="500"
              fill="#16a34a"
            >
              10 ft wide room + 12 ft roll
            </text>

            {/* Roll (12 ft wide) */}
            <rect
              x="50"
              y="52"
              width="210"
              height="70"
              fill="#e8d4b8"
              stroke="#8b6a42"
              strokeWidth="2"
            />
            <text
              x="155"
              y="80"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#5a3a1f"
            >
              12 ft WIDE ROLL
            </text>
            <text
              x="155"
              y="95"
              textAnchor="middle"
              fontSize="9"
              fontWeight="500"
              fill="#6b4f2c"
            >
              cut one piece → full coverage
            </text>
            {/* Room area within the roll */}
            <rect
              x="50"
              y="52"
              width="175"
              height="70"
              fill="rgba(34,197,94,0.22)"
              stroke="#16a34a"
              strokeWidth="1.5"
              strokeDasharray="4 2"
            />
            <text
              x="137"
              y="120"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill="#166534"
            >
              10 ft ROOM
            </text>
            {/* Waste sliver */}
            <text
              x="238"
              y="120"
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="600"
              fill="#b45309"
            >
              2 ft waste
            </text>

            {/* Green check */}
            <circle cx="155" cy="148" r="12" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.5" />
            <path
              d="M 149 148 L 153 152 L 161 144"
              fill="none"
              stroke="#16a34a"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* ——— Example B: Room needs two pieces ——— */}
            <text
              x="465"
              y="22"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#b91c1c"
            >
              ROOM NEEDS TWO PIECES
            </text>
            <text
              x="465"
              y="36"
              textAnchor="middle"
              fontSize="9"
              fontWeight="500"
              fill="#dc2626"
            >
              15 ft wide room + 12 ft roll
            </text>

            {/* Piece 1 */}
            <rect
              x="350"
              y="52"
              width="120"
              height="70"
              fill="#e8d4b8"
              stroke="#8b6a42"
              strokeWidth="2"
            />
            <text
              x="410"
              y="80"
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fill="#5a3a1f"
            >
              PIECE 1
            </text>
            <text
              x="410"
              y="94"
              textAnchor="middle"
              fontSize="8"
              fontWeight="500"
              fill="#6b4f2c"
            >
              12 ft wide
            </text>

            {/* Seam marker */}
            <line
              x1="470"
              y1="48"
              x2="470"
              y2="126"
              stroke="#dc2626"
              strokeWidth="2"
              strokeDasharray="3 3"
            />
            <text
              x="470"
              y="145"
              textAnchor="middle"
              fontSize="8"
              fontWeight="700"
              fill="#b91c1c"
            >
              SEAM
            </text>

            {/* Piece 2 */}
            <rect
              x="470"
              y="52"
              width="60"
              height="70"
              fill="#e8d4b8"
              stroke="#8b6a42"
              strokeWidth="2"
            />
            <text
              x="500"
              y="80"
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fill="#5a3a1f"
            >
              PIECE 2
            </text>
            <text
              x="500"
              y="94"
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="500"
              fill="#6b4f2c"
            >
              3 ft × room L
            </text>

            {/* Waste on piece 2 */}
            <text
              x="525"
              y="120"
              textAnchor="middle"
              fontSize="7"
              fontWeight="600"
              fill="#b45309"
            >
              (9 ft waste)
            </text>

            {/* Warning icon */}
            <circle cx="465" cy="168" r="12" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.5" />
            <text
              x="465"
              y="173"
              textAnchor="middle"
              fontSize="13"
              fontWeight="700"
              fill="#dc2626"
            >
              !
            </text>

            {/* Footer note */}
            <text
              x="310"
              y="222"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#64748b"
            >
              PILE DIRECTION MUST MATCH ON BOTH PIECES — OTHERWISE THE SEAM WILL SHOW
            </text>
            <text
              x="310"
              y="238"
              textAnchor="middle"
              fontSize="9"
              fontWeight="500"
              fill="#94a3b8"
            >
              Consider a 15 ft roll for rooms 12–15 ft wide to avoid a seam
              entirely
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

          <div className="rounded-xl border border-red-200/80 bg-red-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-red-500" />
            <p className="text-xs font-bold text-red-900">Waste</p>
            <p className="mt-0.5 text-[11px] font-medium text-red-700/80">
              10% – 20%
            </p>
          </div>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/40 p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Carpet Quantity Formula
          </p>
          <p className="mt-2 font-mono text-sm font-bold text-slate-800 sm:text-lg">
            ( <span className="text-blue-700">Length</span> ×{" "}
            <span className="text-teal-700">Width</span> − Deductions ) ÷ 9 × (1
            + <span className="text-red-600">Waste</span>)
          </p>
          <p className="mt-2 font-mono text-xs font-semibold text-slate-700 sm:text-sm">
            Linear ft of roll = ceil(
            <span className="text-teal-700">Room Width</span> ÷{" "}
            <span className="text-amber-700">Roll Width</span>) ×{" "}
            <span className="text-blue-700">Room Length</span> × (1 +{" "}
            <span className="text-red-600">Waste</span>)
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Carpet is sold by the square yard (9 sq ft). Pad is sold separately,
            also by the square yard — leave pad coverage as 0 to skip that
            estimate.
          </p>
        </div>
      </div>
    </Figure>
  );
}