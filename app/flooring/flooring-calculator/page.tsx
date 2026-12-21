// app/flooring/flooring-calculator/page.tsx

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

import FlooringCalculatorClient from "./flooring-calculator-client";
import { FlooringCalculatorVisual } from "./flooring-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/flooring/flooring-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Flooring Calculator: Square Feet, Planks & Boxes Needed";
const DESCRIPTION =
  "Estimate square footage, planks, boxes, and material cost for laminate, vinyl, hardwood, or tile flooring with waste allowance and box coverage.";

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
    question: "How do I calculate how much flooring I need?",
    answer:
      "Measure the length and width of the room in feet and multiply them together to get total square footage. Subtract fixed areas you won't cover (such as a kitchen island), add 10% for waste, and divide by the box coverage printed on the flooring label. Always round up to the next whole box.",
  },
  {
    question: "How to calculate square feet from inches for flooring?",
    answer:
      "To convert measurements in inches to square feet, multiply length in inches by width in inches and divide by 144 (since 1 sq ft = 12 in × 12 in = 144 sq in). For example, a 6\" × 36\" plank equals 216 sq in ÷ 144 = 1.5 sq ft.",
  },
  {
    question: "How do you measure square footage of a room for flooring?",
    answer:
      "Measure the longest length and widest width of the room in feet (including closets if they get the same floor). For L-shaped or irregular rooms, split the floor into separate rectangles, calculate each rectangle's square footage (Length × Width), and add them together before adding 10–15% waste.",
  },
  {
    question: "How much waste should I add when buying flooring?",
    answer:
      "Add 10% for a straight lay in a standard rectangular room. Use 15% for rooms with many corners, closets, or a diagonal installation, and 20% for herringbone or chevron patterns. Waste covers offcuts, damaged boards, and future repairs.",
  },
  {
    question: "How many boxes of flooring do I need for a 10×10 or 12×12 room?",
    answer:
      "A 10×10 ft room (100 sq ft) plus 10% waste equals 110 sq ft, requiring 6 boxes at 20 sq ft per box. A 12×12 ft room (144 sq ft) plus 10% waste equals 158.4 sq ft, requiring 8 boxes at 20 sq ft per box.",
  },
  {
    question: "What is the most common floor plank size?",
    answer:
      "The most common sizes are 6\" × 36\" (1.5 sq ft) and 6\" × 48\" (2.0 sq ft) planks for laminate and luxury vinyl plank (LVP), and 3\" to 5\" wide solid hardwood in random lengths. Wider planks (7\" to 9\") are popular for open living areas.",
  },
  {
    question: "Should I deduct the area of kitchen islands or cabinets?",
    answer:
      "Yes. Deduct islands, built-in cabinets, vanities, and hearths that you won't lay flooring underneath. Floating floors like laminate and click-lock vinyl should never be installed under heavy permanent cabinets.",
  },
  {
    question: "Can I use this calculator in metric units?",
    answer:
      "Yes. Switch to Metric to enter room dimensions in metres and plank sizes in centimetres. The calculator reports net area, area with waste, and box coverage in square metres (m²).",
  },
];

