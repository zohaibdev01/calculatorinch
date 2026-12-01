// app/brick-block/cinder-block-calculator/cinder-block-calculator-visuals.tsx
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

export function CinderBlockCalculatorVisual() {
  return (
    <Figure caption="Cinder block guide: standard 8 × 8 × 16 inch cinder blocks with 3/8 inch joints cover 1.125 blocks per square foot. Each course is 8 inches tall. Garden and landscape walls finish with cap blocks (one top row). Blocks are lighter than concrete because they are made with cinder or fly-ash aggregate. Diagrams are not to scale.">
      <div className="mx-auto w-full max-w-3xl">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            CINDER BLOCK GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Course Counting, Cap Blocks &amp; Wall Weight
          </h3>
        </div>

        {/* Front elevation with courses */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">01 — COURSES ON A GARDEN WALL</span>
            <span className="text-[10px] font-medium text-slate-400">8 IN / COURSE</span>
          </div>

          <svg
            viewBox="0 0 620 320"
            className="block h-auto w-full"
            role="img"
            aria-label="Garden wall with numbered courses and cap blocks on top"
          >
            <defs>
              <pattern id="cb-block" width="64" height="32" patternUnits="userSpaceOnUse">
                <rect width="64" height="32" fill="#e2e8f0" />
                <rect x="1" y="1" width="28" height="14" fill="#b4c1d1" stroke="#64748b" strokeWidth="0.8" />
                <rect x="33" y="1" width="30" height="14" fill="#a3b1c2" stroke="#64748b" strokeWidth="0.8" />
                <rect x="-15" y="17" width="30" height="14" fill="#a3b1c2" stroke="#64748b" strokeWidth="0.8" />
                <rect x="17" y="17" width="30" height="14" fill="#b4c1d1" stroke="#64748b" strokeWidth="0.8" />
                <rect x="49" y="17" width="30" height="14" fill="#a3b1c2" stroke="#64748b" strokeWidth="0.8" />
              </pattern>
            </defs>

            {/* Cap row at top */}
            <rect x="140" y="50" width="340" height="20" fill="#94a3b8" stroke="#475569" strokeWidth="2" />
            <g stroke="#64748b" strokeWidth="1">
              <line x1="182" y1="50" x2="182" y2="70" />
              <line x1="224" y1="50" x2="224" y2="70" />
              <line x1="266" y1="50" x2="266" y2="70" />
              <line x1="308" y1="50" x2="308" y2="70" />
              <line x1="350" y1="50" x2="350" y2="70" />
              <line x1="392" y1="50" x2="392" y2="70" />
              <line x1="434" y1="50" x2="434" y2="70" />
            </g>
            <text x="500" y="64" fontSize="10" fontWeight="700" fill="#334155">CAP BLOCKS</text>

            {/* Block wall */}
            <rect x="140" y="70" width="340" height="192" fill="url(#cb-block)" stroke="#475569" strokeWidth="2" />

            {/* Course numbers on left */}
            {[1, 2, 3, 4, 5, 6].map((n, i) => (
              <g key={n}>
                <line x1="120" y1={70 + (i + 1) * 32} x2="140" y2={70 + (i + 1) * 32} stroke="#94a3b8" strokeWidth="1" />
                <text x="112" y={70 + i * 32 + 20} textAnchor="end" fontSize="10" fontWeight="600" fill="#475569">
                  {6 - i}
                </text>
              </g>
            ))}
            <text x="70" y="170" textAnchor="middle" fontSize="9" fontWeight="700" fill="#475569" transform="rotate(-90 70 170)">COURSE #</text>

            {/* 8 inch bracket for one course */}
            <g stroke="#dc2626" strokeWidth="1.2">
              <line x1="510" y1="102" x2="530" y2="102" />
              <line x1="510" y1="134" x2="530" y2="134" />
              <line x1="525" y1="102" x2="525" y2="134" />
            </g>
            <text x="555" y="122" fontSize="10" fontWeight="700" fill="#b91c1c">8 in</text>

            <text x="310" y="295" textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="1.3" fill="#94a3b8">
              ELEVATION VIEW — NOT TO SCALE
            </text>
          </svg>
        </div>

        {/* Cross-sections: cinder block anatomy */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">02 — CINDER BLOCK ANATOMY</span>
            <span className="text-[10px] font-medium text-slate-400">HOLLOW UNITS</span>
          </div>

          <svg
            viewBox="0 0 620 200"
            className="block h-auto w-full"
            role="img"
            aria-label="Top view of a hollow cinder block showing two core cells and shell thickness"
          >
            {/* Full block top view */}
            <rect x="130" y="40" width="200" height="100" fill="#b4c1d1" stroke="#475569" strokeWidth="2.5" rx="2" />
            <rect x="155" y="60" width="65" height="60" fill="#ffffff" stroke="#475569" strokeWidth="1.5" />
            <rect x="240" y="60" width="65" height="60" fill="#ffffff" stroke="#475569" strokeWidth="1.5" />
            <text x="230" y="160" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">FULL BLOCK</text>
            <text x="230" y="175" textAnchor="middle" fontSize="9" fill="#64748b">8 × 8 × 16 in nominal · ~35 lb</text>
            <text x="187" y="94" textAnchor="middle" fontSize="9" fontWeight="600" fill="#475569">CORE</text>
            <text x="272" y="94" textAnchor="middle" fontSize="9" fontWeight="600" fill="#475569">CORE</text>

            {/* Half block */}
            <rect x="400" y="40" width="100" height="100" fill="#a3b1c2" stroke="#475569" strokeWidth="2.5" rx="2" />
            <rect x="415" y="60" width="70" height="60" fill="#ffffff" stroke="#475569" strokeWidth="1.5" />
            <text x="450" y="94" textAnchor="middle" fontSize="9" fontWeight="600" fill="#475569">CORE</text>
            <text x="450" y="160" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">HALF BLOCK</text>
            <text x="450" y="175" textAnchor="middle" fontSize="9" fill="#64748b">8 × 8 × 8 in nominal · ~18 lb</text>

            {/* Divider */}
            <line x1="360" y1="35" x2="360" y2="145" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 3" />
          </svg>
        </div>

        {/* Weight comparison */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">03 — HOLLOW CINDER BLOCK WEIGHT BY DEPTH</span>
            <span className="text-[10px] font-medium text-slate-400">LBS PER BLOCK</span>
          </div>

          <svg
            viewBox="0 0 620 200"
            className="block h-auto w-full"
            role="img"
            aria-label="Bar chart of hollow cinder block weights for 4, 6, 8, 10, and 12 inch depths"
          >
            {/* Axis */}
            <line x1="80" y1="160" x2="580" y2="160" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="80" y1="40" x2="80" y2="160" stroke="#94a3b8" strokeWidth="1.5" />

            {/* Y ticks */}
            {[25, 30, 35, 42, 48].map((v) => (
              <text key={v} x="72" y={165 - v * 2.5 + 5} textAnchor="end" fontSize="9" fill="#64748b">
                {v}
              </text>
            ))}

            {/* Bars */}
            {[
              { d: 4, w: 25, label: "4\"" },
              { d: 6, w: 30, label: "6\"" },
              { d: 8, w: 35, label: "8\" (most common)" },
              { d: 10, w: 42, label: "10\"" },
              { d: 12, w: 48, label: "12\"" },
            ].map((b, i) => {
              const x = 100 + i * 90;
              const h = b.w * 2.5;
              return (
                <g key={b.d}>
                  <rect x={x} y={160 - h} width="60" height={h} fill="#94a3b8" stroke="#475569" strokeWidth="1.5" />
                  <text x={x + 30} y={155 - h} textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">
                    {b.w} lb
                  </text>
                  <text x={x + 30} y={175} textAnchor="middle" fontSize="9" fontWeight="600" fill="#475569">
                    {b.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-5 grid grid-cols-4 gap-2 sm:gap-3">
          <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-blue-600" />
            <p className="text-[11px] font-bold text-blue-800">Length</p>
            <p className="mt-1 text-[10px] text-slate-500">ft / m</p>
          </div>
          <div className="rounded-xl border border-teal-100 bg-teal-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-teal-600" />
            <p className="text-[11px] font-bold text-teal-800">Courses</p>
            <p className="mt-1 text-[10px] text-slate-500">8 in each</p>
          </div>
          <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-amber-500" />
            <p className="text-[11px] font-bold text-amber-800">Cap row</p>
            <p className="mt-1 text-[10px] text-slate-500">Top finish</p>
          </div>
          <div className="rounded-xl border border-violet-100 bg-violet-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-violet-600" />
            <p className="text-[11px] font-bold text-violet-800">Weight</p>
            <p className="mt-1 text-[10px] text-slate-500">lb / kg</p>
          </div>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Cinder Block Formula</p>
          <p className="mt-2 text-lg font-bold text-slate-800 sm:text-2xl">1.125 blocks × net area</p>
          <p className="mt-2 text-xs text-slate-500">
            Plus waste, half blocks, cap blocks, and mortar. Wall weight = blocks × block weight + mortar.
          </p>
        </div>
      </div>
    </Figure>
  );
}