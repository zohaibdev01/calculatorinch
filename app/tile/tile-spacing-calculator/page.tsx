// app/tile/tile-spacing-calculator/page.tsx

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

import TileSpacingCalculatorClient from "./tile-spacing-calculator-client";
import { TileSpacingCalculatorVisual } from "./tile-spacing-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/tile/tile-spacing-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE =
  "Tile Spacing Calculator: Tile Layout, Grout Gap & Edge Cuts";
const DESCRIPTION =
  "Free tile spacing calculator helps plan tile layout, grout gaps, and cut sizes. Compare edge-start vs centered layouts to avoid narrow edge cuts.";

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
    question: "How do I calculate tile spacing and layout?",
    answer:
      "Divide the room length or width by (Tile Dimension + Grout Gap) to see how many full tiles fit across the span. Any remaining space after accounting for grout joints becomes the cut tile at the edge. A centered layout splits the remaining space evenly across both ends so cuts match.",
  },
  {
    question: "Should I start tiling from the center or the edge?",
    answer:
      "A centered layout often looks cleaner in symmetrical rooms because both sides share balanced border cuts. However, if centering creates narrow sliver cuts (less than half a tile) on both ends, starting from a well-placed reference or edge with larger cuts can look better.",
  },
  {
    question: "How do I avoid tiny sliver cuts along walls or edges?",
    answer:
      "Shift your layout line by half a tile or adjust your starting datum so narrow slivers are eliminated. Slightly adjusting grout joint width within manufacturer limits or choosing a slightly different tile size can also improve cut proportions.",
  },
  {
    question: "What is the standard grout gap (spacing) between tiles?",
    answer:
      "Common grout joints for ceramic and porcelain tiles often range from 1/16 inch (1.5 mm) to 3/16 inch (4.5 mm), with 1/8 inch (3 mm) widely used. Rectified tiles often allow tighter joints, while natural stone or rustic tiles with edge variation may need wider joints.",
  },
  {
    question: "Does grout spacing affect how many tiles I need to buy?",
    answer:
      "Yes, slightly. Wider grout joints increase the effective linear spacing between tiles across a room, though the difference is usually modest compared with adding a 10% to 15% waste allowance for cuts, breakage, and patterns like herringbone or diagonal layouts.",
  },
  {
    question: "How do I account for doorways, cabinets, and room corners?",
    answer:
      "Align your layout reference lines with focal points such as main doorways or visible centerlines rather than walls that will be covered by cabinets or appliances. Always measure across the narrowest or most critical sightline and check room squareness.",
  },
  {
    question: "How do I measure tiles and check tile sizing for a layout?",
    answer:
      "Measure the actual physical length and width of your tiles (nominal sizes such as 12×12 or 60×60 cm can differ slightly from actual work size) and check whether your pattern—such as grid, staggered running bond, diagonal, or herringbone—requires extra cut tiles or waste.",
  },
  {
    question: "Can I use this tile spacing calculator in metric units?",
    answer:
      "Yes. Switch to Metric (m) to enter room dimensions in metres and tile dimensions plus grout gap in centimetres.",
  },
];

