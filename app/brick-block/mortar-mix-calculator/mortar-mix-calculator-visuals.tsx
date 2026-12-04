// app/brick-block/mortar-mix-calculator/mortar-mix-calculator-visuals.tsx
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

const MIX_ROWS: Array<{
  type: string;
  cement: number;
  lime: number;
  sand: number;
  strength: string;
  strengthPct: number;
  use: string;
  badgeClass: string;
}> = [
  {
    type: "Type M",
    cement: 1,
    lime: 0.25,
    sand: 3.5,
    strength: "~2,500 psi",
    strengthPct: 100,
    use: "Foundations, retaining walls, heavy loads",
    badgeClass: "bg-red-100 text-red-800 border-red-200",
  },
  {
    type: "Type S",
    cement: 1,
    lime: 0.5,
    sand: 4.5,
    strength: "~1,800 psi",
    strengthPct: 72,
    use: "Below grade, structural masonry, wind/soil loads",
    badgeClass: "bg-orange-100 text-orange-800 border-orange-200",
  },
  {
    type: "Type N",
    cement: 1,
    lime: 1,
    sand: 6,
    strength: "~750 psi",
    strengthPct: 35,
    use: "General purpose above-grade walls (most common)",
    badgeClass: "bg-blue-100 text-blue-800 border-blue-200",
  },
  {
    type: "Type O",
    cement: 1,
    lime: 2,
    sand: 9,
    strength: "~350 psi",
    strengthPct: 18,
    use: "Non-load-bearing interior walls, veneer",
    badgeClass: "bg-teal-100 text-teal-800 border-teal-200",
  },
  {
    type: "Type K",
    cement: 1,
    lime: 3,
    sand: 12,
    strength: "~75 psi",
    strengthPct: 8,
    use: "Historic restoration, soft lime-based masonry",
    badgeClass: "bg-slate-100 text-slate-700 border-slate-200",
  },
];

