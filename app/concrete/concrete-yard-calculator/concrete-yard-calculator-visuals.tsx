// app/concrete/concrete-yard-calculator/concrete-yard-calculator-visuals.tsx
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

function MixerTruck({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Chassis */}
      <rect x="4" y="60" width="166" height="8" rx="3" fill="#334155" />
      {/* Cab */}
      <path
        d="M 4 60 L 4 30 Q 4 22 12 22 L 42 22 Q 48 22 50 28 L 55 44 L 55 60 Z"
        fill="#dc2626"
        stroke="#7f1d1d"
        strokeWidth="1.5"
      />
      {/* Windshield */}
      <path d="M 32 27 L 45 27 L 50 42 L 32 42 Z" fill="#bfdbfe" />
      {/* Mixer Drum (tilted polygon) */}
      <polygon
        points="62,56 62,28 118,12 162,26 162,48 118,58"
        fill="#64748b"
        stroke="#334155"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Drum Stripe */}
      <line x1="102" y1="16" x2="102" y2="57" stroke="#e2e8f0" strokeWidth="4" />
      <line x1="132" y1="17" x2="132" y2="55" stroke="#334155" strokeWidth="1.5" opacity="0.5" />
      {/* Rear Hopper & Chute */}
      <polygon points="162,24 174,18 174,32 162,34" fill="#475569" />
      <line x1="168" y1="34" x2="182" y2="52" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
      {/* Wheels */}
      <circle cx="28" cy="70" r="10" fill="#1e293b" />
      <circle cx="28" cy="70" r="4.5" fill="#94a3b8" />
      <circle cx="115" cy="70" r="10" fill="#1e293b" />
      <circle cx="115" cy="70" r="4.5" fill="#94a3b8" />
      <circle cx="145" cy="70" r="10" fill="#1e293b" />
      <circle cx="145" cy="70" r="4.5" fill="#94a3b8" />
    </g>
  );
}

export function ConcreteYardCalculatorVisual() {
  return (
    <Figure caption="Cubic yards = (Length × Width × Thickness in feet) ÷ 27. For round columns, use V = π × (Diameter ÷ 2)² × Height ÷ 27. Multiply by the number of pours and add a 10% waste allowance before ordering. One cubic yard equals 27 cubic feet and weighs roughly 4,050 lb — the standard order unit for ready‑mix concrete.">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            CONCRETE GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Concrete Yard Conversion
          </h3>
        </div>

        {/* 01 — Volume → Cubic yards */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — CUBIC FEET → CUBIC YARDS
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              ÷ 27
            </span>
          </div>

          <svg
            viewBox="0 0 620 275"
            className="block h-auto w-full"
            role="img"
            aria-label="Diagram showing a concrete pour volume of 33.3 cubic feet divided by 27 to get 1.23 cubic yards"
          >
            {/* Left block — cubic feet */}
            <rect x="25" y="35" width="215" height="155" rx="14" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
            <text x="132" y="66" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="1.3" fill="#1d4ed8">
              POUR VOLUME
            </text>
            <text x="132" y="96" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1e40af">
              10′ × 10′ × 4″ slab
            </text>
            <text x="132" y="138" textAnchor="middle" fontSize="32" fontWeight="800" fill="#1d4ed8">
              33.3
            </text>
            <text x="132" y="166" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1e40af">
              cubic feet (ft³)
            </text>

            {/* ÷ symbol */}
            <text x="285" y="118" textAnchor="middle" fontSize="44" fontWeight="800" fill="#475569">
              ÷
            </text>

            {/* 27 badge */}
            <circle cx="285" cy="158" r="16" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
            <text x="285" y="163" textAnchor="middle" fontSize="13" fontWeight="800" fill="#92400e">
              27
            </text>

            {/* = symbol */}
            <text x="360" y="118" textAnchor="middle" fontSize="44" fontWeight="800" fill="#475569">
              =
            </text>

            {/* Right block — cubic yards */}
            <rect x="400" y="35" width="195" height="155" rx="14" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
            <text x="497" y="66" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="1.3" fill="#166534">
              ORDER QUANTITY
            </text>
            <text x="497" y="96" textAnchor="middle" fontSize="11" fontWeight="600" fill="#15803d">
              ready‑mix concrete
            </text>
            <text x="497" y="138" textAnchor="middle" fontSize="32" fontWeight="800" fill="#166534">
              1.23
            </text>
            <text x="497" y="166" textAnchor="middle" fontSize="11" fontWeight="600" fill="#15803d">
              cubic yards (yd³)
            </text>

            {/* Footer */}
            <text x="310" y="230" textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="1.2" fill="#94a3b8">
              1 CUBIC YARD = 27 CUBIC FEET = 0.7646 CUBIC METERS
            </text>
            <text x="310" y="250" textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="1.2" fill="#94a3b8">
              ADD 10% WASTE BEFORE ORDERING (≈ 1.36 YD³)
            </text>
          </svg>
        </div>

        {/* 02 — Truckload comparison */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — TRUCK LOADS (≈ 8–10 yd³ per truck)
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              READY‑MIX DELIVERY
            </span>
          </div>

          <svg
            viewBox="0 0 620 245"
            className="block h-auto w-full"
            role="img"
            aria-label="Illustration of ready-mix concrete trucks showing how many loads a given volume needs"
          >
            {/* Case A: small pour */}
            <text x="30" y="28" fontSize="10" fontWeight="700" letterSpacing="1" fill="#475569">
              UNDER 8 YD³ — ONE TRUCK
            </text>
            <MixerTruck x={30} y={40} scale={0.95} />
            <text x="235" y="88" fontSize="12" fontWeight="600" fill="#334155">
              ≈ 4 yd³ order → 1 truck (short load)
            </text>

            {/* Divider */}
            <line x1="30" y1="132" x2="590" y2="132" stroke="#e2e8f0" strokeWidth="1" />

            {/* Case B: multiple trucks */}
            <text x="30" y="156" fontSize="10" fontWeight="700" letterSpacing="1" fill="#475569">
              OVER 8–10 YD³ — MULTIPLE TRUCKS
            </text>
            <MixerTruck x={30} y={168} scale={0.78} />
            <MixerTruck x={190} y={168} scale={0.78} />
            <text x="360" y="208" fontSize="12" fontWeight="600" fill="#334155">
              16 yd³ order → 2 trucks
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
            <p className="text-xs font-bold text-amber-800">÷ 27</p>
            <p className="mt-1 text-[10px] text-slate-500">ft³ → yd³</p>
          </div>
          <div className="rounded-xl border border-green-100 bg-green-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-green-600" />
            <p className="text-xs font-bold text-green-800">Yards</p>
            <p className="mt-1 text-[10px] text-slate-500">order quantity</p>
          </div>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Concrete Yard Formula
          </p>
          <p className="mt-2 text-lg font-bold text-slate-800 sm:text-2xl">
            (L × W × T × Pours) × (1 + Waste) ÷ 27
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Cubic feet → cubic yards · one yard = 27 ft³ = 0.7646 m³
          </p>
        </div>
      </div>
    </Figure>
  );
}