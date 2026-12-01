// app/paint/ceiling-paint-calculator/ceiling-paint-calculator-visuals.tsx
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

export function CeilingPaintCalculatorVisual() {
  return (
    <Figure caption="Ceiling area = Ceiling length × Ceiling width. Deduct fixtures and skylights to get the net paintable ceiling area. Multiply by the number of coats and divide by the paint coverage rate, then add waste to estimate paint volume. Ceiling paint is usually flat white — it hides imperfections and reflects light evenly.">
      <div className="mx-auto w-full max-w-3xl">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            CEILING GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Ceiling Paint Measurement
          </h3>
        </div>

        {/* 01 — Ceiling plan */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — CEILING PLAN (VIEW FROM BELOW)
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              LENGTH × WIDTH
            </span>
          </div>

          <svg
            viewBox="0 0 620 340"
            className="block h-auto w-full"
            role="img"
            aria-label="Top-down view of a ceiling showing length, width, and deduction areas for fixtures and skylights"
          >
            <defs>
              <marker
                id="cp-length-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#2563eb" />
              </marker>

              <marker
                id="cp-width-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#0891b2" />
              </marker>
            </defs>

            {/* Ceiling surface */}
            <rect
              x="125"
              y="95"
              width="380"
              height="160"
              fill="#f0f9ff"
              stroke="#0369a1"
              strokeWidth="2"
              rx="1"
            />

            {/* Faint texture lines */}
            <g stroke="#bae6fd" strokeWidth="1" opacity="0.7">
              <line x1="125" y1="135" x2="505" y2="135" />
              <line x1="125" y1="175" x2="505" y2="175" />
              <line x1="125" y1="215" x2="505" y2="215" />
            </g>

            {/* Light fixture deduction */}
            <circle
              cx="225"
              cy="140"
              r="18"
              fill="#ffffff"
              stroke="#f59e0b"
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
            <text
              x="225"
              y="144"
              textAnchor="middle"
              fontSize="8"
              fontWeight="700"
              fill="#b45309"
            >
              FIX
            </text>

            {/* Skylight deduction */}
            <rect
              x="330"
              y="170"
              width="80"
              height="55"
              fill="#ffffff"
              stroke="#f59e0b"
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
            <text
              x="370"
              y="193"
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fill="#b45309"
            >
              SKYLIGHT
            </text>
            <text
              x="370"
              y="206"
              textAnchor="middle"
              fontSize="7"
              fill="#b45309"
            >
              deducted
            </text>

            {/* Length dimension */}
            <g stroke="#2563eb" strokeWidth="1.2" opacity="0.7">
              <line x1="125" y1="95" x2="125" y2="52" />
              <line x1="505" y1="95" x2="505" y2="52" />
            </g>

            <line
              x1="130"
              y1="49"
              x2="500"
              y2="49"
              stroke="#2563eb"
              strokeWidth="2"
              markerStart="url(#cp-length-arrow)"
              markerEnd="url(#cp-length-arrow)"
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

            {/* Width dimension */}
            <g stroke="#0891b2" strokeWidth="1.2" opacity="0.7">
              <line x1="505" y1="100" x2="553" y2="100" />
              <line x1="505" y1="255" x2="553" y2="255" />
            </g>

            <line
              x1="556"
              y1="105"
              x2="556"
              y2="250"
              stroke="#0891b2"
              strokeWidth="2"
              markerStart="url(#cp-width-arrow)"
              markerEnd="url(#cp-width-arrow)"
            />

            <rect x="530" y="164" width="76" height="27" rx="6" fill="#ecfeff" />

            <text
              x="568"
              y="182"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.3"
              fill="#0e7490"
            >
              WIDTH
            </text>

            {/* Center label */}
            <rect
              x="200"
              y="225"
              width="230"
              height="26"
              rx="6"
              fill="#ffffff"
              fillOpacity="0.94"
              stroke="#e2e8f0"
            />
            <text
              x="315"
              y="242"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#0369a1"
            >
              CEILING AREA = LENGTH × WIDTH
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
              PLAN VIEW — NOT TO SCALE
            </text>
          </svg>
        </div>

        {/* 02 — Ceiling paint vs wall paint */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — CEILING VS WALL PAINT
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              DIFFERENT PRODUCTS
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-sky-200 bg-sky-50/60 p-3">
              <p className="text-[10px] font-bold uppercase text-sky-800">
                Ceiling paint
              </p>
              <ul className="mt-2 space-y-1 text-[11px] leading-5 text-slate-700">
                <li>• Usually flat white</li>
                <li>• Hides surface imperfections</li>
                <li>• Reflects light evenly</li>
                <li>• Not scrubbable</li>
              </ul>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="text-[10px] font-bold uppercase text-slate-700">
                Wall paint
              </p>
              <ul className="mt-2 space-y-1 text-[11px] leading-5 text-slate-700">
                <li>• Matte, eggshell, or satin</li>
                <li>• Scrubbable and durable</li>
                <li>• Available in many colors</li>
                <li>• Handles daily wear</li>
              </ul>
            </div>
          </div>

          <p className="mt-3 text-xs leading-5 text-slate-500">
            Buy ceiling paint separately from wall paint — even if the colors
            are similar. Ceiling paint is formulated for overhead application
            and reflects light better.
          </p>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Ceiling Paint Volume Formula
          </p>

          <p className="mt-2 text-lg font-bold text-slate-800 sm:text-2xl">
            (L × W × Ceilings − Deductions) × Coats ÷ Coverage
          </p>

          <p className="mt-2 text-xs text-slate-500">
            Ceiling volume → add waste allowance → round up to whole containers
          </p>
        </div>
      </div>
    </Figure>
  );
}