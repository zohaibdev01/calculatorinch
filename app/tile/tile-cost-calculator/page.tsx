// app/tile/tile-cost-calculator/page.tsx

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

import TileCostCalculatorClient from "./tile-cost-calculator-client";
import { TileCostCalculatorVisual } from "./tile-cost-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/tile/tile-cost-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE =
  "Tile Cost Calculator: Floor & Wall Installation Cost (2026)";
const DESCRIPTION =
  "Free tile floor installation cost calculator estimates tile boxes, tile labor cost per square foot, and thinset/grout materials with waste allowance.";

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
    question: "How do I calculate the cost of tile and tile installation?",
    answer:
      "Multiply area length by width to get net area, multiply by (1 + waste % ÷ 100), divide by square footage or square metres per box, and round up to whole boxes. Multiply boxes by price per box for tile cost, then add labor and setting material costs based on your area and local rates.",
  },
  {
    question: "How much does it cost to tile 600 square feet?",
    answer:
      "Tiling 600 square feet (660 sq ft ordered with 10% waste) typically costs $1,800 to $4,800 for DIY materials (ceramic or porcelain tile plus thinset and grout), or $4,200 to $10,800+ professionally installed ($7 to $18 per sq ft total depending on tile grade and subfloor prep).",
  },
  {
    question: "How much does tile installation labor typically cost?",
    answer:
      "Labor rates vary widely by region, tile material (ceramic, porcelain, or natural stone), room layout, substrate prep, and whether it is a floor, wall, backsplash, or shower. Typical installation labor often falls in a broad range around $4 to $14 per square foot before specialty waterproofing or complex patterns.",
  },
  {
    question: "How much extra tile should I buy for waste and cuts?",
    answer:
      "A 10% waste allowance is common for straightforward rectangular layouts, while 15% or more is often recommended for diagonal, offset, or herringbone patterns, rooms with many corners or obstacles, and keeping spare tiles for future repairs.",
  },
  {
    question: "Does this tile cost calculator include grout, thinset, and adhesive?",
    answer:
      "Yes, when you enter a setting materials rate per square foot or square metre in the Materials Rate field. Thinset mortar, grout, backer board, or spacers are often estimated separately from tile box prices.",
  },
  {
    question: "How much area does a box of tile usually cover?",
    answer:
      "Box coverage depends on tile size and thickness rather than a single fixed number—for example, many boxes cover roughly 8 to 15+ square feet depending on format and pack count. Always check the box label or product specification for exact coverage.",
  },
  {
    question: "How do I calculate cost per square foot or square metre for a tile project?",
    answer:
      "Divide your total estimated project cost (tiles + labor + setting materials) by the net room or surface area. If you want material-only cost per unit area, divide the tile box spend by net area.",
  },
  {
    question: "Does this estimate include old flooring removal or demolition?",
    answer:
      "No. Removing existing flooring, subfloor repairs, waterproofing membranes, delivery fees, and sales tax are separate project items unless you include them in your rate inputs.",
  },
  {
    question: "Can I use this tile cost calculator in metric units?",
    answer:
      "Yes. Switch to Metric (m) to enter dimensions in metres, box coverage in square metres, and rates per square metre while viewing currency estimates in USD ($).",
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
  { name: "Tile Spacing Calculator", href: "/tile/tile-spacing-calculator" },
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
          name: "Tile material, labor, and installation cost estimation",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Tile Cost Calculator",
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
            name: "Tile Cost Calculator",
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
    <TileCostCalculatorClient
      initialRoomLength={readParam(params.rl)}
      initialRoomWidth={readParam(params.rw)}
      initialBoxPrice={readParam(params.bp)}
      initialBoxCoverage={readParam(params.bc)}
      initialWaste={readParam(params.w)}
      initialLaborRate={readParam(params.lr)}
      initialMaterialRate={readParam(params.mr)}
      initialUnit={readParam(params.u)}
      visual={<TileCostCalculatorVisual />}
    />
  );
}

