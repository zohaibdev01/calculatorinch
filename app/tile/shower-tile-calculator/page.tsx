// app/tile/shower-tile-calculator/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Grid3X3,
  HelpCircle,
  Home,
  Ruler,
} from "lucide-react";

import ShowerTileCalculatorClient from "./shower-tile-calculator-client";
import { ShowerTileCalculatorVisual } from "./shower-tile-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/tile/shower-tile-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Shower Tile Calculator: Wall, Floor, Square Footage & Cost";
const DESCRIPTION =
  "Free shower tile calculator for walk-in showers and tub surrounds. Estimate wall & floor square footage, exact tiles, boxes, 10%–15% waste, and 2026 installation cost.";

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
    question: "How do I calculate how many tiles I need for a shower?",
    answer:
      "Measure the shower floor (length × width) and each tiled shower wall (length × height), add the floor and wall areas together, deduct any door or window openings, divide by single tile area for base tiles, multiply by (1 + waste % ÷ 100), and round up.",
  },
  {
    question: "How much does it cost to tile a shower in 2026?",
    answer:
      "DIY shower tile materials typically cost $3 to $8 per sq ft for ceramic or porcelain tile plus mortar, grout, and waterproofing. Professional shower tile installation averages $12 to $25+ per sq ft (roughly $1,200 to $3,000+ for a standard walk-in shower) depending on waterproofing system, tile format, niches, and local labor rates.",
  },
  {
    question: "How much tile do I need for a tub surround?",
    answer:
      "A standard 60-inch (5 ft) tub surround with 30-inch side walls tiled to 6 ft high above the tub rim covers about 60 sq ft gross. With a 10% to 15% waste allowance for plumbing cutouts and edges, plan to buy 66 to 69 sq ft of wall tile.",
  },
  {
    question: "Should I use different tiles for the shower floor and walls?",
    answer:
      "Often yes. Smaller tiles or mosaics (such as 2x2 or 4x4) provide more grout joints for traction and conform well to drain slopes on shower floors, while larger tiles (such as 12x24) reduce grout lines on walls. Calculate each tile size separately if using different tiles.",
  },
  {
    question: "Do I need to deduct the shower valve or showerhead?",
    answer:
      "No. Valve and showerhead openings are small and typically covered by trim plates, while cutting around them adds trimming waste. Leave them in your total area calculation so you do not run short.",
  },
  {
    question: "How much waste allowance should I add for a shower?",
    answer:
      "A 10% waste allowance is common for straight layouts, while 15% or more is recommended for diagonal, staggered, or herringbone patterns. Corners, niches, curbs, and door frames create extra cuts.",
  },
  {
    question: "What size tile is best for a shower floor?",
    answer:
      "Smaller tiles such as 2x2 inch mosaics or tiles up to 4x4 inches are widely preferred on shower floors because they follow the slope toward the drain and offer more grout lines for grip.",
  },
  {
    question: "Do I need to tile under a pre-made shower pan?",
    answer:
      "No. Pre-formed acrylic or fiberglass pans are finished surfaces—you tile the walls above them. For custom mortar-bed showers with a waterproofing membrane, tile directly over the sloped pan surface.",
  },
  {
    question: "Why is it important to buy extra shower tiles from the same batch?",
    answer:
      "Tiles from different production runs or dye lots can show subtle color or size variations. Keeping a few spare tiles from the same lot helps with future repairs.",
  },
  {
    question: "Can I use this shower tile calculator in metric units?",
    answer:
      "Yes. Switch to Metric (m) to enter shower floor and wall dimensions in metres, openings and box coverage in square metres, and custom tile sizes in centimetres.",
  },
];

