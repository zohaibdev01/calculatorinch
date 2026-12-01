// app/brick-block/block-wall-calculator/block-wall-calculator-visuals.tsx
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

export function BlockWallCalculatorVisual() {
  return (
    <Figure caption="Blocks = Net wall area × 1.125 blocks/sq ft (8 × 16 in nominal face with 3/8 in joint) × (1 + Waste %). Block depth (4–12 in) controls mortar coverage, core grout volume, and reinforcement steel.">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            WALL GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Block Wall Assemblies &amp; Grouting
          </h3>
        </div>

        {/* Four cross-sections */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {/* Partition (hollow) */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-2">
            <p className="mb-1 text-center text-[10px] font-bold text-slate-700">
              PARTITION
            </p>
            <svg
              viewBox="0 0 100 80"
              className="h-auto w-full"
              role="img"
              aria-label="Hollow block partition wall cross-section"
            >
              <rect
                x="24"
                y="8"
                width="26"
                height="64"
                fill="#f8fafc"
                stroke="#64748b"
                strokeWidth="1.2"
              />
              <rect
                x="30"
                y="16"
                width="14"
                height="18"
                fill="#e2e8f0"
                stroke="#94a3b8"
                strokeWidth="0.8"
              />
              <rect
                x="30"
                y="44"
                width="14"
                height="18"
                fill="#e2e8f0"
                stroke="#94a3b8"
                strokeWidth="0.8"
              />
              <text x="68" y="42" textAnchor="middle" fontSize="6" fill="#64748b">
                hollow
              </text>
            </svg>
          </div>

          {/* Standard CMU (partial grout) */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-2">
            <p className="mb-1 text-center text-[10px] font-bold text-slate-700">
              PARTIAL GROUT
            </p>
            <svg
              viewBox="0 0 100 80"
              className="h-auto w-full"
              role="img"
              aria-label="Partially grouted block wall cross-section with vertical cells filled"
            >
              <rect
                x="20"
                y="8"
                width="34"
                height="64"
                fill="#f8fafc"
                stroke="#64748b"
                strokeWidth="1.2"
              />
              <rect
                x="25"
                y="14"
                width="24"
                height="52"
                fill="#fef3c7"
                stroke="#d97706"
                strokeWidth="1"
              />
              <line
                x1="37"
                y1="8"
                x2="37"
                y2="72"
                stroke="#2563eb"
                strokeWidth="2"
              />
              <text x="72" y="42" textAnchor="middle" fontSize="6" fill="#92400e">
                cells + bar
              </text>
            </svg>
          </div>

          {/* Retaining wall */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-2">
            <p className="mb-1 text-center text-[10px] font-bold text-slate-700">
              RETAINING
            </p>
            <svg
              viewBox="0 0 100 80"
              className="h-auto w-full"
              role="img"
              aria-label="Retaining block wall cross-section against earth fill"
            >
              <rect
                x="14"
                y="8"
                width="38"
                height="64"
                fill="#fde68a"
                stroke="#b45309"
                strokeWidth="1.2"
              />
              <rect x="52" y="8" width="34" height="64" fill="#cbd5e1" />
              <line
                x1="33"
                y1="8"
                x2="33"
                y2="72"
                stroke="#2563eb"
                strokeWidth="2"
              />
              <text x="69" y="42" textAnchor="middle" fontSize="6" fill="#475569">
                soil load
              </text>
            </svg>
          </div>

          {/* Fully grouted & reinforced */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-2">
            <p className="mb-1 text-center text-[10px] font-bold text-slate-700">
              FULL GROUT
            </p>
            <svg
              viewBox="0 0 100 80"
              className="h-auto w-full"
              role="img"
              aria-label="Fully grouted and reinforced block wall cross-section"
            >
              <rect
                x="18"
                y="8"
                width="38"
                height="64"
                fill="#fef3c7"
                stroke="#b45309"
                strokeWidth="1.2"
              />
              <line
                x1="28"
                y1="8"
                x2="28"
                y2="72"
                stroke="#2563eb"
                strokeWidth="1.8"
              />
              <line
                x1="46"
                y1="8"
                x2="46"
                y2="72"
                stroke="#2563eb"
                strokeWidth="1.8"
              />
              <text x="74" y="42" textAnchor="middle" fontSize="6" fill="#1e40af">
                all cores
              </text>
            </svg>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-5 grid grid-cols-4 gap-2 text-center">
          <div className="rounded-lg border border-red-100 bg-red-50/50 p-2">
            <div className="mx-auto mb-1 h-1 w-6 rounded-full bg-red-600" />
            <p className="text-[10px] font-bold text-red-800">Block units</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-2">
            <div className="mx-auto mb-1 h-1 w-6 rounded-full bg-slate-500" />
            <p className="text-[10px] font-bold text-slate-700">Hollow / soil</p>
          </div>
          <div className="rounded-lg border border-amber-100 bg-amber-50/50 p-2">
            <div className="mx-auto mb-1 h-1 w-6 rounded-full bg-amber-500" />
            <p className="text-[10px] font-bold text-amber-800">Core grout</p>
          </div>
          <div className="rounded-lg border border-blue-100 bg-blue-50/50 p-2">
            <div className="mx-auto mb-1 h-1 w-6 rounded-full bg-blue-600" />
            <p className="text-[10px] font-bold text-blue-800">Rebar</p>
          </div>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Block Wall Formula
          </p>
          <p className="mt-2 text-lg font-bold text-slate-800 sm:text-2xl">
            Net Area × 1.125 × (1 + Waste)
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Standard 8 × 16 in nominal face (3/8 in joint) = 1.125 blocks/sq ft.
            Grout scales with wall depth and grouting mode; verify structural
            rebar and retaining wall design with an engineer.
          </p>
        </div>
      </div>
    </Figure>
  );
}