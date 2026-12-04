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

const TITLE = "Shower Tile Calculator: How Many Shower Tiles & Boxes Do I Need?";
const DESCRIPTION =
  "Estimate how many tiles and boxes you need for your shower floor and walls from floor and wall dimensions, deducted openings, and waste.";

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
        dateModified: "2026-12-04",
        isPartOf: { "@id": websiteId },
        about: {
          "@type": "Thing",
          name: "Shower floor and wall tile quantity and box estimation",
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
      visual={<ShowerTileCalculatorVisual />}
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
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Shower Tile Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate how many tiles and boxes you need for your shower floor
              and walls. Enter floor and wall dimensions, deduct door or window
              openings, choose a tile size, and add a waste allowance.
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
              opening to get net wall area, combine them for total area, divide
              by single tile area, multiply by 1 plus your waste percentage
              (typically 10% for straight lays or 15% for diagonal layouts),
              round up to a whole tile, and divide total area with waste by box
              coverage to find boxes needed.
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
                openings.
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
                Tips for buying shower tile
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
                  Verify that shower waterproofing is completed before laying
                  tile.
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