const relatedCalculators = [
  { name: "Tile Calculator", href: "/tile/tile-calculator" },
  { name: "Floor Tile Calculator", href: "/tile/floor-tile-calculator" },
  { name: "Wall Tile Calculator", href: "/tile/wall-tile-calculator" },
  { name: "Bathroom Tile Calculator", href: "/tile/bathroom-tile-calculator" },
  { name: "Shower Tile Calculator", href: "/tile/shower-tile-calculator" },
  { name: "Backsplash Tile Calculator", href: "/tile/backsplash-tile-calculator" },
  { name: "Tile Grout Calculator", href: "/tile/tile-grout-calculator" },
  { name: "Tile Adhesive Calculator", href: "/tile/tile-adhesive-calculator" },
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
          name: "Tile layout, grout gap spacing, and edge cut planning",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Tile Spacing Calculator",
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
            name: "Tile Spacing Calculator",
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
    <TileSpacingCalculatorClient
      initialRoomLength={readParam(params.rl)}
      initialRoomWidth={readParam(params.rw)}
      initialTileLength={readParam(params.tl)}
      initialTileWidth={readParam(params.tw)}
      initialGap={readParam(params.gap)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function TileSpacingCalculatorPage({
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
                Tile Spacing Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Tile Spacing Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Plan your tile layout and grout spacing. Enter room dimensions,
              actual tile size, and grout gap to compare edge-start vs.
              centered layouts and see cut sizes.
            </p>
          </header>

          {/* 1. CALCULATOR */}
          <section
            id="calculator"
            aria-label="Tile spacing and layout calculator"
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
            <TileSpacingCalculatorVisual />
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
              How do I calculate tile spacing and layout?
            </h2>
            <p className="leading-7 text-slate-800">
              Divide the room span by (Tile Dimension + Grout Gap) to find how
              many full tiles fit, then determine the remaining space after
              accounting for joints. An edge-start layout places a single cut on
              one side, while a centered layout splits the remaining space
              evenly across both sides—aiming to avoid narrow cuts smaller than
              half a tile.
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
                How to calculate tile layout and cuts
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Planning tile spacing before laying mortar helps prevent narrow
                edge slivers and uneven border tiles. Each full tile plus its
                grout joint occupies a repeating module equal to the tile size
                plus the grout gap. Once your layout is set, use our{" "}
                <Link
                  href="/tile/tile-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  tile calculator
                </Link>{" "}
                or{" "}
                <Link
                  href="/tile/floor-tile-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  floor tile calculator
                </Link>{" "}
                to convert your area into exact tile and box counts.
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Basic formulas</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Effective Tile Module = Tile Dimension + Grout Gap
                  <br />
                  Full Tiles = floor((Span + Grout Gap) ÷ Effective Tile Module)
                  <br />
                  Edge Cut (1 side) = Span - (Full Tiles × Tile Dimension +
                  Full Tiles × Grout Gap)
                  <br />
                  Centered Cut (2 sides) = (Span - Full Tiles × Tile Dimension -
                  (Full Tiles + 1) × Grout Gap) ÷ 2
                </p>
              </div>
            </section>

            {/* Layout comparison */}
            <section id="coverage" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Edge Start vs. Centered Layout
              </h2>
              <p className="leading-7 text-slate-700 mb-4">
                Consider a span that is 10 feet (120 inches) wide with
                12-inch tiles and a 1/8-inch (0.125 in) grout gap:
              </p>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Layout Type
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Full Tiles
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Cut Size
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Visual Result
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Edge Start
                      </th>
                      <td className="p-3 text-slate-600">9</td>
                      <td className="p-3 text-slate-600">
                        10.875 in (1 cut)
                      </td>
                      <td className="p-3 text-slate-600">
                        Full tiles from one side with one large border cut on
                        the opposite edge.
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Centered
                      </th>
                      <td className="p-3 text-slate-600">9</td>
                      <td className="p-3 text-slate-600">
                        5.4375 in each (2 cuts)
                      </td>
                      <td className="p-3 text-slate-600">
                        Symmetrical border cuts on both sides (just under half
                        a tile wide).
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Compare both options in the calculator above: if a layout
                produces a cut smaller than half a tile, shifting the starting
                point or adjusting joint spacing can yield a cleaner border.
              </p>
            </section>

            {/* Planning tips */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Tips for tile spacing and layout planning
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  Snap chalk or laser reference lines rather than assuming walls
                  are straight or square.
                </li>
                <li>
                  Center layouts around key sightlines such as main doorways or
                  open floor centers.
                </li>
                <li>
                  Avoid narrow edge slivers (under half a tile) in prominent
                  areas whenever practical.
                </li>
                <li>
                  Use tile spacers to maintain uniform joint widths, and check
                  how your chosen joint width impacts bag count with our{" "}
                  <Link
                    href="/tile/tile-grout-calculator"
                    className="font-semibold text-red-700 underline hover:text-red-800"
                  >
                    tile grout calculator
                  </Link>
                  .
                </li>
                <li>
                  Add extra waste allowance for diagonal, offset, or herringbone
                  patterns and for cut off-cuts.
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
                  Tile Spacing Calculator FAQs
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
                Browse our{" "}
                <Link
                  href="/tile"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  tile calculators
                </Link>{" "}
                or select a specialized tool below for other tiling and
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