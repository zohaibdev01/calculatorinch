// app/flooring/laminate-flooring-calculator/laminate-flooring-calculator-visuals.tsx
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

function generateLaminatePlankRects(
  roomStart: number,
  roomEnd: number,
  roomY: number,
  rowHeight: number,
  plankLength: number,
  numRows: number,
) {
  const rects: ReactNode[] = [];
  for (let row = 0; row < numRows; row++) {
    const y = roomY + row * rowHeight;
    const offset = row % 2 === 0 ? 0 : plankLength / 2;
    let x = roomStart - offset;
    let col = 0;
    while (x < roomEnd) {
      const start = Math.max(x, roomStart);
      const end = Math.min(x + plankLength, roomEnd);
      if (end > start) {
        const isCut = x < roomStart || x + plankLength > roomEnd;
        rects.push(
          <g key={`${row}-${col}`}>
            <rect
              x={start + 0.4}
              y={y + 0.4}
              width={end - start - 0.8}
              height={rowHeight - 0.8}
              fill={isCut ? "#fecaca" : "#d4a574"}
              stroke={isCut ? "#ef4444" : "#a67c52"}
              strokeWidth={isCut ? 1.5 : 1}
              strokeDasharray={isCut ? "3 2" : undefined}
            />
            {!isCut && (
              <>
                <line
                  x1={start + 2}
                  y1={y + rowHeight / 2}
                  x2={end - 2}
                  y2={y + rowHeight / 2}
                  stroke="#b08a5e"
                  strokeWidth="0.6"
                  opacity="0.7"
                />
                <line
                  x1={start + 8}
                  y1={y + rowHeight / 3}
                  x2={end - 8}
                  y2={y + rowHeight / 3}
                  stroke="#b08a5e"
                  strokeWidth="0.4"
                  opacity="0.5"
                />
              </>
            )}
          </g>,
        );
      }
      x += plankLength;
      col++;
    }
  }
  return rects;
}

export function LaminateFlooringCalculatorVisual() {
  return (
    <Figure caption="Laminate flooring quantity = (Room Length × Width − Deductions) × (1 + Waste %) ÷ Box Coverage. Round up to the next whole box. Use 10% waste for a straight lay, 15% for diagonal or angled rooms, and 20% for herringbone. Always order from the same dye lot and keep one spare box for future repairs.">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            LAMINATE FLOORING GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Calculating Laminate Flooring
          </h3>
        </div>

        {/* Figure 1 — Laminate Floor Plan */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — LAMINATE FLOOR PLAN
            </span>
            <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
              ROOM AREA
            </span>
          </div>

          <svg
            viewBox="0 0 620 380"
            className="block h-auto w-full"
            role="img"
            aria-label="Top-down floor plan of a rectangular room laid with staggered laminate planks, showing length and width dimensions and a deducted area for an island or cabinet"
          >
            <defs>
              <marker
                id="lam-length-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#2563eb" />
              </marker>
              <marker
                id="lam-width-arrow"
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
              fill="#f5ecd7"
              stroke="#475569"
              strokeWidth="2"
            />

            {/* Staggered laminate planks */}
            {generateLaminatePlankRects(170, 490, 50, 25, 100, 8)}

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
              markerStart="url(#lam-length-arrow)"
              markerEnd="url(#lam-length-arrow)"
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
              markerStart="url(#lam-width-arrow)"
              markerEnd="url(#lam-width-arrow)"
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

        {/* Figure 2 — Box Contents & Underlayment */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — BOX CONTENTS &amp; UNDERLAYMENT
            </span>
            <span className="rounded-full bg-emerald-100/80 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
              WHAT YOU BUY
            </span>
          </div>

          <svg
            viewBox="0 0 620 220"
            className="block h-auto w-full"
            role="img"
            aria-label="Diagram of a laminate flooring box containing planks, alongside a separate underlayment roll"
          >
            {/* Box — 3D style */}
            <g>
              {/* Top face */}
              <polygon
                points="40,60 250,60 280,35 70,35"
                fill="#d4a574"
                stroke="#a67c52"
                strokeWidth="2"
              />
              {/* Front face */}
              <rect
                x="40"
                y="60"
                width="210"
                height="110"
                fill="#c49566"
                stroke="#a67c52"
                strokeWidth="2"
              />
              {/* Right face */}
              <polygon
                points="250,60 280,35 280,145 250,170"
                fill="#b08a5e"
                stroke="#a67c52"
                strokeWidth="2"
              />
              {/* Box label */}
              <rect
                x="75"
                y="90"
                width="140"
                height="50"
                rx="4"
                fill="#fef3c7"
                stroke="#a67c52"
                strokeWidth="1.5"
              />
              <text
                x="145"
                y="110"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#78350f"
              >
                LAMINATE BOX
              </text>
              <text
                x="145"
                y="126"
                textAnchor="middle"
                fontSize="9"
                fontWeight="600"
                fill="#92400e"
              >
                15 – 30 sq ft per box
              </text>
            </g>

            {/* Planks peeking out of box */}
            <rect
              x="58"
              y="48"
              width="160"
              height="8"
              rx="1"
              fill="#d4a574"
              stroke="#a67c52"
              strokeWidth="1"
            />
            <rect
              x="58"
              y="42"
              width="160"
              height="8"
              rx="1"
              fill="#e0b686"
              stroke="#a67c52"
              strokeWidth="1"
            />

            {/* Underlayment roll */}
            <g>
              <rect
                x="360"
                y="55"
                width="220"
                height="120"
                rx="60"
                fill="#e2e8f0"
                stroke="#475569"
                strokeWidth="2"
              />
              {/* Roll inner coil lines */}
              <ellipse
                cx="580"
                cy="115"
                rx="18"
                ry="60"
                fill="#f1f5f9"
                stroke="#475569"
                strokeWidth="1.5"
              />
              <ellipse
                cx="580"
                cy="115"
                rx="8"
                ry="30"
                fill="#cbd5e1"
                stroke="#475569"
                strokeWidth="1"
              />
              {/* Label */}
              <text
                x="450"
                y="108"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#1e293b"
              >
                UNDERLAYMENT
              </text>
              <text
                x="450"
                y="124"
                textAnchor="middle"
                fontSize="9"
                fontWeight="600"
                fill="#475569"
              >
                ROLL — 100/200 sq ft
              </text>
            </g>

            {/* Plus sign between box and roll */}
            <text
              x="325"
              y="125"
              textAnchor="middle"
              fontSize="26"
              fontWeight="700"
              fill="#64748b"
            >
              +
            </text>

            <text
              x="310"
              y="205"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.8"
              fill="#64748b"
            >
              BOXES + UNDERLAYMENT ROLLS = TOTAL MATERIAL ORDER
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
            Laminate Flooring Formula
          </p>
          <p className="mt-2 font-mono text-sm font-bold text-slate-800 sm:text-lg">
            ( <span className="text-blue-700">Length</span> ×{" "}
            <span className="text-teal-700">Width</span> − Deductions ) × (1 +{" "}
            <span className="text-red-600">Waste</span>) ÷ Box Coverage
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Divide the total area with waste by the sq ft per box and round up.
            Underlayment is calculated separately from the room area.
          </p>
        </div>
      </div>
    </Figure>
  );
}