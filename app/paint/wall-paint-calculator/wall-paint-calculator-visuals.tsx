// app/paint/wall-paint-calculator/wall-paint-calculator-visuals.tsx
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

export function WallPaintCalculatorVisual() {
  return (
    <Figure caption="Wall area = Wall length × Wall height. Deduct doors, windows, and other openings to get the net paintable area. If several walls share the same dimensions, multiply by the wall count. Multiply net area by the number of coats and divide by the paint coverage rate to estimate paint volume.">
      <div className="mx-auto w-full max-w-3xl">

        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            PAINTING GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Wall Paint Measurement
          </h3>
        </div>

        {/* 01 — Single Wall Elevation */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — SINGLE WALL
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              LENGTH × HEIGHT
            </span>
          </div>

          <svg
            viewBox="0 0 620 340"
            className="block h-auto w-full"
            role="img"
            aria-label="Elevation of a single wall to be painted, showing length, height, and door and window deductions"
          >
            <defs>
              <marker
                id="wp-length-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#2563eb" />
              </marker>

              <marker
                id="wp-height-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#0d9488" />
              </marker>
            </defs>

            {/* Wall paint surface */}
            <rect
              x="125"
              y="95"
              width="380"
              height="160"
              fill="#bae6fd"
              stroke="#0369a1"
              strokeWidth="2"
              rx="1"
            />

            {/* Inner highlight */}
            <rect
              x="130"
              y="100"
              width="370"
              height="150"
              fill="none"
              stroke="#ffffff"
              strokeWidth="1"
              opacity="0.5"
            />

            {/* Length extension lines */}
            <g stroke="#2563eb" strokeWidth="1.2" opacity="0.7">
              <line x1="125" y1="95" x2="125" y2="52" />
              <line x1="505" y1="95" x2="505" y2="52" />
            </g>

            {/* Length dimension */}
            <line
              x1="130"
              y1="49"
              x2="500"
              y2="49"
              stroke="#2563eb"
              strokeWidth="2"
              markerStart="url(#wp-length-arrow)"
              markerEnd="url(#wp-length-arrow)"
            />

            <rect x="263" y="25" width="104" height="27" rx="6" fill="#eff6ff" />

            <text
              x="315"
              y="43"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#1d4ed8"
            >
              LENGTH
            </text>

            {/* Height extension lines */}
            <g stroke="#0d9488" strokeWidth="1.2" opacity="0.7">
              <line x1="125" y1="100" x2="77" y2="100" />
              <line x1="125" y1="255" x2="77" y2="255" />
            </g>

            {/* Height dimension */}
            <line
              x1="74"
              y1="105"
              x2="74"
              y2="250"
              stroke="#0d9488"
              strokeWidth="2"
              markerStart="url(#wp-height-arrow)"
              markerEnd="url(#wp-height-arrow)"
            />

            <rect x="12" y="164" width="84" height="27" rx="6" fill="#f0fdfa" />

            <text
              x="54"
              y="182"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.3"
              fill="#0f766e"
            >
              HEIGHT
            </text>

            {/* Door deduction */}
            <rect
              x="170"
              y="185"
              width="45"
              height="70"
              fill="#ffffff"
              stroke="#f59e0b"
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
            <text
              x="192"
              y="225"
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fill="#b45309"
            >
              DOOR
            </text>
            <text
              x="192"
              y="236"
              textAnchor="middle"
              fontSize="7"
              fill="#b45309"
            >
              −21 sq ft
            </text>

            {/* Window deduction */}
            <rect
              x="300"
              y="130"
              width="85"
              height="55"
              fill="#ffffff"
              stroke="#f59e0b"
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
            <text
              x="342"
              y="155"
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fill="#b45309"
            >
              WINDOW
            </text>
            <text
              x="342"
              y="166"
              textAnchor="middle"
              fontSize="7"
              fill="#b45309"
            >
              −15 sq ft
            </text>

            {/* Center label */}
            <rect
              x="395"
              y="195"
              width="95"
              height="45"
              rx="8"
              fill="#ffffff"
              fillOpacity="0.94"
              stroke="#0369a1"
            />

            <text
              x="442"
              y="212"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#0369a1"
            >
              PAINT AREA
            </text>

            <text
              x="442"
              y="224"
              textAnchor="middle"
              fontSize="7"
              fontWeight="600"
              letterSpacing="1"
              fill="#64748b"
            >
              AFTER DEDUCTIONS
            </text>

            <text
              x="315"
              y="290"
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

        {/* 02 — Multiple identical walls */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — MULTIPLE IDENTICAL WALLS
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              × WALL COUNT
            </span>
          </div>

          <svg
            viewBox="0 0 620 200"
            className="block h-auto w-full"
            role="img"
            aria-label="Three identical walls shown in perspective to illustrate multiplying single-wall paint area by the wall count"
          >
            {/* Wall 1 (front) */}
            <g>
              <rect
                x="155"
                y="60"
                width="140"
                height="90"
                fill="#bae6fd"
                stroke="#0369a1"
                strokeWidth="1.8"
                rx="1"
              />
              <text
                x="225"
                y="112"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#0369a1"
              >
                WALL 1
              </text>
            </g>

            {/* Wall 2 (behind, offset) */}
            <g>
              <rect
                x="305"
                y="45"
                width="140"
                height="90"
                fill="#7dd3fc"
                stroke="#0369a1"
                strokeWidth="1.8"
                rx="1"
              />
              <text
                x="375"
                y="97"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#0369a1"
              >
                WALL 2
              </text>
            </g>

            {/* Wall 3 (behind, offset) */}
            <g>
              <rect
                x="455"
                y="30"
                width="140"
                height="90"
                fill="#38bdf8"
                stroke="#0369a1"
                strokeWidth="1.8"
                rx="1"
              />
              <text
                x="525"
                y="82"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#ffffff"
              >
                WALL 3
              </text>
            </g>

            {/* Annotation */}
            <text
              x="310"
              y="175"
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill="#334155"
            >
              Total area = Area per wall × Number of walls
            </text>

            <text
              x="310"
              y="192"
              textAnchor="middle"
              fontSize="9"
              fontWeight="500"
              letterSpacing="1"
              fill="#94a3b8"
            >
              PERSPECTIVE — NOT TO SCALE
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
            <p className="text-xs font-bold text-teal-800">Height</p>
            <p className="mt-1 text-[10px] text-slate-500">ft / m</p>
          </div>

          <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-amber-500" />
            <p className="text-xs font-bold text-amber-800">Openings</p>
            <p className="mt-1 text-[10px] text-slate-500">deducted</p>
          </div>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Wall Paint Volume Formula
          </p>

          <p className="mt-2 text-lg font-bold text-slate-800 sm:text-2xl">
            (L × H × Walls − Openings) × Coats ÷ Coverage
          </p>

          <p className="mt-2 text-xs text-slate-500">
            Paint volume → add waste allowance → round up to whole containers
          </p>
        </div>

      </div>
    </Figure>
  );
}