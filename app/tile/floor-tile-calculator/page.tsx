// app/tile/floor-tile-calculator/page.tsx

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

import FloorTileCalculatorClient from "./floor-tile-calculator-client";
import { FloorTileCalculatorVisual } from "./floor-tile-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/tile/floor-tile-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE =
  "Floor Tile Calculator: Tiles, Boxes & Installation Cost Estimate";
const DESCRIPTION =
  "Calculate how many floor tiles and boxes you need, use the floor tiles calculation formula, and estimate porcelain or ceramic tile installation cost.";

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
    question: "How do I calculate floor area for tiles?",
    answer:
      "Measure the room's longest length and widest width in feet and multiply them together (Floor Area = Length × Width). For L-shaped rooms, break the floor into separate rectangles, calculate each area, add them together, and subtract fixed islands or tubs you are tiling around.",
  },
  {
    question: "How do I calculate how many floor tiles I need?",
    answer:
      "Multiply room length by width to get total floor area, find the area of one floor tile (in sq ft or sq m), divide total floor area by single tile area for the base tile count, multiply by (1 + waste % ÷ 100), and round up to the next whole tile.",
  },
  {
    question: "How many 3x3 tiles are in a square foot?",
    answer:
      "There are 16 tiles of 3\" × 3\" in 1 square foot before waste. Each 3\" × 3\" tile covers 9 square inches (9 ÷ 144 = 0.0625 sq ft), and 144 ÷ 9 = 16 tiles per sq ft. With 10% waste, plan for about 18 tiles per sq ft.",
  },
  {
    question:
      "How much does floor tile installation cost per square foot (and for 500 sq ft)?",
    answer:
      "Floor tile installation labor typically costs $5 to $12 per sq ft for standard ceramic or porcelain and $8 to $18 per sq ft for large-format, natural stone, or herringbone layouts. Including tile, thinset, and grout, total installed costs run $7 to $22+ per sq ft — roughly $3,500 to $11,000 for 500 sq ft.",
  },
  {
    question: "What is the standard waste allowance for floor tiles?",
    answer:
      "For a standard straight lay, 10% waste is common to cover perimeter cuts and breakage. For diagonal, staggered, or herringbone layouts, or rooms with many corners and obstacles, 15% or more is often safer.",
  },
  {
    question: "How much extra tile should I buy for a herringbone pattern?",
    answer:
      "Herringbone and diagonal floor layouts generate more angled cuts and off-cuts than straight grid layouts, so budgeting around 15% waste (or more on tight, irregular rooms) helps avoid running short.",
  },
  {
    question: "Should I subtract cabinets or a bathtub from the floor area?",
    answer:
      "If you are tiling under a vanity or cabinet, do not subtract it. If a bathtub, kitchen island, or cabinet sits directly on the subfloor and you are tiling around it, subtract that footprint from the floor area.",
  },
  {
    question: "How do I measure a room for floor tile if it is not a rectangle?",
    answer:
      "Divide L-shaped or irregular rooms into smaller rectangles or squares, calculate each section's area (Length × Width), and add them together. Slightly overestimating is safer than underestimating.",
  },
  {
    question: "Do I need to account for grout lines in floor tile calculations?",
    answer:
      "For most standard floor tiles with narrow grout joints, grout spacing has a small effect and is typically covered by the waste allowance. Very wide joints or small mosaic sheets may require slightly more margin.",
  },
  {
    question: "Why is it important to buy extra floor tiles from the same batch?",
    answer:
      "Tiles from different production runs or dye lots can show slight color or size variations. Keeping a few spare floor tiles from the same batch makes future spot repairs easier.",
  },
  {
    question: "Can I use this floor tile calculator in metric units?",
    answer:
      "Yes. Switch to Metric (m) to enter room length and width in metres, custom tile dimensions in centimetres, and box coverage in square metres.",
  },
];

const relatedCalculators = [
  { name: "Tile Calculator", href: "/tile/tile-calculator" },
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
        dateModified: "2026-12-13",
        isPartOf: { "@id": websiteId },
        about: {
          "@type": "Thing",
          name: "Floor tile quantity, square footage, box, and installation cost estimation",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Floor Tile Calculator",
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
            name: "Floor Tile Calculator",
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
    <FloorTileCalculatorClient
      initialLength={readParam(params.l)}
      initialWidth={readParam(params.w)}
      initialTileSize={readParam(params.size)}
      initialCustomWidth={readParam(params.cw)}
      initialCustomLength={readParam(params.cl)}
      initialWaste={readParam(params.waste)}
      initialBoxCoverage={readParam(params.box)}
      initialUnit={readParam(params.u)}
      visual={<FloorTileCalculatorVisual />}
    />
  );
}

