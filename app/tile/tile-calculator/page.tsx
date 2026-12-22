// app/tile/tile-calculator/page.tsx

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

import TileCalculatorClient from "./tile-calculator-client";
import { TileCalculatorVisual } from "./tile-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/tile/tile-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Tile Calculator: Exact Tiles, Boxes, Grout & Cost (2026)";
const DESCRIPTION =
  "Free tile calculator for floors, walls, bathrooms, and showers. Calculate exact tile count, boxes to buy, 10–15% waste factor, grout, and total project cost.";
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
    question: "How do I calculate how many tiles I need?",
    answer:
      "Multiply room length by width to get the area, find the area of one tile (in sq ft or sq m), divide total area by tile area for the base tile count, multiply by (1 + waste % ÷ 100), and round up to the next whole tile.",
  },
  {
    question: "How do you calculate square footage for tile?",
    answer:
      "For a rectangular floor or wall, multiply length by width in feet (Length × Width = sq ft). For irregular rooms or L-shaped spaces, split the area into smaller rectangles, calculate each area separately, and add them together.",
  },
  {
    question: "What is the standard waste allowance for tiles?",
    answer:
      "About 10% waste is common for standard straight layouts, while 15% or more is often used for diagonal, brick-joint, or herringbone patterns, small tiles, or rooms with many cuts and corners.",
  },
  {
    question: "How much extra tile should I buy for a herringbone pattern?",
    answer:
      "Herringbone and diagonal layouts typically require more angled cuts and off-cuts than straight grid layouts, so budgeting around 15% waste (or more on tight, complex spaces) helps prevent running short.",
  },
  {
    question: "How many boxes of tile do I need?",
    answer:
      "Divide your total required area (including waste) by the square footage or square metres printed on one tile box, then round up to the next whole box.",
  },
  {
    question: "Do I need to account for grout lines in tile calculations?",
    answer:
      "For most standard tiles with narrow grout joints, grout spacing has a minor impact and is generally covered within the waste allowance. Very wide joints or tiny mosaic sheets may require slightly more margin.",
  },
  {
    question: "Can I use this calculator for wall tile, showers, and backsplashes?",
    answer:
      "Yes. Measure the height and width of the wall, shower area, or backsplash in feet or metres, subtract any openings or cabinet areas if needed, and calculate tile and box quantities.",
  },
  {
    question: "Why should I buy extra tiles from the same batch?",
    answer:
      "Tiles from different production runs or dye lots can show slight shade or size variations. Keeping a few spare tiles from the same batch makes future spot repairs easier.",
  },
  {
    question: "Can I use this calculator in metric units?",
    answer:
      "Yes. Switch to Metric (m) to enter room dimensions in metres, custom tile sizes in centimetres, and box coverage in square metres.",
  },
  {
    question: "How many 3x3 tiles are in a square foot?",
    answer:
      "It takes 16 tiles of 3×3 inches to cover 1 square foot (144 sq in ÷ 9 sq in = 16). With a 10% waste allowance for cuts, plan for about 18 tiles per square foot (or 1,600 base tiles per 100 sq ft).",
  },
];

