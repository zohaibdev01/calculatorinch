// app/tile/wall-tile-calculator/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  Home,
  Ruler,
} from "lucide-react";

import WallTileCalculatorClient from "./wall-tile-calculator-client";
import { WallTileCalculatorVisual } from "./wall-tile-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/tile/wall-tile-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Wall Tile Calculator: How Many Wall Tiles & Boxes Do I Need?";
const DESCRIPTION =
  "Estimate how many wall tiles and boxes you need for showers, backsplashes, and bathroom walls from dimensions, deducted openings, and waste.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    siteName: "Calculator Inch",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

const faqs = [
  {
    question: "How do I calculate how many wall tiles I need?",
    answer:
      "Multiply wall length by wall height to get gross wall area, subtract the area of any windows, doors, or large cabinets to get net wall area, divide net area by single tile area for base tiles, multiply by (1 + waste % ÷ 100), and round up to the next whole tile.",
  },
  {
    question: "Should I subtract windows and doors from wall tile calculations?",
    answer:
      "Yes. If you are not tiling inside a window or door opening, measure that opening's area and deduct it from gross wall area using the openings field so you do not over-order tile.",
  },
  {
    question: "What is the standard waste allowance for wall tiles?",
    answer:
      "For a straight lay on standard walls, 10% waste is common to cover perimeter cuts, corners, and breakage. For diagonal, staggered, or herringbone patterns, or tight vanity backsplashes with many cuts, 15% or more is safer.",
  },
  {
    question: "How do I account for electrical outlets on a tiled wall or backsplash?",
    answer:
      "Do not subtract small electrical outlet boxes from your wall area. Cutting tiles around outlets and switches adds trimming waste that the standard waste allowance helps cover.",
  },
  {
    question: "Do I need to account for grout lines in wall tile calculations?",
    answer:
      "For most standard wall tiles with narrow grout joints, grout spacing has a minor effect and is typically covered by your waste allowance. Very wide joints or small mosaic sheets may require slightly more margin.",
  },
  {
    question: "How do floor tiles differ from wall tiles?",
    answer:
      "Floor tiles are rated for foot traffic and abrasion resistance (PEI rating), while wall tiles are lighter and designed for vertical surfaces or backsplashes. Always check manufacturer ratings before using a wall tile on a floor.",
  },
  {
    question: "Why is it important to buy extra wall tiles from the same batch?",
    answer:
      "Tiles from different production runs or dye lots can show slight color or size differences. Keeping a few spare wall tiles from the same batch makes future spot repairs easier.",
  },
  {
    question: "Can I use this wall tile calculator in metric units?",
    answer:
      "Yes. Switch to Metric (m) to enter wall length and height in metres, openings and box coverage in square metres, and custom tile dimensions in centimetres.",
  },
];

const relatedCalculators = [
  { name: "Tile Calculator", href: "/tile/tile-calculator" },
  { name: "Floor Tile Calculator", href: "/tile/floor-tile-calculator" },
  { name: "Bathroom Tile Calculator", href: "/tile/bathroom-tile-calculator" },
  { name: "Shower Tile Calculator", href: "/tile/shower-tile-calculator" },
  { name: "Backsplash Tile Calculator", href: "/tile/backsplash-tile-calculator" },
  { name: "Tile Grout Calculator", href: "/tile/tile-grout-calculator" },
  { name: "Tile Adhesive Calculator", href: "/tile/tile-adhesive-calculator" },
  { name: "Tile Spacing Calculator", href: "/tile/tile-spacing-calculator" },
  { name: "Tile Cost Calculator", href: "/tile/tile-cost-calculator" },
];

