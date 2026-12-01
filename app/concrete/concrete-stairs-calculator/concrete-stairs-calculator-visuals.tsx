// app/concrete/concrete-stairs-calculator/concrete-stairs-calculator-visuals.tsx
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

export function ConcreteStairsVisual() {
  return (
    <Figure caption="Sloped carriage stairs combine step triangles (0.5 × Rise × Tread) with an inclined throat slab of thickness d, while solid block fill stacks full rectangular step blocks. Both are multiplied by stair width and step count.">
      <div className="flex flex-col items-center justify-center overflow-hidden py-2">
        <svg
          viewBox="0 0 640 440"
          className="mx-auto w-full max-w-2xl select-none"
          role="img"
          aria-label="Technical diagram of concrete stairs showing rise, tread, throat depth, width, and volume formula"
        >
          <defs>
            <pattern
              id="stairBlueprintGrid"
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
              id="stairSpeckle"
              width="16"
              height="16"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="3" cy="4" r="0.6" fill="#64748b" opacity="0.2" />
              <circle cx="12" cy="3" r="0.45" fill="#475569" opacity="0.15" />
              <circle cx="8" cy="11" r="0.65" fill="#64748b" opacity="0.18" />
              <circle cx="14" cy="13" r="0.5" fill="#334155" opacity="0.12" />
            </pattern>

            <linearGradient id="stairFrontGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f1f5f9" />
              <stop offset="40%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>

            <linearGradient id="stairTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f1f5f9" />
            </linearGradient>

            <linearGradient id="stairSideGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#64748b" />
            </linearGradient>

            <filter
              id="stairShadow"
              x="-20%"
              y="-20%"
              width="140%"
              height="150%"
            >
              <feDropShadow
                dx="0"
                dy="8"
                stdDeviation="8"
                floodColor="#0f172a"
                floodOpacity="0.14"
              />
            </filter>

            <filter
              id="stairCardShadow"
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
          </defs>

          <rect
            x="16"
            y="16"
            width="608"
            height="408"
            rx="12"
            fill="url(#stairBlueprintGrid)"
          />

          <ellipse
            cx="270"
            cy="365"
            rx="180"
            ry="20"
            fill="#0f172a"
            opacity="0.06"
          />

          <g filter="url(#stairShadow)">
            <path
              d="M 420,340 L 460,300 L 460,135 L 420,175 Z"
              fill="url(#stairSideGrad)"
              stroke="#475569"
              strokeWidth="1"
              strokeLinejoin="round"
            />

            <path
              d="M 120,285 L 220,285 L 260,245 L 160,245 Z"
              fill="url(#stairTopGrad)"
              stroke="#94a3b8"
              strokeWidth="1"
              strokeLinejoin="round"
            />
            <path
              d="M 220,230 L 320,230 L 360,190 L 260,190 Z"
              fill="url(#stairTopGrad)"
              stroke="#94a3b8"
              strokeWidth="1"
              strokeLinejoin="round"
            />
            <path
              d="M 320,175 L 420,175 L 460,135 L 360,135 Z"
              fill="url(#stairTopGrad)"
              stroke="#94a3b8"
              strokeWidth="1"
              strokeLinejoin="round"
            />

            <path
              d="M 120,340 L 420,340 L 420,175 L 320,175 L 320,230 L 220,230 L 220,285 L 120,285 Z"
              fill="url(#stairFrontGrad)"
              stroke="#64748b"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />

            <path
              d="M 120,340 L 420,340 L 420,175 L 320,175 L 320,230 L 220,230 L 220,285 L 120,285 Z"
              fill="url(#stairSpeckle)"
            />

            {/* Dashed throat/carriage reference line */}
            <line
              x1="120"
              y1="312"
              x2="420"
              y2="147"
              stroke="#475569"
              strokeWidth="1.2"
              strokeDasharray="4,3"
            />

            <line
              x1="120"
              y1="340"
              x2="420"
              y2="340"
              stroke="#64748b"
              strokeWidth="1.5"
            />
            <line
              x1="120"
              y1="340"
              x2="120"
              y2="285"
              stroke="#94a3b8"
              strokeWidth="1"
            />
          </g>

          {/* 1. RISE */}
          <g>
            <line
              x1="90"
              y1="340"
              x2="120"
              y2="340"
              stroke="#94a3b8"
              strokeWidth="1"
            />
            <line
              x1="90"
              y1="285"
              x2="120"
              y2="285"
              stroke="#94a3b8"
              strokeWidth="1"
            />
            <line
              x1="95"
              y1="340"
              x2="95"
              y2="285"
              stroke="#dc2626"
              strokeWidth="1.75"
            />
            <circle cx="95" cy="340" r="2.5" fill="#dc2626" />
            <circle cx="95" cy="285" r="2.5" fill="#dc2626" />

            <g transform="translate(60, 296)">
              <rect
                x="0"
                y="0"
                width="56"
                height="22"
                rx="11"
                fill="#ffffff"
                stroke="#fecaca"
                strokeWidth="1.25"
              />
              <text
                x="28"
                y="14.5"
                textAnchor="middle"
                fill="#dc2626"
                fontSize="10"
                fontWeight="700"
                fontFamily="ui-sans-serif, system-ui, sans-serif"
                letterSpacing="0.05em"
              >
                RISE
              </text>
            </g>
          </g>

          {/* 2. TREAD */}
          <g>
            <line
              x1="120"
              y1="265"
              x2="120"
              y2="285"
              stroke="#94a3b8"
              strokeWidth="1"
            />
            <line
              x1="220"
              y1="265"
              x2="220"
              y2="285"
              stroke="#94a3b8"
              strokeWidth="1"
            />
            <line
              x1="120"
              y1="270"
              x2="220"
              y2="270"
              stroke="#dc2626"
              strokeWidth="1.75"
            />
            <circle cx="120" cy="270" r="2.5" fill="#dc2626" />
            <circle cx="220" cy="270" r="2.5" fill="#dc2626" />

            <g transform="translate(140, 240)">
              <rect
                x="0"
                y="0"
                width="64"
                height="22"
                rx="11"
                fill="#ffffff"
                stroke="#fecaca"
                strokeWidth="1.25"
              />
              <text
                x="32"
                y="14.5"
                textAnchor="middle"
                fill="#dc2626"
                fontSize="10"
                fontWeight="700"
                fontFamily="ui-sans-serif, system-ui, sans-serif"
                letterSpacing="0.05em"
              >
                TREAD
              </text>
            </g>
          </g>

          {/* 3. THROAT / CARRIAGE */}
          <g transform="translate(165, 355)">
            <rect
              x="0"
              y="0"
              width="126"
              height="22"
              rx="11"
              fill="#ffffff"
              stroke="#cbd5e1"
              strokeWidth="1.25"
            />
            <text
              x="63"
              y="14.5"
              textAnchor="middle"
              fill="#334155"
              fontSize="9.5"
              fontWeight="700"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >
              THROAT DEPTH (d)
            </text>
          </g>

          {/* 4. WIDTH */}
          <g>
            <line
              x1="420"
              y1="340"
              x2="460"
              y2="300"
              stroke="#94a3b8"
              strokeWidth="1"
            />
            <line
              x1="420"
              y1="175"
              x2="460"
              y2="135"
              stroke="#94a3b8"
              strokeWidth="1"
            />
            <line
              x1="440"
              y1="320"
              x2="440"
              y2="155"
              stroke="#059669"
              strokeWidth="1.75"
              strokeDasharray="6,3"
            />

            <g transform="translate(448, 228)">
              <rect
                x="0"
                y="0"
                width="62"
                height="22"
                rx="11"
                fill="#ffffff"
                stroke="#a7f3d0"
                strokeWidth="1.25"
              />
              <text
                x="31"
                y="14.5"
                textAnchor="middle"
                fill="#059669"
                fontSize="9.5"
                fontWeight="700"
                fontFamily="ui-sans-serif, system-ui, sans-serif"
                letterSpacing="0.05em"
              >
                WIDTH
              </text>
            </g>
          </g>

          {/* 5. FORMULA CARD */}
          <g>
            <polyline
              points="300,200 360,90 415,90"
              fill="none"
              stroke="#64748b"
              strokeWidth="1.5"
              strokeDasharray="3,3"
            />
            <circle cx="300" cy="200" r="5" fill="#dc2626" fillOpacity="0.2" />
            <circle cx="300" cy="200" r="2.75" fill="#dc2626" />

            <g transform="translate(415, 62)" filter="url(#stairCardShadow)">
              <rect
                x="0"
                y="0"
                width="202"
                height="56"
                rx="10"
                fill="#ffffff"
                stroke="#e2e8f0"
                strokeWidth="1.25"
              />
              <rect
                x="10"
                y="12"
                width="32"
                height="32"
                rx="8"
                fill="#dc2626"
              />
              <path
                d="M 18,36 L 18,30 L 24,30 L 24,24 L 30,24 L 30,18 L 36,18 L 36,36 Z"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />

              <text
                x="50"
                y="24"
                fill="#0f172a"
                fontSize="11"
                fontWeight="700"
                fontFamily="ui-sans-serif, system-ui, sans-serif"
              >
                Sloped Stair Volume
              </text>
              <text
                x="50"
                y="39"
                fill="#64748b"
                fontSize="9.5"
                fontWeight="500"
                fontFamily="ui-sans-serif, system-ui, sans-serif"
              >
                n × (0.5·R·T + √(R²+T²)·d) × W
              </text>
            </g>
          </g>
        </svg>
      </div>
    </Figure>
  );
}