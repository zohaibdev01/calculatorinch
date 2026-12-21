// app/tile/bathroom-tile-calculator/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronRight,
  DollarSign,
  HelpCircle,
  Home,
  Ruler,
} from "lucide-react";

import BathroomTileCalculatorClient from "./bathroom-tile-calculator-client";
import { BathroomTileCalculatorVisual } from "./bathroom-tile-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/tile/bathroom-tile-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Bathroom Tile Calculator: Floor, Wall Tiles, Dimensions & Cost";
const DESCRIPTION =
  "Calculate how many tiles and boxes you need for bathroom floors and walls. Enter bathroom dimensions, deduct doors or vanities, add 10%–15% waste, and check 2026 cost estimates.";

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
    question: "How do I calculate how many tiles I need for a bathroom?",
    answer:
      "Measure bathroom floor area (length × width) and any wall area you plan to tile (length × height), deduct doors, windows, or large openings, add floor and net wall areas together, divide by single tile area for base tiles, multiply by (1 + waste % ÷ 100), and round up.",
  },
  {
    question: "How much does it cost to tile a bathroom floor in 2026?",
    answer:
      "DIY ceramic or porcelain bathroom floor tile materials typically cost $3 to $8 per sq ft (plus thinset mortar and grout). Professional bathroom floor tile installation averages $10 to $20 per sq ft—or roughly $400 to $900 for a standard 40 sq ft (5×8 ft) bathroom floor.",
  },
  {
    question: "What are standard bathroom tile dimensions?",
    answer:
      "Popular bathroom floor tile dimensions include 12×12, 12×24, and 24×24 inches for main floors, while 2×2-inch mosaic sheets are standard for wet shower floors. For bathroom walls, 3×6 subway tiles and 12×24 porcelain panels are most common.",
  },
  {
    question: "How do I measure a bathroom floor and walls for tile?",
    answer:
      "Measure floor length and width at the widest points, then measure each tiled wall's width and height (or sum wall lengths and multiply by height). Deduct window and door openings, and keep small shower valve or outlet cutouts inside your waste allowance.",
  },
  {
    question: "Should I use the same tile for the bathroom floor and walls?",
    answer:
      "Many remodels use larger or slip-rated tiles on the floor and smaller or decorative tiles on shower or accent walls. If you use one tile across both, enter floor and wall dimensions together; if using different tiles, run a separate calculation for each tile size.",
  },
  {
    question: "How much waste allowance should I add for a bathroom?",
    answer:
      "Add about 10% for a straight lay and 15% or more for diagonal, staggered, or herringbone layouts. Bathrooms often have extra cuts around toilets, vanities, niches, and corners, so a healthy waste margin helps prevent shortages.",
  },
  {
    question: "Do I need to tile under the vanity or behind the toilet?",
    answer:
      "Tiling behind the toilet and under a vanity is commonly recommended for clean edges and easier future fixture changes. If you skip tiling under a vanity, you can deduct its footprint; if you tile behind the toilet, keep that area in your measurement.",
  },
  {
    question: "Do I need to account for grout lines in bathroom tile calculations?",
    answer:
      "For most standard bathroom tiles with narrow grout joints, grout spacing has a minor impact and is generally covered by your waste allowance. Very wide joints or small mosaic sheets may warrant extra margin.",
  },
  {
    question: "How do floor tiles differ from wall tiles?",
    answer:
      "Floor tiles are built to handle foot traffic and wear, whereas wall tiles are typically lighter and intended for vertical walls or backsplashes. Always check manufacturer ratings before installing any tile on a floor.",
  },
  {
    question: "Can I use this bathroom tile calculator in metric units?",
    answer:
      "Yes. Switch to Metric (m) to enter room and wall dimensions in metres, openings and box coverage in square metres, and custom tile dimensions in centimetres.",
  },
];