function jsonLd() {
  const websiteId = `${SITE_URL}/#website`;
  const pageId = `${PAGE_URL}#webpage`;
  const breadcrumbId = `${PAGE_URL}#breadcrumb`;
  const appId = `${PAGE_URL}#software`;
  const faqId = `${PAGE_URL}#faq`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${SITE_URL}/`,
        name: "Calculator Inch",
      },
      {
        "@type": "WebPage",
        "@id": pageId,
        url: PAGE_URL,
        name: TITLE,
        description: DESCRIPTION,
        dateModified: "2026-12-14",
        isPartOf: { "@id": websiteId },
        about: {
          "@type": "Thing",
          name: "Wall tile quantity, net wall area, and box estimation",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Wall Tile Calculator",
        applicationCategory: "UtilityApplication",
        applicationSubCategory: "Construction Calculator",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        browserRequirements: "Requires JavaScript",
        url: PAGE_URL,
        description: DESCRIPTION,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Tile",
            item: `${SITE_URL}/tile`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Wall Tile Calculator",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };
}

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function readParam(value: string | string[] | undefined, maxLength = 32) {
  return typeof value === "string" ? value.slice(0, maxLength) : "";
}

async function CalculatorSection({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;

  return (
    <WallTileCalculatorClient
      initialLength={readParam(params.l)}
      initialHeight={readParam(params.h)}
      initialOpeningArea={readParam(params.oa)}
      initialTileSize={readParam(params.size)}
      initialCustomWidth={readParam(params.cw)}
      initialCustomLength={readParam(params.cl)}
      initialWaste={readParam(params.waste)}
      initialBoxCoverage={readParam(params.box)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function WallTileCalculatorPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const structuredData = JSON.stringify(jsonLd()).replace(/</g, "\\u003c");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />

      <div className="min-h-screen bg-slate-50 text-slate-900">
        <div className="mx-auto w-full max-w-6xl px-4 py-5 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-3">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 sm:text-sm">
              <li>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1 hover:text-red-700"
                >
                  <Home aria-hidden="true" className="h-3.5 w-3.5" />
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li>
                <Link href="/tile" className="hover:text-red-700">
                  Tile
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li
                aria-current="page"
                className="font-semibold text-slate-700"
              >
                Wall Tile Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Wall Tile Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate how many wall tiles and boxes you need for shower walls,
              backsplashes, and bathroom walls. Enter wall dimensions, deduct
              windows and doors, select a tile size, and add a waste allowance.
            </p>
          </header>

          {/* 1. CALCULATOR */}
          <section
            id="calculator"
            aria-label="Wall tile quantity calculator"
            className="mb-10 scroll-mt-6"
          >
            <Suspense
              fallback={
                <div
                  className="grid gap-5 lg:grid-cols-12"
                  aria-label="Loading calculator"
                >
                  <div className="h-[540px] animate-pulse rounded-2xl bg-white lg:col-span-5" />
                  <div className="h-[540px] animate-pulse rounded-2xl bg-slate-100 lg:col-span-7" />
                </div>
              }
            >
              <CalculatorSection searchParams={searchParams} />
            </Suspense>
          </section>

          <div className="mb-8">
            <WallTileCalculatorVisual />
          </div>

          {/* 2. QUICK ANSWER (Below Calculator, Above Article) */}
          <section
            aria-labelledby="quick-answer-heading"
            className="mb-8 rounded-xl border border-red-200 bg-red-50/70 p-4 sm:p-5 shadow-sm"
          >
            <h2
              id="quick-answer-heading"
              className="mb-2 flex items-center gap-2 font-bold text-slate-950"
            >
              <CheckCircle2
                aria-hidden="true"
                className="h-5 w-5 text-red-700"
              />
              How many wall tiles do I need?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply wall length by height to get gross wall area, subtract any
              window, door, or cabinet openings to get net wall area, divide by
              single tile area, multiply by 1 plus your waste percentage
              (typically 10% for straight lays or 15% for diagonal or
              herringbone layouts), round up to a whole tile, and divide net area
              with waste by box coverage to find how many boxes to buy.
            </p>
          </section>

          {/* 3. ARTICLE START */}
          <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <section id="how-to-calculate" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Calculator
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                How to calculate wall tiles for a room
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                A wall tile takeoff starts with the gross wall area you plan to
                tile, subtracts non-tiled openings such as windows or doors,
                divides the remaining net area by single tile coverage, and adds
                waste for cuts and corners. For multi-surface or specialized
                projects, you can also use our general{" "}
                <Link
                  href="/tile/tile-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  tile calculator
                </Link>
                ,{" "}
                <Link
                  href="/tile/shower-tile-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  shower tile calculator
                </Link>
                , or{" "}
                <Link
                  href="/tile/backsplash-tile-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  backsplash tile calculator
                </Link>
                .
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Basic formulas</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Net Wall Area = (Wall Length × Wall Height) − Opening Area
                  <br />
                  Tile Area (sq ft) = (Tile Width in inches × Tile Length in
                  inches) ÷ 144
                  <br />
                  Base Tiles = Net Wall Area ÷ Tile Area
                  <br />
                  Tiles to Buy = ceil(Base Tiles × (1 + Waste % ÷ 100))
                  <br />
                  Boxes to Buy = ceil((Net Wall Area × (1 + Waste % ÷ 100)) ÷
                  Box Coverage)
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                For example, a 5 ft × 8 ft wall has a gross area of 40 sq ft.
                Deducting a 2 ft × 3 ft (6 sq ft) window leaves 34 sq ft of net
                wall area. With 12&quot; × 12&quot; tiles (1.00 sq ft each) and
                10% waste, you need 38 tiles (34 × 1.10 = 37.4, rounded up).
              </p>
            </section>

            {/* Tile sizes table */}
            <section id="tile-sizes" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Common wall tile sizes and coverage
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Tile Size (inches)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Area per Tile (sq ft)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Tiles per 100 sq ft
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Typical Use
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        3&quot; × 6&quot; (Subway)
                      </th>
                      <td className="p-3 text-slate-600">0.125</td>
                      <td className="p-3 text-slate-600">800</td>
                      <td className="p-3 text-slate-600">
                        Kitchen backsplashes
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        4&quot; × 4&quot;
                      </th>
                      <td className="p-3 text-slate-600">0.111</td>
                      <td className="p-3 text-slate-600">900</td>
                      <td className="p-3 text-slate-600">
                        Bathroom walls, accents
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        6&quot; × 6&quot;
                      </th>
                      <td className="p-3 text-slate-600">0.25</td>
                      <td className="p-3 text-slate-600">400</td>
                      <td className="p-3 text-slate-600">Shower walls</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        12&quot; × 12&quot;
                      </th>
                      <td className="p-3 text-slate-600">1.00</td>
                      <td className="p-3 text-slate-600">100</td>
                      <td className="p-3 text-slate-600">Standard walls</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        12&quot; × 24&quot;
                      </th>
                      <td className="p-3 text-slate-600">2.00</td>
                      <td className="p-3 text-slate-600">50</td>
                      <td className="p-3 text-slate-600">
                        Modern shower walls
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Always check the box label for exact tile dimensions and box
                coverage, since nominal sizes can vary slightly from actual
                measurements.
              </p>
            </section>

            {/* Worked example */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: 10 ft × 8 ft shower wall
              </h2>
              <p className="leading-7 text-slate-700">
                Suppose you are tiling a 10 ft × 8 ft wall with
                12&quot; × 24&quot; tiles, no openings, and a 10% waste
                allowance:
              </p>
              <ul className="list-disc pl-5 mt-3 space-y-2 leading-7 text-slate-700">
                <li>
                  <strong>Gross Wall Area:</strong> 10 ft × 8 ft = 80 sq ft.
                </li>
                <li>
                  <strong>Openings Deducted:</strong> 0 sq ft →{" "}
                  <strong>Net Area:</strong> 80 sq ft.
                </li>
                <li>
                  <strong>Tile Area:</strong> (12&quot; × 24&quot;) ÷ 144 = 2.00
                  sq ft per tile.
                </li>
                <li>
                  <strong>Base Tiles:</strong> 80 sq ft ÷ 2.00 sq ft = 40
                  tiles.
                </li>
                <li>
                  <strong>Add Waste (10%):</strong> 40 × 1.10 = 44 tiles.
                </li>
                <li>
                  <strong>Boxes Needed:</strong> 88 sq ft (with waste) ÷ 10 sq
                  ft/box = 8.8 → round up to <strong>9 boxes</strong>.
                </li>
              </ul>
            </section>

            {/* Planning tips */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Tips for buying wall tile
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  Include around 10% waste for straight lays and 15% or more
                  for diagonal, staggered, or herringbone layouts.
                </li>
                <li>
                  Order all wall tiles from the same production batch to keep
                  color and shade consistent.
                </li>
                <li>
                  Keep a few spare tiles from the same box for future repairs.
                </li>
                <li>
                  Ensure proper waterproofing is in place before tiling shower
                  or wet-area walls, and estimate thinset bags with our{" "}
                  <Link
                    href="/tile/tile-adhesive-calculator"
                    className="font-semibold text-red-700 underline hover:text-red-800"
                  >
                    tile adhesive calculator
                  </Link>
                  .
                </li>
                <li>
                  Deduct large window, door, or cabinet footprints, but keep
                  small outlet cutouts inside your waste allowance.
                </li>
              </ul>
            </section>

            {/* FAQ — ALL OPEN FOR AEO / GEO */}
            <section id="faq" className="mb-10 scroll-mt-6">
              <div className="mb-4 flex items-center gap-2">
                <HelpCircle
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                <h2 className="text-xl font-bold text-slate-950">
                  Wall Tile Calculator FAQs
                </h2>
              </div>
              <div className="space-y-3">
                {faqs.map((faq) => (
                  <details
                    key={faq.question}
                    open
                    className="group rounded-xl border border-slate-200 p-4"
                  >
                    <summary className="cursor-pointer font-semibold text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600">
                      {faq.question}
                    </summary>
                    <p className="mt-3 text-sm leading-7 text-slate-700">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>

            {/* Related calculators */}
            <section id="related-calculators" className="scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <BookOpen
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                Related Tile Calculators
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Explore{" "}
                <Link
                  href="/tile"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  more tile calculators
                </Link>{" "}
                or choose one of these tools for other rooms, layouts, and
                tiling materials.
              </p>
              <ul className="grid gap-2.5 text-sm sm:grid-cols-2 lg:grid-cols-3">
                {relatedCalculators.map((calc) => (
                  <li key={calc.href}>
                    <Link
                      href={calc.href}
                      className="group flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-3 font-semibold text-slate-700 transition hover:border-red-300 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                    >
                      <span>{calc.name}</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </article>
        </div>
      </div>
    </>
  );
}