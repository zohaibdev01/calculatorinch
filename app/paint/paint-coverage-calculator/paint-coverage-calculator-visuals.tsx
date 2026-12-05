// app/paint/paint-coverage-calculator/paint-coverage-calculator-visuals.tsx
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

export function PaintCoverageCalculatorVisual() {
  return (
    <Figure caption="Paint coverage runs in two directions — from area to paint (how much paint for X sq ft?) or from paint to area (how far will X gallons go?). The conversion factor is the coverage rate from the product label, typically 350 sq ft/gal for interior latex and 300–350 for exterior acrylic.">
      <div className="mx-auto w-full max-w-3xl">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            COVERAGE GUIDE
          </p>
          <p className="mt-1 text-lg font-bold text-slate-800">
            Understanding Paint Coverage
          </p>
        </div>

        {/* Two-direction diagram */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              COVERAGE WORKS BOTH WAYS
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              TWO DIRECTIONS
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-red-200 bg-red-50/60 p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-red-800">
                Area → Paint
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900">
                How much paint for X sq ft?
              </p>
              <p className="mt-2 text-xs text-slate-700">
                Paint volume = (Area × Coats) ÷ Coverage
              </p>
              <p className="mt-2 text-[11px] leading-5 text-slate-600">
                Use this when you know the area you need to cover.
              </p>
            </div>
            <div className="rounded-lg border border-sky-200 bg-sky-50/60 p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-sky-800">
                Paint → Area
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900">
                How far will X gallons go?
              </p>
              <p className="mt-2 text-xs text-slate-700">
                Area = Paint volume × Coverage
              </p>
              <p className="mt-2 text-[11px] leading-5 text-slate-600">
                Use this when you have leftover paint or a set amount of
                product.
              </p>
            </div>
          </div>
        </div>

        {/* Coverage rates table */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              TYPICAL COVERAGE RATES
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              PER GALLON / LITER
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="text-left text-[10px] uppercase tracking-wider text-slate-500">
                <tr>
                  <th scope="col" className="pb-2 pr-2 font-bold">
                    Paint type
                  </th>
                  <th scope="col" className="pb-2 pr-2 font-bold">
                    sq ft/gal
                  </th>
                  <th scope="col" className="pb-2 font-bold">
                    sq m/L
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <th
                    scope="row"
                    className="py-2 pr-2 text-left font-medium text-slate-700"
                  >
                    Interior latex — flat / matte
                  </th>
                  <td className="py-2 pr-2 font-mono text-slate-700">350–400</td>
                  <td className="py-2 font-mono text-slate-700">8.6–9.8</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="py-2 pr-2 text-left font-medium text-slate-700"
                  >
                    Interior latex — eggshell / satin
                  </th>
                  <td className="py-2 pr-2 font-mono text-slate-700">350–375</td>
                  <td className="py-2 font-mono text-slate-700">8.6–9.2</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="py-2 pr-2 text-left font-medium text-slate-700"
                  >
                    Semi-gloss (trim &amp; doors)
                  </th>
                  <td className="py-2 pr-2 font-mono text-slate-700">300–350</td>
                  <td className="py-2 font-mono text-slate-700">7.4–8.6</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="py-2 pr-2 text-left font-medium text-slate-700"
                  >
                    Exterior acrylic — smooth siding
                  </th>
                  <td className="py-2 pr-2 font-mono text-slate-700">300–350</td>
                  <td className="py-2 font-mono text-slate-700">7.4–8.6</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="py-2 pr-2 text-left font-medium text-slate-700"
                  >
                    Exterior — stucco / masonry
                  </th>
                  <td className="py-2 pr-2 font-mono text-slate-700">200–250</td>
                  <td className="py-2 font-mono text-slate-700">4.9–6.1</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="py-2 pr-2 text-left font-medium text-slate-700"
                  >
                    Primer — sealed drywall
                  </th>
                  <td className="py-2 pr-2 font-mono text-slate-700">400</td>
                  <td className="py-2 font-mono text-slate-700">9.8</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="mt-3 text-[11px] leading-5 text-slate-500">
            Manufacturers base their listed coverage on smooth, primed
            surfaces. Rough or porous surfaces reduce coverage by 20–50%.
          </p>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Coverage Formula
          </p>
          <p className="mt-2 text-lg font-bold text-slate-800 sm:text-2xl">
            Volume = Area ÷ Coverage · Area = Volume × Coverage
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Same conversion, two directions — pick the mode that matches what
            you already know
          </p>
        </div>
      </div>
    </Figure>
  );
}