export default function TileCostCalculatorPage({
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
                Tile Cost Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Tile Cost Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate tile floor and wall installation cost including tile
              boxes, tile labor cost per square foot, and thinset/grout
              materials with waste allowance.
            </p>
          </header>

          {/* 1. CALCULATOR */}
          <section
            id="calculator"
            aria-label="Tile cost and installation estimate calculator"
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
              How do I calculate the cost of tile?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply room length by width to find net area, apply your waste
              allowance (commonly 10% for standard layouts or 15% for angled
              patterns), divide by box coverage and round up to whole boxes,
              multiply by price per box, and add labor (typically{" "}
              <strong>$4–$14/sq ft</strong>) and setting material costs
              ($1–$3/sq ft).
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
                How to calculate tile material and labor cost
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                A complete tile project budget combines tile boxes (calculated
                from gross area including waste), installation labor, and
                setting materials such as thinset mortar and grout. If you want
                exact piece counts first, run our{" "}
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
                before pricing boxes.
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Basic formulas</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Net Area = Room Length × Room Width
                  <br />
                  Area with Waste = Net Area × (1 + Waste % ÷ 100)
                  <br />
                  Boxes Needed = ceil(Area with Waste ÷ Box Coverage)
                  <br />
                  Tile Cost = Boxes Needed × Price per Box
                  <br />
                  Labor Cost = Net Area × Labor Rate
                  <br />
                  Materials Cost = Net Area × Materials Rate
                  <br />
                  Total Cost = Tile Cost + Labor Cost + Materials Cost
                </p>
              </div>
            </section>

            {/* Cost Breakdown Table */}
            <section id="coverage" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <DollarSign
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                Typical Tile Cost Categories &amp; Project Totals (2026)
              </h2>
              <div className="mb-5 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Cost Category
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Typical Range (per sq ft)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Ceramic / Porcelain Tile
                      </th>
                      <td className="p-3 text-slate-600">$1 – $5+</td>
                      <td className="p-3 text-slate-600">
                        Tile material cost before waste/tax
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Natural Stone Tile
                      </th>
                      <td className="p-3 text-slate-600">$5 – $15+</td>
                      <td className="p-3 text-slate-600">
                        Marble, travertine, slate, or specialty stone
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Labor (Floor)
                      </th>
                      <td className="p-3 text-slate-600">$4 – $10+</td>
                      <td className="p-3 text-slate-600">
                        Varies by pattern complexity and subfloor prep
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Labor (Shower / Wall)
                      </th>
                      <td className="p-3 text-slate-600">$8 – $14+</td>
                      <td className="p-3 text-slate-600">
                        Often higher due to vertical work and waterproofing
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Thinset &amp; Grout
                      </th>
                      <td className="p-3 text-slate-600">$1 – $3+</td>
                      <td className="p-3 text-slate-600">
                        Mortar, grout, spacers, and setting supplies
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Old Floor Removal
                      </th>
                      <td className="p-3 text-slate-600">$1 – $3+</td>
                      <td className="p-3 text-slate-600">
                        Separate demolition and disposal line item
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Project Size
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        With 10% Waste
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        DIY Materials Only
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Pro Installed Total
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        100 sq ft (Bathroom Floor)
                      </th>
                      <td className="p-3 text-slate-600">110 sq ft</td>
                      <td className="p-3 text-slate-600">$300 – $800</td>
                      <td className="p-3 font-semibold text-slate-900">
                        $700 – $1,800
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        300 sq ft (Kitchen / Living)
                      </th>
                      <td className="p-3 text-slate-600">330 sq ft</td>
                      <td className="p-3 text-slate-600">$900 – $2,400</td>
                      <td className="p-3 font-semibold text-slate-900">
                        $2,100 – $5,400
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        600 sq ft (Open Floor Area)
                      </th>
                      <td className="p-3 text-slate-600">660 sq ft</td>
                      <td className="p-3 text-slate-600">$1,800 – $4,800</td>
                      <td className="p-3 font-semibold text-slate-900">
                        $4,200 – $10,800
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        1,000 sq ft (Main Level)
                      </th>
                      <td className="p-3 text-slate-600">1,100 sq ft</td>
                      <td className="p-3 text-slate-600">$3,000 – $8,000</td>
                      <td className="p-3 font-semibold text-slate-900">
                        $7,000 – $18,000
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Reference ranges are illustrative and vary by local market,
                product grade, and contractor quotes.
              </p>
            </section>

            {/* Worked example */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: 120 sq ft floor
              </h2>
              <p className="leading-7 text-slate-700">
                Suppose a floor measures 10 ft × 12 ft, each tile box costs $25
                and covers 10 sq ft, waste is 10%, labor is $6/sq ft, and
                setting materials are $2/sq ft:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Net Area:</strong> 10 ft × 12 ft = 120 sq ft.
                </li>
                <li>
                  <strong>Area with 10% Waste:</strong> 120 × 1.10 = 132 sq ft.
                </li>
                <li>
                  <strong>Boxes Needed:</strong> 132 ÷ 10 = 13.2 → round up to{" "}
                  <strong>14 boxes</strong>.
                </li>
                <li>
                  <strong>Tile Cost:</strong> 14 × $25 = <strong>$350</strong>.
                </li>
                <li>
                  <strong>Labor Cost:</strong> 120 × $6 = <strong>$720</strong>.
                </li>
                <li>
                  <strong>Materials Cost:</strong> 120 × $2 = <strong>$240</strong>.
                </li>
                <li>
                  <strong>Total Cost:</strong> $350 + $720 + $240 ={" "}
                  <strong>$1,310</strong> ($10.92/sq ft net).
                </li>
              </ul>
            </section>

            {/* Planning tips */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Tips for budgeting and controlling tile costs
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  Verify box coverage and buy enough boxes from the same dye
                  lot/batch, including waste and spare tiles.
                </li>
                <li>
                  Compare straight-lay grid patterns against diagonal or
                  herringbone layouts, which generally increase cuts and labor
                  time.
                </li>
                <li>
                  Account for substrate leveling, waterproofing, trim pieces, and
                  demolition separately if not included in base rates.
                </li>
                <li>
                  Dial in exact setting-material quantities with our{" "}
                  <Link
                    href="/tile/tile-adhesive-calculator"
                    className="font-semibold text-red-700 underline hover:text-red-800"
                  >
                    tile adhesive calculator
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/tile/tile-grout-calculator"
                    className="font-semibold text-red-700 underline hover:text-red-800"
                  >
                    tile grout calculator
                  </Link>{" "}
                  before comparing installer quotes.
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
                  Tile Cost Calculator FAQs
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
                Visit the{" "}
                <Link
                  href="/tile"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  tile calculator hub
                </Link>{" "}
                or explore these related tools for other tiling and construction
                estimates.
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