// app/concrete/concrete-curb-calculator/concrete-curb-calculator-visuals.tsx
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

export function ConcreteCurbVisual() {
  return (
    <Figure caption="A concrete curb section is calculated by multiplying its cross-sectional area (Width × Height for standard curbs, or Curb Area + Gutter Flag Area for curb-and-gutter) by the total run length. Always add a waste allowance for spillage and corner cuts.">
      <div className="flex flex-col items-center justify-center overflow-hidden py-2">
        <svg
          viewBox="0 0 640 390"
          className="mx-auto w-full max-w-2xl select-none"
          role="img"
          aria-label="Isometric diagram of a concrete curb section showing length, curb height, and curb width dimensions"
        >
          <defs>
            <pattern
              id="curbBlueprintGrid"
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="#e2e8f0"
                strokeWidth="0.75"
                strokeOpacity="0.7"
              />
            </pattern>

            <pattern
              id="curbSpeckle"
              width="18"
              height="18"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="3" cy="5" r="0.65" fill="#64748b" opacity="0.22" />
              <circle cx="13" cy="4" r="0.5" fill="#475569" opacity="0.18" />
              <circle cx="9" cy="13" r="0.7" fill="#64748b" opacity="0.2" />
              <circle cx="16" cy="15" r="0.55" fill="#334155" opacity="0.15" />
            </pattern>

            <linearGradient id="curbTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>

            <linearGradient id="curbFaceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>

            <linearGradient id="curbSideGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#64748b" />
            </linearGradient>

            <filter
              id="curbCardShadow"
              x="-20%"
              y="-20%"
              width="140%"
              height="150%"
            >
              <feDropShadow
                dx="0"
                dy="6"
                stdDeviation="6"
                floodColor="#0f172a"
                floodOpacity="0.12"
              />
            </filter>

            <filter
              id="curbBaseShadow"
              x="-15%"
              y="-15%"
              width="130%"
              height="140%"
            >
              <feDropShadow
                dx="0"
                dy="14"
                stdDeviation="12"
                floodColor="#0f172a"
                floodOpacity="0.12"
              />
            </filter>
          </defs>

          <rect
            x="16"
            y="16"
            width="608"
            height="358"
            rx="12"
            fill="url(#curbBlueprintGrid)"
          />

          <polygon
            points="120,260 400,120 540,190 260,330"
            fill="#0f172a"
            opacity="0.08"
            transform="translate(0, 10)"
          />

          <g filter="url(#curbBaseShadow)">
            <polygon
              points="150,190 430,50 490,80 210,220"
              fill="url(#curbTopGrad)"
              stroke="#94a3b8"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
            <polygon
              points="150,190 430,50 490,80 210,220"
              fill="url(#curbSpeckle)"
            />

            <polygon
              points="210,220 490,80 490,170 210,310"
              fill="url(#curbFaceGrad)"
              stroke="#64748b"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
            <polygon
              points="210,220 490,80 490,170 210,310"
              fill="url(#curbSpeckle)"
            />

            <polygon
              points="150,190 210,220 210,310 150,280"
              fill="url(#curbSideGrad)"
              stroke="#475569"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
            <polygon
              points="150,190 210,220 210,310 150,280"
              fill="url(#curbSpeckle)"
            />

            <line
              x1="150"
              y1="190"
              x2="430"
              y2="50"
              stroke="#ffffff"
              strokeWidth="1.5"
              strokeOpacity="0.9"
            />
            <line
              x1="210"
              y1="220"
              x2="490"
              y2="80"
              stroke="#ffffff"
              strokeWidth="1.5"
              strokeOpacity="0.9"
            />
          </g>

          {/* 1. CURB LENGTH */}
          <g>
            <line
              x1="150"
              y1="182"
              x2="135"
              y2="152"
              stroke="#94a3b8"
              strokeWidth="1"
            />
            <line
              x1="430"
              y1="42"
              x2="415"
              y2="12"
              stroke="#94a3b8"
              strokeWidth="1"
            />
            <line
              x1="140"
              y1="162"
              x2="420"
              y2="22"
              stroke="#dc2626"
              strokeWidth="1.75"
            />
            <circle cx="140" cy="162" r="3" fill="#dc2626" />
            <circle cx="420" cy="22" r="3" fill="#dc2626" />

            <g transform="translate(240, 62)">
              <rect
                x="0"
                y="0"
                width="80"
                height="24"
                rx="12"
                fill="#ffffff"
                stroke="#fecaca"
                strokeWidth="1.25"
              />
              <text
                x="40"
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

          {/* 2. CURB WIDTH */}
          <g>
            <line
              x1="150"
              y1="184"
              x2="115"
              y2="201"
              stroke="#94a3b8"
              strokeWidth="1"
            />
            <line
              x1="210"
              y1="214"
              x2="175"
              y2="231"
              stroke="#94a3b8"
              strokeWidth="1"
            />
            <line
              x1="125"
              y1="196"
              x2="185"
              y2="226"
              stroke="#dc2626"
              strokeWidth="1.75"
            />
            <circle cx="125" cy="196" r="3" fill="#dc2626" />
            <circle cx="185" cy="226" r="3" fill="#dc2626" />

            <g transform="translate(90, 222)">
              <rect
                x="0"
                y="0"
                width="70"
                height="24"
                rx="12"
                fill="#ffffff"
                stroke="#fecaca"
                strokeWidth="1.25"
              />
              <text
                x="35"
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

          {/* 3. CURB HEIGHT */}
          <g>
            <line
              x1="140"
              y1="190"
              x2="120"
              y2="190"
              stroke="#94a3b8"
              strokeWidth="1"
            />
            <line
              x1="140"
              y1="280"
              x2="120"
              y2="280"
              stroke="#94a3b8"
              strokeWidth="1"
            />
            <line
              x1="126"
              y1="190"
              x2="126"
              y2="280"
              stroke="#dc2626"
              strokeWidth="1.75"
            />
            <circle cx="126" cy="190" r="3" fill="#dc2626" />
            <circle cx="126" cy="280" r="3" fill="#dc2626" />

            <g transform="translate(42, 223)">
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
                HEIGHT
              </text>
            </g>
          </g>

          {/* 4. FORMULA CALLOUT CARD */}
          <g>
            <polyline
              points="460,125 500,125 520,135"
              fill="none"
              stroke="#64748b"
              strokeWidth="1.5"
              strokeDasharray="3,3"
            />
            <circle cx="460" cy="125" r="5" fill="#dc2626" fillOpacity="0.2" />
            <circle cx="460" cy="125" r="2.75" fill="#dc2626" />

            <g transform="translate(424, 270)" filter="url(#curbCardShadow)">
              <rect
                x="0"
                y="0"
                width="192"
                height="52"
                rx="10"
                fill="#ffffff"
                stroke="#e2e8f0"
                strokeWidth="1.25"
              />
              <rect
                x="10"
                y="10"
                width="32"
                height="32"
                rx="8"
                fill="#dc2626"
              />
              <rect
                x="17"
                y="17"
                width="18"
                height="18"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.75"
                rx="2"
              />

              <text
                x="52"
                y="23"
                fill="#0f172a"
                fontSize="11.5"
                fontWeight="700"
                fontFamily="ui-sans-serif, system-ui, sans-serif"
              >
                Curb Volume
              </text>
              <text
                x="52"
                y="38"
                fill="#64748b"
                fontSize="9.5"
                fontWeight="500"
                fontFamily="ui-sans-serif, system-ui, sans-serif"
              >
                Area (Cross-Section) × Length
              </text>
            </g>
          </g>
        </svg>
      </div>
    </Figure>
  );
}