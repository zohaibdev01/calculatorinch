// app/flooring/laminate-flooring-calculator/page.tsx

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

import LaminateFlooringCalculatorClient from "./laminate-flooring-calculator-client";
import { LaminateFlooringCalculatorVisual } from "./laminate-flooring-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/flooring/laminate-flooring-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Laminate Flooring Calculator: Boxes, Planks & Sq Ft Needed";
const DESCRIPTION =
  "Estimate laminate planks, boxes, square footage, underlayment rolls, and installation cost with waste allowance and 40-plank coverage.";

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
    question: "How do I calculate how much laminate flooring I need?",
    answer:
      "Measure the length and width of the room in feet and multiply them to get the square footage. Subtract any areas you won't cover (like a kitchen island). Add 10% for waste, then divide by the square footage per box printed on the laminate package. Round up to the next whole box.",
  },
  {
    question: "How do you measure square footage for flooring?",
    answer:
      "Measure the longest length and widest width of the room in feet (including closets that will get matching laminate). Multiply Length × Width for rectangular rooms. For L-shaped rooms, split the floor into two or more rectangles, calculate each rectangle's area, and add them together.",
  },
  {
    question: "How many sq ft will 40 planks of laminate cover?",
    answer:
      "It depends on the plank dimensions: 40 planks of 6\" × 36\" (1.50 sq ft) cover 60 sq ft; 40 planks of 7.5\" × 47.25\" (2.46 sq ft) cover 98.4 sq ft; 40 planks of 8\" × 48\" (2.67 sq ft) cover 106.7 sq ft; and 40 planks of 9.5\" × 60\" (3.96 sq ft) cover 158.3 sq ft.",
  },
  {
    question: "How much does it cost to install laminate flooring?",
    answer:
      "Laminate flooring installation typically costs around $2.00 to $5.00+ per sq ft depending on labor rates, subfloor prep, stair/molding work, and whether you buy materials separately or as a full package. Enter your rate per sq ft in the calculator above to estimate your total.",
  },
  {
    question: "How much waste should I add when buying laminate flooring?",
    answer:
      "Add 10% for a straight lay in a rectangular room. Use 15% for diagonal layouts, rooms with many corners, or where the plank direction changes. Use 20% for herringbone patterns. Waste covers offcuts, mistakes, and future repairs.",
  },
  {
    question: "What is the most common laminate plank size?",
    answer:
      "In the US, 7.5\" × 47.25\" is one of the most common laminate plank sizes. Other popular options include 6\" × 36\" narrow planks, 8\" × 48\" wide planks, 9.5\" × 60\" extra-wide planks, and the European standard 7.87\" × 47.83\" (200mm × 1215mm).",
  },
  {
    question: "Should I deduct kitchen islands or cabinets?",
    answer:
      "Yes. Deduct islands, base cabinets, vanities, and other fixed structures you won't lay flooring under. If you plan to install flooring under an appliance (like a refrigerator), do not deduct that area.",
  },
  {
    question: "Do I need underlayment with laminate flooring?",
    answer:
      "Most laminate flooring requires underlayment unless it comes with an attached pad (look for 'attached underlayment' on the label). Standard foam underlayment provides moisture protection and sound insulation. Use this calculator's optional underlayment field to estimate how many rolls you need.",
  },
  {
    question: "How many planks are in a box of laminate?",
    answer:
      "It varies by brand and plank size, but a typical laminate box covers 15 to 30 square feet and contains 8 to 12 planks. The exact coverage and plank count are printed on the box label — use that number in this calculator for the most accurate result.",
  },
  {
    question: "How do I calculate square feet from inches for flooring?",
    answer:
      "Multiply the measurement in inches by the other measurement in inches and divide by 144 (since 1 sq ft = 12 in × 12 in = 144 sq in). For example, a plank that is 6\" wide and 36\" long equals 216 sq in ÷ 144 = 1.5 sq ft.",
  },
];

const relatedCalculators = [
  { name: "Flooring Calculator", href: "/flooring/flooring-calculator" },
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
        dateModified: "2026-12-04",
        isPartOf: { "@id": websiteId },
        about: {
          "@type": "Thing",
          name: "Laminate flooring plank, box, square footage, and underlayment estimation",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Laminate Flooring Calculator",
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
            name: "Laminate Flooring Calculator",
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
    <LaminateFlooringCalculatorClient
      initialLength={readParam(params.l)}
      initialWidth={readParam(params.w)}
      initialDeductArea={readParam(params.da)}
      initialPlankSize={readParam(params.size)}
      initialCustomWidth={readParam(params.cw)}
      initialCustomLength={readParam(params.cl)}
      initialWaste={readParam(params.waste)}
      initialBoxCoverage={readParam(params.box)}
      initialUnderlaymentRoll={readParam(params.ur)}
      initialInstallRate={readParam(params.rate)}
      initialUnit={readParam(params.u)}
      visual={<LaminateFlooringCalculatorVisual />}
    />
  );
}

