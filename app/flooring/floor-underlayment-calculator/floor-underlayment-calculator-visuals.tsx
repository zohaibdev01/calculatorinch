// app/flooring/floor-underlayment-calculator/floor-underlayment-calculator-visuals.tsx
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

export function FloorUnderlaymentCalculatorVisual() {
  return (
    <Figure caption="Underlayment quantity = (Room Length × Width − Deductions) × (1 + Waste %) ÷ Coverage per Roll or Sheet. Round up to the next whole roll or sheet. Roll underlayment needs 4–6 inch seam overlaps. Use 10% waste for simple rooms, 15% for angled rooms or many cuts. Underlayment types: foam, cork, felt, rubber, plywood, and cement board.">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            UNDERLAYMENT GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Calculating Floor Underlayment
          </h3>
        </div>

        {/* Figure 1 — Floor Plan with Roll Strips */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — UNDERLAYMENT STRIP LAYOUT
            </span>
            <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
              OVERLAP AT SEAMS
            </span>
          </div>

          <svg
            viewBox="0 0 620 340"
            className="block h-auto w-full"
            role="img"
            aria-label="Floor plan showing underlayment rolls laid as vertical strips side by side with 4 to 6 inch overlaps at each seam"
          >
            <defs>
              {/* Underlayment texture */}
              <pattern
                id="ul-foam-texture"
                x="0"
                y="0"
                width="8"
                height="8"
                patternUnits="userSpaceOnUse"
              >
                <rect width="8" height="8" fill="#bfdbfe" />
                <circle cx="2" cy="2" r="0.7" fill="#93c5fd" />
                <circle cx="6" cy="5" r="0.6" fill="#93c5fd" />
                <circle cx="3" cy="6" r="0.5" fill="#60a5fa" />
              </pattern>
              <pattern
                id="ul-overlap-texture"
                x="0"
                y="0"
                width="6"
                height="6"
                patternUnits="userSpaceOnUse"
              >
                <rect width="6" height="6" fill="#fde68a" />
                <line
                  x1="0"
                  y1="0"
                  x2="6"
                  y2="6"
                  stroke="#f59e0b"
                  strokeWidth="0.6"
                />
                <line
                  x1="6"
                  y1="0"
                  x2="0"
                  y2="6"
                  stroke="#f59e0b"
                  strokeWidth="0.6"
                />
              </pattern>

              <marker
                id="ul-len-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#2563eb" />
              </marker>
              <marker
                id="ul-wid-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#0d9488" />
              </marker>
            </defs>

            {/* Room base outline */}
            <rect
              x="120"
              y="40"
              width="380"
              height="220"
              fill="#f8fafc"
              stroke="#475569"
              strokeWidth="2"
            />

            {/* Strips of underlayment laid vertically */}
            {[
              { x: 122, w: 78, label: "1" },
              { x: 196, w: 78, label: "2" },
              { x: 270, w: 78, label: "3" },
              { x: 344, w: 78, label: "4" },
              { x: 418, w: 80, label: "5" },
            ].map((s) => (
              <g key={s.label}>
                <rect
                  x={s.x}
                  y="42"
                  width={s.w}
                  height="216"
                  fill="url(#ul-foam-texture)"
                  stroke="#3b82f6"
                  strokeWidth="1.2"
                />
                <text
                  x={s.x + s.w / 2}
                  y="80"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#1e3a8a"
                >
                  STRIP {s.label}
                </text>
              </g>
            ))}

            {/* Overlap zones at seams (4-6 inches) */}
            {[
              { x: 194, w: 6 },
              { x: 268, w: 6 },
              { x: 342, w: 6 },
              { x: 416, w: 6 },
            ].map((o, i) => (
              <g key={i}>
                <rect
                  x={o.x}
                  y="42"
                  width={o.w}
                  height="216"
                  fill="url(#ul-overlap-texture)"
                  stroke="#d97706"
                  strokeWidth="1"
                />
              </g>
            ))}

            {/* Overlap label with arrow */}
            <line
              x1="200"
              y1="280"
              x2="220"
              y2="262"
              stroke="#d97706"
              strokeWidth="1.5"
            />
            <circle cx="220" cy="262" r="2" fill="#d97706" />
            <text
              x="204"
              y="298"
              textAnchor="start"
              fontSize="9"
              fontWeight="700"
              fill="#92400e"
            >
              OVERLAP 4–6 in
            </text>

            {/* Length dimension */}
            <g stroke="#2563eb" strokeWidth="1.2" opacity="0.65">
              <line x1="122" y1="260" x2="122" y2="315" />
              <line x1="498" y1="260" x2="498" y2="315" />
            </g>
            <line
              x1="128"
              y1="310"
              x2="492"
              y2="310"
              stroke="#2563eb"
              strokeWidth="2"
              markerStart="url(#ul-len-arrow)"
              markerEnd="url(#ul-len-arrow)"
            />
            <rect
              x="262"
              y="296"
              width="96"
              height="26"
              rx="6"
              fill="#eff6ff"
              stroke="#bfdbfe"
              strokeWidth="1.5"
            />
            <text
              x="310"
              y="313"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#1d4ed8"
            >
              LENGTH
            </text>

            {/* Width dimension */}
            <g stroke="#0d9488" strokeWidth="1.2" opacity="0.65">
              <line x1="120" y1="42" x2="70" y2="42" />
              <line x1="120" y1="258" x2="70" y2="258" />
            </g>
            <line
              x1="100"
              y1="48"
              x2="100"
              y2="252"
              stroke="#0d9488"
              strokeWidth="2"
              markerStart="url(#ul-wid-arrow)"
              markerEnd="url(#ul-wid-arrow)"
            />
            <rect
              x="14"
              y="137"
              width="72"
              height="26"
              rx="6"
              fill="#f0fdfa"
              stroke="#99f6e4"
              strokeWidth="1.5"
            />
            <text
              x="50"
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
              x="310"
              y="30"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.8"
              fill="#64748b"
            >
              LAY STRIPS SIDE BY SIDE — SAME DIRECTION, OVERLAP AT SEAMS
            </text>
          </svg>
        </div>

        {/* Figure 2 — Floor Assembly Cross Section */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — WHERE UNDERLAYMENT GOES
            </span>
            <span className="rounded-full bg-emerald-100/80 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
              FLOOR ASSEMBLY
            </span>
          </div>

          <svg
            viewBox="0 0 620 240"
            className="block h-auto w-full"
            role="img"
            aria-label="Cross-section of a floor assembly showing three layers from bottom to top: subfloor, underlayment, and finished flooring"
          >
            {/* LEFT: WOOD SUBFLOOR EXAMPLE */}
            <text
              x="155"
              y="24"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#1e293b"
            >
              OVER WOOD SUBFLOOR
            </text>

            {/* Finished floor (top) */}
            <rect
              x="40"
              y="42"
              width="230"
              height="34"
              fill="#c69c6d"
              stroke="#8b6a42"
              strokeWidth="1.5"
            />
            <line
              x1="40"
              y1="52"
              x2="270"
              y2="52"
              stroke="#a67c52"
              strokeWidth="0.6"
              opacity="0.7"
            />
            <line
              x1="40"
              y1="62"
              x2="270"
              y2="62"
              stroke="#a67c52"
              strokeWidth="0.6"
              opacity="0.7"
            />
            <line
              x1="40"
              y1="72"
              x2="270"
              y2="72"
              stroke="#a67c52"
              strokeWidth="0.6"
              opacity="0.7"
            />
            <text
              x="155"
              y="65"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#3f2612"
            >
              FINISHED FLOORING
            </text>
            <text
              x="155"
              y="90"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="500"
              fill="#64748b"
            >
              laminate · LVP · floating hardwood
            </text>

            {/* Underlayment (highlighted middle) */}
            <rect
              x="40"
              y="98"
              width="230"
              height="30"
              fill="#bfdbfe"
              stroke="#2563eb"
              strokeWidth="2"
              strokeDasharray="4 2"
            />
            <text
              x="155"
              y="116"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#1e3a8a"
            >
              UNDERLAYMENT (2–6 mm)
            </text>
            <text
              x="155"
              y="140"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="500"
              fill="#64748b"
            >
              foam · cork · felt · rubber
            </text>

            {/* Wood subfloor */}
            <rect
              x="40"
              y="150"
              width="230"
              height="42"
              fill="#a67c52"
              stroke="#5a3a1f"
              strokeWidth="1.5"
            />
            <line
              x1="40"
              y1="162"
              x2="270"
              y2="162"
              stroke="#5a3a1f"
              strokeWidth="0.5"
              opacity="0.5"
            />
            <line
              x1="40"
              y1="176"
              x2="270"
              y2="176"
              stroke="#5a3a1f"
              strokeWidth="0.5"
              opacity="0.5"
            />
            <text
              x="155"
              y="176"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#fef3c7"
            >
              WOOD SUBFLOOR (plywood/OSB)
            </text>

            {/* RIGHT: CONCRETE SUBFLOOR EXAMPLE */}
            <text
              x="465"
              y="24"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#1e293b"
            >
              OVER CONCRETE SLAB
            </text>

            {/* Finished floor (top) */}
            <rect
              x="350"
              y="42"
              width="230"
              height="34"
              fill="#8fa5b8"
              stroke="#475569"
              strokeWidth="1.5"
            />
            <line
              x1="350"
              y1="52"
              x2="580"
              y2="52"
              stroke="#64748b"
              strokeWidth="0.6"
              opacity="0.6"
            />
            <line
              x1="350"
              y1="62"
              x2="580"
              y2="62"
              stroke="#64748b"
              strokeWidth="0.6"
              opacity="0.6"
            />
            <line
              x1="350"
              y1="72"
              x2="580"
              y2="72"
              stroke="#64748b"
              strokeWidth="0.6"
              opacity="0.6"
            />
            <text
              x="465"
              y="65"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#f1f5f9"
            >
              FINISHED FLOORING
            </text>
            <text
              x="465"
              y="90"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="500"
              fill="#64748b"
            >
              waterproof LVP · engineered hardwood
            </text>

            {/* Underlayment with vapor barrier */}
            <rect
              x="350"
              y="98"
              width="230"
              height="30"
              fill="#bfdbfe"
              stroke="#2563eb"
              strokeWidth="2"
              strokeDasharray="4 2"
            />
            <text
              x="465"
              y="116"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#1e3a8a"
            >
              UNDERLAYMENT + VAPOR BARRIER
            </text>
            <text
              x="465"
              y="140"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="500"
              fill="#64748b"
            >
              foam with attached moisture barrier
            </text>

            {/* Concrete slab */}
            <rect
              x="350"
              y="150"
              width="230"
              height="42"
              fill="#cbd5e1"
              stroke="#475569"
              strokeWidth="1.5"
            />
            {/* Concrete texture dots */}
            {Array.from({ length: 20 }).map((_, i) => (
              <circle
                key={i}
                cx={365 + (i * 23) % 220}
                cy={165 + Math.floor(i / 10) * 18}
                r="1.2"
                fill="#94a3b8"
                opacity="0.6"
              />
            ))}
            <text
              x="465"
              y="176"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#1e293b"
            >
              CONCRETE SLAB
            </text>

            {/* Footer note */}
            <text
              x="310"
              y="218"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.8"
              fill="#64748b"
            >
              FLOATING FLOORS OVER CONCRETE NEED A VAPOR BARRIER — CHOOSE AN
              UNDERLAYMENT WITH ATTACHED PLASTIC FILM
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
            <p className="text-xs font-bold text-amber-900">Overlap</p>
            <p className="mt-0.5 text-[11px] font-medium text-amber-700/80">
              4–6 in seams
            </p>
          </div>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/40 p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Underlayment Quantity Formula
          </p>
          <p className="mt-2 font-mono text-sm font-bold text-slate-800 sm:text-lg">
            ( <span className="text-blue-700">Length</span> ×{" "}
            <span className="text-teal-700">Width</span> − Deductions ) × (1 +{" "}
            <span className="text-red-600">Waste</span>) ÷ Coverage
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Coverage = sq ft or sq m per roll/sheet. Roll underlayment typically
            needs 4–6 inch seam overlaps, so add extra waste for rooms wider
            than the roll.
          </p>
        </div>
      </div>
    </Figure>
  );
}