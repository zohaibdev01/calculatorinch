// app/flooring/vinyl-flooring-calculator/page.tsx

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

import VinylFlooringCalculatorClient from "./vinyl-flooring-calculator-client";
import { VinylFlooringCalculatorVisual } from "./vinyl-flooring-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/flooring/vinyl-flooring-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE =
  "Vinyl Flooring Calculator: Boxes, Planks, Sq Ft & Install Cost";
const DESCRIPTION =
  "Estimate LVP or LVT planks, boxes, square footage, underlayment rolls, and installation cost with waste allowance and measuring guide.";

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
    question: "How do I calculate how much vinyl flooring I need?",
    answer:
      "Measure the length and width of the room in feet and multiply them to get square footage. Subtract any areas you won't cover (like a kitchen island). Add 10% for waste, then divide by the square footage per box printed on the vinyl flooring package. Round up to the next whole box.",
  },
  {
    question: "How do you measure a floor or room for flooring square footage?",
    answer:
      "Measure the longest length and widest width of the room in feet (including closets getting matching vinyl). Multiply Length × Width for rectangular rooms. For L-shaped rooms, divide the space into rectangles, find each area, and add them together.",
  },
  {
    question: "How much does it cost to install vinyl plank or tile flooring?",
    answer:
      "Vinyl plank (LVP) and tile (LVT) installation typically costs around $2.00 to $5.50+ per sq ft depending on labor rates, subfloor leveling, trim/molding, and whether it is click-lock or glue-down. Enter your rate per sq ft in the calculator above to estimate your total.",
  },
  {
    question: "How much waste should I add for vinyl flooring?",
    answer:
      "Add 10% for a straight lay in a rectangular room. Use 15% for diagonal layouts, rooms with many corners, or where the plank direction changes. Use 20% for herringbone patterns. Waste covers offcuts, mistakes, and future repairs.",
  },
  {
    question: "What is the difference between LVP and LVT?",
    answer:
      "LVP (Luxury Vinyl Plank) is manufactured in long plank shapes that mimic hardwood, and is typically installed as a floating click-lock floor. LVT (Luxury Vinyl Tile) is manufactured in square or rectangular tile shapes that mimic stone or ceramic tile, and can be click-lock or glue-down. The math is the same — only the piece size and coverage per box changes.",
  },
  {
    question: "What is the difference between vinyl flooring and laminate flooring?",
    answer:
      "Vinyl flooring (LVP/LVT) is typically 100% waterproof and made from PVC/stone-plastic composite layers, making it ideal for kitchens, bathrooms, and basements. Laminate flooring uses a high-density fiberboard core with a photographic wood layer and generally has higher scratch resistance, though water pooling can cause swelling if not waterproof-rated.",
  },
  {
    question: "What is the most common vinyl plank size?",
    answer:
      "Standard LVP planks are usually 6\" × 36\", 7\" × 48\", or 7.5\" × 48\". Extra-wide planks are commonly 9\" × 60\". LVT tiles are often 12\" × 12\" or 12\" × 24\". The size you choose depends on the look you want and the size of the room — wide planks work well in large open areas.",
  },
  {
    question: "Should I deduct kitchen islands or cabinets?",
    answer:
      "Yes. Deduct islands, base cabinets, vanities, and other fixed structures you won't lay flooring under. If you plan to install vinyl flooring under an appliance (like a refrigerator), do not deduct that area — the appliance will sit on top of the finished floor.",
  },
  {
    question: "Do I need underlayment with vinyl flooring?",
    answer:
      "It depends on the product. Click-lock LVP and LVT usually require a separate underlayment unless the plank has an attached pad (check the label for 'attached underlayment' or 'pre-attached pad'). Glue-down vinyl tile does not need underlayment. Sheet vinyl usually needs a smooth, level subfloor.",
  },
  {
    question: "Can I use this calculator for sheet vinyl?",
    answer:
      "Sheet vinyl is sold by the linear foot or square yard from a wide roll (often 6 ft, 12 ft, or 15 ft wide). To estimate sheet vinyl, measure the room's length and width, add 3–6 inches to each dimension for trimming, and multiply. Divide by 9 to convert square feet to square yards, then round up to the nearest roll width the store sells. This calculator is best for plank or tile vinyl (LVP/LVT).",
  },
  {
    question: "Can I install vinyl flooring over an existing floor?",
    answer:
      "Yes, in many cases you can install LVP or LVT directly over existing hard surfaces like tile, hardwood, or concrete, as long as the subfloor is flat and clean. Never install vinyl over carpet, and check the manufacturer's requirements for moisture and flatness tolerances.",
  },
];

