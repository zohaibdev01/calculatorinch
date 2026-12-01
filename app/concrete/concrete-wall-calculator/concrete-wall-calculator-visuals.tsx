// app/concrete/concrete-wall-calculator/concrete-wall-calculator-visuals.tsx
import type { ReactNode } from "react";

type FigureProps = { caption: string; children: ReactNode };
type VisualProps = { faces?: 1 | 2 };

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

export function ConcreteWallCalculatorVisual({ faces = 2 }: VisualProps) {
  const faceBadgeLabel =
    faces === 1
      ? "⟵ SINGLE-FACE FORMWORK (RETAINING) ⟶"
      : "⟵ FORMWORK ON BOTH FACES ⟶";

  return (
    <Figure caption="Wall volume = Length × Height × Thickness (all in the same unit). Multiply by the wall count, add waste, then ÷ 27 for cubic yards. Formwork area is 2 × Length × Height for free‑standing walls (both faces) or 1 × Length × Height for retaining walls formed on one side. Walls taller than 4 ft (1.2 m) should be poured in lifts — each lift must be consolidated before the next is placed.">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            CONCRETE GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Concrete Wall Measurement &amp; Formwork
          </h3>
        </div>

        {/* 01 — Wall 3D */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — WALL DIMENSIONS
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              LENGTH × HEIGHT × THICKNESS
            </span>
          </div>

          <svg
            viewBox="0 0 620 420"
            className="block h-auto w-full"
            role="img"
            aria-label="Vertical concrete wall showing length, height, and thickness, with wall formwork"
          >
            <defs>
              <marker
                id="cw-length-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#2563eb" />
              </marker>
              <marker
                id="cw-height-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#0d9488" />
              </marker>
              <marker
                id="cw-thick-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#7c3aed" />
              </marker>
            </defs>

            {/* Ground line */}
            <line
              x1="60"
              y1="300"
              x2="580"
              y2="300"
              stroke="#78350f"
              strokeWidth="2"
              opacity="0.4"
            />
            <text
              x="580"
              y="318"
              textAnchor="end"
              fontSize="9"
              fontWeight="600"
              fill="#78350f"
              opacity="0.6"
            >
              GROUND / FOOTING
            </text>

            {/* Wall front face */}
            <rect
              x="160"
              y="80"
              width="300"
              height="220"
              fill="#e2e8f0"
              stroke="#475569"
              strokeWidth="2"
            />

            {/* Wall right side face (shows thickness) */}
            <path
              d="M460 80 L510 60 L510 280 L460 300 Z"
              fill="#cbd5e1"
              stroke="#475569"
              strokeWidth="2"
              strokeLinejoin="round"
            />

            {/* Wall top face */}
            <path
              d="M160 80 L460 80 L510 60 L210 60 Z"
              fill="#f1f5f9"
              stroke="#475569"
              strokeWidth="2"
              strokeLinejoin="round"
            />

            {/* Form panel hatch — left side */}
            <line
              x1="160"
              y1="80"
              x2="160"
              y2="300"
              stroke="#0369a1"
              strokeWidth="3"
              opacity="0.55"
            />
            <line
              x1="160"
              y1="80"
              x2="160"
              y2="300"
              stroke="#0369a1"
              strokeWidth="1"
              opacity="0.9"
              strokeDasharray="6 3"
            />

            {/* Form panel hatch — right side (only if double-face) */}
            {faces === 2 && (
              <>
                <line
                  x1="460"
                  y1="80"
                  x2="460"
                  y2="300"
                  stroke="#0369a1"
                  strokeWidth="3"
                  opacity="0.55"
                />
                <line
                  x1="460"
                  y1="80"
                  x2="460"
                  y2="300"
                  stroke="#0369a1"
                  strokeWidth="1"
                  opacity="0.9"
                  strokeDasharray="6 3"
                />
              </>
            )}

            {/* Center label */}
            <rect
              x="240"
              y="175"
              width="140"
              height="30"
              rx="8"
              fill="#ffffff"
              fillOpacity="0.94"
              stroke="#475569"
            />
            <text
              x="310"
              y="188"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.6"
              fill="#334155"
            >
              CONCRETE
            </text>
            <text
              x="310"
              y="199"
              textAnchor="middle"
              fontSize="8"
              fontWeight="600"
              letterSpacing="1"
              fill="#64748b"
            >
              WALL VOLUME
            </text>

            {/* LENGTH dimension */}
            <g stroke="#2563eb" strokeWidth="1.2" opacity="0.7">
              <line x1="160" y1="300" x2="160" y2="335" />
              <line x1="460" y1="300" x2="460" y2="335" />
            </g>
            <line
              x1="165"
              y1="332"
              x2="455"
              y2="332"
              stroke="#2563eb"
              strokeWidth="2"
              markerStart="url(#cw-length-arrow)"
              markerEnd="url(#cw-length-arrow)"
            />
            <rect
              x="260"
              y="340"
              width="100"
              height="24"
              rx="6"
              fill="#eff6ff"
            />
            <text
              x="310"
              y="356"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#1d4ed8"
            >
              LENGTH
            </text>

            {/* HEIGHT dimension */}
            <g stroke="#0d9488" strokeWidth="1.2" opacity="0.7">
              <line x1="160" y1="80" x2="120" y2="80" />
              <line x1="160" y1="300" x2="120" y2="300" />
            </g>
            <line
              x1="126"
              y1="80"
              x2="126"
              y2="300"
              stroke="#0d9488"
              strokeWidth="2"
              markerStart="url(#cw-height-arrow)"
              markerEnd="url(#cw-height-arrow)"
            />
            <rect x="30" y="178" width="86" height="24" rx="6" fill="#f0fdfa" />
            <text
              x="73"
              y="194"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.3"
              fill="#0f766e"
            >
              HEIGHT
            </text>

            {/* THICKNESS dimension */}
            <line
              x1="470"
              y1="290"
              x2="520"
              y2="270"
              stroke="#7c3aed"
              strokeWidth="2"
              markerStart="url(#cw-thick-arrow)"
              markerEnd="url(#cw-thick-arrow)"
            />
            <rect
              x="500"
              y="298"
              width="96"
              height="24"
              rx="6"
              fill="#faf5ff"
            />
            <text
              x="548"
              y="314"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.3"
              fill="#6d28d9"
            >
              THICKNESS
            </text>

            {/* Formwork indicator */}
            <rect
              x="30"
              y="30"
              width="240"
              height="26"
              rx="6"
              fill="#dbeafe"
              stroke="#93c5fd"
              strokeWidth="1"
            />
            <text
              x="150"
              y="47"
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              letterSpacing="0.8"
              fill="#1e40af"
            >
              {faceBadgeLabel}
            </text>

            <text
              x="310"
              y="396"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              letterSpacing="1.3"
              fill="#94a3b8"
            >
              FRONT VIEW — NOT TO SCALE
            </text>
          </svg>
        </div>

        {/* 02 — Lift pouring */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — POUR IN LIFTS (TALL WALLS)
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              MAX 4 FT / 1.2 M PER LIFT
            </span>
          </div>

          <svg
            viewBox="0 0 620 280"
            className="block h-auto w-full"
            role="img"
            aria-label="A tall concrete wall split into multiple vertical lifts, each no taller than 4 feet"
          >
            {/* Wall outline */}
            <rect
              x="100"
              y="30"
              width="200"
              height="200"
              fill="#f8fafc"
              stroke="#475569"
              strokeWidth="2"
            />

            {/* Lift 1 */}
            <rect
              x="100"
              y="30"
              width="200"
              height="50"
              fill="#7dd3fc"
              stroke="#0369a1"
              strokeWidth="1"
            />
            <text
              x="200"
              y="60"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#0c4a6e"
            >
              LIFT 1 · 4 FT
            </text>

            {/* Lift 2 */}
            <rect
              x="100"
              y="80"
              width="200"
              height="50"
              fill="#38bdf8"
              stroke="#0369a1"
              strokeWidth="1"
            />
            <text
              x="200"
              y="110"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#0c4a6e"
            >
              LIFT 2 · 4 FT
            </text>

            {/* Lift 3 */}
            <rect
              x="100"
              y="130"
              width="200"
              height="50"
              fill="#0ea5e9"
              stroke="#0369a1"
              strokeWidth="1"
            />
            <text
              x="200"
              y="160"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#ffffff"
            >
              LIFT 3 · 4 FT
            </text>

            {/* Lift 4 (top) */}
            <rect
              x="100"
              y="180"
              width="200"
              height="50"
              fill="#0284c7"
              stroke="#0369a1"
              strokeWidth="1"
            />
            <text
              x="200"
              y="210"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#ffffff"
            >
              LIFT 4 · 2 FT
            </text>

            {/* Total height arrow */}
            <line
              x1="340"
              y1="30"
              x2="340"
              y2="230"
              stroke="#0d9488"
              strokeWidth="2"
              markerStart="url(#cw-height-arrow)"
              markerEnd="url(#cw-height-arrow)"
            />
            <text
              x="360"
              y="130"
              fontSize="11"
              fontWeight="700"
              fill="#0f766e"
            >
              TOTAL
            </text>
            <text
              x="360"
              y="145"
              fontSize="11"
              fontWeight="700"
              fill="#0f766e"
            >
              14 FT
            </text>

            {/* Notes */}
            <text x="430" y="60" fontSize="10" fontWeight="700" fill="#334155">
              WHY LIFTS?
            </text>
            <text x="430" y="78" fontSize="9" fontWeight="500" fill="#64748b">
              • Prevents formwork blowout
            </text>
            <text x="430" y="94" fontSize="9" fontWeight="500" fill="#64748b">
              • Allows proper vibration
            </text>
            <text x="430" y="110" fontSize="9" fontWeight="500" fill="#64748b">
              • Reduces hydrostatic pressure
            </text>
            <text x="430" y="126" fontSize="9" fontWeight="500" fill="#64748b">
              • Keeps each pour workable
            </text>
            <text
              x="430"
              y="152"
              fontSize="9"
              fontWeight="700"
              fill="#b45309"
            >
              Each lift = one continuous pour
            </text>
            <text
              x="430"
              y="168"
              fontSize="9"
              fontWeight="500"
              fill="#92400e"
            >
              Consolidate before next lift
            </text>

            <text
              x="310"
              y="262"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              letterSpacing="1.3"
              fill="#94a3b8"
            >
              TALL WALLS SHOULD BE POURED IN ≈ 4 FT LIFTS
            </text>
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-blue-600" />
            <p className="text-xs font-bold text-blue-800">Length / Height</p>
            <p className="mt-1 text-[10px] text-slate-500">ft / m</p>
          </div>
          <div className="rounded-xl border border-violet-100 bg-violet-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-violet-600" />
            <p className="text-xs font-bold text-violet-800">Thickness</p>
            <p className="mt-1 text-[10px] text-slate-500">in / cm</p>
          </div>
          <div className="rounded-xl border border-sky-100 bg-sky-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-sky-600" />
            <p className="text-xs font-bold text-sky-800">Formwork</p>
            <p className="mt-1 text-[10px] text-slate-500">
              {faces === 1 ? "1 × L × H" : "2 × L × H"}
            </p>
          </div>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Concrete Wall Formula
          </p>
          <p className="mt-2 text-lg font-bold text-slate-800 sm:text-2xl">
            (L × H × T × Walls) × (1 + Waste) ÷ 27
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Plus formwork area = {faces} × L × H per wall · pour in ≈ 4 ft lifts
          </p>
        </div>
      </div>
    </Figure>
  );
}