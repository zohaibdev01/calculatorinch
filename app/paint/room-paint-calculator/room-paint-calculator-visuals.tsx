// app/paint/room-paint-calculator/room-paint-calculator-visuals.tsx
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

export function RoomPaintCalculatorVisual() {
  return (
    <Figure caption="Room wall area = Perimeter × Height, where Perimeter = 2 × (Length + Width). Deduct doors, windows, and openings to get the net paintable wall area. If ceiling paint is included, ceiling area = Length × Width is added per room. Multiply by the number of coats and divide by the coverage rate, then add waste to estimate paint volume.">
      <div className="mx-auto w-full max-w-3xl">

        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            PAINTING GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Room Paint Measurement
          </h3>
        </div>

        {/* 01 — Room Isometric */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — ROOM ISOMETRIC
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              4 WALLS + CEILING
            </span>
          </div>

          <svg
            viewBox="0 0 620 340"
            className="block h-auto w-full"
            role="img"
            aria-label="Isometric view of a room showing four walls to be painted and the ceiling, with length, width, and height dimensions"
          >
            <defs>
              <marker
                id="rp-length-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#2563eb" />
              </marker>

              <marker
                id="rp-width-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#0d9488" />
              </marker>

              <marker
                id="rp-height-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#0891b2" />
              </marker>
            </defs>

            {/* Back wall */}
            <polygon
              points="130,140 370,140 370,270 130,270"
              fill="#7dd3fc"
              stroke="#0369a1"
              strokeWidth="1.5"
            />

            {/* Left wall */}
            <polygon
              points="130,140 220,90 220,220 130,270"
              fill="#bae6fd"
              stroke="#0369a1"
              strokeWidth="1.5"
            />

            {/* Right wall */}
            <polygon
              points="370,140 460,90 460,220 370,270"
              fill="#38bdf8"
              stroke="#0369a1"
              strokeWidth="1.5"
            />

            {/* Ceiling */}
            <polygon
              points="130,140 220,90 460,90 370,140"
              fill="#e0f2fe"
              stroke="#0369a1"
              strokeWidth="1.5"
            />

            {/* Front wall indication (transparent) */}
            <polygon
              points="130,270 370,270 460,220 220,220"
              fill="#f8fafc"
              fillOpacity="0.4"
              stroke="#0369a1"
              strokeWidth="1"
              strokeDasharray="3 3"
            />

            {/* Ceiling label */}
            <text
              x="295"
              y="120"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#0369a1"
            >
              CEILING (OPTIONAL)
            </text>

            {/* Wall label */}
            <text
              x="250"
              y="215"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#0c4a6e"
            >
              4 WALLS
            </text>

            {/* Length dimension (front bottom) */}
            <g stroke="#2563eb" strokeWidth="1.2" opacity="0.75">
              <line x1="130" y1="270" x2="130" y2="305" />
              <line x1="370" y1="270" x2="370" y2="305" />
            </g>

            <line
              x1="135"
              y1="302"
              x2="365"
              y2="302"
              stroke="#2563eb"
              strokeWidth="2"
              markerStart="url(#rp-length-arrow)"
              markerEnd="url(#rp-length-arrow)"
            />

            <rect x="203" y="290" width="94" height="22" rx="5" fill="#eff6ff" />

            <text
              x="250"
              y="305"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#1d4ed8"
            >
              LENGTH
            </text>

            {/* Width dimension (right side) */}
            <g stroke="#0d9488" strokeWidth="1.2" opacity="0.75">
              <line x1="370" y1="270" x2="460" y2="220" />
              <line x1="460" y1="220" x2="500" y2="240" />
            </g>

            <line
              x1="400"
              y1="265"
              x2="485"
              y2="222"
              stroke="#0d9488"
              strokeWidth="2"
              markerStart="url(#rp-width-arrow)"
              markerEnd="url(#rp-width-arrow)"
            />

            <rect x="425" y="215" width="76" height="22" rx="5" fill="#f0fdfa" />

            <text
              x="463"
              y="230"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.3"
              fill="#0f766e"
            >
              WIDTH
            </text>

            {/* Height dimension (left side) */}
            <g stroke="#0891b2" strokeWidth="1.2" opacity="0.75">
              <line x1="130" y1="270" x2="85" y2="270" />
              <line x1="130" y1="140" x2="85" y2="140" />
            </g>

            <line
              x1="90"
              y1="145"
              x2="90"
              y2="265"
              stroke="#0891b2"
              strokeWidth="2"
              markerStart="url(#rp-height-arrow)"
              markerEnd="url(#rp-height-arrow)"
            />

            <rect x="12" y="193" width="76" height="22" rx="5" fill="#ecfeff" />

            <text
              x="50"
              y="208"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.3"
              fill="#0e7490"
            >
              HEIGHT
            </text>

            <text
              x="310"
              y="330"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              letterSpacing="1.3"
              fill="#94a3b8"
            >
              ISOMETRIC VIEW — NOT TO SCALE
            </text>
          </svg>
        </div>

        {/* 02 — Wall decomposition */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — WALLS UNROLLED
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              PERIMETER × HEIGHT
            </span>
          </div>

          <svg
            viewBox="0 0 620 200"
            className="block h-auto w-full"
            role="img"
            aria-label="Four walls of the room shown side by side, unrolled into a single wall area equal to the perimeter times height"
          >
            {/* Wall 1 (Length) */}
            <rect
              x="60"
              y="55"
              width="110"
              height="100"
              fill="#bae6fd"
              stroke="#0369a1"
              strokeWidth="1.5"
            />
            <text
              x="115"
              y="110"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#0c4a6e"
            >
              WALL 1
            </text>
            <text
              x="115"
              y="124"
              textAnchor="middle"
              fontSize="8"
              fontWeight="600"
              fill="#0369a1"
            >
              Length × H
            </text>

            {/* Wall 2 (Width) */}
            <rect
              x="170"
              y="55"
              width="110"
              height="100"
              fill="#7dd3fc"
              stroke="#0369a1"
              strokeWidth="1.5"
            />
            <text
              x="225"
              y="110"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#0c4a6e"
            >
              WALL 2
            </text>
            <text
              x="225"
              y="124"
              textAnchor="middle"
              fontSize="8"
              fontWeight="600"
              fill="#0369a1"
            >
              Width × H
            </text>

            {/* Wall 3 (Length) */}
            <rect
              x="280"
              y="55"
              width="110"
              height="100"
              fill="#bae6fd"
              stroke="#0369a1"
              strokeWidth="1.5"
            />
            <text
              x="335"
              y="110"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#0c4a6e"
            >
              WALL 3
            </text>
            <text
              x="335"
              y="124"
              textAnchor="middle"
              fontSize="8"
              fontWeight="600"
              fill="#0369a1"
            >
              Length × H
            </text>

            {/* Wall 4 (Width) */}
            <rect
              x="390"
              y="55"
              width="110"
              height="100"
              fill="#7dd3fc"
              stroke="#0369a1"
              strokeWidth="1.5"
            />
            <text
              x="445"
              y="110"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#0c4a6e"
            >
              WALL 4
            </text>
            <text
              x="445"
              y="124"
              textAnchor="middle"
              fontSize="8"
              fontWeight="600"
              fill="#0369a1"
            >
              Width × H
            </text>

            {/* Total annotation */}
            <text
              x="310"
              y="38"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#334155"
            >
              ALL FOUR WALLS = PERIMETER × HEIGHT
            </text>

            <text
              x="310"
              y="180"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              letterSpacing="1.2"
              fill="#94a3b8"
            >
              UNROLLED VIEW — NOT TO SCALE
            </text>
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-blue-600" />
            <p className="text-xs font-bold text-blue-800">Length</p>
            <p className="mt-1 text-[10px] text-slate-500">ft / m</p>
          </div>

          <div className="rounded-xl border border-teal-100 bg-teal-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-teal-600" />
            <p className="text-xs font-bold text-teal-800">Width</p>
            <p className="mt-1 text-[10px] text-slate-500">ft / m</p>
          </div>

          <div className="rounded-xl border border-cyan-100 bg-cyan-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-cyan-500" />
            <p className="text-xs font-bold text-cyan-800">Height</p>
            <p className="mt-1 text-[10px] text-slate-500">ft / m</p>
          </div>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Room Paint Volume Formula
          </p>

          <p className="mt-2 text-lg font-bold text-slate-800 sm:text-2xl">
            2 × (L + W) × H = Wall Area
          </p>

          <p className="mt-2 text-xs text-slate-500">
            + Ceiling (L × W, optional) − Openings, × Coats ÷ Coverage = Paint
            Volume
          </p>
        </div>

      </div>
    </Figure>
  );
}