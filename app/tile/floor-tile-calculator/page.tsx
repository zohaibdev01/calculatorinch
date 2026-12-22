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
  "Floor Tile Calculator: Tiles, Boxes & Cost (+10% Waste) [Free]";
const DESCRIPTION =
  "Estimate exact floor tiles, full boxes, thinset, grout, and 10–15% layout waste in seconds. Free square-foot & metric floor tile cost calculator with instant results.";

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
    question: "How many 12x12 tiles do I need for a 10x10 room?",
    answer:
      "A 10×10 ft room equals 100 sq ft. With 12\" × 12\" tiles (1.00 sq ft each), you need 100 tiles without waste, 110 tiles with 10% waste.",
  },
  {
    question: "How do I calculate floor area and tile count for any room?",
    answer:
      "Multiply room length by width to get total floor area, subtract any fixed built-in tubs or islands you are tiling around, divide by single tile area for base tiles, multiply by (1 + waste % ÷ 100), and round up to the next whole tile.",
  },
  {
    question: "How much do floor tile materials and installation labor cost in 2026?",
    answer:
      "In 2026, tile material alone averages $0.50–$7/sq ft for ceramic, $3–$10/sq ft for porcelain, and $5–$35/sq ft for natural stone (Angi, Oct 2026). Professional installation labor runs $3–$15/sq ft separately (or $60–$120/hr; Angi, Sep 2026), before thinset, grout, and backer board.",
  },
  {
    question: "How do I measure an L-shaped room or subtract a bathtub?",
    answer:
      "Break L-shaped rooms into two rectangles, add their areas together (or switch the calculator to Direct Total Area mode), and enter the footprint of any built-in bathtub, vanity, or kitchen island in the Subtract Fixtures field.",
  },
  {
    question: "What is the standard waste allowance for floor tiles?",
    answer:
      "Use 10% waste for standard straight-grid layouts to cover perimeter cuts and breakage. Use 15% or more for diagonal, staggered, or herringbone layouts, or rooms with many doorways and corners.",
  },
  {
    question: "How many 3x3 tiles are in a square foot?",
    answer:
      "There are 16 tiles of 3\" × 3\" in 1 square foot before waste (144 sq in ÷ 9 sq in = 16). With 10% waste, plan for about 18 tiles per sq ft.",
  },
  {
    question: "Do I need to account for grout lines in floor tile calculations?",
    answer:
      "For standard floor tiles with narrow grout joints (1/8\" or less), grout spacing is already absorbed by your 10% waste allowance. For wide joints (3/16\"–1/4\"+) or small mosaic sheets, select a grout gap in the calculator and check your box label.",
  },
  {
    question: "Should I calculate boxes by square feet per box or tiles per box?",
    answer:
      "Both work—check your tile box label to see whether the manufacturer lists coverage in sq ft (e.g., 10 or 15 sq ft/box) or exact piece count per box, then toggle the Box Coverage mode in the calculator.",
  },
  {
    question: "Why is it important to buy extra floor tiles from the same batch?",
    answer:
      "Tiles from different production runs or dye lots can show slight shade or caliber differences. Keeping a few spare floor tiles from the same batch makes future spot repairs seamless.",
  },
  {
    question: "Can I use this floor tile calculator in metric units?",
    answer:
      "Yes. Switch to Metric (m) to enter room dimensions in metres, custom tile sizes in centimetres, grout gap in millimetres, and box coverage in square metres.",
  },
];

