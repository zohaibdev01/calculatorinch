// app/paint/primer-calculator/primer-calculator-visuals.tsx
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

const SURFACE_ROWS = [
  { label: "Sealed / previously painted", coverage: "400 sq ft/gal", color: "#2563eb" },
  { label: "Bare drywall / new drywall", coverage: "350 sq ft/gal", color: "#0891b2" },
  { label: "Bare wood / unfinished trim", coverage: "275 sq ft/gal", color: "#7c3aed" },
  { label: "Metal / previously painted", coverage: "350 sq ft/gal", color: "#475569" },
  { label: "Masonry / concrete / brick", coverage: "200 sq ft/gal", color: "#b45309" },
];

export function PrimerCalculatorVisual() {
  return (
    <Figure caption="Primer coverage varies by surface. Sealed drywall takes the least primer (400 sq ft/gal), while porous surfaces like masonry and bare wood absorb far more (200–275 sq ft/gal). Choose the surface type in the calculator to see how much primer your project needs.">
      <div className="mx-auto w-full max-w-3xl">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            PRIMER GUIDE
          </p>
          <p className="mt-1 text-lg font-bold text-slate-800">
            Primer Coverage by Surface
          </p>
        </div>

        {/* 01 — Surface comparison bars */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — PRIMER COVERAGE COMPARISON
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              HIGHER IS BETTER
            </span>
          </div>

          <div className="space-y-3">
            {SURFACE_ROWS.map((row) => {
              const pct = (parseInt(row.coverage) / 400) * 100;
              return (
                <div key={row.label}>
                  <div className="mb-1 flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-slate-700">{row.label}</span>
                    <span className="font-mono text-slate-600">{row.coverage}</span>
                  </div>
                  <div className="h-4 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${pct}%`, backgroundColor: row.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-4 text-xs leading-5 text-slate-500">
            Porous surfaces absorb 2× more primer than sealed ones. If you
            prime mixed surfaces, run separate calculations or use an average
            coverage rate.
          </p>
        </div>

        {/* 02 — Product selection guidance */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — WHICH PRIMER TO USE
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              QUICK REFERENCE
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="text-left text-[10px] uppercase tracking-wider text-slate-500">
                <tr>
                  <th scope="col" className="pb-2 pr-2 font-bold">
                    Surface
                  </th>
                  <th scope="col" className="pb-2 pr-2 font-bold">
                    Primer type
                  </th>
                  <th scope="col" className="pb-2 font-bold">
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <th
                    scope="row"
                    className="py-2 pr-2 text-left font-semibold text-slate-800"
                  >
                    New drywall
                  </th>
                  <td className="py-2 pr-2 text-slate-700">PVA or drywall primer</td>
                  <td className="py-2 text-slate-600">Seals porous paper face</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="py-2 pr-2 text-left font-semibold text-slate-800"
                  >
                    Bare wood
                  </th>
                  <td className="py-2 pr-2 text-slate-700">Oil-based or shellac</td>
                  <td className="py-2 text-slate-600">Blocks tannin bleed</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="py-2 pr-2 text-left font-semibold text-slate-800"
                  >
                    Masonry
                  </th>
                  <td className="py-2 pr-2 text-slate-700">Masonry primer</td>
                  <td className="py-2 text-slate-600">Alkali-resistant formula</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="py-2 pr-2 text-left font-semibold text-slate-800"
                  >
                    Metal
                  </th>
                  <td className="py-2 pr-2 text-slate-700">Bonding / DTM primer</td>
                  <td className="py-2 text-slate-600">Improves adhesion</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="py-2 pr-2 text-left font-semibold text-slate-800"
                  >
                    Previously painted
                  </th>
                  <td className="py-2 pr-2 text-slate-700">Bonding primer</td>
                  <td className="py-2 text-slate-600">Usually one coat suffices</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Primer Volume Formula
          </p>
          <p className="mt-2 text-lg font-bold text-slate-800 sm:text-2xl">
            Surface area × Coats ÷ Coverage
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Coverage varies 200–400 sq ft/gal based on surface porosity
          </p>
        </div>
      </div>
    </Figure>
  );
}