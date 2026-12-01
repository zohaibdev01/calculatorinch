// app/concrete/concrete-cost-calculator/concrete-cost-calculator-visuals.tsx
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

export function ConcreteCostVisual() {
  return (
    <Figure caption="Concrete project cost is estimated by calculating slab/pour volume (Length × Width × Depth, or direct volume input), adding a waste allowance (typically 5%–10%), multiplying order volume by unit concrete price (per yd³ or m³), and adding delivery, labor, reinforcement, or finishing extras.">
      <div className="flex flex-col items-center justify-center overflow-hidden py-2">
        <svg
          viewBox="0 0 640 390"
          className="mx-auto w-full max-w-2xl select-none"
          role="img"
          aria-label="Isometric diagram of a concrete slab pour showing length, width, thickness, and cost breakdown components"
        >
          <title>Concrete pour dimensions and cost estimation breakdown</title>
          <defs>
            <pattern id="costBlueprintGrid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="#e2e8f0"
                strokeWidth="0.75"
                strokeOpacity="0.7"
              />
            </pattern>

            <pattern id="costConcretePattern" width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="4" cy="6" r="1.2" fill="#64748b" opacity="0.22" />
              <circle cx="13" cy="5" r="0.9" fill="#475569" opacity="0.18" />
              <circle cx="17" cy="12" r="1.3" fill="#64748b" opacity="0.2" />
              <circle cx="8" cy="15" r="1.0" fill="#334155" opacity="0.16" />
              <circle cx="15" cy="18" r="1.1" fill="#64748b" opacity="0.22" />
            </pattern>

            <linearGradient id="costTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>

            <linearGradient id="costFrontGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>

            <linearGradient id="costSideGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#64748b" />
            </linearGradient>

            <filter id="costCardShadow" x="-20%" y="-20%" width="140%" height="150%">
              <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#0f172a" floodOpacity="0.12" />
            </filter>

            <filter id="costBaseShadow" x="-15%" y="-15%" width="130%" height="140%">
              <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#0f172a" floodOpacity="0.12" />
            </filter>
          </defs>

          <rect x="16" y="16" width="608" height="358" rx="12" fill="url(#costBlueprintGrid)" />

          <polygon
            points="135,235 315,145 455,215 275,305"
            fill="#0f172a"
            opacity="0.08"
            transform="translate(0, 10)"
          />

          <g filter="url(#costBaseShadow)">
            <polygon
              points="145,175 315,90 445,155 275,240"
              fill="url(#costTopGrad)"
              stroke="#94a3b8"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
            <polygon
              points="145,175 315,90 445,155 275,240"
              fill="url(#costConcretePattern)"
            />

            <line
              x1="230"
              y1="132.5"
              x2="360"
              y2="197.5"
              stroke="#94a3b8"
              strokeWidth="1"
              strokeDasharray="4,3"
            />
            <line
              x1="210"
              y1="207.5"
              x2="380"
              y2="122.5"
              stroke="#94a3b8"
              strokeWidth="1"
              strokeDasharray="4,3"
            />

            <polygon
              points="275,240 445,155 445,190 275,275"
              fill="url(#costFrontGrad)"
              stroke="#64748b"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
            <polygon
              points="275,240 445,155 445,190 275,275"
              fill="url(#costConcretePattern)"
            />

            <polygon
              points="145,175 275,240 275,275 145,210"
              fill="url(#costSideGrad)"
              stroke="#475569"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
            <polygon
              points="145,175 275,240 275,275 145,210"
              fill="url(#costConcretePattern)"
            />

            <line x1="145" y1="175" x2="315" y2="90" stroke="#ffffff" strokeWidth="1.5" strokeOpacity="0.9" />
            <line x1="145" y1="175" x2="275" y2="240" stroke="#ffffff" strokeWidth="1.5" strokeOpacity="0.9" />
          </g>

          {/* 1. LENGTH */}
          <g>
            <line x1="145" y1="168" x2="128" y2="134" stroke="#94a3b8" strokeWidth="1" />
            <line x1="315" y1="83" x2="298" y2="49" stroke="#94a3b8" strokeWidth="1" />
            <line x1="134" y1="142" x2="304" y2="57" stroke="#dc2626" strokeWidth="1.75" />
            <circle cx="134" cy="142" r="3" fill="#dc2626" />
            <circle cx="304" cy="57" r="3" fill="#dc2626" />

            <g transform="translate(178, 66)">
              <rect
                x="0"
                y="0"
                width="78"
                height="24"
                rx="12"
                fill="#ffffff"
                stroke="#fecaca"
                strokeWidth="1.25"
              />
              <text
                x="39"
                y="15.5"
                textAnchor="middle"
                fill="#dc2626"
                fontSize="10.5"
                fontWeight="700"
                fontFamily="ui-sans-serif, system-ui, sans-serif"
                letterSpacing="0.06em"
              >
                LENGTH
              </text>
            </g>
          </g>

          {/* 2. WIDTH */}
          <g>
            <line x1="275" y1="248" x2="258" y2="282" stroke="#94a3b8" strokeWidth="1" />
            <line x1="445" y1="163" x2="428" y2="197" stroke="#94a3b8" strokeWidth="1" />
            <line x1="264" y1="274" x2="434" y2="189" stroke="#dc2626" strokeWidth="1.75" />
            <circle cx="264" cy="274" r="3" fill="#dc2626" />
            <circle cx="434" cy="189" r="3" fill="#dc2626" />

            <g transform="translate(322, 236)">
              <rect
                x="0"
                y="0"
                width="72"
                height="24"
                rx="12"
                fill="#ffffff"
                stroke="#fecaca"
                strokeWidth="1.25"
              />
              <text
                x="36"
                y="15.5"
                textAnchor="middle"
                fill="#dc2626"
                fontSize="10.5"
                fontWeight="700"
                fontFamily="ui-sans-serif, system-ui, sans-serif"
                letterSpacing="0.06em"
              >
                WIDTH
              </text>
            </g>
          </g>

          {/* 3. DEPTH */}
          <g>
            <line x1="135" y1="175" x2="115" y2="175" stroke="#94a3b8" strokeWidth="1" />
            <line x1="135" y1="210" x2="115" y2="210" stroke="#94a3b8" strokeWidth="1" />
            <line x1="121" y1="175" x2="121" y2="210" stroke="#dc2626" strokeWidth="1.75" />
            <circle cx="121" cy="175" r="3" fill="#dc2626" />
            <circle cx="121" cy="210" r="3" fill="#dc2626" />

            <g transform="translate(42, 180)">
              <rect
                x="0"
                y="0"
                width="68"
                height="24"
                rx="12"
                fill="#ffffff"
                stroke="#fecaca"
                strokeWidth="1.25"
              />
              <text
                x="34"
                y="15.5"
                textAnchor="middle"
                fill="#dc2626"
                fontSize="10.5"
                fontWeight="700"
                fontFamily="ui-sans-serif, system-ui, sans-serif"
                letterSpacing="0.06em"
              >
                DEPTH
              </text>
            </g>
          </g>

          {/* 4. TOTAL COST FORMULA CALLOUT CARD */}
          <g>
            <polyline
              points="415,168 455,152 475,152"
              fill="none"
              stroke="#64748b"
              strokeWidth="1.5"
              strokeDasharray="3,3"
            />
            <circle cx="415" cy="168" r="5" fill="#dc2626" fillOpacity="0.2" />
            <circle cx="415" cy="168" r="2.75" fill="#dc2626" />

            <g transform="translate(412, 275)" filter="url(#costCardShadow)">
              <rect
                x="0"
                y="0"
                width="206"
                height="52"
                rx="10"
                fill="#ffffff"
                stroke="#e2e8f0"
                strokeWidth="1.25"
              />
              <rect x="10" y="10" width="32" height="32" rx="8" fill="#dc2626" />
              <text
                x="26"
                y="31"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="16"
                fontWeight="800"
                fontFamily="ui-sans-serif, system-ui, sans-serif"
              >
                $
              </text>

              <text
                x="52"
                y="23"
                fill="#0f172a"
                fontSize="11.5"
                fontWeight="700"
                fontFamily="ui-sans-serif, system-ui, sans-serif"
              >
                Total Project Cost
              </text>
              <text
                x="52"
                y="38"
                fill="#64748b"
                fontSize="10"
                fontWeight="500"
                fontFamily="ui-sans-serif, system-ui, sans-serif"
              >
                (Volume × Price) + Extras
              </text>
            </g>
          </g>
        </svg>
      </div>
    </Figure>
  );
}