const relatedCalculators = [
  { name: "Tile Calculator", href: "/tile/tile-calculator" },
  { name: "Tile Cost Calculator", href: "/tile/tile-cost-calculator" },
  { name: "Tile Grout Calculator", href: "/tile/tile-grout-calculator" },
  { name: "Tile Adhesive Calculator", href: "/tile/tile-adhesive-calculator" },
  { name: "Tile Spacing Calculator", href: "/tile/tile-spacing-calculator" },
  { name: "Bathroom Tile Calculator", href: "/tile/bathroom-tile-calculator" },
  { name: "Wall Tile Calculator", href: "/tile/wall-tile-calculator" },
  { name: "Shower Tile Calculator", href: "/tile/shower-tile-calculator" },
  { name: "Backsplash Tile Calculator", href: "/tile/backsplash-tile-calculator" },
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
          name: "Floor tile quantity, box count, L-shaped room area, and 2026 ceramic/porcelain cost estimation",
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
              Free construction calculator (2026)
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Floor Tile Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Calculate how many floor tiles and boxes you need for any room—including
              L-shaped layouts and fixture cutouts—and benchmark 2026 ceramic,
              porcelain, and stone costs per square foot.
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

          <div className="mb-8">
            <FloorTileCalculatorVisual />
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
              How many floor tiles do I need?
            </h2>
            <p className="leading-7 text-slate-800">
              Divide net floor area (room area minus built-in tubs or islands) by the
              area of one tile, add <strong>10% waste</strong> for straight lays (or{" "}
              <strong>15%</strong> for diagonal or herringbone), and round up to a whole
              tile. For a 10×10 ft room with 12×12 tiles, that equals{" "}
              <strong>100 tiles without waste, 110 tiles with 10% waste</strong>.
            </p>
          </section>

          {/* 3. ARTICLE START */}
          <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            {/* Room x Tile Size Matrix */}
            <section id="room-tile-matrix" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Room Size × Tile Size Quick Lookup (with 10% Waste)
              </h2>
              <p className="mb-4 text-sm leading-6 text-slate-700">
                Use this quick reference to see how many tiles to buy (rounded up with{" "}
                <strong>10% waste</strong>) for common rectangular rooms. For a 10×10 ft
                room using 12&quot; × 12&quot; tiles, you need{" "}
                <strong>100 tiles without waste, 110 tiles with 10% waste</strong>.
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Room Size (Area)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        12&quot; × 12&quot; (1.00 ft²)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        12&quot; × 24&quot; (2.00 ft²)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        18&quot; × 18&quot; (2.25 ft²)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        24&quot; × 24&quot; (4.00 ft²)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        10×10 ft (100 sq ft)
                      </th>
                      <td className="p-3 font-mono text-slate-800">110 tiles</td>
                      <td className="p-3 font-mono text-slate-800">55 tiles</td>
                      <td className="p-3 font-mono text-slate-800">49 tiles</td>
                      <td className="p-3 font-mono text-slate-800">28 tiles</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        10×12 ft (120 sq ft)
                      </th>
                      <td className="p-3 font-mono text-slate-800">132 tiles</td>
                      <td className="p-3 font-mono text-slate-800">66 tiles</td>
                      <td className="p-3 font-mono text-slate-800">59 tiles</td>
                      <td className="p-3 font-mono text-slate-800">33 tiles</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        10×20 ft (200 sq ft)
                      </th>
                      <td className="p-3 font-mono text-slate-800">220 tiles</td>
                      <td className="p-3 font-mono text-slate-800">110 tiles</td>
                      <td className="p-3 font-mono text-slate-800">98 tiles</td>
                      <td className="p-3 font-mono text-slate-800">55 tiles</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        20×20 ft (400 sq ft)
                      </th>
                      <td className="p-3 font-mono text-slate-800">440 tiles</td>
                      <td className="p-3 font-mono text-slate-800">220 tiles</td>
                      <td className="p-3 font-mono text-slate-800">196 tiles</td>
                      <td className="p-3 font-mono text-slate-800">110 tiles</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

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
                net floor area (subtracting built-in tubs or kitchen islands if
                you are tiling around them). Divide by single tile area, add
                waste, and round up—or use our general{" "}
                <Link
                  href="/tile/tile-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  tile calculator
                </Link>{" "}
                if you also need quick wall or backsplash counts.
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">
                  Floor tiles calculation formula
                </p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Net Floor Area = (Length × Width) − Non-Tiled Fixtures
                  <br />
                  Tile Area (sq ft) = (Tile Width in × Tile Length in) ÷ 144
                  <br />
                  Base Tiles = Net Floor Area ÷ Tile Area
                  <br />
                  Tiles to Buy = ceil(Base Tiles × (1 + Waste % ÷ 100))
                  <br />
                  Boxes to Buy = ceil((Net Floor Area × (1 + Waste % ÷ 100)) ÷ Box Coverage)
                </p>
              </div>
            </section>

            {/* Common Tile sizes table */}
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
                        Tiles per 100 sq ft (no waste)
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
                        Modern floors, kitchens, bathrooms
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        18&quot; × 18&quot;
                      </th>
                      <td className="p-3 text-slate-600">2.25</td>
                      <td className="p-3 text-slate-600">44.4</td>
                      <td className="p-3 text-slate-600">Living areas, patios</td>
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
                nominal dimensions can differ slightly from actual rectified tile size.
              </p>
            </section>

            {/* 2026 Floor Tile Material & Labor Separate */}
            <section id="floor-tile-cost" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <DollarSign
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                2026 Floor Tile Material &amp; Installation Labor Costs
              </h2>
              <p className="mb-4 text-sm leading-6 text-slate-700">
                Material and labor are listed separately below so you can budget both
                DIY and pro-installed projects cleanly (or build an itemized estimate
                in our{" "}
                <Link
                  href="/tile/tile-cost-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  Tile Cost Calculator
                </Link>
                ).
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-sm">
                    <thead className="bg-slate-50 text-left">
                      <tr>
                        <th scope="col" className="p-3 font-bold text-slate-800">
                          Tile Material (2026)
                        </th>
                        <th scope="col" className="p-3 font-bold text-slate-800">
                          Material Cost / sq ft
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                          Ceramic Floor Tile
                        </th>
                        <td className="p-3 font-mono text-red-700">$0.50 – $7.00</td>
                      </tr>
                      <tr>
                        <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                          Porcelain Floor Tile
                        </th>
                        <td className="p-3 font-mono text-red-700">$3.00 – $10.00</td>
                      </tr>
                      <tr>
                        <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                          Natural Stone Tile
                        </th>
                        <td className="p-3 font-mono text-red-700">$5.00 – $35.00</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-sm">
                    <thead className="bg-slate-50 text-left">
                      <tr>
                        <th scope="col" className="p-3 font-bold text-slate-800">
                          Installation Labor (2026)
                        </th>
                        <th scope="col" className="p-3 font-bold text-slate-800">
                          Labor Rate
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                          Per Square Foot
                        </th>
                        <td className="p-3 font-mono text-red-700">$3.00 – $15.00 / sq ft</td>
                      </tr>
                      <tr>
                        <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                          Hourly Installer Rate
                        </th>
                        <td className="p-3 font-mono text-red-700">$60 – $120 / hr</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="mt-2.5 text-xs leading-5 text-slate-600">
                Sources: Tile material ranges from Angi&apos;s floor-tile guide (via
                Tap &amp; Trowel, updated Oct 25, 2026); installation labor ranges from
                Angi&apos;s general tile guide (Sep 10, 2026, via HomeFixPrices).
              </p>
            </section>

            {/* Setting Materials 2026 */}
            <section id="setting-materials" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Thinset Mortar, Grout &amp; Backer Board Costs (2026 Shelf Prices)
              </h2>
              <p className="mb-4 text-sm leading-6 text-slate-700">
                Factor in setting materials alongside your tile order. Always{" "}
                <strong>check the bag label</strong> for exact square-foot coverage
                based on your trowel notch size, or estimate bags with our{" "}
                <Link
                  href="/tile/tile-grout-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  Tile Grout Calculator
                </Link>{" "}
                and{" "}
                <Link
                  href="/tile/tile-adhesive-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  Tile Adhesive Calculator
                </Link>
                .
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Setting Material
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        2026 Retail Price
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Coverage &amp; Source
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        VersaBond 50-lb Thinset (Gray / White)
                      </th>
                      <td className="p-3 font-mono text-slate-900">$14.97 / $17.97</td>
                      <td className="p-3 text-slate-600">
                        Check the bag label (Home Depot ad, valid through Aug 10, 2026)
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Large-Format Tile Mortar (50-lb)
                      </th>
                      <td className="p-3 font-mono text-slate-900">$27.97 (HD) | $25–$50</td>
                      <td className="p-3 text-slate-600">
                        Check the bag label (Home Depot Aug 2026 / Menards Jul 2026; standard thinset $12–$20)
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Sanded Tile Grout (25-lb bag)
                      </th>
                      <td className="p-3 font-mono text-slate-900">$14.98 / bag</td>
                      <td className="p-3 text-slate-600">
                        Check the bag label (Home Depot Atlanta, Nov 30, 2026)
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        HardieBacker Cement Board (3×5 ft)
                      </th>
                      <td className="p-3 font-mono text-slate-900">
                        1/4&quot; $13.40 | 1/2&quot; $17.50
                      </td>
                      <td className="p-3 text-slate-600">
                        15 sq ft per sheet (Home Depot Atlanta, Nov 30, 2026)
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Worked examples */}
            <section id="worked-examples" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked Examples: Kitchen &amp; L-Shaped Bathroom
              </h2>
              <div className="space-y-4">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
                  <h3 className="mb-2 text-base font-bold text-slate-900">
                    Example A: 12 ft × 16 ft Kitchen (12&quot; × 24&quot; Porcelain, 10% Waste)
                  </h3>
                  <ul className="list-disc space-y-1.5 pl-5 text-sm leading-6 text-slate-700">
                    <li>
                      <strong>Floor Area:</strong> 12 ft × 16 ft = <strong>192 sq ft</strong>.
                    </li>
                    <li>
                      <strong>Tile Count:</strong> 192 sq ft ÷ 2.00 sq ft/tile = 96 base
                      tiles → with 10% waste = ceil(105.6) = <strong>106 tiles</strong>.
                    </li>
                    <li>
                      <strong>Boxes Needed:</strong> 192 × 1.10 = 211.2 sq ft ÷ 15 sq
                      ft/box (<em>from your box label</em>; note our calculator default
                      is 10 sq ft/box) = 14.08 → <strong>15 boxes</strong>.
                    </li>
                    <li>
                      <strong>2026 Cost Subtotal:</strong>{" "}
                      <strong>$636 – $2,120</strong> porcelain material ($3–$10/sq ft) +{" "}
                      <strong>$576 – $2,880</strong> labor ($3–$15/sq ft) ={" "}
                      <strong>$1,212 – $5,000</strong> (excluding thinset, grout, and
                      backer board).
                    </li>
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
                  <h3 className="mb-2 text-base font-bold text-slate-900">
                    Example B: L-Shaped 10 ft × 12 ft Bathroom Minus 5 ft × 2.5 ft Tub
                  </h3>
                  <ul className="list-disc space-y-1.5 pl-5 text-sm leading-6 text-slate-700">
                    <li>
                      <strong>Gross Area:</strong> 10 ft × 12 ft = 120 sq ft.
                    </li>
                    <li>
                      <strong>Subtract Built-In Tub:</strong> 5 ft × 2.5 ft = 12.5 sq ft.
                    </li>
                    <li>
                      <strong>Net Tiled Area:</strong> 120 − 12.5 = <strong>107.5 sq ft</strong>.
                    </li>
                    <li>
                      <strong>12&quot; × 12&quot; Tiles (+10% Waste):</strong> ceil(107.5 ×
                      1.10) = <strong>119 tiles</strong> → <strong>8 boxes</strong> (at
                      15 sq ft/box from box label).
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Planning tips */}
                        <section
              id="grout-joint-and-layout-waste"
              data-seo-upgrade-2026-12-22="true"
              className="mb-10 scroll-mt-6"
            >
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Grout Joint Width Impact, Layout Waste &amp; Quick Room Checks
              </h2>
              <p className="mb-4 text-sm leading-7 text-slate-700">
                A subtle detail most basic calculators skip is that grout joints expand each tile&apos;s real footprint. Using the exact cell formula{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">(l + g) × (t + g)</code>{" "}
                matters on large jobs: for example, a <strong>12&quot; × 24&quot;</strong> tile installed with a <strong>1/8&quot; grout joint</strong> actually covers about <strong>2.03–2.04 sq ft</strong> instead of 2.00 sq ft. Always round final box counts up to full cartons so dye lots match.
              </p>
              <div className="mb-5 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Layout Pattern</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Recommended Waste</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Best Use Case</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700">
                    <tr>
                      <th scope="row" className="border-b p-3 text-left font-semibold">Straight / Grid</th>
                      <td className="border-b p-3 font-mono">10%</td>
                      <td className="border-b p-3">Rectangular rooms with minimal angled cuts</td>
                    </tr>
                    <tr>
                      <th scope="row" className="border-b p-3 text-left font-semibold">1/2 or 1/3 Running Bond Offset</th>
                      <td className="border-b p-3 font-mono">10% – 12%</td>
                      <td className="border-b p-3">12×24 porcelain planks (use 1/3 offset to avoid lippage)</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">45° Diagonal / Herringbone</th>
                      <td className="p-3 font-mono">15% – 18%</td>
                      <td className="p-3">Small rooms or kitchens where every edge requires angle cuts</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                <p className="mb-2 font-semibold text-slate-900">
                  Quick room count benchmarks (+10% waste) &amp; grout coverage
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>
                    <strong>10 ft × 12 ft room</strong> with <strong>12&quot; × 12&quot; tiles</strong>: 120 sq ft → <strong>132 tiles</strong> (+10% waste).
                  </li>
                  <li>
                    <strong>8 ft × 10 ft bathroom</strong> with <strong>12&quot; × 24&quot; tiles</strong>: 80 sq ft → <strong>44 tiles</strong> (+10% waste).
                  </li>
                  <li>
                    <strong>Grout yield benchmark:</strong> Standard sanded grout (e.g., Custom Building Products Polyblend) yields roughly <strong>15.5 cu in per pound</strong> — verify your exact bag label for joint depth and tile thickness.
                  </li>
                  <li>
                    Need thinset mortar quantities too? See our{" "}
                    <Link
                      href="/guides/how-much-tile-adhesive-do-i-need"
                      className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                    >
                      complete tile adhesive coverage guide
                    </Link>{" "}
                    with trowel notch charts.
                  </li>
                </ul>
              </div>
            </section>

<section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Tips for buying floor tile
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  Include 10% waste for straight lays and 15% or more for
                  diagonal, staggered, or herringbone layouts.
                </li>
                <li>
                  Order all floor tiles from the same production lot (dye lot) to
                  keep color and shade consistent.
                </li>
                <li>
                  Keep a few spare tiles from the same batch for future repairs.
                </li>
                <li>
                  Check subfloor flatness before installing large-format floor
                  tiles (like 12&quot;×24&quot; or 24&quot;×24&quot;), and check
                  spacing with our{" "}
                  <Link
                    href="/tile/tile-spacing-calculator"
                    className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                  >
                    Tile Spacing Calculator
                  </Link>
                  .
                </li>
                <li>
                  Planning a full bathroom remodel? Compare wall and wet-area
                  needs in our{" "}
                  <Link
                    href="/tile/bathroom-tile-calculator"
                    className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                  >
                    Bathroom Tile Calculator
                  </Link>
                  .
                </li>
              </ul>
            </section>

            {/* FAQ */}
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
                Explore these related tools across our{" "}
                <Link
                  href="/tile"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  Tile Calculators Hub
                </Link>
                .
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