const relatedCalculators = [
  { name: "Tile Calculator", href: "/tile/tile-calculator" },
  { name: "Floor Tile Calculator", href: "/tile/floor-tile-calculator" },
  { name: "Wall Tile Calculator", href: "/tile/wall-tile-calculator" },
  { name: "Bathroom Tile Calculator", href: "/tile/bathroom-tile-calculator" },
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
          name: "Shower floor and wall tile quantity, square footage, and installation cost estimation",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Shower Tile Calculator",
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
            name: "Shower Tile Calculator",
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
    <ShowerTileCalculatorClient
      initialFloorLength={readParam(params.fl)}
      initialFloorWidth={readParam(params.fw)}
      initialWall1Length={readParam(params.w1l)}
      initialWall1Height={readParam(params.w1h)}
      initialWall2Length={readParam(params.w2l)}
      initialWall2Height={readParam(params.w2h)}
      initialWall3Length={readParam(params.w3l)}
      initialWall3Height={readParam(params.w3h)}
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

export default function ShowerTileCalculatorPage({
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
                Shower Tile Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free shower wall &amp; floor tile estimator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Shower Tile Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Calculate shower wall and floor square footage, exact tile count,
              and boxes needed for walk-in showers and tub surrounds. Supports
              custom tile sizes, deducted openings, 10%–15% waste, and metric or
              imperial units.
            </p>
          </header>

          {/* 1. CALCULATOR */}
          <section
            id="calculator"
            aria-label="Shower tile quantity calculator"
            className="mb-10 scroll-mt-6"
          >
            <Suspense
              fallback={
                <div
                  className="grid gap-5 lg:grid-cols-12"
                  aria-label="Loading calculator"
                >
                  <div className="h-[640px] animate-pulse rounded-2xl bg-white lg:col-span-5" />
                  <div className="h-[640px] animate-pulse rounded-2xl bg-slate-100 lg:col-span-7" />
                </div>
              }
            >
              <CalculatorSection searchParams={searchParams} />
            </Suspense>
          </section>

          <div className="mb-8">
            <ShowerTileCalculatorVisual />
          </div>

          {/* 2. QUICK ANSWER */}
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
              How many tiles do I need for a shower?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply shower floor length by width to get floor area, add each
              tiled shower wall (length × height) minus any door or window
              opening to get net wall area, combine them for total square
              footage, divide by single tile area, and add 10%–15% waste. A
              standard walk-in shower typically needs 80–115 sq ft of tile,
              while a tub surround needs 60–70 sq ft.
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
                How to calculate shower tile
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                A shower tile estimate adds the shower floor area and the net
                area of each tiled wall, then divides by single tile coverage and
                adds waste for inside corners, niches, curbs, and door
                openings. If you are also tiling the rest of the room, combine
                this with our{" "}
                <Link
                  href="/tile/bathroom-tile-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  bathroom tile calculator
                </Link>{" "}
                or run a quick wall-only takeoff with the{" "}
                <Link
                  href="/tile/wall-tile-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  wall tile calculator
                </Link>{" "}
                and{" "}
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
                  Floor Area = Floor Length × Floor Width
                  <br />
                  Gross Wall Area = (Wall 1 L×H) + (Wall 2 L×H) + (Wall 3 L×H)
                  <br />
                  Net Wall Area = max(0, Gross Wall Area − Deducted Openings)
                  <br />
                  Total Area = Floor Area + Net Wall Area
                  <br />
                  Tiles to Buy = ceil((Total Area ÷ Tile Area) × (1 + Waste % ÷
                  100))
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                For example, a 4 ft × 4 ft shower floor equals 16 sq ft. Three
                walls measuring 4 ft wide by 8 ft high equal 96 sq ft gross.
                Deducting a 14 sq ft door opening leaves 82 sq ft of net wall
                area and 98 sq ft of total area. With 10% waste, you buy
                enough tile for roughly 108 sq ft (rounded up by whole tile or
                box).
              </p>
            </section>

            {/* Common shower sizes & 2026 installation cost table */}
            <section id="shower-sizes-cost" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Grid3X3
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                Common shower dimensions &amp; 2026 installation cost
              </h2>
              <p className="mb-4 text-sm leading-6 text-slate-600">
                Use these benchmarks to estimate tile square footage and typical
                US installed costs (including waterproofing, mortar, grout, and
                labor). For a full price breakdown, try our{" "}
                <Link
                  href="/tile/tile-cost-calculator"
                  className="font-semibold text-red-700 hover:underline"
                >
                  Tile Cost Calculator
                </Link>
                .
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Shower Type
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Typical Area (+10% Waste)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        DIY Material Est.
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Pro Installed Est. (2026)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Tub Surround (5&apos;×30&quot; walls, 6&apos; high)
                      </th>
                      <td className="p-3 font-mono text-slate-700">~66 sq ft</td>
                      <td className="p-3 font-mono text-slate-700">$250–$550</td>
                      <td className="p-3 font-mono text-slate-700">$900–$1,800</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Walk-In Shower (3&apos;×4&apos;, 8&apos; walls)
                      </th>
                      <td className="p-3 font-mono text-slate-700">~92 sq ft</td>
                      <td className="p-3 font-mono text-slate-700">$400–$850</td>
                      <td className="p-3 font-mono text-slate-700">$1,400–$2,600</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Large Walk-In (4&apos;×5&apos;, 8&apos; walls)
                      </th>
                      <td className="p-3 font-mono text-slate-700">~125 sq ft</td>
                      <td className="p-3 font-mono text-slate-700">$550–$1,150</td>
                      <td className="p-3 font-mono text-slate-700">$1,900–$3,500+</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Worked example */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: 4x4 shower with 3 walls
              </h2>
              <p className="leading-7 text-slate-700">
                Suppose you are tiling a 4 ft × 4 ft shower with three walls
                (each 4 ft wide × 8 ft high), deducting a 14 sq ft door opening,
                and adding a 10% waste allowance:
              </p>
              <p className="mt-3 font-semibold text-slate-900">
                Wall Tiles (12&quot; × 24&quot; = 2.00 sq ft each):
              </p>
              <ul className="list-disc pl-5 space-y-2 leading-7 text-slate-700">
                <li>
                  <strong>Gross Wall Area:</strong> (4 × 8) × 3 walls = 96 sq ft.
                </li>
                <li>
                  <strong>Net Wall Area:</strong> 96 − 14 (door) = 82 sq ft.
                </li>
                <li>
                  <strong>Base Tiles:</strong> 82 ÷ 2.00 = 41 tiles.
                </li>
                <li>
                  <strong>Add 10% Waste:</strong> 41 × 1.10 = 45.1 → round up to{" "}
                  <strong>46 tiles</strong>.
                </li>
              </ul>
              <p className="mt-3 font-semibold text-slate-900">
                Floor Tiles (2&quot; × 2&quot; = 4/144 ≈ 0.0278 sq ft each):
              </p>
              <ul className="list-disc pl-5 space-y-2 leading-7 text-slate-700">
                <li>
                  <strong>Floor Area:</strong> 4 × 4 = 16 sq ft.
                </li>
                <li>
                  <strong>Base Tiles:</strong> 16 ÷ (4/144) = 576 tiles.
                </li>
                <li>
                  <strong>Add 10% Waste:</strong> 576 × 1.10 = 633.6 → round up
                  to <strong>634 tiles</strong>.
                </li>
              </ul>
            </section>

            {/* Planning tips */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Tips for buying shower tile &amp; setting materials
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  Add 10% waste for straight lays and 15% or more for diagonal,
                  staggered, or herringbone patterns.
                </li>
                <li>
                  Choose smaller floor tiles or mosaics for slip resistance and
                  drain-slope grading, and calculate floor and wall tiles
                  separately when sizes differ.
                </li>
                <li>
                  Estimate your{" "}
                  <Link
                    href="/tile/tile-grout-calculator"
                    className="font-semibold text-red-700 hover:underline"
                  >
                    shower tile grout
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/tile/tile-adhesive-calculator"
                    className="font-semibold text-red-700 hover:underline"
                  >
                    thinset mortar
                  </Link>{" "}
                  separately so you buy the right bag count on trip one.
                </li>
                <li>
                  Keep a few spare tiles from the same production lot for future
                  repairs.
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
                  Shower Tile Calculator FAQs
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
                Check the{" "}
                <Link
                  href="/tile"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  full tile calculator directory
                </Link>{" "}
                or explore these related tools for other rooms, layouts, and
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