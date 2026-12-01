// app/tile/backsplash-tile-calculator/backsplash-tile-calculator-visuals.tsx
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

export function BacksplashTileCalculatorVisual() {
  return (
    <Figure caption="Backsplash tile quantity = (Length × Height - Deductions) ÷ Tile Area × (1 + Waste %). Always round up to the next whole tile or box. The standard backsplash height is 18 to 24 inches. A standard waste allowance is 10%, and 15% for diagonal or herringbone patterns.">
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            BACKSPLASH GUIDE
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-800">
            Calculating Backsplash Tile
          </h3>
        </div>

        {/* Figure 1 — Kitchen Elevation */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              01 — KITCHEN ELEVATION
            </span>
            <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
              TILE AREA
            </span>
          </div>

          <svg
            viewBox="0 0 620 315"
            className="block h-auto w-full"
            role="img"
            aria-label="Kitchen elevation showing upper cabinets, range hood, tiled backsplash area with blue length and teal height dimensions, and countertop"
          >
            <defs>
              {/* Subway Tile Running-Bond Pattern aligned to (125, 118) */}
              <pattern
                id="backsplash-tile-grid"
                x="125"
                y="118"
                width="36"
                height="18"
                patternUnits="userSpaceOnUse"
              >
                <rect width="36" height="18" fill="#cbd5e1" />
                <rect
                  x="0.75"
                  y="0.75"
                  width="16.5"
                  height="7.5"
                  rx="1"
                  fill="#f8fafc"
                />
                <rect
                  x="18.75"
                  y="0.75"
                  width="16.5"
                  height="7.5"
                  rx="1"
                  fill="#f8fafc"
                />
                <rect
                  x="9.75"
                  y="9.75"
                  width="16.5"
                  height="7.5"
                  rx="1"
                  fill="#f8fafc"
                />
                <rect
                  x="-8.25"
                  y="9.75"
                  width="16.5"
                  height="7.5"
                  rx="1"
                  fill="#f8fafc"
                />
                <rect
                  x="27.75"
                  y="9.75"
                  width="16.5"
                  height="7.5"
                  rx="1"
                  fill="#f8fafc"
                />
              </pattern>

              <marker
                id="bs-length-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#2563eb" />
              </marker>
              <marker
                id="bs-height-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="3.5"
                refY="3.5"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L7 3.5 L0 7" fill="#0d9488" />
              </marker>
            </defs>

            {/* Left Upper Cabinet */}
            <rect
              x="125"
              y="32"
              width="145"
              height="86"
              rx="3"
              fill="#e2e8f0"
              stroke="#64748b"
              strokeWidth="2"
            />
            <line
              x1="197.5"
              y1="32"
              x2="197.5"
              y2="118"
              stroke="#94a3b8"
              strokeWidth="1.5"
            />
            <line
              x1="191"
              y1="94"
              x2="191"
              y2="108"
              stroke="#64748b"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="204"
              y1="94"
              x2="204"
              y2="108"
              stroke="#64748b"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <rect
              x="161"
              y="56"
              width="73"
              height="20"
              rx="4"
              fill="#ffffff"
              fillOpacity="0.85"
            />
            <text
              x="197.5"
              y="69"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#334155"
            >
              CABINET
            </text>

            {/* Right Upper Cabinet */}
            <rect
              x="370"
              y="32"
              width="145"
              height="86"
              rx="3"
              fill="#e2e8f0"
              stroke="#64748b"
              strokeWidth="2"
            />
            <line
              x1="442.5"
              y1="32"
              x2="442.5"
              y2="118"
              stroke="#94a3b8"
              strokeWidth="1.5"
            />
            <line
              x1="436"
              y1="94"
              x2="436"
              y2="108"
              stroke="#64748b"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="449"
              y1="94"
              x2="449"
              y2="108"
              stroke="#64748b"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <rect
              x="406"
              y="56"
              width="73"
              height="20"
              rx="4"
              fill="#ffffff"
              fillOpacity="0.85"
            />
            <text
              x="442.5"
              y="69"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#334155"
            >
              CABINET
            </text>

            {/* Range Hood Chimney & Canopy */}
            <path
              d="M 304 32 H 336 V 86 L 366 104 V 116 H 274 V 104 L 304 86 Z"
              fill="#cbd5e1"
              stroke="#64748b"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <text
              x="320"
              y="109"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              letterSpacing="0.4"
              fill="#334155"
            >
              RANGE HOOD
            </text>

            {/* Tiled Backsplash Area */}
            <rect
              x="125"
              y="118"
              width="390"
              height="94"
              fill="url(#backsplash-tile-grid)"
              stroke="#475569"
              strokeWidth="2"
            />

            {/* Color-coded edge highlights linking to dimensions */}
            <line
              x1="125"
              y1="120"
              x2="125"
              y2="210"
              stroke="#0d9488"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <line
              x1="127"
              y1="212"
              x2="513"
              y2="212"
              stroke="#2563eb"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Optional Window / Outlet Deduction Callout inside Backsplash */}
            <rect
              x="414"
              y="138"
              width="62"
              height="44"
              rx="3"
              fill="#fef2f2"
              stroke="#ef4444"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <text
              x="445"
              y="158"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill="#b91c1c"
            >
              WINDOW
            </text>
            <text
              x="445"
              y="169"
              textAnchor="middle"
              fontSize="8"
              fontWeight="600"
              fill="#ef4444"
            >
              − Deduct
            </text>

            {/* Countertop */}
            <rect
              x="105"
              y="212"
              width="430"
              height="20"
              rx="3"
              fill="#cbd5e1"
              stroke="#475569"
              strokeWidth="2"
            />
            <text
              x="320"
              y="226"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              letterSpacing="0.8"
              fill="#1e293b"
            >
              COUNTERTOP
            </text>

            {/* Height Dimension (Left — Teal) */}
            <g stroke="#0d9488" strokeWidth="1.2" opacity="0.65">
              <line x1="118" y1="118" x2="92" y2="118" />
              <line x1="100" y1="212" x2="92" y2="212" />
            </g>
            <line
              x1="98"
              y1="124"
              x2="98"
              y2="206"
              stroke="#0d9488"
              strokeWidth="2"
              markerStart="url(#bs-height-arrow)"
              markerEnd="url(#bs-height-arrow)"
            />
            <rect
              x="14"
              y="152"
              width="72"
              height="26"
              rx="6"
              fill="#f0fdfa"
              stroke="#99f6e4"
              strokeWidth="1.5"
            />
            <text
              x="50"
              y="169"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.4"
              fill="#0f766e"
            >
              HEIGHT
            </text>

            {/* Length Dimension (Bottom — Blue, cleanly below countertop) */}
            <g stroke="#2563eb" strokeWidth="1.2" opacity="0.65">
              <line x1="125" y1="236" x2="125" y2="266" />
              <line x1="515" y1="236" x2="515" y2="266" />
            </g>
            <line
              x1="131"
              y1="260"
              x2="509"
              y2="260"
              stroke="#2563eb"
              strokeWidth="2"
              markerStart="url(#bs-length-arrow)"
              markerEnd="url(#bs-length-arrow)"
            />
            <rect
              x="272"
              y="247"
              width="96"
              height="26"
              rx="6"
              fill="#eff6ff"
              stroke="#bfdbfe"
              strokeWidth="1.5"
            />
            <text
              x="320"
              y="264"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.5"
              fill="#1d4ed8"
            >
              LENGTH
            </text>

            <text
              x="320"
              y="298"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="1"
              fill="#64748b"
            >
              FRONT ELEVATION — MEASURE COUNTERTOP TO UPPER CABINETS
            </text>
          </svg>
        </div>

        {/* Figure 2 — Outlets & Edge Cuts */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              02 — OUTLETS &amp; EDGE CUTS
            </span>
            <span className="rounded-full bg-red-100/80 px-2.5 py-0.5 text-[10px] font-semibold text-red-700">
              WHY YOU NEED EXTRA
            </span>
          </div>

          <svg
            viewBox="0 0 620 170"
            className="block h-auto w-full"
            role="img"
            aria-label="Diagram showing backsplash tiles notched around an electrical outlet and trimmed at the top cabinet edge"
          >
            {/* Upper Cabinet Bottom Boundary */}
            <line
              x1="115"
              y1="26"
              x2="405"
              y2="26"
              stroke="#334155"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <rect
              x="202"
              y="8"
              width="116"
              height="16"
              rx="4"
              fill="#334155"
            />
            <text
              x="260"
              y="19"
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              letterSpacing="0.6"
              fill="#ffffff"
            >
              CABINET BOTTOM
            </text>

            {/* Row 1 (Top Row — Trimmed to fit under cabinet) */}
            <rect
              x="125"
              y="32"
              width="86"
              height="28"
              rx="2"
              fill="#cbd5e1"
              stroke="#64748b"
              strokeWidth="1.5"
            />
            <rect
              x="217"
              y="32"
              width="86"
              height="28"
              rx="2"
              fill="#cbd5e1"
              stroke="#64748b"
              strokeWidth="1.5"
            />
            <rect
              x="309"
              y="32"
              width="86"
              height="28"
              rx="2"
              fill="#cbd5e1"
              stroke="#64748b"
              strokeWidth="1.5"
            />

            {/* Row 2 (Full Subway Tiles with Outlet Notch) */}
            <rect
              x="125"
              y="66"
              width="86"
              height="44"
              rx="2"
              fill="#e2e8f0"
              stroke="#94a3b8"
              strokeWidth="1.5"
            />
            <rect
              x="217"
              y="66"
              width="86"
              height="44"
              rx="2"
              fill="#e2e8f0"
              stroke="#94a3b8"
              strokeWidth="1.5"
            />
            <rect
              x="309"
              y="66"
              width="86"
              height="44"
              rx="2"
              fill="#e2e8f0"
              stroke="#94a3b8"
              strokeWidth="1.5"
            />

            {/* Electrical Outlet Box & Cutout Highlight (Red) */}
            <rect
              x="247"
              y="73"
              width="26"
              height="32"
              rx="3"
              fill="#fef2f2"
              stroke="#ef4444"
              strokeWidth="2"
              strokeDasharray="4 2"
            />
            {/* Duplex Outlet Sockets */}
            <rect
              x="254"
              y="78"
              width="12"
              height="9"
              rx="2"
              fill="#ffffff"
              stroke="#b91c1c"
              strokeWidth="1.2"
            />
            <rect
              x="254"
              y="91"
              width="12"
              height="9"
              rx="2"
              fill="#ffffff"
              stroke="#b91c1c"
              strokeWidth="1.2"
            />

            {/* Callout 1: Top Edge Trim */}
            <line
              x1="398"
              y1="46"
              x2="424"
              y2="46"
              stroke="#64748b"
              strokeWidth="1.5"
            />
            <circle cx="398" cy="46" r="2.5" fill="#64748b" />
            <text
              x="432"
              y="44"
              textAnchor="start"
              fontSize="10.5"
              fontWeight="700"
              fill="#334155"
            >
              Top Edge Cuts
            </text>
            <text
              x="432"
              y="57"
              textAnchor="start"
              fontSize="9.5"
              fontWeight="500"
              fill="#64748b"
            >
              Trimmed under cabinets
            </text>

            {/* Callout 2: Outlet Notch */}
            <polyline
              points="276,94 408,94 424,94"
              fill="none"
              stroke="#ef4444"
              strokeWidth="1.5"
            />
            <circle cx="276" cy="94" r="2.5" fill="#ef4444" />
            <text
              x="432"
              y="91"
              textAnchor="start"
              fontSize="10.5"
              fontWeight="700"
              fill="#b91c1c"
            >
              Outlet Cutouts
            </text>
            <text
              x="432"
              y="104"
              textAnchor="start"
              fontSize="9.5"
              fontWeight="500"
              fill="#ef4444"
            >
              High breakage &amp; scrap rate
            </text>

            <text
              x="310"
              y="152"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.8"
              fill="#64748b"
            >
              ORDER 10%–15% EXTRA TO COVER OUTLETS, CORNERS &amp; BREAKAGE
            </text>
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-xl border border-blue-200/80 bg-blue-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-blue-600" />
            <p className="text-xs font-bold text-blue-900">Length</p>
            <p className="mt-0.5 text-[11px] font-medium text-blue-700/80">
              ft / m
            </p>
          </div>

          <div className="rounded-xl border border-teal-200/80 bg-teal-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-teal-600" />
            <p className="text-xs font-bold text-teal-900">Height</p>
            <p className="mt-0.5 text-[11px] font-medium text-teal-700/80">
              18–24 in typical
            </p>
          </div>

          <div className="rounded-xl border border-red-200/80 bg-red-50/60 p-3 text-center">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-red-500" />
            <p className="text-xs font-bold text-red-900">Waste</p>
            <p className="mt-0.5 text-[11px] font-medium text-red-700/80">
              10% – 15%
            </p>
          </div>
        </div>

        {/* Formula */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/40 p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Backsplash Tile Formula
          </p>
          <p className="mt-2 font-mono text-sm font-bold text-slate-800 sm:text-lg">
            (
            <span className="text-blue-700">Length</span> ×{" "}
            <span className="text-teal-700">Height</span> − Deductions) ÷ Tile
            Area × (1 + <span className="text-red-600">Waste</span>)
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Divide the total tile count by the tiles per box (or net area by
            box coverage) and round up.
          </p>
        </div>
      </div>
    </Figure>
  );
}