const relatedCalculators = [
  { name: "Floor Tile Calculator", href: "/tile/floor-tile-calculator" },
  { name: "Wall Tile Calculator", href: "/tile/wall-tile-calculator" },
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
        dateModified: "2026-12-22",
        isPartOf: { "@id": websiteId },
        about: {
          "@type": "Thing",
          name: "Tile quantity, square footage, and box estimation for floors and walls",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Tile Calculator",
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
            name: "Tile Calculator",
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
    <TileCalculatorClient
      initialLength={readParam(params.l)}
      initialWidth={readParam(params.w)}
      initialTileSize={readParam(params.size)}
      initialCustomWidth={readParam(params.cw)}
      initialCustomLength={readParam(params.cl)}
      initialWaste={readParam(params.waste)}
      initialBoxCoverage={readParam(params.box)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function TileCalculatorPage({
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
                Tile Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Tile Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Calculate how many tiles and boxes you need for a floor, wall,
              shower, or backsplash. Enter room dimensions, pick a standard or
              custom tile size, and add a waste allowance for cuts.
            </p>
          </header>

          {/* 1. CALCULATOR */}
          <section
            id="calculator"
            aria-label="Tile quantity calculator"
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
            <TileCalculatorVisual />
          </div>

          {/* 2. QUICK ANSWER (Below Calculator) */}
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
              How many tiles do I need?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply room length by width to get total area, divide by single
              tile area to get base tiles, multiply by 1 plus your waste
              percentage (typically 10% for straight lays or 15% for diagonal
              or herringbone layouts), round up to a whole tile, and divide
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
                How to calculate tiles for a room
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                A tile takeoff starts with the area of the surface you plan to
                cover — whether a room floor, bathroom wall, shower enclosure,
                or kitchen backsplash. For room-specific cutouts and L-shaped
                layouts, try our{" "}
                <Link
                  href="/tile/floor-tile-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  floor tile calculator
                </Link>{" "}
                or{" "}
                <Link
                  href="/tile/wall-tile-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  wall tile calculator
                </Link>
                . Divide total area by individual tile area, then apply a waste
                factor for edge cuts, pattern trimming, and breakage.
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Basic formulas</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Room Area = Length × Width
                  <br />
                  Tile Area (sq ft) = (Tile Width in inches × Tile Length in
                  inches) ÷ 144
                  <br />
                  Base Tiles = Room Area ÷ Tile Area
                  <br />
                  Tiles to Buy = ceil(Base Tiles × (1 + Waste % ÷ 100))
                  <br />
                  Boxes to Buy = ceil((Room Area × (1 + Waste % ÷ 100)) ÷ Box
                  Coverage)
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                For example, a 10 ft × 12 ft room equals 120 sq ft. With
                12&quot; × 12&quot; tiles (1 sq ft each), you need 120 base
                tiles, or 132 tiles with a 10% waste allowance.
              </p>
            </section>

            {/* Tile sizes table */}
            <section id="tile-sizes" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Common tile sizes and coverage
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
                        Standard floors, walls
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        12&quot; × 24&quot;
                      </th>
                      <td className="p-3 text-slate-600">2.00</td>
                      <td className="p-3 text-slate-600">50</td>
                      <td className="p-3 text-slate-600">
                        Modern floors, large walls
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        24&quot; × 24&quot;
                      </th>
                      <td className="p-3 text-slate-600">4.00</td>
                      <td className="p-3 text-slate-600">25</td>
                      <td className="p-3 text-slate-600">
                        Large open floor areas
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        18&quot; × 18&quot;
                      </th>
                      <td className="p-3 text-slate-600">2.25</td>
                      <td className="p-3 text-slate-600">44.4</td>
                      <td className="p-3 text-slate-600">Floors, patios</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        6&quot; × 6&quot;
                      </th>
                      <td className="p-3 text-slate-600">0.25</td>
                      <td className="p-3 text-slate-600">400</td>
                      <td className="p-3 text-slate-600">
                        Bathroom floors, backsplashes
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        3&quot; × 6&quot; (Subway)
                      </th>
                      <td className="p-3 text-slate-600">0.125</td>
                      <td className="p-3 text-slate-600">800</td>
                      <td className="p-3 text-slate-600">
                        Kitchen backsplashes, shower walls
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        3&quot; × 3&quot;
                      </th>
                      <td className="p-3 text-slate-600">0.0625</td>
                      <td className="p-3 text-slate-600">1,600</td>
                      <td className="p-3 text-slate-600">
                        Shower floors, mosaic accents
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Check the box specification for exact piece dimensions and
                coverage, as nominal sizes can differ slightly from actual tile
                dimensions. Once you know your tile count, estimate setting
                materials with our{" "}
                <Link
                  href="/tile/tile-grout-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  tile grout calculator
                </Link>{" "}
                and budget material plus labor in our{" "}
                <Link
                  href="/tile/tile-cost-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  tile cost calculator
                </Link>
                .
              </p>
            </section>

            {/* Worked example */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: 10 ft × 12 ft bathroom floor
              </h2>
              <p className="leading-7 text-slate-700">
                Suppose you are tiling a 10 ft × 12 ft floor using
                12&quot; × 24&quot; tiles with a 10% waste allowance:
              </p>
              <ul className="list-disc pl-5 mt-3 space-y-2 leading-7 text-slate-700">
                <li>
                  <strong>Total Area:</strong> 10 ft × 12 ft = 120 sq ft.
                </li>
                <li>
                  <strong>Tile Area:</strong> (12&quot; × 24&quot;) ÷ 144 = 2.00
                  sq ft per tile.
                </li>
                <li>
                  <strong>Base Tiles:</strong> 120 sq ft ÷ 2.00 sq ft = 60
                  tiles.
                </li>
                <li>
                  <strong>Add Waste (10%):</strong> 60 × 1.10 = 66 tiles.
                </li>
                <li>
                  <strong>Boxes Needed:</strong> 132 sq ft (with waste) ÷ 15 sq
                  ft/box = 8.8 → round up to <strong>9 boxes</strong>.
                </li>
              </ul>
            </section>

            {/* Planning tips */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Tips for buying tile
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  Add around 10% waste for straight lays and 15% or more for
                  diagonal or herringbone layouts.
                </li>
                <li>
                  Order all tiles for a project from the same batch or dye lot
                  to minimize shade variation.
                </li>
                <li>
                  Keep a few spare tiles from the same batch for future spot
                  repairs.
                </li>
                <li>
                  Check substrate flatness before installing large-format tiles.
                </li>
                <li>
                  Subtract windows, doors, or large cabinet areas when measuring
                  walls and backsplashes.
                </li>
              </ul>
            </section>

            {/* FAQ — ALL OPEN FOR AEO / GEO */}
                        <section
              id="tile-waste-labor-and-dye-lot-2026"
              data-seo-upgrade-batch5="tile-calculator"
              className="mb-10 scroll-mt-6"
            >
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                2026 Tile Waste Factor, Installed Labor &amp; Grout-Joint Formula
              </h2>
              <p className="mb-4 text-sm leading-7 text-slate-700">
                Professional estimators include grout joints right inside the tile-count formula: divide total area (in square inches, with waste added) by{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">(tile width + joint) Ã— (tile length + joint)</code>. For example, a <strong>12&quot; Ã— 24&quot; tile</strong> with a <strong>1/8&quot; joint</strong> covers <strong>292.5 sq in</strong> (just over 2 sq ft), so a 12 Ã— 10 ft floor with 10% waste (132 sq ft) needs <strong>65 tiles</strong> â€” rounded up to <strong>9 full boxes of 8</strong>.
              </p>

              <div className="mb-5 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Tile Type</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Material / sq ft</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Labor / sq ft (2026)</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Recommended Waste</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700">
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">Ceramic (Straight Lay)</th>
                      <td className="border-b p-3 font-mono">$1 â€“ $5</td>
                      <td className="border-b p-3 font-mono">$4 â€“ $6</td>
                      <td className="border-b p-3 font-mono">10%</td>
                    </tr>
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">Porcelain (Diagonal)</th>
                      <td className="border-b p-3 font-mono">$3 â€“ $10</td>
                      <td className="border-b p-3 font-mono">$5 â€“ $8</td>
                      <td className="border-b p-3 font-mono">15%</td>
                    </tr>
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">Natural Stone / Irregular</th>
                      <td className="border-b p-3 font-mono">$5 â€“ $25</td>
                      <td className="border-b p-3 font-mono">$6 â€“ $12</td>
                      <td className="border-b p-3 font-mono">15% â€“ 20%</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 font-semibold">Glass Mosaic / Herringbone</th>
                      <td className="p-3 font-mono">$5 â€“ $30</td>
                      <td className="p-3 font-mono">$8 â€“ $15</td>
                      <td className="p-3 font-mono">20%</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                <p className="mb-1.5 font-semibold text-slate-900">
                  Costly tile ordering mistakes to avoid
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>
                    <strong>Same dye lot rule:</strong> Buy all boxes from the exact same production lot number at once, and keep <strong>5â€“10 spare tiles</strong> for future repairs.
                  </li>
                  <li>
                    <strong>Large-format labor premium:</strong> Tiles <strong>24&quot; Ã— 24&quot; or larger</strong> often add <strong>$1â€“$3/sq ft</strong> in labor because the subfloor must be flatter to prevent lippage.
                  </li>
                  <li>
                    Pair this estimate with our{" "}
                    <Link href="/tile/tile-grout-calculator" className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800">
                      tile grout calculator
                    </Link>{" "}
                    and{" "}
                    <Link href="/guides/how-much-tile-adhesive-do-i-need" className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800">
                      tile adhesive coverage guide
                    </Link>
                    .
                  </li>
                </ul>
              </div>
            </section>

<section id="faq" className="mb-10 scroll-mt-6">
              <div className="mb-4 flex items-center gap-2">
                <HelpCircle
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                <h2 className="text-xl font-bold text-slate-950">
                  Tile Calculator FAQs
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
                Explore these related tools for specific rooms, layouts, and
                tiling materials, or browse{" "}
                <Link
                  href="/tile"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  all tile calculators
                </Link>{" "}
                in our tile hub.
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