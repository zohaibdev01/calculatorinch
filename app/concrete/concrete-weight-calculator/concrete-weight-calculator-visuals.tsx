import type { ReactNode } from "react";

type FigureProps = {
  caption: string;
  children: ReactNode;
};

function Figure({ caption, children }: FigureProps) {
  return (
    <figure className="my-6 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
      <div className="bg-slate-50/50 p-3 sm:p-5">{children}</div>
      <figcaption className="border-t border-slate-100 bg-white px-4 py-3 text-xs leading-relaxed text-slate-600">
        {caption}
      </figcaption>
    </figure>
  );
}

export function ConcreteWeightVisual() {
  return (
    <Figure caption="Concrete weight equals slab or pour volume multiplied by concrete density (standard normal-weight concrete is ~4,050 lb/yd³ or ~2,400 kg/m³).">
      <div className="flex flex-col items-center justify-center overflow-hidden py-2">
        <svg
          viewBox="0 0 640 210"
          className="mx-auto w-full max-w-2xl select-none"
          role="img"
          aria-label="Concrete weight calculation diagram showing volume multiplied by density to get pounds and kilograms"
        >
          <rect x="16" y="16" width="608" height="178" rx="12" fill="#f8fafc" stroke="#e2e8f0" />
          <g transform="translate(48, 48)">
            <rect x="0" y="0" width="165" height="114" rx="10" fill="#ffffff" stroke="#cbd5e1" />
            <text x="82.5" y="34" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="700">1. VOLUME</text>
            <text x="82.5" y="64" textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="800">yd³ or m³</text>
            <text x="82.5" y="90" textAnchor="middle" fill="#64748b" fontSize="11">From L × W × D or direct</text>
          </g>
          <text x="228" y="112" textAnchor="middle" fill="#dc2626" fontSize="20" fontWeight="800">×</text>
          <g transform="translate(244, 48)">
            <rect x="0" y="0" width="165" height="114" rx="10" fill="#ffffff" stroke="#cbd5e1" />
            <text x="82.5" y="34" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="700">2. DENSITY</text>
            <text x="82.5" y="64" textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="800">4,050 lb/yd³</text>
            <text x="82.5" y="90" textAnchor="middle" fill="#64748b" fontSize="11">~2,400 kg/m³ normal mix</text>
          </g>
          <text x="424" y="112" textAnchor="middle" fill="#dc2626" fontSize="20" fontWeight="800">=</text>
          <g transform="translate(440, 48)">
            <rect x="0" y="0" width="152" height="114" rx="10" fill="#fef2f2" stroke="#fecaca" />
            <text x="76" y="34" textAnchor="middle" fill="#dc2626" fontSize="11" fontWeight="700">3. TOTAL WEIGHT</text>
            <text x="76" y="64" textAnchor="middle" fill="#450a0a" fontSize="15" fontWeight="800">lb &amp; kg</text>
            <text x="76" y="90" textAnchor="middle" fill="#7f1d1d" fontSize="11">For hauling &amp; loads</text>
          </g>
        </svg>
      </div>
    </Figure>
  );
}