export default function FloorTileCalculatorPage({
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
                Floor Tile Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Floor Tile Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Calculate how many floor tiles and boxes you need for any room.
              Enter room length and width, choose standard or custom tile sizes,
              apply waste allowance, and benchmark 2026 floor tile installation
              costs.
            </p>
          </header>

          {/* 1. CALCULATOR */}
          <section
            id="calculator"
            aria-label="Floor tile quantity calculator"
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

          {/* 2. QUICK ANSWER (Below Calculator, Above Article) */}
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
              How many floor tiles do I need?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply room length by width to get total floor area, divide by
              single tile area to get base tiles, multiply by 1 plus your waste
              percentage (typically <strong>10%</strong> for straight lays or{" "}
              <strong>15%</strong> for diagonal or herringbone patterns), round
              up to a whole tile, and divide area with waste by box coverage to
              find how many boxes to buy.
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
                How to calculate floor area for tiles (floor tiles calculation
                formula)
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                A floor tile takeoff starts with measuring your room&apos;s
                total floor area. Divide that area by the coverage of one tile,
                then add a waste percentage for perimeter cuts, doorway trim,
                and breakage.
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">
                  Floor tiles calculation formula
                </p>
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
                12&quot; × 12&quot; floor tiles (1.00 sq ft each), you need 120
                base tiles — or 132 tiles with a 10% waste allowance.
              </p>
            </section>

            {/* Tile sizes table */}
            <section id="tile-sizes" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Common floor tile sizes and coverage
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
                        3&quot; × 3&quot;
                      </th>
                      <td className="p-3 text-slate-600">0.0625 (16/sq ft)</td>
                      <td className="p-3 text-slate-600">1,600</td>
                      <td className="p-3 text-slate-600">
                        Bathroom mosaics, vintage floors
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        12&quot; × 12&quot;
                      </th>
                      <td className="p-3 text-slate-600">1.00</td>
                      <td className="p-3 text-slate-600">100</td>
                      <td className="p-3 text-slate-600">Standard floors</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        12&quot; × 24&quot;
                      </th>
                      <td className="p-3 text-slate-600">2.00</td>
                      <td className="p-3 text-slate-600">50</td>
                      <td className="p-3 text-slate-600">
                        Modern floors, wide planks
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        18&quot; × 18&quot;
                      </th>
                      <td className="p-3 text-slate-600">2.25</td>
                      <td className="p-3 text-slate-600">44.4</td>
                      <td className="p-3 text-slate-600">Kitchens, patios</td>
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
                        6&quot; × 24&quot; (Plank)
                      </th>
                      <td className="p-3 text-slate-600">1.00</td>
                      <td className="p-3 text-slate-600">100</td>
                      <td className="p-3 text-slate-600">
                        Wood-look flooring
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Always check the box label for exact coverage and piece size, as
                nominal dimensions can differ slightly from actual tile size.
              </p>
            </section>

            {/* 2026 Floor Tile Installation Cost Table */}
            <section id="floor-tile-cost" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <DollarSign
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                Floor tile installation cost &amp; labor benchmarks (2026)
              </h2>
              <p className="mb-4 text-sm leading-6 text-slate-700">
                Once you know your square footage and box count, use these 2026
                material and tile labor cost per square foot ranges (or run a
                detailed itemized estimate in our{" "}
                <Link
                  href="/tile/tile-cost-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  Tile Cost Calculator
                </Link>
                ).
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Tile Material
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Tile / sq ft
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Labor / sq ft
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        500 sq ft Installed Est.
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Ceramic Floor Tile
                      </th>
                      <td className="p-3 text-slate-600">$2.00 – $6.00</td>
                      <td className="p-3 text-slate-600">$5.00 – $10.00</td>
                      <td className="p-3 font-semibold text-slate-900">
                        $3,500 – $8,000
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Porcelain Floor Tile
                      </th>
                      <td className="p-3 text-slate-600">$3.00 – $10.00</td>
                      <td className="p-3 text-slate-600">$6.00 – $12.00</td>
                      <td className="p-3 font-semibold text-slate-900">
                        $4,500 – $11,000
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Natural Stone (Marble / Slate)
                      </th>
                      <td className="p-3 text-slate-600">$6.00 – $18.00+</td>
                      <td className="p-3 text-slate-600">$8.00 – $18.00</td>
                      <td className="p-3 font-semibold text-slate-900">
                        $7,000 – $18,000+
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs leading-5 text-slate-600">
                Installed totals include standard thinset and grout. Subfloor
                leveling, crack isolation membrane, or old tile demo typically
                adds $2 to $5 per sq ft.
              </p>
            </section>

            {/* Worked example */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: 10 ft × 12 ft bathroom floor
              </h2>
              <p className="leading-7 text-slate-700">
                Suppose you are tiling a 10 ft × 12 ft floor with
                12&quot; × 24&quot; tiles and a 10% waste allowance:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Total Floor Area:</strong> 10 ft × 12 ft = 120 sq ft.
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
                Tips for buying floor tile
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  Include around 10% waste for straight lays and 15% or more
                  for diagonal, staggered, or herringbone layouts.
                </li>
                <li>
                  Order all floor tiles from the same production lot to keep
                  color and shade consistent.
                </li>
                <li>
                  Keep a few spare tiles from the same batch for future repairs.
                </li>
                <li>
                  Check subfloor flatness before installing large-format floor
                  tiles.
                </li>
                <li>
                  Subtract non-tiled floor footprints (such as built-in tubs or
                  islands) when tiling around them.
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
                  Floor Tile Calculator FAQs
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
                Explore these related tools for other rooms, layouts, and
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