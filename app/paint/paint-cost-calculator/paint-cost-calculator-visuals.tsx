// app/paint/paint-cost-calculator/paint-cost-calculator-visuals.tsx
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

export function PaintCostCalculatorVisual() {
  return (
    <Figure caption="Total paint project cost = paint + primer + supplies + labor. Paint cost is the quantity needed (rounded up to whole containers) × price per container. Paint prices vary by brand and quality tier — budget $20–30/gal, mid-range $35–55/gal, premium $60–90/gal in the US. Exterior paint runs 20–30% higher.">
      <div className="mx-auto w-full max-w-3xl">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            COST GUIDE
          </p>
          <p className="mt-1 text-lg font-bold text-slate-800">
            Paint Project Cost Breakdown
          </p>
        </div>

        {/* 01 — Cost components */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — COST COMPONENTS
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              TYPICAL SHARE
            </span>
          </div>

          <div className="space-y-3">
            <div>
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">
                  Paint (2 coats, interior latex)
                </span>
                <span className="font-mono text-slate-600">~55%</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                <div className="h-full rounded-full bg-red-700" style={{ width: "55%" }} />
              </div>
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">
                  Primer (1 coat, if needed)
                </span>
                <span className="font-mono text-slate-600">~15%</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                <div className="h-full rounded-full bg-amber-500" style={{ width: "15%" }} />
              </div>
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">
                  Supplies (rollers, tape, drop cloths)
                </span>
                <span className="font-mono text-slate-600">~10%</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                <div className="h-full rounded-full bg-sky-500" style={{ width: "10%" }} />
              </div>
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">
                  Labor (if hired)
                </span>
                <span className="font-mono text-slate-600">~20%</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                <div className="h-full rounded-full bg-purple-500" style={{ width: "20%" }} />
              </div>
            </div>
          </div>

          <p className="mt-4 text-xs leading-5 text-slate-500">
            Percentages assume a homeowner-heavy or light-labor repaint (DIY projects
            have near-zero labor). On full professional repaints, painter labor
            and prep typically account for 70–80% of the total quote.
          </p>
        </div>

        {/* 02 — Price reference */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — TYPICAL PAINT PRICES (US)
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              PER 1-GALLON CAN
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="text-left text-[10px] uppercase tracking-wider text-slate-500">
                <tr>
                  <th scope="col" className="pb-2 pr-2 font-bold">
                    Tier
                  </th>
                  <th scope="col" className="pb-2 pr-2 font-bold">
                    Interior
                  </th>
                  <th scope="col" className="pb-2 font-bold">
                    Exterior
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <th
                    scope="row"
                    className="py-2 pr-2 text-left font-semibold text-slate-800"
                  >
                    Budget
                  </th>
                  <td className="py-2 pr-2 font-mono text-slate-700">$20–30</td>
                  <td className="py-2 font-mono text-slate-700">$25–40</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="py-2 pr-2 text-left font-semibold text-slate-800"
                  >
                    Mid-range
                  </th>
                  <td className="py-2 pr-2 font-mono text-slate-700">$35–55</td>
                  <td className="py-2 font-mono text-slate-700">$45–70</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="py-2 pr-2 text-left font-semibold text-slate-800"
                  >
                    Premium
                  </th>
                  <td className="py-2 pr-2 font-mono text-slate-700">$60–90</td>
                  <td className="py-2 font-mono text-slate-700">$75–110</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="py-2 pr-2 text-left font-semibold text-slate-800"
                  >
                    Primer
                  </th>
                  <td className="py-2 pr-2 font-mono text-slate-700">$18–35</td>
                  <td className="py-2 font-mono text-slate-700">$25–45</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="mt-3 text-[11px] leading-5 text-slate-500">
            5-gallon buckets typically cost 15–25% less per gallon than
            individual cans — useful for large projects.
          </p>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Total Cost Formula
          </p>
          <p className="mt-2 text-lg font-bold text-slate-800 sm:text-2xl">
            Paint + Primer + Supplies + Labor
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Paint cost = containers needed × price per container
          </p>
        </div>
      </div>
    </Figure>
  );
}