const relatedCalculators = [
  { name: "Tile Calculator", href: "/tile/tile-calculator" },
  { name: "Floor Tile Calculator", href: "/tile/floor-tile-calculator" },
  { name: "Wall Tile Calculator", href: "/tile/wall-tile-calculator" },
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
          name: "Bathroom floor and wall tile quantity, dimensions, and box estimation",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Bathroom Tile Calculator",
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
            name: "Bathroom Tile Calculator",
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
    <BathroomTileCalculatorClient
      initialFloorLength={readParam(params.fl)}
      initialFloorWidth={readParam(params.fw)}
      initialWallLength={readParam(params.wl)}
      initialWallHeight={readParam(params.wh)}
      initialDeductArea={readParam(params.da)}
      initialTileSize={readParam(params.size)}
      initialCustomWidth={readParam(params.cw)}
      initialCustomLength={readParam(params.cl)}
      initialWaste={readParam(params.waste)}
      initialBoxCoverage={readParam(params.box)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function BathroomTileCalculatorPage({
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
                Bathroom Tile Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Bathroom Tile Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate how many tiles and boxes you need for your bathroom
              floor and walls. Enter floor and wall dimensions, deduct doors and
              windows, pick a tile size, and add a waste allowance.
            </p>
          </header>

          {/* 1. CALCULATOR */}
          <section
            id="calculator"
            aria-label="Bathroom tile quantity calculator"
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
            <BathroomTileCalculatorVisual />
          </div>

          {/* 2. QUICK ANSWER */}
          <section
            aria-labelledby="quick-answer-heading"
            className="mb-8 rounded-xl border border-red-200 bg-red-50/70 p-4 shadow-sm sm:p-5"
          >
            <h2
              id="quick-answer-heading"
              className="mb-2 flex items-center gap-2 font-bold text-slate-950"
            >
              <CheckCircle2
                aria-hidden="true"
                className="h-5 w-5 text-red-700"
              />
              How many tiles do I need for a bathroom?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply floor length by width to get floor area, add any tiled
              wall area (wall length × height minus door or window openings),
              divide total area by single tile area, multiply by 1 plus your
              waste percentage (typically 10% for straight lays or 15% for
              diagonal patterns), round up to a whole tile, and divide total
              area with waste by box coverage to get boxes needed.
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
                How to calculate bathroom tiles
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                A bathroom tile estimate combines your floor area and any tiled
                wall surfaces, deducts non-tiled openings such as doors or
                windows, and adds a waste allowance for cuts around fixtures and
                corners. If you only need to measure the floor, our dedicated{" "}
                <Link
                  href="/tile/floor-tile-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  floor tile calculator
                </Link>{" "}
                handles L-shaped rooms and tub cutouts, while our general{" "}
                <Link
                  href="/tile/tile-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  tile calculator
                </Link>{" "}
                covers single-surface takeoffs.
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Basic formulas</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Floor Area = Floor Length × Floor Width
                  <br />
                  Net Wall Area = max(0, (Wall Length × Wall Height) −
                  Deducted Openings)
                  <br />
                  Total Area = Floor Area + Net Wall Area
                  <br />
                  Tile Area (sq ft) = (Tile Width in inches × Tile Length in
                  inches) ÷ 144
                  <br />
                  Base Tiles = Total Area ÷ Tile Area
                  <br />
                  Tiles to Buy = ceil(Base Tiles × (1 + Waste % ÷ 100))
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                For example, a 5 ft × 8 ft bathroom floor equals 40 sq ft. If
                the walls you are tiling measure 30 ft long by 8 ft high (240
                sq ft gross) minus a 21 sq ft door opening, net wall area is 219
                sq ft and total area is 259 sq ft. With 12&quot; × 12&quot;
                tiles (1.00 sq ft each) and 10% waste, you need 285 tiles
                (259 × 1.10 = 284.9, rounded up).
              </p>
            </section>

            {/* Tile sizes table */}
            <section id="tile-sizes" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Common bathroom tile sizes and coverage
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
                        12&quot; × 12&quot;
                      </th>
                      <td className="p-3 text-slate-600">1.00</td>
                      <td className="p-3 text-slate-600">100</td>
                      <td className="p-3 text-slate-600">
                        Standard floors and walls
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        12&quot; × 24&quot;
                      </th>
                      <td className="p-3 text-slate-600">2.00</td>
                      <td className="p-3 text-slate-600">50</td>
                      <td className="p-3 text-slate-600">
                        Bathroom floors, shower walls
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        24&quot; × 24&quot;
                      </th>
                      <td className="p-3 text-slate-600">4.00</td>
                      <td className="p-3 text-slate-600">25</td>
                      <td className="p-3 text-slate-600">
                        Spacious bathroom floors
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        6&quot; × 6&quot;
                      </th>
                      <td className="p-3 text-slate-600">0.25</td>
                      <td className="p-3 text-slate-600">400</td>
                      <td className="p-3 text-slate-600">
                        Shower floors, accents
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        3&quot; × 6&quot; (Subway)
                      </th>
                      <td className="p-3 text-slate-600">0.125</td>
                      <td className="p-3 text-slate-600">800</td>
                      <td className="p-3 text-slate-600">
                        Shower walls, backsplashes
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        2&quot; × 2&quot; Mosaic (12&quot;×12&quot; Sheet)
                      </th>
                      <td className="p-3 text-slate-600">1.00 / sheet</td>
                      <td className="p-3 text-slate-600">100 sheets</td>
                      <td className="p-3 text-slate-600">
                        Sloped shower floors, niches
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* 2026 Bathroom Quantity & Cost Reference */}
            <section id="bathroom-cost-guide" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <DollarSign
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                2026 Bathroom tile quantity &amp; cost reference
              </h2>
              <p className="mb-4 text-sm leading-6 text-slate-600">
                Quick estimates using 12&quot; × 24&quot; porcelain tile (2 sq
                ft/tile, 10% waste, 15 sq ft/box) for common bathroom layouts.
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Bathroom Scope
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Net Area
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        12&quot;×24&quot; Tiles (+10%)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Boxes (15 sq ft)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Est. Cost (DIY / Pro)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        5×8 ft Bath Floor Only
                      </th>
                      <td className="p-3 font-mono">40 sq ft</td>
                      <td className="p-3 font-mono">22 tiles</td>
                      <td className="p-3 font-mono">3 boxes</td>
                      <td className="p-3 font-mono">$200–$400 / $450–$900</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        5×8 ft Floor + Tub Surround
                      </th>
                      <td className="p-3 font-mono">110 sq ft</td>
                      <td className="p-3 font-mono">61 tiles</td>
                      <td className="p-3 font-mono">9 boxes</td>
                      <td className="p-3 font-mono">$550–$1,100 / $1,400–$2,600</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        8×10 ft Master Floor Only
                      </th>
                      <td className="p-3 font-mono">80 sq ft</td>
                      <td className="p-3 font-mono">44 tiles</td>
                      <td className="p-3 font-mono">6 boxes</td>
                      <td className="p-3 font-mono">$400–$750 / $900–$1,800</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        8×10 ft Floor + Walk-In Shower
                      </th>
                      <td className="p-3 font-mono">200 sq ft</td>
                      <td className="p-3 font-mono">110 tiles</td>
                      <td className="p-3 font-mono">15 boxes</td>
                      <td className="p-3 font-mono">$1,000–$2,000 / $2,600–$5,000+</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Need exact material and labor pricing? Try our{" "}
                <Link
                  href="/tile/tile-cost-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Tile Cost Calculator
                </Link>{" "}
                or{" "}
                <Link
                  href="/tile/tile-adhesive-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Tile Adhesive Calculator
                </Link>
                .
              </p>
            </section>

            {/* Worked example */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: 5 ft × 8 ft bathroom
              </h2>
              <p className="leading-7 text-slate-700">
                Suppose your bathroom floor is 5 ft × 8 ft and the tiled shower
                wall is 10 ft long × 8 ft high, using 12&quot; × 24&quot; tiles
                (2.00 sq ft each) with a 10% waste allowance:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Floor Area:</strong> 5 ft × 8 ft = 40 sq ft.
                </li>
                <li>
                  <strong>Wall Area:</strong> 10 ft × 8 ft = 80 sq ft.
                </li>
                <li>
                  <strong>Total Area:</strong> 40 + 80 = 120 sq ft.
                </li>
                <li>
                  <strong>Base Tiles:</strong> 120 sq ft ÷ 2.00 sq ft = 60
                  tiles.
                </li>
                <li>
                  <strong>Add Waste (10%):</strong> 60 × 1.10 = 66 tiles.
                </li>
                <li>
                  <strong>Boxes Needed:</strong> 132 sq ft (with waste) ÷ 10 sq
                  ft/box = 13.2 → round up to <strong>14 boxes</strong>.
                </li>
              </ul>
            </section>

            {/* Planning tips */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Tips for buying bathroom tile
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  Add 10% waste for straight layouts and 15% or more for
                  diagonal, staggered, or herringbone patterns.
                </li>
                <li>
                  Buy all tiles at once from the same production batch to avoid
                  shade differences.
                </li>
                <li>
                  Save leftover tiles from the same box for future repairs.
                </li>
                <li>
                  Confirm shower waterproofing is completed before laying wall or
                  shower tiles.
                </li>
                <li>
                  Calculate floor and wall tiles separately if you plan to use
                  different tile sizes or materials.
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
                  Bathroom Tile Calculator FAQs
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
                Explore these related tools for other tiling and construction
                estimates, or view{" "}
                <Link
                  href="/tile"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  more tile calculators
                </Link>{" "}
                across the hub.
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