const relatedCalculators = [
  { name: "Flooring Calculator", href: "/flooring/flooring-calculator" },
  {
    name: "Laminate Flooring Calculator",
    href: "/flooring/laminate-flooring-calculator",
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
          name: "Vinyl flooring plank, box, square footage, and underlayment estimation",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Vinyl Flooring Calculator",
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
            name: "Vinyl Flooring Calculator",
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
    <VinylFlooringCalculatorClient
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
      visual={<VinylFlooringCalculatorVisual />}
    />
  );
}

export default function VinylFlooringCalculatorPage({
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
                Vinyl Flooring Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Vinyl Flooring Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate how many LVP or LVT planks, boxes, square footage, and
              underlayment rolls you need for your vinyl flooring project. Enter
              the room dimensions, choose your plank or tile size, add a waste
              allowance, and calculate.
            </p>
          </header>

          {/* 1. CALCULATOR */}
          <section
            id="calculator"
            aria-label="Vinyl flooring quantity calculator"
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
              How many boxes of vinyl flooring do I need?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply the room length by the width to get square footage.
              Subtract the area of islands or cabinets you won&apos;t cover.
              Add 10% for waste (15% diagonal), then divide by the square
              footage per box printed on the vinyl flooring package. Round up to
              the next whole box.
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
                How to calculate vinyl flooring &amp; measure room square feet
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                A vinyl flooring estimate is straightforward. Measure the length
                and width of the room in feet, multiply them to get square
                footage, subtract any obstructions like kitchen islands or fixed
                cabinets, and add a waste allowance for cuts and future repairs.
                Then divide by the square footage per box.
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
                For example, a 12 ft × 10 ft room has 120 sq ft. With 7&quot; ×
                48&quot; LVP planks (2.33 sq ft each), you need 52 planks. Add
                10% for waste and order 57 planks. If a box covers 24 sq ft,
                you need 6 boxes (120 × 1.1 ÷ 24 = 5.5, rounded up).
              </p>
            </section>

            {/* Vinyl sizes table */}
            <section id="plank-sizes" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Common vinyl plank &amp; tile sizes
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
                        Narrow LVP, traditional look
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
                        Standard LVP
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        7.5&quot; × 48&quot;
                      </th>
                      <td className="p-3 text-slate-600">2.50</td>
                      <td className="p-3 text-slate-600">40</td>
                      <td className="p-3 text-slate-600">
                        Wide LVP plank
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        9&quot; × 60&quot;
                      </th>
                      <td className="p-3 text-slate-600">3.75</td>
                      <td className="p-3 text-slate-600">27</td>
                      <td className="p-3 text-slate-600">
                        Extra-wide LVP, open spaces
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
                        LVT / VCT square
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
                        LVT rectangle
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
                Worked example: 12 ft × 10 ft vinyl room
              </h2>
              <p className="leading-7 text-slate-700">
                Let&apos;s say you have a 12 ft × 10 ft room and you&apos;re
                using 7&quot; × 48&quot; LVP planks with a 10% waste allowance,
                24 sq ft per box, and a 100 sq ft underlayment roll.
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Total Area:</strong> 12 ft × 10 ft = 120 sq ft.
                </li>
                <li>
                  <strong>Plank Area:</strong> 7&quot; × 48&quot; = 336 sq
                  inches. Divide by 144 = 2.33 sq ft per plank.
                </li>
                <li>
                  <strong>Base Planks:</strong> 120 sq ft ÷ 2.33 sq ft ≈ 51.5
                  planks.
                </li>
                <li>
                  <strong>Add Waste:</strong> 51.5 × 1.10 = 56.7 → round up to{" "}
                  <strong>57 planks</strong>.
                </li>
                <li>
                  <strong>Boxes:</strong> 120 × 1.10 ÷ 24 = 5.5. Round up to{" "}
                  <strong>6 boxes</strong>.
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
                Tips for buying vinyl flooring
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  Always buy 10% extra for straight lays and 15–20% for diagonal
                  or herringbone patterns.
                </li>
                <li>
                  Purchase all vinyl at once. Different production batches can
                  have slight color variations.
                </li>
                <li>
                  Acclimate the boxes in the room for at least 48 hours before
                  installation, especially for click-lock products.
                </li>
                <li>
                  Leave a 1/4&quot; expansion gap at all walls and fixed
                  objects. It will be covered by baseboard or trim.
                </li>
                <li>
                  Keep at least one full spare box from the same batch for
                  future repairs.
                </li>
                <li>
                  If your vinyl has an attached underlayment pad, you do not
                  need a separate underlayment roll.
                </li>
                <li>
                  Stagger plank seams by at least 6&quot; to 8&quot; for a
                  natural look and better structural stability.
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
                  Vinyl Flooring Calculator FAQs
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