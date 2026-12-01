// app/concrete/concrete-bag-calculator/concrete-bag-calculator-visuals.tsx
import type { ReactNode } from "react";

type FigureProps = { caption: string; children: ReactNode };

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

export function ConcreteBagCalculatorVisual() {
  return (
    <Figure caption="Bags needed = ⌈ (Total volume × (1 + Waste)) ÷ Bag yield ⌉. Total volume is L × W × T × Number of pours, or the direct volume you enter. Each bag size has a known yield — 80 lb ≈ 0.60 ft³, 40 kg ≈ 0.0185 m³ — so dividing the total volume by the yield gives bag count. Always round up to the next whole bag.">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            CONCRETE GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Bag Yield &amp; Bag Count
          </h3>
        </div>

        {/* 01 — Single bag yield */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — SINGLE BAG YIELD
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              WEIGHT → VOLUME
            </span>
          </div>

          <svg
            viewBox="0 0 620 320"
            className="block h-auto w-full"
            role="img"
            aria-label="A single concrete bag showing its weight and the volume it yields when mixed"
          >
            <defs>
              <marker id="cbg-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto-start-reverse">
                <path d="M0 0 L7 3.5 L0 7" fill="#7c3aed" />
              </marker>
            </defs>

            {/* Bag body */}
            <rect x="205" y="55" width="210" height="185" rx="16" fill="#fcd34d" stroke="#b45309" strokeWidth="2.5" />

            {/* Top seam */}
            <line x1="205" y1="100" x2="415" y2="100" stroke="#b45309" strokeWidth="1.2" opacity="0.4" />
            {/* Bottom seam */}
            <line x1="205" y1="195" x2="415" y2="195" stroke="#b45309" strokeWidth="1.2" opacity="0.4" />

            {/* Brand strip */}
            <text x="310" y="85" textAnchor="middle" fontSize="10" fontWeight="700" letterSpacing="1.5" fill="#78350f">
              CONCRETE MIX
            </text>

            {/* Weight label */}
            <rect x="240" y="128" width="140" height="45" rx="7" fill="#ffffff" stroke="#b45309" strokeWidth="1" />
            <text x="310" y="158" textAnchor="middle" fontSize="22" fontWeight="800" fill="#b45309">
              80 LB
            </text>

            {/* Hint text on bag */}
            <text x="310" y="185" textAnchor="middle" fontSize="8" fontWeight="600" letterSpacing="1" fill="#78350f" opacity="0.75">
              READY-TO-USE
            </text>

            {/* Arrow down to yield */}
            <line x1="310" y1="245" x2="310" y2="272" stroke="#7c3aed" strokeWidth="2" markerEnd="url(#cbg-arrow)" />

            {/* Yield callout */}
            <rect x="170" y="280" width="280" height="30" rx="8" fill="#faf5ff" stroke="#c4b5fd" strokeWidth="1" />
            <text x="310" y="300" textAnchor="middle" fontSize="12" fontWeight="700" fill="#6d28d9">
              YIELDS 0.60 FT³ (17 L / 0.017 M³)
            </text>
          </svg>
        </div>

        {/* 02 — Volume ÷ Yield = Bags */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — VOLUME ÷ YIELD = BAGS
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              ROUND UP
            </span>
          </div>

          <svg
            viewBox="0 0 620 230"
            className="block h-auto w-full"
            role="img"
            aria-label="Diagram showing total concrete volume divided by bag yield equals number of bags needed"
          >
            {/* Total volume */}
            <rect x="20" y="55" width="155" height="110" rx="12" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
            <text x="97" y="82" textAnchor="middle" fontSize="9" fontWeight="700" letterSpacing="1" fill="#1d4ed8">
              TOTAL VOLUME
            </text>
            <text x="97" y="118" textAnchor="middle" fontSize="24" fontWeight="800" fill="#1d4ed8">
              36.7
            </text>
            <text x="97" y="145" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1e40af">
              ft³ (incl. waste)
            </text>

            {/* ÷ */}
            <text x="205" y="125" textAnchor="middle" fontSize="38" fontWeight="800" fill="#475569">
              ÷
            </text>

            {/* Bag yield */}
            <rect x="235" y="55" width="155" height="110" rx="12" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
            <text x="312" y="82" textAnchor="middle" fontSize="9" fontWeight="700" letterSpacing="1" fill="#b45309">
              BAG YIELD
            </text>
            <text x="312" y="118" textAnchor="middle" fontSize="24" fontWeight="800" fill="#b45309">
              0.60
            </text>
            <text x="312" y="145" textAnchor="middle" fontSize="10" fontWeight="600" fill="#92400e">
              ft³/bag (80 lb)
            </text>

            {/* = */}
            <text x="420" y="125" textAnchor="middle" fontSize="38" fontWeight="800" fill="#475569">
              =
            </text>

            {/* Bags */}
            <rect x="450" y="55" width="155" height="110" rx="12" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
            <text x="527" y="82" textAnchor="middle" fontSize="9" fontWeight="700" letterSpacing="1" fill="#166534">
              BAGS NEEDED
            </text>
            <text x="527" y="120" textAnchor="middle" fontSize="28" fontWeight="800" fill="#166534">
              62
            </text>
            <text x="527" y="145" textAnchor="middle" fontSize="10" fontWeight="600" fill="#15803d">
              rounded up
            </text>

            {/* Footer */}
            <text x="310" y="195" textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="1.2" fill="#94a3b8">
              ALWAYS ROUND UP — YOU CANNOT BUY A FRACTION OF A BAG
            </text>
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-blue-600" />
            <p className="text-xs font-bold text-blue-800">Volume</p>
            <p className="mt-1 text-[10px] text-slate-500">ft³ / m³</p>
          </div>
          <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-amber-500" />
            <p className="text-xs font-bold text-amber-800">Bag Yield</p>
            <p className="mt-1 text-[10px] text-slate-500">per bag</p>
          </div>
          <div className="rounded-xl border border-green-100 bg-green-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-green-600" />
            <p className="text-xs font-bold text-green-800">Bag Count</p>
            <p className="mt-1 text-[10px] text-slate-500">rounded up</p>
          </div>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Concrete Bag Formula
          </p>
          <p className="mt-2 text-lg font-bold text-slate-800 sm:text-2xl">
            ⌈ (L × W × T × Pours) × (1 + Waste) ÷ Bag Yield ⌉
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Round the result up to the next whole bag — add one spare for touch-ups
          </p>
        </div>
      </div>
    </Figure>
  );
}