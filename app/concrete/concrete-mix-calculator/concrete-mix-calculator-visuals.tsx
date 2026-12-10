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

export function ConcreteMixVisual() {
  return (
    <Figure caption="Dry concrete ingredients are calculated from wet concrete volume multiplied by the dry-volume factor (1.54×) plus waste, then split into Cement, Sand, and Gravel parts based on the selected mix ratio.">
      <div className="flex flex-col items-center justify-center overflow-hidden py-2">
        <svg
          viewBox="0 0 640 240"
          className="mx-auto w-full max-w-2xl select-none"
          role="img"
          aria-label="Concrete mix ratio breakdown diagram showing wet volume to dry volume split into cement, sand, and gravel"
        >
          <rect x="16" y="16" width="608" height="208" rx="12" fill="#f8fafc" stroke="#e2e8f0" />

          <g transform="translate(42, 56)">
            <rect x="0" y="0" width="160" height="128" rx="10" fill="#ffffff" stroke="#cbd5e1" />
            <text x="80" y="28" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="700">
              WET VOLUME + WASTE
            </text>
            <text x="80" y="58" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="800">
              L × W × D × (1 + w)
            </text>
            <text x="80" y="88" textAnchor="middle" fill="#dc2626" fontSize="13" fontWeight="700">
              × 1.54 Dry Factor
            </text>
            <text x="80" y="110" textAnchor="middle" fill="#64748b" fontSize="11">
              Accounts for voids &amp; compaction
            </text>
          </g>

          <line x1="214" y1="120" x2="254" y2="120" stroke="#dc2626" strokeWidth="2" />

          <g transform="translate(262, 40)">
            <rect x="0" y="0" width="336" height="44" rx="8" fill="#ffffff" stroke="#fecaca" />
            <text x="16" y="27" fill="#dc2626" fontSize="13" fontWeight="800">1. CEMENT PART</text>
            <text x="320" y="27" textAnchor="end" fill="#334155" fontSize="12" fontWeight="600">
              Dry Vol × (Cement ÷ Total Parts)
            </text>

            <rect x="0" y="56" width="336" height="44" rx="8" fill="#ffffff" stroke="#e2e8f0" />
            <text x="16" y="83" fill="#0f172a" fontSize="13" fontWeight="800">2. SAND PART</text>
            <text x="320" y="83" textAnchor="end" fill="#334155" fontSize="12" fontWeight="600">
              Dry Vol × (Sand ÷ Total Parts)
            </text>

            <rect x="0" y="112" width="336" height="44" rx="8" fill="#ffffff" stroke="#e2e8f0" />
            <text x="16" y="139" fill="#0f172a" fontSize="13" fontWeight="800">3. GRAVEL PART</text>
            <text x="320" y="139" textAnchor="end" fill="#334155" fontSize="12" fontWeight="600">
              Dry Vol × (Gravel ÷ Total Parts)
            </text>
          </g>
        </svg>
      </div>
    </Figure>
  );
}   