// app/tile/backsplash-tile-calculator/page.tsx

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

import BacksplashTileCalculatorClient from "./backsplash-tile-calculator-client";
import { BacksplashTileCalculatorVisual } from "./backsplash-tile-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/tile/backsplash-tile-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Kitchen Backsplash Tile Calculator & Cost Estimator (2026)";
const DESCRIPTION =
  "Free kitchen backsplash tile calculator and estimator. Calculate subway or mosaic tiles, boxes needed, 10–15% waste, and 2026 DIY vs. pro installation costs.";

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
    question: "How do I calculate how many tiles I need for a backsplash?",
    answer:
      "Measure backsplash length and height (commonly 18 to 24 inches between countertop and upper cabinets), deduct large openings such as range hoods or windows, divide net area by single tile area for base tiles, multiply by (1 + waste % ÷ 100), and round up.",
  },
  {
    question: "How many 3x6 subway tiles do I need for a 30 sq ft backsplash?",
    answer:
      "A 30 sq ft kitchen backsplash requires 240 base 3\" × 6\" subway tiles (8 tiles per sq ft). Adding a standard 10% straight-lay waste allowance brings the total to 264 tiles, or 7 boxes if each box covers 5 sq ft.",
  },
  {
    question: "How much does a kitchen backsplash cost in 2026?",
    answer:
      "DIY kitchen backsplash projects typically cost $150 to $600 for materials—around $10 to $20 per sq ft including ceramic subway tile, thinset, grout, and trim. Professional installation generally runs $25 to $60+ per sq ft ($750 to $1,800+ for a standard 30 sq ft kitchen), depending on tile material (ceramic vs. glass or natural stone) and pattern complexity.",
  },
  {
    question: "What is the standard height for a kitchen backsplash?",
    answer:
      "A standard kitchen backsplash is typically 18 to 24 inches high from the countertop to the underside of upper cabinets. If you have no upper cabinets or tile up to a range hood or ceiling, measure the exact height of each section.",
  },
  {
    question: "Should I deduct the area of electrical outlets?",
    answer:
      "No. Electrical outlet openings are small and require extra cuts and trimming around boxes. Leaving them in your area calculation and relying on a waste allowance helps prevent running short.",
  },
  {
    question: "What is the best tile pattern for a backsplash?",
    answer:
      "Running-bond subway tile is a classic choice, while stacked, herringbone, and chevron layouts are also popular. Complex diagonal or herringbone patterns typically need a higher waste allowance (around 15%) due to angled cuts.",
  },
  {
    question: "How much waste allowance should I add for a backsplash?",
    answer:
      "Add about 10% for a straight lay and 15% or more for diagonal, herringbone, or chevron layouts, or when cutting around corners, cabinets, and outlets.",
  },
  {
    question: "Do I need to account for grout lines in backsplash calculations?",
    answer:
      "For most standard backsplash tiles with narrow grout joints, grout spacing has a minimal impact and is covered by your waste allowance.",
  },
  {
    question: "Why is it important to buy extra backsplash tiles from the same batch?",
    answer:
      "Tiles from different production runs or dye lots can show slight color or size differences. Buying from one batch and keeping spare tiles helps ensure matching replacements later.",
  },
  {
    question: "Can I use this backsplash tile calculator in metric units?",
    answer:
      "Yes. Switch to Metric (m) to enter backsplash length and height in metres, deducted areas and box coverage in square metres, and custom tile dimensions in centimetres.",
  },
];

