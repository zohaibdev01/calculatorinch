// app/concrete/fence-post-concrete-calculator/fence-post-concrete-calculator-visuals.tsx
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

export function FencePostConcreteVisual() {
  return (
    <Figure caption="Fence post hole cross-section: concrete fill depth equals total hole depth minus the 4–6 in gravel drainage base, with post displacement subtracted and the top sloped (crowned) to shed water.">
      <div className="flex flex-col items-center justify-center overflow-hidden py-2">
        <svg
          viewBox="0 0 640 390"
          className="mx-auto w-full max-w-2xl select-none"
          role="img"
          aria-label="Cross-section diagram of a fence post set in concrete over a gravel drainage base, showing hole diameter, concrete fill depth, and gravel depth"
        >
          <title>Fence post concrete hole cross-section and dimensions</title>
          <defs>
            <pattern id="fpGrid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="#e2e8f0"
                strokeWidth="0.75"
                strokeOpacity="0.7"
              />
            </pattern>

            <pattern id="fpConcreteTex" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="4" cy="5" r="1.2" fill="#475569" opacity="0.22" />
              <circle cx="13" cy="4" r="0.9" fill="#334155" opacity="0.18" />
              <circle cx="16" cy="13" r="1.3" fill="#475569" opacity="0.2" />
              <circle cx="7" cy="15" r="1" fill="#334155" opacity="0.18" />
            </pattern>

            <pattern id="fpGravelTex" width="18" height="14" patternUnits="userSpaceOnUse">
              <ellipse cx="4" cy="5" rx="3" ry="2" fill="#94a3b8" opacity="0.65" />
              <ellipse cx="13" cy="4" rx="2.6" ry="1.8" fill="#64748b" opacity="0.55" />
              <ellipse cx="9" cy="11" rx="3.2" ry="2" fill="#cbd5e1" opacity="0.75" />
              <ellipse cx="15" cy="11" rx="2" ry="1.6" fill="#64748b" opacity="0.5" />
            </pattern>

            <linearGradient id="fpWoodGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d97706" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>

            <linearGradient id="fpConcreteGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#cbd5e1" />
              <stop offset="50%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>

            <filter id="fpShadow" x="-15%" y="-15%" width="130%" height="140%">
              <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#0f172a" floodOpacity="0.1" />
            </filter>
          </defs>

          {/* Blueprint Grid */}
          <rect x="16" y="16" width="608" height="358" rx="12" fill="url(#fpGrid)" />

          {/* Soil Background below ground line */}
          <rect x="70" y="132" width="380" height="218" rx="8" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1" />

          {/* Ground Line */}
          <line x1="56" y1="132" x2="466" y2="132" stroke="#16a34a" strokeWidth="2.5" />
          <text
            x="82"
            y="124"
            fill="#15803d"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            GROUND LEVEL
          </text>

          {/* Hole Cutout + Concrete Collar (with crowned top) */}
          <g>
            {/* Concrete body */}
            <path
              d="M 190 132 L 236 125 L 284 125 L 330 132 L 330 288 L 190 288 Z"
              fill="url(#fpConcreteGrad)"
              stroke="#64748b"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M 190 132 L 236 125 L 284 125 L 330 132 L 330 288 L 190 288 Z"
              fill="url(#fpConcreteTex)"
            />

            {/* Gravel Base (4-6 in) */}
            <rect
              x="190"
              y="288"
              width="140"
              height="44"
              fill="#e2e8f0"
              stroke="#64748b"
              strokeWidth="1.5"
            />
            <rect x="190" y="288" width="140" height="44" fill="url(#fpGravelTex)" />
          </g>

          {/* Fence Post (4x4 actual 3.5") */}
          <g>
            <rect
              x="236"
              y="38"
              width="48"
              height="250"
              fill="url(#fpWoodGrad)"
              stroke="#92400e"
              strokeWidth="1.5"
            />
            {/* Wood grain lines */}
            <line x1="248" y1="44" x2="248" y2="282" stroke="#92400e" strokeWidth="0.8" strokeOpacity="0.35" />
            <line x1="262" y1="44" x2="262" y2="282" stroke="#92400e" strokeWidth="0.8" strokeOpacity="0.35" />
            <line x1="274" y1="44" x2="274" y2="282" stroke="#92400e" strokeWidth="0.8" strokeOpacity="0.35" />
            {/* Post label */}
            <rect x="230" y="64" width="60" height="22" rx="11" fill="#ffffff" stroke="#fde68a" strokeWidth="1.25" />
            <text
              x="260"
              y="78.5"
              textAnchor="middle"
              fill="#92400e"
              fontSize="10"
              fontWeight="700"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >
              4×4 POST
            </text>
          </g>

          {/* Hole Diameter Dimension (top/bottom) */}
          <g>
            <line x1="190" y1="336" x2="190" y2="352" stroke="#94a3b8" strokeWidth="1" />
            <line x1="330" y1="336" x2="330" y2="352" stroke="#94a3b8" strokeWidth="1" />
            <line x1="190" y1="346" x2="330" y2="346" stroke="#dc2626" strokeWidth="1.75" />
            <circle cx="190" cy="346" r="3" fill="#dc2626" />
            <circle cx="330" cy="346" r="3" fill="#dc2626" />
            <rect x="196" y="352" width="128" height="20" rx="10" fill="#ffffff" stroke="#fecaca" strokeWidth="1.25" />
            <text
              x="260"
              y="365.5"
              textAnchor="middle"
              fill="#dc2626"
              fontSize="10"
              fontWeight="700"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >
              HOLE DIA (3× POST)
            </text>
          </g>

          {/* Fill Depth Dimension (Right of Concrete) */}
          <g>
            <line x1="335" y1="132" x2="354" y2="132" stroke="#94a3b8" strokeWidth="1" />
            <line x1="335" y1="288" x2="354" y2="288" stroke="#94a3b8" strokeWidth="1" />
            <line x1="348" y1="132" x2="348" y2="288" stroke="#dc2626" strokeWidth="1.75" />
            <circle cx="348" cy="132" r="3" fill="#dc2626" />
            <circle cx="348" cy="288" r="3" fill="#dc2626" />
            <rect x="358" y="196" width="96" height="24" rx="12" fill="#ffffff" stroke="#fecaca" strokeWidth="1.25" />
            <text
              x="406"
              y="211.5"
              textAnchor="middle"
              fill="#dc2626"
              fontSize="10"
              fontWeight="700"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >
              FILL DEPTH
            </text>
          </g>

          {/* Gravel Depth Dimension */}
          <g>
            <line x1="335" y1="332" x2="354" y2="332" stroke="#94a3b8" strokeWidth="1" />
            <line x1="348" y1="288" x2="348" y2="332" stroke="#0f172a" strokeWidth="1.75" />
            <circle cx="348" cy="288" r="2.75" fill="#0f172a" />
            <circle cx="348" cy="332" r="2.75" fill="#0f172a" />
            <rect x="358" y="298" width="96" height="24" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.25" />
            <text
              x="406"
              y="313.5"
              textAnchor="middle"
              fill="#334155"
              fontSize="10"
              fontWeight="700"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >
              GRAVEL 4–6&quot;
            </text>
          </g>

          {/* Formula Summary Card */}
          <g transform="translate(468, 128)" filter="url(#fpShadow)">
            <rect x="0" y="0" width="144" height="74" rx="10" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.25" />
            <text
              x="12"
              y="22"
              fill="#0f172a"
              fontSize="11"
              fontWeight="700"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >
              Net Concrete / Post
            </text>
            <text
              x="12"
              y="40"
              fill="#dc2626"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="ui-monospace, monospace"
            >
              Hole − Post + 10%
            </text>
            <text
              x="12"
              y="58"
              fill="#64748b"
              fontSize="9.5"
              fontWeight="500"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >
              Rounds up per post
            </text>
          </g>
        </svg>
      </div>
    </Figure>
  );
}