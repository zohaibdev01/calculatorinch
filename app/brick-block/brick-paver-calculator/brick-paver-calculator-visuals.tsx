// app/brick-block/brick-paver-calculator/brick-paver-calculator-visuals.tsx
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

export function BrickPaverCalculatorVisual() {
  return (
    <Figure caption="Paver project guide: Paver count = Project area ÷ (paver face + joint)² × waste factor. Base gravel = area × depth ÷ 324 × compaction factor. Bedding sand = area × depth ÷ 324 (loose). Polymeric sand and edge restraint are estimated separately. Diagrams are not to scale.">
      <div className="mx-auto w-full max-w-3xl">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            PAVER PROJECT GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">Layout, Base &amp; Materials</h3>
        </div>

        {/* 01 — Project layout with paver pattern */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">01 — PROJECT AREA &amp; PAVER PATTERN</span>
            <span className="text-[10px] font-medium text-slate-400">LENGTH × WIDTH</span>
          </div>

          <svg
            viewBox="0 0 620 320"
            className="block h-auto w-full"
            role="img"
            aria-label="Rectangular patio showing length, width, and a running bond paver pattern"
          >
            <defs>
              <pattern id="bp-running" width="64" height="32" patternUnits="userSpaceOnUse">
                <rect width="64" height="32" fill="#e2e8f0" />
                <rect x="1" y="1" width="30" height="14" rx="1.5" fill="#c47752" stroke="#a85d3d" strokeWidth="0.8" />
                <rect x="33" y="1" width="30" height="14" rx="1.5" fill="#b96846" stroke="#a85d3d" strokeWidth="0.8" />
                <rect x="-15" y="17" width="30" height="14" rx="1.5" fill="#b96846" stroke="#a85d3d" strokeWidth="0.8" />
                <rect x="17" y="17" width="30" height="14" rx="1.5" fill="#c47752" stroke="#a85d3d" strokeWidth="0.8" />
                <rect x="49" y="17" width="30" height="14" rx="1.5" fill="#b96846" stroke="#a85d3d" strokeWidth="0.8" />
              </pattern>
              <marker id="bp-len-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto-start-reverse">
                <path d="M0 0 L7 3.5 L0 7" fill="#2563eb" />
              </marker>
              <marker id="bp-wid-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto-start-reverse">
                <path d="M0 0 L7 3.5 L0 7" fill="#0d9488" />
              </marker>
            </defs>

            {/* Length dimension */}
            <line x1="140" y1="49" x2="480" y2="49" stroke="#2563eb" strokeWidth="2" markerStart="url(#bp-len-arrow)" markerEnd="url(#bp-len-arrow)" />
            <rect x="240" y="25" width="140" height="27" rx="6" fill="#eff6ff" />
            <text x="310" y="43" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1d4ed8">LENGTH</text>

            {/* Width dimension */}
            <line x1="115" y1="95" x2="115" y2="250" stroke="#0d9488" strokeWidth="2" markerStart="url(#bp-wid-arrow)" markerEnd="url(#bp-wid-arrow)" />
            <rect x="40" y="160" width="84" height="27" rx="6" fill="#f0fdfa" />
            <text x="82" y="178" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f766e">WIDTH</text>

            {/* Patio area with running bond pattern */}
            <rect x="140" y="95" width="340" height="155" fill="url(#bp-running)" stroke="#9a5b42" strokeWidth="2" rx="2" />
            <rect x="145" y="100" width="330" height="145" fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.4" />

            {/* Area label */}
            <rect x="215" y="155" width="190" height="40" rx="8" fill="#ffffff" fillOpacity="0.92" stroke="#e2e8f0" />
            <text x="310" y="173" textAnchor="middle" fontSize="14" fontWeight="700" fill="#334155">AREA = L × W</text>
            <text x="310" y="187" textAnchor="middle" fontSize="9" fontWeight="600" letterSpacing="1" fill="#64748b">RUNNING BOND SHOWN</text>

            <text x="310" y="292" textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="1.3" fill="#94a3b8">PLAN VIEW — NOT TO SCALE</text>
          </svg>
        </div>

        {/* 02 — Cross-section: base layers */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">02 — PAVER CROSS-SECTION (LAYERS)</span>
            <span className="text-[10px] font-medium text-slate-400">BASE + SAND + PAVER</span>
          </div>

          <svg
            viewBox="0 0 620 230"
            className="block h-auto w-full"
            role="img"
            aria-label="Cross-section showing compacted gravel base, bedding sand, and paver layer"
          >
            {/* Subgrade */}
            <rect x="90" y="170" width="440" height="40" fill="#d6c3a5" stroke="#b8a07f" strokeWidth="1.5" />
            <text x="310" y="195" textAnchor="middle" fontSize="11" fontWeight="600" fill="#7c5e3c">COMPACTED SUBGRADE</text>

            {/* Base gravel */}
            <rect x="90" y="105" width="440" height="65" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.5" />
            {/* Gravel texture dots */}
            <g fill="#64748b" opacity="0.5">
              <circle cx="120" cy="125" r="2.5" /><circle cx="160" cy="140" r="2.5" /><circle cx="200" cy="120" r="2.5" />
              <circle cx="240" cy="145" r="2.5" /><circle cx="280" cy="125" r="2.5" /><circle cx="320" cy="142" r="2.5" />
              <circle cx="360" cy="122" r="2.5" /><circle cx="400" cy="145" r="2.5" /><circle cx="440" cy="125" r="2.5" />
              <circle cx="480" cy="142" r="2.5" />
            </g>
            <text x="310" y="143" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">COMPACTED BASE GRAVEL</text>

            {/* Bedding sand */}
            <rect x="90" y="88" width="440" height="17" fill="#fde68a" stroke="#d97706" strokeWidth="1.2" />
            <text x="310" y="100" textAnchor="middle" fontSize="9" fontWeight="700" fill="#92400e">BEDDING SAND (SCREEDED)</text>

            {/* Pavers */}
            <rect x="90" y="52" width="440" height="36" fill="#c47752" stroke="#9a5b42" strokeWidth="2" />
            <g stroke="#a85d3d" strokeWidth="1.5">
              <line x1="145" y1="52" x2="145" y2="88" />
              <line x1="200" y1="52" x2="200" y2="88" />
              <line x1="255" y1="52" x2="255" y2="88" />
              <line x1="310" y1="52" x2="310" y2="88" />
              <line x1="365" y1="52" x2="365" y2="88" />
              <line x1="420" y1="52" x2="420" y2="88" />
              <line x1="475" y1="52" x2="475" y2="88" />
            </g>
            <text x="310" y="75" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fef3c7">PAVERS</text>

            {/* Depth labels */}
            <text x="560" y="70" fontSize="10" fontWeight="700" fill="#9a5b42">PAVER</text>
            <text x="560" y="97" fontSize="10" fontWeight="700" fill="#b45309">SAND</text>
            <text x="560" y="140" fontSize="10" fontWeight="700" fill="#334155">BASE</text>
            <text x="560" y="192" fontSize="10" fontWeight="700" fill="#7c5e3c">SOIL</text>

            <text x="310" y="222" textAnchor="middle" fontSize="9" fontWeight="600" letterSpacing="1.2" fill="#94a3b8">CROSS-SECTION — NOT TO SCALE</text>
          </svg>
        </div>

        {/* 03 — Pattern waste comparison */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">03 — LAYING PATTERNS &amp; WASTE</span>
            <span className="text-[10px] font-medium text-slate-400">CUT ALLOWANCE</span>
          </div>

          <svg
            viewBox="0 0 620 170"
            className="block h-auto w-full"
            role="img"
            aria-label="Comparison of running bond, herringbone, and diagonal paver patterns with waste percentages"
          >
            {/* Running bond */}
            <g>
              <rect x="30" y="30" width="150" height="80" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" rx="3" />
              <g fill="#c47752" stroke="#a85d3d" strokeWidth="0.8">
                <rect x="34" y="34" width="44" height="16" rx="1" /><rect x="82" y="34" width="44" height="16" rx="1" /><rect x="130" y="34" width="44" height="16" rx="1" />
                <rect x="34" y="54" width="44" height="16" rx="1" /><rect x="82" y="54" width="44" height="16" rx="1" /><rect x="130" y="54" width="44" height="16" rx="1" />
                <rect x="34" y="74" width="44" height="16" rx="1" /><rect x="82" y="74" width="44" height="16" rx="1" /><rect x="130" y="74" width="44" height="16" rx="1" />
              </g>
              <text x="105" y="130" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">RUNNING BOND</text>
              <text x="105" y="148" textAnchor="middle" fontSize="10" fill="#64748b">~5% waste</text>
            </g>

            {/* Herringbone */}
            <g>
              <rect x="235" y="30" width="150" height="80" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" rx="3" />
              <g fill="#c47752" stroke="#a85d3d" strokeWidth="0.8">
                <rect x="240" y="34" width="44" height="16" rx="1" /><rect x="288" y="34" width="16" height="44" rx="1" />
                <rect x="308" y="34" width="44" height="16" rx="1" /><rect x="356" y="34" width="16" height="44" rx="1" />
                <rect x="240" y="54" width="16" height="44" rx="1" /><rect x="260" y="54" width="44" height="16" rx="1" />
                <rect x="308" y="54" width="16" height="44" rx="1" /><rect x="328" y="54" width="44" height="16" rx="1" />
              </g>
              <text x="310" y="130" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">HERRINGBONE</text>
              <text x="310" y="148" textAnchor="middle" fontSize="10" fill="#64748b">~10% waste</text>
            </g>

            {/* Diagonal */}
            <g>
              <rect x="440" y="30" width="150" height="80" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" rx="3" />
              <g fill="#c47752" stroke="#a85d3d" strokeWidth="0.8" transform="rotate(45 515 70)">
                <rect x="465" y="55" width="44" height="16" rx="1" /><rect x="513" y="55" width="44" height="16" rx="1" />
                <rect x="465" y="75" width="44" height="16" rx="1" /><rect x="513" y="75" width="44" height="16" rx="1" />
              </g>
              <text x="515" y="130" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">DIAGONAL 45°</text>
              <text x="515" y="148" textAnchor="middle" fontSize="10" fill="#64748b">~15% waste</text>
            </g>
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-5 grid grid-cols-4 gap-2 sm:gap-3">
          <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-blue-600" />
            <p className="text-[11px] font-bold text-blue-800">Length</p>
            <p className="mt-1 text-[10px] text-slate-500">ft / m</p>
          </div>
          <div className="rounded-xl border border-teal-100 bg-teal-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-teal-600" />
            <p className="text-[11px] font-bold text-teal-800">Width</p>
            <p className="mt-1 text-[10px] text-slate-500">ft / m</p>
          </div>
          <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-amber-500" />
            <p className="text-[11px] font-bold text-amber-800">Base</p>
            <p className="mt-1 text-[10px] text-slate-500">in / mm</p>
          </div>
          <div className="rounded-xl border border-violet-100 bg-violet-50/50 p-3 text-center">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-violet-600" />
            <p className="text-[11px] font-bold text-violet-800">Sand</p>
            <p className="mt-1 text-[10px] text-slate-500">in / mm</p>
          </div>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Paver Quantity Formula</p>
          <p className="mt-2 text-lg font-bold text-slate-800 sm:text-2xl">Area ÷ Paver Coverage × Waste</p>
          <p className="mt-2 text-xs text-slate-500">
            Base and sand volumes = Area × Depth ÷ 324 (with compaction for base only).
          </p>
        </div>
      </div>
    </Figure>
  );
}