const relatedCalculators = [
  { name: "Tile Calculator", href: "/tile/tile-calculator" },
  { name: "Floor Tile Calculator", href: "/tile/floor-tile-calculator" },
  { name: "Wall Tile Calculator", href: "/tile/wall-tile-calculator" },
  { name: "Bathroom Tile Calculator", href: "/tile/bathroom-tile-calculator" },
  { name: "Shower Tile Calculator", href: "/tile/shower-tile-calculator" },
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
          name: "Kitchen backsplash tile quantity, box, and cost estimation",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Kitchen Backsplash Tile Calculator",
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
            name: "Backsplash Tile Calculator",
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
    <BacksplashTileCalculatorClient
      initialLength={readParam(params.l)}
      initialHeight={readParam(params.h)}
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

export default function BacksplashTileCalculatorPage({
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
                Backsplash Tile Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free backsplash tile estimator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Kitchen Backsplash Tile Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate how many tiles and boxes you need for your kitchen
              backsplash. Enter total length and height, deduct large openings,
              pick a tile size, and add a waste allowance.
            </p>
          </header>

          {/* 1. CALCULATOR */}
          <section
            id="calculator"
            aria-label="Backsplash tile quantity calculator"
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
            <BacksplashTileCalculatorVisual />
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
              How many tiles do I need for a backsplash?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply backsplash length by height (commonly 18 to 24 inches, or
              1.5 to 2 ft), subtract any large openings such as a range hood or
              window to get net area, divide by single tile area, multiply by 1
              plus your waste percentage (typically 10% for straight lays or 15%
              for diagonal or herringbone patterns), round up to a whole tile,
              and divide total area with waste by box coverage to find boxes
              needed.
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
                How to calculate backsplash tile
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                A backsplash tile estimate measures the wall area along your
                countertop, deducts large unobstructed openings like range hoods
                or windows, divides by single tile coverage, and adds a waste
                margin for cuts. For full-height accent walls or general rooms,
                see our{" "}
                <Link
                  href="/tile/wall-tile-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  wall tile calculator
                </Link>{" "}
                or{" "}
                <Link
                  href="/tile/tile-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  tile calculator
                </Link>
                .
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Basic formulas</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Gross Area = Length × Height
                  <br />
                  Net Area = max(0, Gross Area − Deducted Openings)
                  <br />
                  Tile Area (sq ft) = (Tile Width in inches × Tile Length in
                  inches) ÷ 144
                  <br />
                  Base Tiles = Net Area ÷ Tile Area
                  <br />
                  Tiles to Buy = ceil(Base Tiles × (1 + Waste % ÷ 100))
                  <br />
                  Boxes to Buy = ceil((Net Area × (1 + Waste % ÷ 100)) ÷ Box
                  Coverage)
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                For example, a 10 ft counter tiled 18 inches high (1.5 ft) is 15
                sq ft. With 3&quot; × 6&quot; tiles (0.125 sq ft each), base tile
                count is 120 tiles. Adding 10% waste brings the estimate to 132
                tiles.
              </p>
            </section>

            {/* Tile sizes table */}
            <section id="tile-sizes" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Common backsplash tile sizes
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
                      <td className="p-3 text-slate-600">Classic backsplash</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        3&quot; × 12&quot; (Long Subway)
                      </th>
                      <td className="p-3 text-slate-600">0.25</td>
                      <td className="p-3 text-slate-600">400</td>
                      <td className="p-3 text-slate-600">Modern backsplash</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        4&quot; × 4&quot;
                      </th>
                      <td className="p-3 text-slate-600">0.111</td>
                      <td className="p-3 text-slate-600">900</td>
                      <td className="p-3 text-slate-600">Square layouts</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        2&quot; × 8&quot; (Thin Subway)
                      </th>
                      <td className="p-3 text-slate-600">0.111</td>
                      <td className="p-3 text-slate-600">900</td>
                      <td className="p-3 text-slate-600">Contemporary looks</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* 2026 Quantity & Cost Reference */}
            <section id="backsplash-cost-guide" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <DollarSign
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                2026 Kitchen backsplash quantity &amp; cost reference
              </h2>
              <p className="mb-4 text-sm leading-6 text-slate-600">
                Quick estimates for standard 18-inch tall backsplashes using
                3&quot; × 6&quot; ceramic subway tile (10% waste, 5 sq ft/box).
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Counter Length (18&quot; High)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Net Area
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        3&quot;×6&quot; Tiles (+10%)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Boxes (5 sq ft)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Est. Cost (DIY / Pro)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        10 linear ft (Small)
                      </th>
                      <td className="p-3 font-mono">15 sq ft</td>
                      <td className="p-3 font-mono">132 tiles</td>
                      <td className="p-3 font-mono">4 boxes</td>
                      <td className="p-3 font-mono">$150–$350 / $450–$900</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        15 linear ft (Standard)
                      </th>
                      <td className="p-3 font-mono">22.5 sq ft</td>
                      <td className="p-3 font-mono">198 tiles</td>
                      <td className="p-3 font-mono">5 boxes</td>
                      <td className="p-3 font-mono">$225–$500 / $675–$1,350</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        20 linear ft (Medium)
                      </th>
                      <td className="p-3 font-mono">30 sq ft</td>
                      <td className="p-3 font-mono">264 tiles</td>
                      <td className="p-3 font-mono">7 boxes</td>
                      <td className="p-3 font-mono">$300–$650 / $900–$1,800</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        25 linear ft (Large)
                      </th>
                      <td className="p-3 font-mono">37.5 sq ft</td>
                      <td className="p-3 font-mono">330 tiles</td>
                      <td className="p-3 font-mono">9 boxes</td>
                      <td className="p-3 font-mono">$375–$800 / $1,125–$2,250</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                For custom tile pricing and labor quotes, use our{" "}
                <Link
                  href="/tile/tile-cost-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Tile Cost Calculator
                </Link>
                ,{" "}
                <Link
                  href="/tile/tile-grout-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Tile Grout Calculator
                </Link>
                , and{" "}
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
                Worked example: 12 ft backsplash
              </h2>
              <p className="leading-7 text-slate-700">
                Suppose your backsplash is 12 ft long and 18 inches high (1.5
                ft), using 3&quot; × 6&quot; subway tiles with a 10% waste
                allowance and 5 sq ft coverage per box:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Total Area:</strong> 12 ft × 1.5 ft = 18 sq ft.
                </li>
                <li>
                  <strong>Tile Area:</strong> (3&quot; × 6&quot;) ÷ 144 = 0.125
                  sq ft per tile.
                </li>
                <li>
                  <strong>Base Tiles:</strong> 18 sq ft ÷ 0.125 sq ft = 144
                  tiles.
                </li>
                <li>
                  <strong>Add Waste (10%):</strong> 144 × 1.10 = 158.4 → round up
                  to <strong>159 tiles</strong>.
                </li>
                <li>
                  <strong>Boxes Needed:</strong> 19.8 sq ft (with waste) ÷ 5 sq
                  ft/box = 3.96 → round up to <strong>4 boxes</strong>.
                </li>
              </ul>
            </section>

            {/* Planning tips */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Tips for buying backsplash tile
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  Add 10% waste for straight layouts and 15% or more for
                  diagonal, herringbone, or chevron patterns.
                </li>
                <li>
                  Purchase all tiles at once from the same dye lot to avoid
                  color variation.
                </li>
                <li>
                  Keep leftover tiles from the same box for future repairs.
                </li>
                <li>
                  Dry-fit or plan your layout around focal points such as the
                  range or sink before cutting.
                </li>
                <li>
                  Do not deduct small electrical outlet openings; cuts around
                  outlets add waste.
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
                  Backsplash Tile Calculator FAQs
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
                See{" "}
                <Link
                  href="/tile"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  our tile calculators
                </Link>{" "}
                or pick one of these related tools for other tiling and
                construction estimates.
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