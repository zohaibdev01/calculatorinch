// app/concrete/rebar-calculator/rebar-calculator-visuals.tsx

export function RebarVisual() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-red-700">
            Slab Rebar Grid Geometry
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            Plan view with edge clearance and cross-section showing chair height &amp; 40d lap splice
          </p>
        </div>
        <span className="rounded-full border border-red-100 bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">
          2-Way Mat &middot; ASTM A615
        </span>
      </div>

      <svg
        viewBox="0 0 720 270"
        className="h-auto w-full rounded-xl border border-slate-100 bg-slate-50"
        role="img"
        aria-label="Top view of a concrete slab showing two-way rebar grid spacing with edge cover and side view showing rebar chair elevation and 40d lap splice"
      >
        {/* Center divider */}
        <line
          x1="360"
          y1="20"
          x2="360"
          y2="250"
          className="stroke-slate-200"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        {/* LEFT PANEL: PLAN VIEW */}
        <text
          x="180"
          y="30"
          textAnchor="middle"
          className="fill-slate-900 text-[13px] font-bold"
        >
          Plan View (Clear Span &amp; Grid Spacing)
        </text>

        {/* Concrete slab outline */}
        <rect
          x="52"
          y="50"
          width="256"
          height="156"
          rx="5"
          className="fill-slate-200/75 stroke-slate-500"
          strokeWidth="1.5"
        />

        {/* Edge cover dashed perimeter */}
        <rect
          x="68"
          y="66"
          width="224"
          height="124"
          fill="none"
          className="stroke-amber-500"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />

        {/* Horizontal rebar (red) */}
        <line x1="68" y1="78" x2="292" y2="78" className="stroke-red-700" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="68" y1="104" x2="292" y2="104" className="stroke-red-700" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="68" y1="130" x2="292" y2="130" className="stroke-red-700" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="68" y1="156" x2="292" y2="156" className="stroke-red-700" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="68" y1="180" x2="292" y2="180" className="stroke-red-700" strokeWidth="2.8" strokeLinecap="round" />

        {/* Vertical rebar (slate) */}
        <line x1="86" y1="66" x2="86" y2="190" className="stroke-slate-700" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="126" y1="66" x2="126" y2="190" className="stroke-slate-700" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="166" y1="66" x2="166" y2="190" className="stroke-slate-700" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="206" y1="66" x2="206" y2="190" className="stroke-slate-700" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="246" y1="66" x2="246" y2="190" className="stroke-slate-700" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="278" y1="66" x2="278" y2="190" className="stroke-slate-700" strokeWidth="2.4" strokeLinecap="round" />

        {/* Spacing callout bracket between two vertical bars */}
        <line x1="126" y1="58" x2="166" y2="58" className="stroke-red-700" strokeWidth="1.2" />
        <line x1="126" y1="54" x2="126" y2="62" className="stroke-red-700" strokeWidth="1.2" />
        <line x1="166" y1="54" x2="166" y2="62" className="stroke-red-700" strokeWidth="1.2" />
        <rect x="121" y="40" width="50" height="14" rx="3" className="fill-white" />
        <text x="146" y="50" textAnchor="middle" className="fill-red-700 text-[9.5px] font-bold">
          12&quot; o.c.
        </text>

        {/* Edge cover badge */}
        <rect x="242" y="198" width="56" height="15" rx="3" className="fill-amber-100 stroke-amber-400" strokeWidth="0.8" />
        <text x="270" y="209" textAnchor="middle" className="fill-amber-900 text-[9px] font-semibold">
          2&quot; cover
        </text>

        {/* Length dimension line */}
        <line x1="52" y1="224" x2="308" y2="224" className="stroke-slate-400" strokeWidth="1" />
        <line x1="52" y1="219" x2="52" y2="229" className="stroke-slate-400" strokeWidth="1" />
        <line x1="308" y1="219" x2="308" y2="229" className="stroke-slate-400" strokeWidth="1" />
        <text x="180" y="238" textAnchor="middle" className="fill-slate-700 text-[10.5px] font-semibold">
          Clear Span = L - (2 x Edge Cover)
        </text>
        <text x="180" y="253" textAnchor="middle" className="fill-slate-500 text-[9.5px]">
          Typical residential: #4 @ 12&quot;-18&quot; o.c. each way
        </text>

        {/* RIGHT PANEL: CROSS-SECTION */}
        <text
          x="540"
          y="30"
          textAnchor="middle"
          className="fill-slate-900 text-[13px] font-bold"
        >
          Cross-Section (Chair Height &amp; 40d Lap)
        </text>

        {/* 40d Lap callout above slab */}
        <line x1="478" y1="68" x2="594" y2="68" className="stroke-red-700" strokeWidth="1.4" />
        <line x1="478" y1="63" x2="478" y2="73" className="stroke-red-700" strokeWidth="1.4" />
        <line x1="594" y1="63" x2="594" y2="73" className="stroke-red-700" strokeWidth="1.4" />
        <rect x="476" y="45" width="120" height="17" rx="4" className="fill-red-50 stroke-red-200" strokeWidth="1" />
        <text x="536" y="57" textAnchor="middle" className="fill-red-700 text-[10px] font-bold">
          40d Lap (#4: ~20&quot;)
        </text>

        {/* Concrete slab cross-section */}
        <rect
          x="396"
          y="82"
          width="288"
          height="78"
          rx="4"
          className="fill-slate-200/80 stroke-slate-500"
          strokeWidth="1.5"
        />

        {/* Compacted gravel base */}
        <rect
          x="396"
          y="160"
          width="288"
          height="34"
          rx="2"
          className="fill-amber-100 stroke-amber-400"
          strokeWidth="1.2"
        />
        {/* Gravel dots */}
        <circle cx="420" cy="172" r="2" className="fill-amber-400/80" />
        <circle cx="458" cy="182" r="1.8" className="fill-amber-400/80" />
        <circle cx="505" cy="170" r="2" className="fill-amber-400/80" />
        <circle cx="572" cy="184" r="1.8" className="fill-amber-400/80" />
        <circle cx="634" cy="172" r="2" className="fill-amber-400/80" />
        <circle cx="662" cy="182" r="1.8" className="fill-amber-400/80" />
        <text x="540" y="182" textAnchor="middle" className="fill-amber-900 text-[10.5px] font-semibold">
          4&quot; Compacted Gravel Base
        </text>

        {/* Staggered overlapping steel bars */}
        <line
          x1="416"
          y1="117"
          x2="594"
          y2="117"
          className="stroke-red-700"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <line
          x1="478"
          y1="126"
          x2="664"
          y2="126"
          className="stroke-slate-800"
          strokeWidth="4.5"
          strokeLinecap="round"
        />

        {/* Tie wire indicators on lap */}
        <circle cx="494" cy="121.5" r="2.8" className="fill-amber-400 stroke-slate-900" strokeWidth="0.8" />
        <circle cx="578" cy="121.5" r="2.8" className="fill-amber-400 stroke-slate-900" strokeWidth="0.8" />

        {/* Rebar chairs */}
        <path
          d="M438 160 L446 118 L454 160"
          fill="none"
          className="stroke-slate-700"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M622 160 L630 127 L638 160"
          fill="none"
          className="stroke-slate-700"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Left cover arrow label */}
        <text x="410" y="102" className="fill-slate-600 text-[9px] font-semibold">
          Mid-slab depth
        </text>

        {/* Right panel legend / rules */}
        <text x="540" y="216" textAnchor="middle" className="fill-slate-700 text-[10.5px] font-semibold">
          Rebar chairs every ~16 sq ft hold steel mid-slab
        </text>
        <text x="540" y="233" textAnchor="middle" className="fill-slate-500 text-[9.5px]">
          Tie every lap splice securely in at least 2 places
        </text>
        <text x="540" y="249" textAnchor="middle" className="fill-slate-500 text-[9.5px]">
          Cover: 2&quot; slab edges &middot; 3&quot; cast against soil
        </text>
      </svg>
    </div>
  );
}