// app/paint/house-painting-cost-calculator/house-painting-cost-calculator-visuals.tsx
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

export function HousePaintingCostCalculatorVisual() {
  return (
    <Figure caption="Whole-house painting cost = paint + primer + supplies + labor. On professional whole-house repaints, labor typically accounts for 70–80% of the quote, while paint, primer, and supplies make up the remaining 20–30%.">
      <div className="mx-auto w-full max-w-3xl">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            COST GUIDE
          </p>
          <p className="mt-1 text-lg font-bold text-slate-800">
            House Painting Cost Breakdown
          </p>
        </div>

        {/* 01 — Cost components */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — PRO REPAINT COST SHARE
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              TYPICAL WHOLE HOUSE
            </span>
          </div>

          <div className="space-y-3">
            <div>
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">
                  Painter labor &amp; surface prep
                </span>
                <span className="font-mono text-slate-600">70–80%</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-purple-500"
                  style={{ width: "75%" }}
                />
              </div>
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">
                  Paint (2 coats, mid-grade latex)
                </span>
                <span className="font-mono text-slate-600">~15%</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-red-700"
                  style={{ width: "15%" }}
                />
              </div>
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">
                  Primer (stain block / color change)
                </span>
                <span className="font-mono text-slate-600">~5%</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-amber-500"
                  style={{ width: "5%" }}
                />
              </div>
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">
                  Supplies (rollers, tape, drop cloths, caulk)
                </span>
                <span className="font-mono text-slate-600">~5%</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-sky-500"
                  style={{ width: "5%" }}
                />
              </div>
            </div>
          </div>

          <p className="mt-4 text-xs leading-5 text-slate-500">
            DIY whole-house projects remove the 70–80% labor share, leaving
            paint, primer, and supplies as your only expenses.
          </p>
        </div>

        {/* 02 — House size reference */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — TYPICAL HOUSE PAINTING COSTS (US, 2026)
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              MATERIALS + PRO LABOR
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="text-left text-[10px] uppercase tracking-wider text-slate-500">
                <tr>
                  <th scope="col" className="pb-2 pr-2 font-bold">
                    Home Floor Area
                  </th>
                  <th scope="col" className="pb-2 pr-2 font-bold">
                    Interior (Pro)
                  </th>
                  <th scope="col" className="pb-2 font-bold">
                    Exterior (Pro)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <th
                    scope="row"
                    className="py-2 pr-2 text-left font-semibold text-slate-800"
                  >
                    1,000 sq ft
                  </th>
                  <td className="py-2 pr-2 font-mono text-slate-700">
                    $1,700–$3,800
                  </td>
                  <td className="py-2 font-mono text-slate-700">
                    $2,000–$4,300
                  </td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="py-2 pr-2 text-left font-semibold text-slate-800"
                  >
                    1,800 sq ft
                  </th>
                  <td className="py-2 pr-2 font-mono text-slate-700">
                    $3,300–$7,300
                  </td>
                  <td className="py-2 font-mono text-slate-700">
                    $3,400–$7,300
                  </td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="py-2 pr-2 text-left font-semibold text-slate-800"
                  >
                    2,000 sq ft
                  </th>
                  <td className="py-2 pr-2 font-mono text-slate-700">
                    $3,800–$8,500
                  </td>
                  <td className="py-2 font-mono text-slate-700">
                    $4,000–$8,500
                  </td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="py-2 pr-2 text-left font-semibold text-slate-800"
                  >
                    2,700 sq ft
                  </th>
                  <td className="py-2 pr-2 font-mono text-slate-700">
                    $5,000–$11,500
                  </td>
                  <td className="py-2 font-mono text-slate-700">
                    $5,500–$12,000
                  </td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="py-2 pr-2 text-left font-semibold text-slate-800"
                  >
                    3,000 sq ft
                  </th>
                  <td className="py-2 pr-2 font-mono text-slate-700">
                    $5,800–$13,000
                  </td>
                  <td className="py-2 font-mono text-slate-700">
                    $5,500–$12,000
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="mt-3 text-[11px] leading-5 text-slate-500">
            Buying 5-gallon buckets for large multi-room repaints typically
            saves 15–25% per gallon over 1-gallon cans.
          </p>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Whole-House Cost Formula
          </p>
          <p className="mt-2 text-lg font-bold text-slate-800 sm:text-2xl">
            Paint + Primer + Supplies + Labor
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Net wall area = (Rooms × Perimeter × Height) − Doors − Windows
          </p>
        </div>
      </div>
    </Figure>
  );
}
