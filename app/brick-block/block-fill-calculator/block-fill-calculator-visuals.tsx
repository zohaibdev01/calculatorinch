// app/brick-block/block-fill-calculator/block-fill-calculator-visuals.tsx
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

export function BlockFillCalculatorVisual() {
  return (
    <Figure caption="Grout volume = Blocks × Core volume per block × Fill % × (1 + Waste %). A standard 8×8×16 CMU has two cores holding about 0.26 cu ft when fully filled. Fill 100% of cores for fully grouted walls, 50% for alternate cores, or 25% for rebar cells at 32 in on center. Divide total grout volume by bag yield (≈0.65 cu ft per 80-lb bag) to estimate bags.">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            FILL GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Grout Fill in CMU Block Cores
          </h3>
        </div>

        {/* Figure 1 — wall elevation with filled cores */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — BLOCK CORES
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              CORES HIGHLIGHTED IN AMBER
            </span>
          </div>

          <svg
            viewBox="0 0 620 340"
            className="block h-auto w-full"
            role="img"
            aria-label="Front elevation of a concrete block wall with the two hollow cores in each block highlighted in amber to represent grout fill"
          >
            <defs>
              <pattern
                id="bf-cmu-pattern"
                width="76"
                height="76"
                patternUnits="userSpaceOnUse"
              >
                <rect width="76" height="76" fill="#cbd5e1" />

                {/* Course 1 */}
                <rect x="2" y="2" width="72" height="34" rx="1" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.8" />
                <rect x="14" y="9" width="16" height="20" rx="1" fill="#f59e0b" />
                <rect x="46" y="9" width="16" height="20" rx="1" fill="#f59e0b" />

                {/* Course 2 — left offset block */}
                <rect x="-36" y="40" width="72" height="34" rx="1" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.8" />
                <rect x="-24" y="47" width="16" height="20" rx="1" fill="#f59e0b" />
                <rect x="8" y="47" width="16" height="20" rx="1" fill="#f59e0b" />

                {/* Course 2 — right block */}
                <rect x="40" y="40" width="72" height="34" rx="1" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.8" />
                <rect x="52" y="47" width="16" height="20" rx="1" fill="#f59e0b" />
                <rect x="84" y="47" width="16" height="20" rx="1" fill="#f59e0b" />
              </pattern>

              <marker id="bf-length-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto-start-reverse">
                <path d="M0 0 L7 3.5 L0 7" fill="#2563eb" />
              </marker>
              <marker id="bf-height-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto-start-reverse">
                <path d="M0 0 L7 3.5 L0 7" fill="#0d9488" />
              </marker>
            </defs>

            {/* Length extension lines */}
            <g stroke="#2563eb" strokeWidth="1.2" opacity="0.7">
              <line x1="125" y1="95" x2="125" y2="52" />
              <line x1="505" y1="95" x2="505" y2="52" />
            </g>

            {/* Length dimension */}
            <line x1="130" y1="49" x2="500" y2="49" stroke="#2563eb" strokeWidth="2"
              markerStart="url(#bf-length-arrow)" markerEnd="url(#bf-length-arrow)" />
            <rect x="263" y="25" width="104" height="27" rx="6" fill="#eff6ff" />
            <text x="315" y="43" textAnchor="middle" fontSize="12" fontWeight="700" letterSpacing="0.5" fill="#1d4ed8">
              LENGTH
            </text>

            {/* Height extension lines */}
            <g stroke="#0d9488" strokeWidth="1.2" opacity="0.7">
              <line x1="125" y1="100" x2="77" y2="100" />
              <line x1="125" y1="255" x2="77" y2="255" />
            </g>

            {/* Height dimension */}
            <line x1="74" y1="105" x2="74" y2="250" stroke="#0d9488" strokeWidth="2"
              markerStart="url(#bf-height-arrow)" markerEnd="url(#bf-height-arrow)" />
            <rect x="12" y="164" width="84" height="27" rx="6" fill="#f0fdfa" />
            <text x="54" y="182" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="0.3" fill="#0f766e">
              HEIGHT
            </text>

            {/* Block wall */}
            <rect x="125" y="95" width="380" height="160" fill="url(#bf-cmu-pattern)" stroke="#64748b" strokeWidth="2" />

            {/* Center callout */}
            <rect x="175" y="148" width="280" height="54" rx="8" fill="#ffffff" fillOpacity="0.94" stroke="#e2e8f0" />
            <text x="315" y="168" textAnchor="middle" fontSize="14" fontWeight="700" fill="#334155">
              BLOCKS × CORE VOLUME
            </text>
            <text x="315" y="186" textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="0.8" fill="#64748b">
              × FILL % × (1 + WASTE %)
            </text>

            <text x="315" y="290" textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="1.3" fill="#94a3b8">
              FRONT VIEW — NOT TO SCALE
            </text>
          </svg>
        </div>

        {/* Figure 2 — block cross-section */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — CORE CROSS-SECTION
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              8&quot; CMU SHOWN
            </span>
          </div>

          <svg
            viewBox="0 0 620 220"
            className="block h-auto w-full"
            role="img"
            aria-label="Plan cross-section of a standard 8 inch concrete block showing two hollow cores and the approximate core volume per block"
          >
            {/* Outer block outline (plan view) */}
            <rect x="110" y="50" width="400" height="110" rx="4" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />

            {/* Core 1 */}
            <rect x="150" y="68" width="120" height="74" rx="3" fill="#f59e0b" stroke="#d97706" strokeWidth="1.2" />
            <text x="210" y="111" textAnchor="middle" fontSize="11" fontWeight="700" fill="#78350f">
              CORE
            </text>

            {/* Core 2 */}
            <rect x="350" y="68" width="120" height="74" rx="3" fill="#f59e0b" stroke="#d97706" strokeWidth="1.2" />
            <text x="410" y="111" textAnchor="middle" fontSize="11" fontWeight="700" fill="#78350f">
              CORE
            </text>

            {/* Web between cores */}
            <rect x="290" y="68" width="40" height="74" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1" />

            {/* Width dimension (left) */}
            <g stroke="#0d9488" strokeWidth="1.2" opacity="0.75">
              <line x1="110" y1="50" x2="72" y2="50" />
              <line x1="110" y1="160" x2="72" y2="160" />
            </g>
            <line x1="69" y1="54" x2="69" y2="156" stroke="#0d9488" strokeWidth="2"
              markerStart="url(#bf-height-arrow)" markerEnd="url(#bf-height-arrow)" />
            <rect x="8" y="94" width="82" height="24" rx="6" fill="#f0fdfa" />
            <text x="49" y="110" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f766e">
              8 in
            </text>

            {/* Length dimension (bottom) */}
            <g stroke="#2563eb" strokeWidth="1.2" opacity="0.75">
              <line x1="110" y1="160" x2="110" y2="190" />
              <line x1="510" y1="160" x2="510" y2="190" />
            </g>
            <line x1="114" y1="193" x2="506" y2="193" stroke="#2563eb" strokeWidth="2"
              markerStart="url(#bf-length-arrow)" markerEnd="url(#bf-length-arrow)" />
            <rect x="240" y="202" width="140" height="22" rx="6" fill="#eff6ff" />
            <text x="310" y="217" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1d4ed8">
              16 in nominal length
            </text>

            {/* Core volume callout */}
            <rect x="420" y="20" width="185" height="30" rx="6" fill="#fffbeb" stroke="#fde68a" />
            <text x="512" y="39" textAnchor="middle" fontSize="10" fontWeight="700" fill="#b45309">
              ≈ 0.26 cu ft / block (both cores)
            </text>

            <text x="310" y="215" textAnchor="middle" fontSize="9" fontWeight="600" letterSpacing="1" fill="#94a3b8" opacity="0">
              PLAN VIEW
            </text>
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-slate-500" />
            <p className="text-xs font-bold text-slate-800">Block width</p>
            <p className="mt-1 text-[10px] text-slate-500">4–12 in CMU</p>
          </div>

          <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-amber-500" />
            <p className="text-xs font-bold text-amber-800">Core fill</p>
            <p className="mt-1 text-[10px] text-slate-500">cu ft / block</p>
          </div>

          <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-blue-600" />
            <p className="text-xs font-bold text-blue-800">Grout volume</p>
            <p className="mt-1 text-[10px] text-slate-500">cu ft / cu yd</p>
          </div>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Block Fill Formula
          </p>
          <p className="mt-2 text-lg font-bold text-slate-800 sm:text-2xl">
            Blocks × Core volume × Fill % × (1 + Waste %)
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Bags = Grout volume ÷ Bag yield. Core volumes are nominal — confirm
            the actual core volume with your block supplier for critical work.
          </p>
        </div>
      </div>
    </Figure>
  );
}