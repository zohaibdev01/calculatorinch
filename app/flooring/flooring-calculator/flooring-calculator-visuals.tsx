// app/flooring/flooring-calculator/flooring-calculator-visuals.tsx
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

function generatePlankRects(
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
          <rect
            key={`${row}-${col}`}
            x={start + 0.4}
            y={y + 0.4}
            width={end - start - 0.8}
            height={rowHeight - 0.8}
            fill={isCut ? "#fecaca" : "#deb887"}
            stroke={isCut ? "#ef4444" : "#a67c52"}
            strokeWidth={isCut ? 1.5 : 1}
            strokeDasharray={isCut ? "3 2" : undefined}
          />,
        );
      }
      x += plankLength;
      col++;
    }
  }
  return rects;
}

export function FlooringCalculatorVisual() {
  return (
    <Figure caption="Flooring quantity = (Room Length × Width − Deductions) × (1 + Waste %) ÷ Box Coverage. Always round up to the next whole box or plank. Standard waste is 10% for straight lay, 15% for diagonal or multiple corners, and 20% for herringbone patterns.">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            FLOORING GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Calculating Flooring Quantity
          </h3>
        </div>

        {/* Figure 1 — Floor Plan */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — FLOOR PLAN
            </span>
            <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
              AREA
            </span>
          </div>

          <svg
            viewBox="0 0 620 380"
            className="block h-auto w-full"
            role="img"
            aria-label="Top-down floor plan of a rectangular room showing length and width dimensions, with a deducted area highlighted in red"
          >
            <defs>
              <pattern
                id="floor-plank-pattern"
                x="170"
                y="50"
                width="120"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <rect width="120" height="40" fill="#e8c9a0" />
                <line
                  x1="0"
                  y1="0"
                  x2="120"
                  y2="0"
                  stroke="#a67c52"
                  strokeWidth="1"
                />
                <line
                  x1="0"
                  y1="20"
                  x2="120"
                  y2="20"
                  stroke="#a67c52"
                  strokeWidth="1"
                />
                <line
                  x1="60"
                  y1="0"
                  x2="60"
                  y2="20"
                  stroke="#a67c52"
                  strokeWidth="0.8"
                />
                <line
                  x1="30"
                  y1="20"
                  x2="30"
                  y2="40"
                  stroke="#a67c52"
                  strokeWidth="0.8"
                />
                <line
                  x1="90"
                  y1="20"
                  x2="90"
                  y2="40"
                  stroke="#a67c52"
                  strokeWidth="0.8"
                />
              </pattern>

              <marker
                id="floor-length-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#2563eb" />
              </marker>
              <marker
                id="floor-width-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#0d9488" />
              </marker>
            </defs>

            {/* Room floor with plank pattern */}
            <rect
              x="170"
              y="50"
              width="320"
              height="200"
              fill="url(#floor-plank-pattern)"
              stroke="#475569"
              strokeWidth="2"
            />

            {/* Color-coded edge highlights linking to dimensions */}
            <line
              x1="170"
              y1="52"
              x2="170"
              y2="248"
              stroke="#0d9488"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <line
              x1="172"
              y1="248"
              x2="488"
              y2="248"
              stroke="#2563eb"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Deduction (island / closet) */}
            <rect
              x="410"
              y="62"
              width="70"
              height="52"
              rx="3"
              fill="#fef2f2"
              stroke="#ef4444"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <text
              x="445"
              y="82"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill="#b91c1c"
            >
              DEDUCT
            </text>
            <text
              x="445"
              y="94"
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="600"
              fill="#ef4444"
            >
              Island
            </text>
            <text
              x="445"
              y="105"
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="600"
              fill="#ef4444"
            >
              or closet
            </text>

            {/* Center label */}
            <text
              x="290"
              y="150"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#475569"
            >
              FLOOR AREA
            </text>
            <text
              x="290"
              y="165"
              textAnchor="middle"
              fontSize="9"
              fontWeight="500"
              fill="#64748b"
            >
              Length × Width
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
              markerStart="url(#floor-length-arrow)"
              markerEnd="url(#floor-length-arrow)"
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
              markerStart="url(#floor-width-arrow)"
              markerEnd="url(#floor-width-arrow)"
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

        {/* Figure 2 — Plank Layout & Waste */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — PLANK LAYOUT &amp; CUT WASTE
            </span>
            <span className="rounded-full bg-red-100/80 px-2.5 py-0.5 text-[10px] font-semibold text-red-700">
              WHY YOU NEED EXTRA
            </span>
          </div>

          <svg
            viewBox="0 0 620 220"
            className="block h-auto w-full"
            role="img"
            aria-label="Diagram of staggered plank flooring showing full planks and cut planks at the room edges, generating waste"
          >
            {/* Room strip background */}
            <rect
              x="40"
              y="30"
              width="420"
              height="150"
              fill="#f8fafc"
              stroke="#475569"
              strokeWidth="2"
            />

            {/* Plank rows */}
            {generatePlankRects(40, 460, 30, 30, 100, 5)}

            {/* Callout labels inside the SVG */}
            <text
              x="250"
              y="18"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.8"
              fill="#475569"
            >
              STAGGERED PLANK LAYOUT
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
              ORDER 10%–15% EXTRA TO COVER EDGE CUTS, CORNERS &amp; FUTURE
              REPAIRS
            </text>
          </svg>

          {/* Inline legend for the plank diagram */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-xs">
            <div className="flex items-center gap-1.5">
              <div className="h-3 w-6 rounded-sm border border-amber-700 bg-amber-200" />
              <span className="font-medium text-slate-600">Full plank</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="h-3 w-6 rounded-sm border border-dashed border-red-500 bg-red-100" />
              <span className="font-medium text-slate-600">
                Cut piece (waste)
              </span>
            </div>
          </div>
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
            Flooring Quantity Formula
          </p>
          <p className="mt-2 font-mono text-sm font-bold text-slate-800 sm:text-lg">
            ( <span className="text-blue-700">Length</span> ×{" "}
            <span className="text-teal-700">Width</span> − Deductions ) × (1 +{" "}
            <span className="text-red-600">Waste</span>) ÷ Box Coverage
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Divide the total area with waste by the box coverage (or plank
            area) and round up to the next whole box.
          </p>
        </div>
      </div>
    </Figure>
  );
}