const relatedCalculators = [
  {
    name: "Laminate Flooring Calculator",
    href: "/flooring/laminate-flooring-calculator",
  },
  {
    name: "Vinyl Flooring Calculator",
    href: "/flooring/vinyl-flooring-calculator",
  },
  {
    name: "Hardwood Flooring Calculator",
    href: "/flooring/hardwood-flooring-calculator",
  },
  { name: "Carpet Calculator", href: "/flooring/carpet-calculator" },
  {
    name: "Floor Area Calculator",
    href: "/flooring/floor-area-calculator",
  },
  {
    name: "Floor Underlayment Calculator",
    href: "/flooring/floor-underlayment-calculator",
  },
  {
    name: "Flooring Cost Calculator",
    href: "/flooring/flooring-cost-calculator",
  },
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
        dateModified: "2026-12-15",
        isPartOf: { "@id": websiteId },
        about: {
          "@type": "Thing",
          name: "Flooring square footage, plank count, and box estimation",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Flooring Calculator",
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
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Flooring",
            item: `${SITE_URL}/flooring`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Flooring Calculator",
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
    <FlooringCalculatorClient
      initialLength={readParam(params.l)}
      initialWidth={readParam(params.w)}
      initialDeductArea={readParam(params.da)}
      initialPlankSize={readParam(params.size)}
      initialCustomWidth={readParam(params.cw)}
      initialCustomLength={readParam(params.cl)}
      initialWaste={readParam(params.waste)}
      initialBoxCoverage={readParam(params.box)}
      initialPricePerArea={readParam(params.price)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function FlooringCalculatorPage({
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
                <Link href="/flooring" className="hover:text-red-700">
                  Flooring
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li
                aria-current="page"
                className="font-semibold text-slate-700"
              >
                Flooring Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction &amp; flooring square feet calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Flooring Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate how many square feet, planks, and boxes of laminate,
              vinyl, hardwood, or tile flooring you need. Enter room length and
              width, deduct islands or closets, add a waste allowance, and
              calculate.
            </p>
          </header>

          {/* 1. CALCULATOR */}
          <section
            id="calculator"
            aria-label="Flooring quantity calculator"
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
            <FlooringCalculatorVisual />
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
              How much flooring do I need?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply the room length by the width in feet to get square
              footage (<strong>Length × Width = sq ft</strong>). Subtract the
              area of islands or cabinets you won&apos;t cover, add{" "}
              <strong>10% for waste</strong> (15% for diagonal layouts), then
              divide by the box coverage printed on the flooring label and round
              up to the next whole box.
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
                How to calculate square footage and boxes for flooring
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Measuring square footage for flooring follows a four-step
                process: find the gross room area, deduct permanent fixtures,
                apply a waste factor for cuts, and divide by box coverage. For
                irregular or multi-room layouts, split the floor into rectangles
                and sum their areas using our{" "}
                <Link
                  href="/flooring/floor-area-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Floor Area Calculator
                </Link>
                .
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">
                  Flooring &amp; square footage formulas
                </p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Net Area (sq ft) = (Room Length ft × Width ft) − Deductions
                  <br />
                  Square Feet from Inches = (Length in × Width in) ÷ 144
                  <br />
                  Area with Waste = Net Area × (1 + Waste % ÷ 100)
                  <br />
                  Planks Needed = ⌈Area with Waste ÷ Plank Area⌉
                  <br />
                  Boxes Needed = ⌈Area with Waste ÷ Box Coverage⌉
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                For example, a 12 ft × 10 ft room has 120 sq ft. With 6&quot; ×
                36&quot; planks (1.5 sq ft each), you need 80 base planks. Add
                10% for waste and order 88 planks (132 sq ft). If a box covers
                20 sq ft, you need <strong>7 boxes</strong> (132 ÷ 20 = 6.6,
                rounded up).
              </p>
            </section>

            {/* Common Room Sizes Quick Reference Table */}
            <section id="room-sizes-reference" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Common room square footage &amp; boxes needed (at 20 sq ft/box)
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Room Dimensions
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Net Square Feet
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        With 10% Waste
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Boxes Needed (20 sq ft/box)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        8 ft × 10 ft (Small bedroom / office)
                      </th>
                      <td className="p-3 text-slate-600">80 sq ft</td>
                      <td className="p-3 text-slate-600">88 sq ft</td>
                      <td className="p-3 font-semibold text-slate-800">
                        5 boxes
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        10 ft × 10 ft (Standard bedroom)
                      </th>
                      <td className="p-3 text-slate-600">100 sq ft</td>
                      <td className="p-3 text-slate-600">110 sq ft</td>
                      <td className="p-3 font-semibold text-slate-800">
                        6 boxes
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        12 ft × 10 ft (Medium bedroom)
                      </th>
                      <td className="p-3 text-slate-600">120 sq ft</td>
                      <td className="p-3 text-slate-600">132 sq ft</td>
                      <td className="p-3 font-semibold text-slate-800">
                        7 boxes
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        15 ft × 15 ft (Primary bedroom)
                      </th>
                      <td className="p-3 text-slate-600">225 sq ft</td>
                      <td className="p-3 text-slate-600">247.5 sq ft</td>
                      <td className="p-3 font-semibold text-slate-800">
                        13 boxes
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        20 ft × 15 ft (Living / family room)
                      </th>
                      <td className="p-3 text-slate-600">300 sq ft</td>
                      <td className="p-3 text-slate-600">330 sq ft</td>
                      <td className="p-3 font-semibold text-slate-800">
                        17 boxes
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        20 ft × 20 ft (Open great room)
                      </th>
                      <td className="p-3 text-slate-600">400 sq ft</td>
                      <td className="p-3 text-slate-600">440 sq ft</td>
                      <td className="p-3 font-semibold text-slate-800">
                        22 boxes
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Flooring sizes table */}
            <section id="flooring-sizes" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Common flooring plank &amp; tile sizes
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Plank / Tile Size (inches)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Area per Piece (sq ft)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Pieces per 100 sq ft
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Typical Use
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        6&quot; × 36&quot;
                      </th>
                      <td className="p-3 text-slate-600">1.50</td>
                      <td className="p-3 text-slate-600">67</td>
                      <td className="p-3 text-slate-600">
                        Standard laminate / vinyl
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        6&quot; × 48&quot;
                      </th>
                      <td className="p-3 text-slate-600">2.00</td>
                      <td className="p-3 text-slate-600">50</td>
                      <td className="p-3 text-slate-600">
                        Wide plank vinyl / laminate
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        7&quot; × 48&quot;
                      </th>
                      <td className="p-3 text-slate-600">2.33</td>
                      <td className="p-3 text-slate-600">43</td>
                      <td className="p-3 text-slate-600">
                        Modern wide plank
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        8&quot; × 48&quot;
                      </th>
                      <td className="p-3 text-slate-600">2.67</td>
                      <td className="p-3 text-slate-600">38</td>
                      <td className="p-3 text-slate-600">
                        Extra-wide plank
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        12&quot; × 24&quot;
                      </th>
                      <td className="p-3 text-slate-600">2.00</td>
                      <td className="p-3 text-slate-600">50</td>
                      <td className="p-3 text-slate-600">
                        Tile-look flooring
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        12&quot; × 12&quot;
                      </th>
                      <td className="p-3 text-slate-600">1.00</td>
                      <td className="p-3 text-slate-600">100</td>
                      <td className="p-3 text-slate-600">
                        Square tile flooring
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Worked example */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: 12 ft × 10 ft room
              </h2>
              <p className="leading-7 text-slate-700">
                Let&apos;s say you have a 12 ft × 10 ft room and you&apos;re
                using 6&quot; × 36&quot; planks with a 10% waste allowance and
                20 sq ft per box.
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Total Area:</strong> 12 ft × 10 ft = 120 sq ft.
                </li>
                <li>
                  <strong>Plank Area:</strong> 6&quot; × 36&quot; = 216 sq
                  inches. Divide by 144 = 1.5 sq ft per plank.
                </li>
                <li>
                  <strong>Base Planks:</strong> 120 sq ft ÷ 1.5 sq ft = 80
                  planks.
                </li>
                <li>
                  <strong>Add Waste:</strong> 80 planks × 1.10 = 88 planks.
                </li>
                <li>
                  <strong>Boxes:</strong> 120 × 1.10 ÷ 20 = 6.6. Round up to{" "}
                  <strong>7 boxes</strong>.
                </li>
              </ul>
            </section>

            {/* Planning tips */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Tips for buying flooring
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  Always buy 10% extra for straight lays and 15–20% for diagonal
                  or herringbone patterns.
                </li>
                <li>
                  Purchase all flooring at once. Different batches (dye lots)
                  can have slight color variations.
                </li>
                <li>
                  Keep leftover planks from the same box for future repairs.
                </li>
                <li>
                  Plan the layout before you start. Center full planks in
                  doorways and high-traffic areas for the best look.
                </li>
                <li>
                  Do not deduct the area of small floor vents or outlets. The
                  cuts create waste.
                </li>
                <li>
                  If installing over a concrete subfloor, order a moisture
                  barrier or underlayment separately using our{" "}
                  <Link
                    href="/flooring/floor-underlayment-calculator"
                    className="font-semibold text-red-700 underline hover:text-red-800"
                  >
                    Floor Underlayment Calculator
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
                  Flooring Calculator FAQs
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
                Related Flooring Calculators
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Compare material-specific estimates with our 
                <Link href="/flooring/hardwood-flooring-calculator" className="font-semibold text-red-700 underline hover:text-red-800">Hardwood Flooring Calculator</Link>
                , price your installation in the 
                <Link href="/flooring/flooring-cost-calculator" className="font-semibold text-red-700 underline hover:text-red-800">Flooring Cost Calculator</Link>
                , or visit the 
                <Link href="/flooring" className="font-semibold text-red-700 underline hover:text-red-800">Flooring Calculators Hub</Link>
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