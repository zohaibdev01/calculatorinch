// app/brick-block/mortar-calculator/mortar-calculator-visuals.tsx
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

export function MortarCalculatorVisual() {
  return (
    <Figure caption="Mortar volume = Wall area × Mortar rate. The rate depends on the masonry type, wall thickness, and joint thickness. Multiply the volume by (1 + Waste %) and divide by the bag yield to estimate bag quantity. Grout for reinforced walls is calculated separately.">
      <div className="mx-auto w-full max-w-3xl">

        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            MORTAR GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Mortar in Masonry Joints
          </h3>
        </div>

        {/* Front Elevation with highlighted joints */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">

          <div className="mb-5 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — MORTAR JOINTS
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              HIGHLIGHTED IN AMBER
            </span>
          </div>

          <svg
            viewBox="0 0 620 340"
            className="block h-auto w-full"
            role="img"
            aria-label="Front elevation of a brick wall with mortar joints highlighted in amber between the bricks"
          >
            <defs>
              <pattern
                id="mortar-brick-pattern"
                width="76"
                height="38"
                patternUnits="userSpaceOnUse"
              >
                <rect width="76" height="38" fill="#f59e0b" />

                {/* First course bricks */}
                <rect
                  x="2"
                  y="2"
                  width="34"
                  height="16"
                  rx="1"
                  fill="#c47752"
                  stroke="#a85d3d"
                  strokeWidth="0.6"
                />
                <rect
                  x="40"
                  y="2"
                  width="34"
                  height="16"
                  rx="1"
                  fill="#b96846"
                  stroke="#a85d3d"
                  strokeWidth="0.6"
                />

                {/* Second course staggered */}
                <rect
                  x="-17"
                  y="20"
                  width="34"
                  height="16"
                  rx="1"
                  fill="#b96846"
                  stroke="#a85d3d"
                  strokeWidth="0.6"
                />
                <rect
                  x="21"
                  y="20"
                  width="34"
                  height="16"
                  rx="1"
                  fill="#c47752"
                  stroke="#a85d3d"
                  strokeWidth="0.6"
                />
                <rect
                  x="59"
                  y="20"
                  width="34"
                  height="16"
                  rx="1"
                  fill="#b96846"
                  stroke="#a85d3d"
                  strokeWidth="0.6"
                />
              </pattern>

              <marker
                id="mortar-length-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#2563eb" />
              </marker>

              <marker
                id="mortar-height-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#0d9488" />
              </marker>
            </defs>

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
              markerStart="url(#mortar-length-arrow)"
              markerEnd="url(#mortar-length-arrow)"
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
              markerStart="url(#mortar-height-arrow)"
              markerEnd="url(#mortar-height-arrow)"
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

            {/* Brick wall with amber mortar joints */}
            <rect
              x="125"
              y="95"
              width="380"
              height="160"
              fill="url(#mortar-brick-pattern)"
              stroke="#92400e"
              strokeWidth="2"
              rx="1"
            />

            {/* Center label */}
            <rect
              x="209"
              y="154"
              width="212"
              height="45"
              rx="8"
              fill="#ffffff"
              fillOpacity="0.94"
              stroke="#e2e8f0"
            />

            <text
              x="315"
              y="173"
              textAnchor="middle"
              fontSize="15"
              fontWeight="700"
              fill="#334155"
            >
              WALL AREA
            </text>

            <text
              x="315"
              y="188"
              textAnchor="middle"
              fontSize="9"
              fontWeight="600"
              letterSpacing="1"
              fill="#64748b"
            >
              MORTAR IN JOINTS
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

        {/* Joint Close-up */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">

          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — JOINT CLOSE-UP
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              JOINT THICKNESS
            </span>
          </div>

          <svg
            viewBox="0 0 620 190"
            className="block h-auto w-full"
            role="img"
            aria-label="Close-up of a mortar joint between two bricks with the joint thickness dimension highlighted in amber"
          >
            <defs>
              <marker
                id="mortar-joint-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#d97706" />
              </marker>
            </defs>

            {/* Two bricks with mortar between them — horizontal joint */}
            <rect
              x="150"
              y="35"
              width="320"
              height="52"
              rx="2"
              fill="#c47752"
              stroke="#a85d3d"
              strokeWidth="1.5"
            />
            <text
              x="310"
              y="67"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#783f2c"
            >
              MASONRY UNIT
            </text>

            {/* Mortar joint (amber) */}
            <rect
              x="150"
              y="87"
              width="320"
              height="18"
              rx="1"
              fill="#f59e0b"
              stroke="#d97706"
              strokeWidth="1"
            />

            <text
              x="310"
              y="99"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#78350f"
            >
              MORTAR JOINT
            </text>

            {/* Second brick below */}
            <rect
              x="150"
              y="105"
              width="320"
              height="52"
              rx="2"
              fill="#b96846"
              stroke="#a85d3d"
              strokeWidth="1.5"
            />
            <text
              x="310"
              y="137"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#783f2c"
            >
              MASONRY UNIT
            </text>

            {/* Joint thickness dimension */}
            <g stroke="#d97706" strokeWidth="1.2" opacity="0.75">
              <line x1="490" y1="87" x2="530" y2="87" />
              <line x1="490" y1="105" x2="530" y2="105" />
            </g>

            <line
              x1="528"
              y1="90"
              x2="528"
              y2="102"
              stroke="#d97706"
              strokeWidth="2"
              markerStart="url(#mortar-joint-arrow)"
              markerEnd="url(#mortar-joint-arrow)"
            />

            <rect
              x="500"
              y="65"
              width="90"
              height="26"
              rx="6"
              fill="#fffbeb"
              stroke="#fde68a"
            />

            <text
              x="545"
              y="82"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#b45309"
            >
              3/8&quot;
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
              JOINT DETAIL — NOT TO SCALE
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
            <p className="text-xs font-bold text-amber-800">Mortar joint</p>
            <p className="mt-1 text-[10px] text-slate-500">in / mm</p>
          </div>

        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Mortar Volume Formula
          </p>

          <p className="mt-2 text-lg font-bold text-slate-800 sm:text-2xl">
            Wall Area × Mortar Rate
          </p>

          <p className="mt-2 text-xs text-slate-500">
            Rate scales with wall thickness and joint thickness → total mortar
            volume → bags = volume ÷ bag yield
          </p>
        </div>

      </div>
    </Figure>
  );
}