export default function LaminateFlooringCalculatorPage({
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
                Laminate Flooring Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Laminate Flooring Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate how many planks, boxes, square footage, and
              underlayment rolls you need for your laminate flooring project.
              Enter the room dimensions, choose your plank size, add a waste %,
              and calculate.
            </p>
          </header>

          {/* 1. CALCULATOR */}
          <section
            id="calculator"
            aria-label="Laminate flooring quantity calculator"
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
              How many boxes of laminate flooring do I need?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply the room length by the width in feet to get square
              footage. Subtract the area of islands or cabinets you won&apos;t
              cover. Add 10% for waste (15% diagonal), then divide by the square
              footage per box printed on the laminate package. Round up to the
              next whole box.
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
                How to calculate laminate flooring &amp; measure room square
                footage
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                A laminate flooring estimate is straightforward: measure the
                room length and width in feet, multiply them to find the
                square footage, subtract any fixed obstructions like islands or
                base cabinets, and add a waste allowance for cuts and future
                repairs. Then divide by the square footage per box.
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">
                  Basic formulas
                </p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Net Area = (Room Length × Width) − Deductions
                  <br />
                  Area with Waste = Net Area × (1 + Waste % ÷ 100)
                  <br />
                  Plank Area (sq ft) = (Plank Width in inches × Length in
                  inches) ÷ 144
                  <br />
                  Planks Needed = Net Area ÷ Plank Area × (1 + Waste %)
                  <br />
                  Boxes Needed = Area with Waste ÷ Box Coverage
                  <br />
                  Underlayment Rolls = ceil(Net Area ÷ Roll Coverage)
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                For example, a 12 ft × 10 ft room has 120 sq ft. With 7.5&quot;
                × 47.25&quot; planks (2.46 sq ft each), you need 49 planks. Add
                10% for waste and order 54 planks. If a box covers 20 sq ft,
                you need 7 boxes (120 × 1.1 ÷ 20 = 6.6, rounded up).
              </p>
            </section>

            {/* Laminate sizes table */}
            <section id="plank-sizes" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Common laminate plank sizes &amp; 40-plank coverage
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Plank Size (inches)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Area per Plank (sq ft)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        40 Planks Cover (sq ft)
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
                      <td className="p-3 font-semibold text-slate-800">
                        60.0 sq ft
                      </td>
                      <td className="p-3 text-slate-600">
                        Narrow, traditional look
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        7.5&quot; × 47.25&quot;
                      </th>
                      <td className="p-3 text-slate-600">2.46</td>
                      <td className="p-3 font-semibold text-slate-800">
                        98.4 sq ft
                      </td>
                      <td className="p-3 text-slate-600">
                        Standard US residential
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        7.87&quot; × 47.83&quot;
                      </th>
                      <td className="p-3 text-slate-600">2.61</td>
                      <td className="p-3 font-semibold text-slate-800">
                        104.5 sq ft
                      </td>
                      <td className="p-3 text-slate-600">
                        European 200mm standard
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
                      <td className="p-3 font-semibold text-slate-800">
                        106.7 sq ft
                      </td>
                      <td className="p-3 text-slate-600">
                        Modern wide plank
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        9.5&quot; × 60&quot;
                      </th>
                      <td className="p-3 text-slate-600">3.96</td>
                      <td className="p-3 font-semibold text-slate-800">
                        158.3 sq ft
                      </td>
                      <td className="p-3 text-slate-600">
                        Extra-wide, open spaces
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
                      <td className="p-3 font-semibold text-slate-800">
                        80.0 sq ft
                      </td>
                      <td className="p-3 text-slate-600">
                        Tile-look laminate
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
                Worked example: 12 ft × 10 ft laminate room
              </h2>
              <p className="leading-7 text-slate-700">
                Let&apos;s say you have a 12 ft × 10 ft room and you&apos;re
                using 7.5&quot; × 47.25&quot; laminate planks with a 10% waste
                allowance, 20 sq ft per box, and a 100 sq ft underlayment roll.
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Total Area:</strong> 12 ft × 10 ft = 120 sq ft.
                </li>
                <li>
                  <strong>Plank Area:</strong> 7.5&quot; × 47.25&quot; = 354.38
                  sq inches. Divide by 144 = 2.46 sq ft per plank.
                </li>
                <li>
                  <strong>Base Planks:</strong> 120 sq ft ÷ 2.46 sq ft ≈ 48.8
                  planks.
                </li>
                <li>
                  <strong>Add Waste:</strong> 48.8 × 1.10 = 53.7 → round up to{" "}
                  <strong>54 planks</strong>.
                </li>
                <li>
                  <strong>Boxes:</strong> 120 × 1.10 ÷ 20 = 6.6. Round up to{" "}
                  <strong>7 boxes</strong>.
                </li>
                <li>
                  <strong>Underlayment Rolls:</strong> 120 ÷ 100 = 1.2. Round up
                  to <strong>2 rolls</strong>.
                </li>
              </ul>
            </section>

            {/* Planning tips */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Tips for buying &amp; measuring laminate flooring
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  Always buy 10% extra for straight lays and 15–20% for diagonal
                  or herringbone patterns.
                </li>
                <li>
                  Purchase all laminate at once. Different batches (dye lots)
                  can have slight color variations that are hard to hide.
                </li>
                <li>
                  Acclimate planks in the room for 48–72 hours before
                  installation to prevent expansion and gapping.
                </li>
                <li>
                  Leave a 1/4&quot; to 3/8&quot; expansion gap at all walls and
                  fixed objects. It will be covered by baseboard or trim.
                </li>
                <li>
                  Keep at least one full spare box from the same dye lot for
                  future repairs.
                </li>
                <li>
                  If your laminate has an attached underlayment pad, you do not
                  need a separate underlayment roll.
                </li>
                <li>
                  Stagger plank seams by at least 6&quot; to 8&quot; for
                  structural strength and a better look.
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
                  Laminate Flooring Calculator FAQs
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
                Explore these related tools for other flooring and construction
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