export function MortarMixCalculatorVisual() {
  // Use Type N (1 : 1 : 6) as the illustrative example
  const example = MIX_ROWS[2];
  const total = example.cement + example.lime + example.sand;
  const cementPct = (example.cement / total) * 100;
  const limePct = (example.lime / total) * 100;
  const sandPct = (example.sand / total) * 100;

  return (
    <Figure caption="Mortar mix = Cement + Lime + Sand + Water. The proportion (by volume) determines mortar strength, workability, and durability. Site-mix mortar uses dry ingredients that occupy more volume than the final wet mortar — the bulking factor of ~1.33 accounts for this. Choose a mix that matches the application (Type N for most above-grade walls, Type S for structural and below-grade work, Type M for high loads).">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            MORTAR MIX GUIDE
          </p>
          <p className="mt-1 text-lg font-bold text-slate-800">
            Mixing Your Own Mortar
          </p>
        </div>

        {/* 01 — Composition of Type N */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — MIX COMPOSITION (TYPE N EXAMPLE)
            </span>
            <span className="rounded-full bg-blue-100/80 px-2.5 py-0.5 text-[10px] font-semibold text-blue-800">
              BY VOLUME
            </span>
          </div>

          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
            <span className="font-mono text-slate-800">
              1 Cement : 1 Lime : 6 Sand
            </span>
            <span className="text-slate-500">{total} total parts</span>
          </div>

          {/* Proportional stacked bar */}
          <div className="mb-5 flex h-11 overflow-hidden rounded-lg border border-slate-300 bg-white">
            <div
              className="flex flex-col items-center justify-center border-r border-white/40 px-1 text-white"
              style={{ width: `${cementPct}%`, backgroundColor: "#334155" }}
              title={`Cement: ${cementPct.toFixed(1)}%`}
            >
              <span className="text-[9px] font-bold leading-tight">CEMENT</span>
              <span className="text-[8.5px] opacity-90">
                {cementPct.toFixed(1)}%
              </span>
            </div>

            <div
              className="flex flex-col items-center justify-center border-r border-white/40 px-1 text-white"
              style={{ width: `${limePct}%`, backgroundColor: "#0d9488" }}
              title={`Lime: ${limePct.toFixed(1)}%`}
            >
              <span className="text-[9px] font-bold leading-tight">LIME</span>
              <span className="text-[8.5px] opacity-90">
                {limePct.toFixed(1)}%
              </span>
            </div>

            <div
              className="flex flex-col items-center justify-center px-1 text-amber-950"
              style={{ width: `${sandPct}%`, backgroundColor: "#fde68a" }}
              title={`Sand: ${sandPct.toFixed(1)}%`}
            >
              <span className="text-[10px] font-bold tracking-wide">
                MASONRY SAND ({sandPct.toFixed(0)}%)
              </span>
            </div>
          </div>

          {/* Legend Cards */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
              <div className="mx-auto mb-1.5 h-1.5 w-8 rounded-full bg-slate-700" />
              <p className="text-xs font-bold text-slate-800">Cement</p>
              <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                1 part • Strength
              </p>
            </div>

            <div className="rounded-xl border border-teal-200/80 bg-teal-50/50 p-3 text-center">
              <div className="mx-auto mb-1.5 h-1.5 w-8 rounded-full bg-teal-600" />
              <p className="text-xs font-bold text-teal-900">Hydrated Lime</p>
              <p className="mt-0.5 text-[11px] font-medium text-teal-700/80">
                1 part • Workability
              </p>
            </div>

            <div className="rounded-xl border border-amber-200/80 bg-amber-50/60 p-3 text-center">
              <div className="mx-auto mb-1.5 h-1.5 w-8 rounded-full bg-amber-500" />
              <p className="text-xs font-bold text-amber-900">Sand</p>
              <p className="mt-0.5 text-[11px] font-medium text-amber-700/80">
                6 parts • Bulk filler
              </p>
            </div>
          </div>
        </div>

        {/* 02 — Mix types comparison */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — MORTAR TYPES (ASTM C270)
            </span>
            <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
              CEMENT : LIME : SAND
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 text-[10px] uppercase tracking-wider text-slate-500">
                <tr>
                  <th scope="col" className="pb-2.5 pr-3 font-bold">Type</th>
                  <th scope="col" className="pb-2.5 pr-3 font-bold">Ratio</th>
                  <th scope="col" className="pb-2.5 pr-3 font-bold">Compressive Strength</th>
                  <th scope="col" className="pb-2.5 font-bold">Typical Application</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MIX_ROWS.map((row) => {
                  const isDefault = row.type === "Type N";
                  return (
                    <tr
                      key={row.type}
                      className={isDefault ? "bg-blue-50/40" : undefined}
                    >
                      <th scope="row" className="py-2.5 pr-3 text-left align-middle font-normal">
                        <span
                          className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-bold ${row.badgeClass}`}
                        >
                          {row.type}
                        </span>
                      </th>
                      <td className="py-2.5 pr-3 align-middle font-mono text-[11px] font-semibold text-slate-800 whitespace-nowrap">
                        {row.cement} : {row.lime} : {row.sand}
                      </td>
                      <td className="py-2.5 pr-3 align-middle whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-14 overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full rounded-full bg-slate-700"
                              style={{ width: `${row.strengthPct}%` }}
                            />
                          </div>
                          <span className="text-[11px] font-medium text-slate-700">
                            {row.strength}
                          </span>
                        </div>
                      </td>
                      <td className="py-2.5 align-middle text-[11px] text-slate-600">
                        {row.use}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Formula box */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/40 p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Dry Ingredient Volume Formula
          </p>
          <p className="mt-2 font-mono text-sm font-bold text-slate-800 sm:text-base">
            Dry Volume = Wet Mortar Volume ×{" "}
            <span className="text-blue-700">1.33</span> (Bulking Factor)
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Ingredient Volume = Dry Volume × (Ingredient Parts ÷ Total Ratio Parts). Add waste allowance as needed.
          </p>
        </div>
      </div>
    </Figure>
  );
}