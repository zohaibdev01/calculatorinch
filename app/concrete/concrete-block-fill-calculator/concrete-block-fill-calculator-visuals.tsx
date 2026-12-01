// app/concrete/concrete-block-fill-calculator/concrete-block-fill-calculator-visuals.tsx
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

export function ConcreteBlockFillVisual() {
  return (
    <Figure caption="Concrete block fill (grout volume) is calculated by taking the hollow cell capacity per CMU block (based on block thickness and core filling frequency) and multiplying by total wall area and block count. Always add a waste allowance for core overflow and spillage.">
      <div className="flex flex-col items-center justify-center overflow-hidden py-2">
        <svg
          viewBox="0 0 640 390"
          className="mx-auto w-full max-w-2xl select-none"
          role="img"
          aria-label="Isometric diagram of a concrete masonry unit (CMU) wall showing block dimensions, hollow cores, and grout fill"
        >
          <defs>
            {/* Subtle Architectural Blueprint Grid */}
            <pattern id="blockBlueprintGrid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="#e2e8f0"
                strokeWidth="0.75"
                strokeOpacity="0.7"
              />
            </pattern>

            {/* Concrete Aggregate Stipple Pattern */}
            <pattern id="blockSpeckle" width="18" height="18" patternUnits="userSpaceOnUse">
              <circle cx="3" cy="5" r="0.65" fill="#64748b" opacity="0.22" />
              <circle cx="13" cy="4" r="0.5" fill="#475569" opacity="0.18" />
              <circle cx="9" cy="13" r="0.7" fill="#64748b" opacity="0.2" />
              <circle cx="16" cy="15" r="0.55" fill="#334155" opacity="0.15" />
            </pattern>

            {/* Grout Core Fill Pattern */}
            <pattern id="groutFillPattern" width="12" height="12" patternUnits="userSpaceOnUse">
              <rect width="12" height="12" fill="#ef4444" opacity="0.15" />
              <circle cx="4" cy="4" r="0.8" fill="#dc2626" opacity="0.4" />
              <circle cx="9" cy="9" r="0.8" fill="#b91c1c" opacity="0.4" />
            </pattern>

            {/* Isometric Gradients */}
            <linearGradient id="blockTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>

            <linearGradient id="blockFaceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>

            <linearGradient id="blockSideGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#64748b" />
            </linearGradient>

            {/* Shadows */}
            <filter id="blockCardShadow" x="-20%" y="-20%" width="140%" height="150%">
              <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#0f172a" floodOpacity="0.12" />
            </filter>

            <filter id="blockBaseShadow" x="-15%" y="-15%" width="130%" height="140%">
              <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#0f172a" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Subtle Blueprint Background */}
          <rect x="16" y="16" width="608" height="358" rx="12" fill="url(#blockBlueprintGrid)" />

          {/* Ground Contact Shadow */}
          <polygon
            points="120,270 420,120 540,180 240,330"
            fill="#0f172a"
            opacity="0.08"
            transform="translate(0, 10)"
          />

          {/* ================= ISOMETRIC CMU BLOCK ================= */}
          <g filter="url(#blockBaseShadow)">
            {/* Top Outer Shell */}
            <polygon
              points="160,180 400,60 480,100 240,220"
              fill="url(#blockTopGrad)"
              stroke="#94a3b8"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
            <polygon points="160,180 400,60 480,100 240,220" fill="url(#blockSpeckle)" />

            {/* Front Longitudinal Face */}
            <polygon
              points="240,220 480,100 480,200 240,320"
              fill="url(#blockFaceGrad)"
              stroke="#64748b"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
            <polygon points="240,220 480,100 480,200 240,320" fill="url(#blockSpeckle)" />

            {/* Left Cross-Section Profile Face */}
            <polygon
              points="160,180 240,220 240,320 160,280"
              fill="url(#blockSideGrad)"
              stroke="#475569"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
            <polygon points="160,180 240,220 240,320 160,280" fill="url(#blockSpeckle)" />

            {/* Hollow Cores (Cell Opening 1 & Cell Opening 2) */}
            <polygon
              points="210,165 310,115 335,127 235,177"
              fill="url(#groutFillPattern)"
              stroke="#dc2626"
              strokeWidth="1.5"
            />
            <polygon
              points="320,110 420,60 445,72 345,122"
              fill="url(#groutFillPattern)"
              stroke="#dc2626"
              strokeWidth="1.5"
            />

            {/* Rebar Vertical Pins inside Cores */}
            <line x1="272" y1="146" x2="272" y2="246" stroke="#b91c1c" strokeWidth="2" strokeDasharray="3,2" />
            <line x1="382" y1="91" x2="382" y2="191" stroke="#b91c1c" strokeWidth="2" strokeDasharray="3,2" />

            {/* Crisp Rim Highlights */}
            <line x1="160" y1="180" x2="400" y2="60" stroke="#ffffff" strokeWidth="1.5" strokeOpacity="0.9" />
            <line x1="240" y1="220" x2="480" y2="100" stroke="#ffffff" strokeWidth="1.5" strokeOpacity="0.9" />
          </g>

          {/* ================= DIMENSION LINES ================= */}

          {/* 1. WALL/BLOCK LENGTH */}
          <g>
            <line x1="240" y1="228" x2="225" y2="258" stroke="#94a3b8" strokeWidth="1" />
            <line x1="480" y1="108" x2="465" y2="138" stroke="#94a3b8" strokeWidth="1" />
            <line x1="230" y1="248" x2="470" y2="128" stroke="#dc2626" strokeWidth="1.75" />
            <circle cx="230" cy="248" r="3" fill="#dc2626" />
            <circle cx="470" cy="128" r="3" fill="#dc2626" />

            <g transform="translate(310, 198)">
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

          {/* 2. BLOCK THICKNESS / WIDTH */}
          <g>
            <line x1="160" y1="174" x2="130" y2="189" stroke="#94a3b8" strokeWidth="1" />
            <line x1="240" y1="214" x2="210" y2="229" stroke="#94a3b8" strokeWidth="1" />
            <line x1="140" y1="184" x2="220" y2="224" stroke="#dc2626" strokeWidth="1.75" />
            <circle cx="140" cy="184" r="3" fill="#dc2626" />
            <circle cx="220" cy="224" r="3" fill="#dc2626" />

            <g transform="translate(110, 212)">
              <rect
                x="0"
                y="0"
                width="84"
                height="24"
                rx="12"
                fill="#ffffff"
                stroke="#fecaca"
                strokeWidth="1.25"
              />
              <text
                x="42"
                y="15.5"
                textAnchor="middle"
                fill="#dc2626"
                fontSize="10.5"
                fontWeight="700"
                fontFamily="ui-sans-serif, system-ui, sans-serif"
                letterSpacing="0.06em"
              >
                THICKNESS
              </text>
            </g>
          </g>

          {/* 3. WALL HEIGHT */}
          <g>
            <line x1="150" y1="180" x2="130" y2="180" stroke="#94a3b8" strokeWidth="1" />
            <line x1="150" y1="280" x2="130" y2="280" stroke="#94a3b8" strokeWidth="1" />
            <line x1="136" y1="180" x2="136" y2="280" stroke="#dc2626" strokeWidth="1.75" />
            <circle cx="136" cy="180" r="3" fill="#dc2626" />
            <circle cx="136" cy="280" r="3" fill="#dc2626" />

            <g transform="translate(52, 223)">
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

          {/* ================= VOLUME FORMULA CALLOUT CARD ================= */}
          <g>
            <polyline
              points="335,127 380,140 430,140"
              fill="none"
              stroke="#64748b"
              strokeWidth="1.5"
              strokeDasharray="3,3"
            />
            <circle cx="335" cy="127" r="5" fill="#dc2626" fillOpacity="0.2" />
            <circle cx="335" cy="127" r="2.75" fill="#dc2626" />

            <g transform="translate(420, 260)" filter="url(#blockCardShadow)">
              <rect
                x="0"
                y="0"
                width="196"
                height="52"
                rx="10"
                fill="#ffffff"
                stroke="#e2e8f0"
                strokeWidth="1.25"
              />
              <rect x="10" y="10" width="32" height="32" rx="8" fill="#dc2626" />
              <path
                d="M 18 18 H 34 V 34 H 18 Z M 22 18 V 34 M 30 18 V 34"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.5"
              />

              <text
                x="52"
                y="23"
                fill="#0f172a"
                fontSize="11.5"
                fontWeight="700"
                fontFamily="ui-sans-serif, system-ui, sans-serif"
              >
                Grout Fill Volume
              </text>
              <text
                x="52"
                y="38"
                fill="#64748b"
                fontSize="10"
                fontWeight="500"
                fontFamily="ui-sans-serif, system-ui, sans-serif"
              >
                Blocks × Grout Vol per Core Cell
              </text>
            </g>
          </g>
        </svg>
      </div>
    </Figure>
  );
}