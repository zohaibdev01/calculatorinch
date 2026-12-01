// app/flooring/vinyl-flooring-calculator/vinyl-flooring-calculator-visuals.tsx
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

function generateVinylPlankRects(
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
              fill={isCut ? "#fecaca" : "#8fa5b8"}
              stroke={isCut ? "#ef4444" : "#475569"}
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
                  stroke="#64748b"
                  strokeWidth="0.5"
                  opacity="0.5"
                />
                <line
                  x1={start + 6}
                  y1={y + rowHeight * 0.55}
                  x2={end - 6}
                  y2={y + rowHeight * 0.55}
                  stroke="#64748b"
                  strokeWidth="0.5"
                  opacity="0.4"
                />
                <line
                  x1={start + 4}
                  y1={y + rowHeight * 0.8}
                  x2={end - 4}
                  y2={y + rowHeight * 0.8}
                  stroke="#64748b"
                  strokeWidth="0.4"
                  opacity="0.3"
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

export function VinylFlooringCalculatorVisual() {
  return (
    <Figure caption="Vinyl flooring quantity = (Room Length × Width − Deductions) × (1 + Waste %) ÷ Box Coverage. Always round up to the next whole box. Standard waste is 10% for a straight lay, 15% for diagonal or irregular rooms, and 20% for herringbone. Order all boxes from the same batch and keep one spare box for future repairs.">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            VINYL FLOORING GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Calculating Vinyl Flooring
          </h3>
        </div>

        {/* Figure 1 — Vinyl Floor Plan */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — LVP / LVT FLOOR PLAN
            </span>
            <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
              ROOM AREA
            </span>
          </div>

          <svg
            viewBox="0 0 620 380"
            className="block h-auto w-full"
            role="img"
            aria-label="Top-down floor plan of a rectangular room laid with staggered luxury vinyl planks, showing length and width dimensions and a deducted area for a kitchen island"
          >
            <defs>
              <marker
                id="vinyl-length-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#2563eb" />
              </marker>
              <marker
                id="vinyl-width-arrow"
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
              fill="#e8eef4"
              stroke="#475569"
              strokeWidth="2"
            />

            {/* Staggered vinyl planks */}
            {generateVinylPlankRects(170, 490, 50, 25, 100, 8)}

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
              markerStart="url(#vinyl-length-arrow)"
              markerEnd="url(#vinyl-length-arrow)"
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
              markerStart="url(#vinyl-width-arrow)"
              markerEnd="url(#vinyl-width-arrow)"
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

        {/* Figure 2 — Vinyl Plank Construction */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — LVP PLANK LAYERS
            </span>
            <span className="rounded-full bg-emerald-100/80 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
              WHY IT&apos;S WATERPROOF
            </span>
          </div>

          <svg
            viewBox="0 0 620 220"
            className="block h-auto w-full"
            role="img"
            aria-label="Cross-section of a luxury vinyl plank showing four layers: UV coating, wear layer, printed design layer, vinyl core, and backing"
          >
            {/* Plank cross-section — stacked layers */}
            <g>
              {/* UV / wear top layer */}
              <rect
                x="60"
                y="40"
                width="440"
                height="18"
                fill="#e2e8f0"
                stroke="#475569"
                strokeWidth="1.5"
              />
              <text
                x="76"
                y="53"
                fontSize="10"
                fontWeight="700"
                fill="#334155"
              >
                UV COATING + WEAR LAYER
              </text>
              <text
                x="470"
                y="53"
                textAnchor="end"
                fontSize="9"
                fontWeight="600"
                fill="#64748b"
              >
                0.3 – 0.5 mm
              </text>

              {/* Design / print layer */}
              <rect
                x="60"
                y="58"
                width="440"
                height="30"
                fill="#8fa5b8"
                stroke="#475569"
                strokeWidth="1.5"
              />
              {/* Faux wood grain lines */}
              <line
                x1="70"
                y1="66"
                x2="490"
                y2="66"
                stroke="#64748b"
                strokeWidth="0.8"
                opacity="0.6"
              />
              <line
                x1="70"
                y1="74"
                x2="490"
                y2="74"
                stroke="#64748b"
                strokeWidth="0.8"
                opacity="0.5"
              />
              <line
                x1="70"
                y1="82"
                x2="490"
                y2="82"
                stroke="#64748b"
                strokeWidth="0.8"
                opacity="0.4"
              />
              <text
                x="76"
                y="78"
                fontSize="10"
                fontWeight="700"
                fill="#1e293b"
              >
                PRINTED DESIGN LAYER
              </text>

              {/* Core layer */}
              <rect
                x="60"
                y="88"
                width="440"
                height="46"
                fill="#cbd5e1"
                stroke="#475569"
                strokeWidth="1.5"
              />
              <text
                x="76"
                y="108"
                fontSize="10"
                fontWeight="700"
                fill="#1e293b"
              >
                RIGID VINYL / SPC / WPC CORE
              </text>
              <text
                x="76"
                y="122"
                fontSize="9"
                fontWeight="500"
                fill="#475569"
              >
                Stone-plastic or wood-plastic composite — waterproof core
              </text>
              <text
                x="470"
                y="108"
                textAnchor="end"
                fontSize="9"
                fontWeight="600"
                fill="#64748b"
              >
                3 – 8 mm
              </text>

              {/* Backing */}
              <rect
                x="60"
                y="134"
                width="440"
                height="22"
                fill="#94a3b8"
                stroke="#475569"
                strokeWidth="1.5"
              />
              <text
                x="76"
                y="148"
                fontSize="10"
                fontWeight="700"
                fill="#0f172a"
              >
                BACKING / ATTACHED UNDERLAYMENT
              </text>
              <text
                x="470"
                y="148"
                textAnchor="end"
                fontSize="9"
                fontWeight="600"
                fill="#475569"
              >
                1 – 2 mm
              </text>
            </g>

            {/* Side dimension arrow for total thickness */}
            <g stroke="#0d9488" strokeWidth="1.5">
              <line x1="520" y1="40" x2="550" y2="40" />
              <line x1="520" y1="156" x2="550" y2="156" />
              <line
                x1="540"
                y1="46"
                x2="540"
                y2="150"
                strokeWidth="2"
                markerStart="url(#vinyl-width-arrow)"
                markerEnd="url(#vinyl-width-arrow)"
              />
            </g>
            <text
              x="590"
              y="105"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#0f766e"
              transform="rotate(90, 590, 105)"
            >
              TOTAL THICKNESS
            </text>

            {/* Footer note */}
            <text
              x="310"
              y="205"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.8"
              fill="#64748b"
            >
              CLICK-LOCK PLANK SHOWN — GLUE-DOWN LVT HAS A SIMILAR LAYER
              STRUCTURE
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
            Vinyl Flooring Formula
          </p>
          <p className="mt-2 font-mono text-sm font-bold text-slate-800 sm:text-lg">
            ( <span className="text-blue-700">Length</span> ×{" "}
            <span className="text-teal-700">Width</span> − Deductions ) × (1 +{" "}
            <span className="text-red-600">Waste</span>) ÷ Box Coverage
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Divide the total area with waste by the sq ft per box and round up.
            For sheet vinyl sold by the linear foot, use roll width × room
            length instead.
          </p>
        </div>
      </div>
    </Figure>
  );
}