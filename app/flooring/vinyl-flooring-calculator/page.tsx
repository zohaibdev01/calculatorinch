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
  "Vinyl Flooring & LVP Cost Calculator: Boxes, Planks & Sq Ft";
const DESCRIPTION =
  "Free vinyl plank (LVP), LVT, and linoleum flooring calculator. Estimate square footage, boxes needed, underlayment rolls, and installation cost per sq ft.";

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
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
};

const faqs = [
  {
    question: "How do I calculate how much vinyl flooring I need?",
    answer:
      "Measure the length and width of the room in feet and multiply them to get square footage. Subtract any areas you won't cover (like a kitchen island). Add 10% for waste, then divide by the square footage per box printed on the vinyl flooring package. Round up to the next whole box.",
  },
  {
    question: "How much vinyl flooring do I need for a 12x12 room?",
    answer:
      "A 12 × 12 ft room is 144 sq ft. Adding 10% waste brings the total to 158.4 sq ft. With standard LVP boxes covering 20–24 sq ft per box, you need 7 to 8 boxes (or about 68 standard 7\" × 48\" planks).",
  },
  {
    question: "How many square feet are in a box of vinyl flooring?",
    answer:
      "Most luxury vinyl plank (LVP) boxes cover 18 to 25 sq ft per box, with 20 sq ft and 24 sq ft being the most common retail sizes. Luxury vinyl tile (LVT) boxes typically cover 15 to 22 sq ft. Always check the exact coverage printed on the carton before ordering.",
  },
  {
    question: "How much does LVP installation cost per square foot?",
    answer:
      "Professional LVP (luxury vinyl plank) installation typically costs $2.00 to $5.00 per sq ft for labor alone, or $4.00 to $10.00+ per sq ft including materials. For a 1,200 sq ft home, expect $2,400–$6,000 for DIY materials or $4,800–$12,000 installed depending on plank thickness, subfloor prep, and trim.",
  },
  {
    question: "How do you measure a floor or room for flooring square footage?",
    answer:
      "Measure the longest length and widest width of the room in feet (including closets getting matching vinyl). Multiply Length × Width for rectangular rooms. For L-shaped rooms, divide the space into rectangles, find each area, and add them together.",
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
    question: "What is the difference between vinyl flooring and linoleum?",
    answer:
      "Vinyl flooring (LVP/LVT/sheet vinyl) is synthetic, 100% waterproof, and requires minimal maintenance, making it ideal for bathrooms, kitchens, and basements. Linoleum is made from natural linseed oil and wood flour, is biodegradable, and usually comes in sheets or tiles that require periodic sealing. Both use the same room square footage and waste math.",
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
    question: "Can I use this calculator for sheet vinyl or linoleum rolls?",
    answer:
      "Sheet vinyl and linoleum rolls are sold by the linear foot or square yard from a wide roll (often 6 ft, 12 ft, or 15 ft wide). To estimate sheet vinyl, measure the room's length and width, add 3–6 inches to each dimension for trimming, and multiply. Divide by 9 to convert square feet to square yards, then round up to the nearest roll width the store sells. This calculator is best for plank or tile vinyl (LVP/LVT).",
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
    name: "Flooring Cost Calculator",
    href: "/flooring/flooring-cost-calculator",
  },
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
          name: "Vinyl flooring (LVP/LVT) plank, box, square footage, underlayment, and installation cost estimation",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Vinyl Flooring & LVP Cost Calculator",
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
              Free LVP, LVT &amp; vinyl plank calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Vinyl Flooring &amp; LVP Cost Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Calculate square footage, boxes needed, LVP or LVT plank counts,
              underlayment rolls, and installation cost per square foot for
              vinyl plank, vinyl tile, and linoleum rooms.
            </p>
          </header>

          {/* 1. CALCULATOR */}
          <section
            id="calculator"
            aria-label="Vinyl flooring quantity and cost calculator"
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
            <VinylFlooringCalculatorVisual />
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
              How many boxes of vinyl flooring do I need?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply room length by width to get square footage, subtract
              islands or fixed cabinets, and add <strong>10% waste</strong>{" "}
              (15% diagonal). Divide by the{" "}
              <strong>square feet per box</strong> (typically 18–25 sq ft/box)
              and round up. A 12×12 room (144 sq ft) needs about{" "}
              <strong>7–8 boxes</strong> of LVP; professional LVP installation
              averages <strong>$4.00–$10.00 per sq ft</strong> installed.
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
                How to calculate the floor size for vinyl flooring
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Measuring a room for luxury vinyl plank (LVP), vinyl tile (LVT),
                or linoleum takes three steps: multiply room length by width in
                feet, subtract fixed obstructions (kitchen islands, vanities,
                cabinets), and add a 10%–15% waste factor before dividing by box
                coverage.
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">
                  Vinyl &amp; LVP formulas
                </p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Net Area (sq ft) = (Room Length × Width) − Deductions
                  <br />
                  Area with Waste = Net Area × (1 + Waste % ÷ 100)
                  <br />
                  Plank Area (sq ft) = (Plank Width in inches × Length in
                  inches) ÷ 144
                  <br />
                  Boxes Needed = ceil(Area with Waste ÷ Sq Ft per Box)
                  <br />
                  Est. Install Cost = Billed Sq Ft × Rate per Sq Ft
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                For example, a 12 ft × 10 ft room is 120 sq ft. With 7&quot; ×
                48&quot; LVP planks (2.33 sq ft each) and 10% waste, you need 57
                planks. If each box covers 24 sq ft, order 6 boxes (120 × 1.1 ÷
                24 = 5.5, rounded up).
              </p>
            </section>

            {/* 2026 LVP & Vinyl Installation Cost Table */}
            <section id="vinyl-cost-guide" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Vinyl &amp; LVP flooring installation cost by room size (2026)
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Project / Floor Size
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Boxes Needed (20–24 sq ft/box)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        DIY Materials ($2–$5/sq ft)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Pro Installed ($4–$10/sq ft)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        12×12 bedroom (144 sq ft)
                      </th>
                      <td className="p-3 text-slate-600">7–8 boxes</td>
                      <td className="p-3 font-mono text-slate-600">
                        $320–$800
                      </td>
                      <td className="p-3 font-mono text-slate-600">
                        $640–$1,600
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Living room (300 sq ft)
                      </th>
                      <td className="p-3 text-slate-600">14–17 boxes</td>
                      <td className="p-3 font-mono text-slate-600">
                        $660–$1,650
                      </td>
                      <td className="p-3 font-mono text-slate-600">
                        $1,320–$3,300
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Main floor (600 sq ft)
                      </th>
                      <td className="p-3 text-slate-600">28–33 boxes</td>
                      <td className="p-3 font-mono text-slate-600">
                        $1,320–$3,300
                      </td>
                      <td className="p-3 font-mono text-slate-600">
                        $2,640–$6,600
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        1,000 sq ft area
                      </th>
                      <td className="p-3 text-slate-600">46–55 boxes</td>
                      <td className="p-3 font-mono text-slate-600">
                        $2,200–$5,500
                      </td>
                      <td className="p-3 font-mono text-slate-600">
                        $4,400–$11,000
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        1,200 sq ft home
                      </th>
                      <td className="p-3 text-slate-600">55–66 boxes</td>
                      <td className="p-3 font-mono text-slate-600">
                        $2,640–$6,600
                      </td>
                      <td className="p-3 font-mono text-slate-600">
                        $5,280–$13,200
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Estimates include a 10% waste allowance. Comparing materials? Try
                our{" "}
                <Link
                  href="/flooring/flooring-cost-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Flooring Cost Calculator
                </Link>{" "}
                or{" "}
                <Link
                  href="/flooring/laminate-flooring-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Laminate Flooring Calculator
                </Link>
                .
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
                      <td className="p-3 text-slate-600">Standard LVP</td>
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
                      <td className="p-3 text-slate-600">Wide LVP plank</td>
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
                      <td className="p-3 text-slate-600">LVT / VCT square</td>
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
                      <td className="p-3 text-slate-600">LVT rectangle</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Worked example */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: 12 ft × 12 ft vinyl room
              </h2>
              <p className="leading-7 text-slate-700">
                Suppose you have a 12 ft × 12 ft bedroom and you&apos;re
                installing 7&quot; × 48&quot; LVP planks with 10% waste, 20 sq
                ft per box, and a 100 sq ft underlayment roll:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Net Floor Area:</strong> 12 ft × 12 ft = 144 sq ft.
                </li>
                <li>
                  <strong>Area with 10% Waste:</strong> 144 × 1.10 = 158.4 sq
                  ft.
                </li>
                <li>
                  <strong>Plank Count:</strong> 158.4 sq ft ÷ 2.33 sq ft/plank
                  = <strong>68 planks</strong>.
                </li>
                <li>
                  <strong>Boxes Needed:</strong> 158.4 ÷ 20 = 7.92 → round up
                  to <strong>8 boxes</strong> (160 billed sq ft).
                </li>
                <li>
                  <strong>Underlayment Rolls:</strong> 144 ÷ 100 = 1.44 → round
                  up to <strong>2 rolls</strong> (skip if planks have an
                  attached pad).
                </li>
              </ul>
            </section>

            {/* Planning tips */}
                        <section
              id="lvp-cartons-and-install-types"
              data-seo-upgrade-batch2="vinyl"
              className="mb-10 scroll-mt-6"
            >
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                LVP Cartons by Room Size, Carton Comparison &amp; Install Methods
              </h2>
              <p className="mb-4 text-sm leading-7 text-slate-700">
                Vinyl plank cartons vary widely by brand (commonly <strong>18, 24, or 30 sq ft per box</strong>). Always round up to full cartons so every plank comes from the same dye lot, and plan on <strong>10% waste</strong> for straight runs or <strong>15% waste</strong> for diagonal layouts and angled hallways.
              </p>

              <div className="mb-5 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Room Area</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">With 10% Waste</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Cartons (24 sq ft/ctn)</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Cartons (18 sq ft/ctn)</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700">
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">150 sq ft</th>
                      <td className="border-b p-3 font-mono">165 sq ft</td>
                      <td className="border-b p-3 font-mono">7 ctns</td>
                      <td className="border-b p-3 font-mono">10 ctns</td>
                    </tr>
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">200 sq ft</th>
                      <td className="border-b p-3 font-mono">220 sq ft</td>
                      <td className="border-b p-3 font-mono">10 ctns</td>
                      <td className="border-b p-3 font-mono">13 ctns</td>
                    </tr>
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">300 sq ft</th>
                      <td className="border-b p-3 font-mono">330 sq ft</td>
                      <td className="border-b p-3 font-mono">14 ctns</td>
                      <td className="border-b p-3 font-mono">19 ctns</td>
                    </tr>
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">450 sq ft</th>
                      <td className="border-b p-3 font-mono">495 sq ft</td>
                      <td className="border-b p-3 font-mono">21 ctns</td>
                      <td className="border-b p-3 font-mono">28 ctns</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 font-semibold">600 sq ft</th>
                      <td className="p-3 font-mono">660 sq ft</td>
                      <td className="p-3 font-mono">28 ctns</td>
                      <td className="p-3 font-mono">37 ctns</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mb-5 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Carton Size (200 sq ft Room, +10%)</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Cartons Needed</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Total Purchased Sq Ft</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700">
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">18 sq ft / carton</th>
                      <td className="border-b p-3 font-mono">13 cartons</td>
                      <td className="border-b p-3 font-mono">234 sq ft</td>
                    </tr>
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">24 sq ft / carton</th>
                      <td className="border-b p-3 font-mono">10 cartons</td>
                      <td className="border-b p-3 font-mono">240 sq ft</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 font-semibold">30 sq ft / carton</th>
                      <td className="p-3 font-mono">8 cartons</td>
                      <td className="p-3 font-mono">240 sq ft</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                <p className="mb-2 font-semibold text-slate-900">
                  Install-type guide (Click-Lock vs. Glue-Down vs. Loose-Lay)
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>
                    <strong>Click-Lock Floating:</strong> Fastest DIY option over flat subfloors; skip extra underlayment if planks include an attached foam/cork pad (per standard manufacturer &amp; Home Depot LVP guides).
                  </li>
                  <li>
                    <strong>Glue-Down:</strong> Best for high-traffic kitchens or light commercial spaces; budget roughly <strong>1 gallon of pressure-sensitive adhesive per 250 sq ft</strong> (check your trowel notch and bucket label).
                  </li>
                  <li>
                    <strong>Loose-Lay:</strong> Heavy-backed planks designed for quick repairs; perimeter tape or light adhesive is still used at doorways and rolling-chair zones.
                  </li>
                </ul>
              </div>
            </section>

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
                Estimate subfloor padding or general square footage with our 
                <Link href="/flooring/floor-underlayment-calculator" className="font-semibold text-red-700 underline hover:text-red-800">Floor Underlayment Calculator</Link>
                 and 
                <Link href="/flooring/flooring-calculator" className="font-semibold text-red-700 underline hover:text-red-800">Flooring Calculator</Link>
                , or explore 
                <Link href="/flooring" className="font-semibold text-red-700 underline hover:text-red-800">more flooring calculators</Link>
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