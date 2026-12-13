// app/concrete/flow-fill-calculator/flow-fill-calculator-visuals.tsx

export function FlowFillVisual() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs font-bold uppercase tracking-wider text-red-600">
          Flowable Fill (CLSM) Geometry
        </p>
        <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-[11px] font-semibold text-red-700">
          Self-Leveling Backfill
        </span>
      </div>

      <svg
        viewBox="0 0 420 200"
        className="w-full rounded-xl border border-slate-100 bg-slate-50"
        role="img"
        aria-label="Diagram showing trench flow fill with pipe deduction and cylindrical tank fill"
      >
        {/* Left: Trench with Pipe */}
        <text
          x="105"
          y="22"
          textAnchor="middle"
          className="fill-slate-800 text-[11px] font-bold"
        >
          Utility Trench + Pipe Deduction
        </text>

        {/* Soil outer */}
        <rect
          x="25"
          y="36"
          width="160"
          height="120"
          rx="4"
          className="fill-amber-100/70 stroke-amber-400"
          strokeWidth="1.5"
        />

        {/* Trench Cutout filled with Flow Fill */}
        <rect
          x="55"
          y="48"
          width="100"
          height="96"
          className="fill-slate-300 stroke-slate-600"
          strokeWidth="1.5"
        />

        {/* Pipe Circle */}
        <circle
          cx="105"
          cy="112"
          r="20"
          className="fill-white stroke-red-600"
          strokeWidth="2.5"
        />
        <text
          x="105"
          y="116"
          textAnchor="middle"
          className="fill-red-700 text-[10px] font-bold"
        >
          Pipe Ø
        </text>

        {/* Labels */}
        <text
          x="105"
          y="44"
          textAnchor="middle"
          className="fill-slate-700 text-[10px] font-semibold"
        >
          Width (W)
        </text>
        <text
          x="170"
          y="98"
          textAnchor="middle"
          className="fill-slate-700 text-[10px] font-semibold"
        >
          Depth (D)
        </text>
        <text
          x="105"
          y="176"
          textAnchor="middle"
          className="fill-slate-600 text-[10px]"
        >
          Net Vol = (L × W × D) − Pipe Vol
        </text>

        {/* Divider */}
        <line
          x1="210"
          y1="20"
          x2="210"
          y2="180"
          stroke="#e2e8f0"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />

        {/* Right: Cylindrical Tank / Culvert */}
        <text
          x="315"
          y="22"
          textAnchor="middle"
          className="fill-slate-800 text-[11px] font-bold"
        >
          Tank / Culvert Void Fill
        </text>

        <rect
          x="245"
          y="64"
          width="140"
          height="68"
          rx="12"
          className="fill-slate-300 stroke-slate-600"
          strokeWidth="1.5"
        />
        <ellipse
          cx="255"
          cy="98"
          rx="10"
          ry="34"
          className="fill-slate-200 stroke-slate-600"
          strokeWidth="1.5"
        />

        <text
          x="318"
          y="102"
          textAnchor="middle"
          className="fill-slate-800 text-[10px] font-bold"
        >
          Diameter (Ø) × Length (L)
        </text>
        <text
          x="315"
          y="176"
          textAnchor="middle"
          className="fill-slate-600 text-[10px]"
        >
          Vol = π × (Ø ÷ 2)² × L
        </text>
      </svg>

      <div className="mt-4 grid grid-cols-3 gap-2.5 text-center text-xs">
        <div className="rounded-lg bg-slate-50 p-2.5">
          <p className="font-bold text-slate-900">50–150 PSI</p>
          <p className="text-slate-500">Excavatable CLSM</p>
        </div>
        <div className="rounded-lg bg-slate-50 p-2.5">
          <p className="font-bold text-slate-900">120–130 lb/ft³</p>
          <p className="text-slate-500">Typical Unit Weight</p>
        </div>
        <div className="rounded-lg bg-slate-50 p-2.5">
          <p className="font-bold text-slate-900">No Compaction</p>
          <p className="text-slate-500">Self-Consolidating</p>
        </div>
      </div>
    </div>
  );
}