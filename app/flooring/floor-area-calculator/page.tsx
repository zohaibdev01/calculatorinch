// app/flooring/floor-area-calculator/page.tsx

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
  Layers,
  Ruler,
} from "lucide-react";

import FloorAreaCalculatorClient from "./floor-area-calculator-client";
import { FloorAreaCalculatorVisual } from "./floor-area-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/flooring/floor-area-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE =
  "Floor Area Calculator: Square Footage, Sq M, Sq Yd & Room Area";
const DESCRIPTION =
  "Calculate floor area in sq ft, sq m, and sq yd for rectangle, L-shape, circle, and triangle rooms with perimeter and conversion tables.";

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
    question: "How do I calculate the floor area of a room?",
    answer:
      "Measure the length and width of the room in feet, then multiply them (Area = Length × Width). For example, a 12 ft × 10 ft room has 120 sq ft. For an irregular shape, split the layout into rectangles and triangles, find each area, and add them together. Subtract any fixed structures you will not cover (islands, columns, stairwells) to get net floor area.",
  },
  {
    question: "How do I calculate the square footage of a house?",
    answer:
      "Measure the interior length and width of each room, hallway, and closet (or split each floor into simple rectangles), calculate each area in square feet, and add them together. Subtract areas that are not part of the living or flooring space, and avoid double-counting overlapping sections.",
  },
  {
    question: "How do I calculate the square footage of an L-shaped room?",
    answer:
      "Multiply the outer bounding rectangle's length × width, then subtract the rectangular corner cutout's length × width. For example, a 14 ft × 12 ft outer rectangle minus a 4 ft × 3 ft cutout equals 168 − 12 = 156 sq ft.",
  },
  {
    question: "What is the formula for the area of a square, rectangle, and triangle?",
    answer:
      "Square: Area = side² (or Length × Width). Rectangle: Area = Length × Width. Triangle: Area = ½ × base × height, where height is perpendicular to the base.",
  },
  {
    question: "What is the formula for a circular room?",
    answer:
      "Area = π/4 × diameter², or π × radius². For example, a 10 ft diameter circle equals π/4 × 100 = 78.54 sq ft.",
  },
  {
    question: "How many square feet are in a 10x10 or 12x12 room?",
    answer:
      "A 10 ft × 10 ft room is 100 sq ft (about 9.29 sq m or 11.11 sq yd). A 12 ft × 12 ft room is 144 sq ft (about 13.38 sq m or 16 sq yd).",
  },
  {
    question: "How do I convert square feet to square meters?",
    answer:
      "Divide square feet by 10.7639 to get square meters (or multiply by 0.0929). To convert square meters to square feet, multiply by 10.7639. For example, 100 sq ft = 9.29 sq m and 10 sq m = 107.64 sq ft.",
  },
  {
    question: "How do I convert square inches to square feet?",
    answer:
      "Divide square inches by 144 to get square feet because 1 sq ft equals 12 in × 12 in = 144 sq in. For example, 288 sq in ÷ 144 = 2 sq ft.",
  },
  {
    question: "How do I convert square feet to square yards?",
    answer:
      "Divide square feet by 9 to get square yards (1 sq yd = 9 sq ft). For example, 120 sq ft ÷ 9 = 13.33 sq yd, which is helpful when buying carpet or pad.",
  },
  {
    question: "Should I include closets in the floor area?",
    answer:
      "Yes, include closets if you are installing flooring inside them. Measure the closet's interior length and width and add that area to the room or total floor area.",
  },
  {
    question: "Does floor area include walls?",
    answer:
      "No. For flooring estimation, measure from the inside faces of the walls (or baseboards) so you calculate the usable floor surface rather than exterior building footprint.",
  },
  {
    question: "Does this calculator include a waste allowance?",
    answer:
      "No. This tool calculates net floor area and perimeter. For material ordering, use a specific flooring calculator (such as carpet, tile, laminate, or vinyl) and add waste for cuts and pattern matching.",
  },
];

const relatedCalculators = [
  { name: "Flooring Calculator", href: "/flooring/flooring-calculator" },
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
          name: "Floor area, square footage, square meters, and perimeter calculation",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Floor Area Calculator",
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
            name: "Floor Area Calculator",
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
    <FloorAreaCalculatorClient
      initialShape={readParam(params.sh)}
      initialRectLength={readParam(params.rl)}
      initialRectWidth={readParam(params.rw)}
      initialOuterLength={readParam(params.ol)}
      initialOuterWidth={readParam(params.ow)}
      initialCutoutLength={readParam(params.cl)}
      initialCutoutWidth={readParam(params.cw)}
      initialDiameter={readParam(params.cd)}
      initialBase={readParam(params.tb)}
      initialHeight={readParam(params.th)}
      initialCount={readParam(params.n)}
      initialDeduct={readParam(params.da)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function FloorAreaCalculatorPage({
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
                Floor Area Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Floor Area Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Calculate the square footage, square meters, and square yards of
              any room shape — rectangle, L-shape, circle, or triangle. Multiply
              identical rooms, deduct fixed areas, and get perimeter for trim
              and baseboard estimates.
            </p>
          </header>

          {/* 1. CALCULATOR */}
          <section
            id="calculator"
            aria-label="Floor area calculator"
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
            <FloorAreaCalculatorVisual />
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
              How do I calculate floor area?
            </h2>
            <p className="leading-7 text-slate-800">
              For a rectangular room, multiply length × width in feet to get
              square footage. For an L-shaped room, subtract the corner cutout
              from the outer rectangle. For a circular room, use π/4 × diameter²
              (or π × radius²). For a triangle, use ½ × base × height. Subtract
              columns, stairwells, or islands you won&apos;t cover to find net
              floor area.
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
                How to calculate floor area &amp; square footage
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Floor area is the usable floor surface inside a room or
                building. Rectangular rooms take Length × Width, while irregular
                shapes or full houses are easiest to measure by breaking the
                floor plan into simple rectangles and triangles, computing each
                area, and adding them together.
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">
                  Area formulas by shape
                </p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Rectangle / Square: Area = Length × Width (or side²)
                  <br />
                  L-Shape: Area = (Outer L × Outer W) − (Cutout L × Cutout W)
                  <br />
                  Circle: Area = π/4 × Diameter² = π × Radius²
                  <br />
                  Triangle: Area = ½ × Base × Height
                  <br />
                  Net Floor Area = (Single Area × Count) − Deductions
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                For example, a 12 ft × 10 ft rectangle = 120 sq ft. An L-shaped
                room with a 14 ft × 12 ft outer rectangle and a 4 ft × 3 ft
                corner cutout = 168 − 12 = 156 sq ft. A circle with a 10 ft
                diameter = π/4 × 100 = 78.54 sq ft. A triangle with an 8 ft base
                and 6 ft perpendicular height = ½ × 8 × 6 = 24 sq ft.
              </p>
            </section>

            {/* Common room & house sizes reference table */}
            <section id="common-room-sizes" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Layers aria-hidden="true" className="h-5 w-5 text-red-700" />
                Common room &amp; floor size conversions
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Use this quick reference to see how standard room and home
                measurements convert between square feet, square meters, and
                square yards:
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Dimensions / Size
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Square Feet (sq ft)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Square Meters (sq m)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Square Yards (sq yd)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        10 ft × 10 ft room
                      </th>
                      <td className="p-3 text-slate-600">100 sq ft</td>
                      <td className="p-3 text-slate-600">9.29 sq m</td>
                      <td className="p-3 text-slate-600">11.11 sq yd</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        12 ft × 12 ft room
                      </th>
                      <td className="p-3 text-slate-600">144 sq ft</td>
                      <td className="p-3 text-slate-600">13.38 sq m</td>
                      <td className="p-3 text-slate-600">16.00 sq yd</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        20 ft × 20 ft room
                      </th>
                      <td className="p-3 text-slate-600">400 sq ft</td>
                      <td className="p-3 text-slate-600">37.16 sq m</td>
                      <td className="p-3 text-slate-600">44.44 sq yd</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        1,500 sq ft floor
                      </th>
                      <td className="p-3 text-slate-600">1,500 sq ft</td>
                      <td className="p-3 text-slate-600">139.35 sq m</td>
                      <td className="p-3 text-slate-600">166.67 sq yd</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        2,000 sq ft floor
                      </th>
                      <td className="p-3 text-slate-600">2,000 sq ft</td>
                      <td className="p-3 text-slate-600">185.81 sq m</td>
                      <td className="p-3 text-slate-600">222.22 sq yd</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Conversion table */}
            <section id="conversions" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Area unit conversions
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Unit
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Equals 1 sq ft
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Equals 1 sq m
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Common Use
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Square feet (sq ft)
                      </th>
                      <td className="p-3 text-slate-600">1</td>
                      <td className="p-3 text-slate-600">10.7639</td>
                      <td className="p-3 text-slate-600">
                        US flooring, real estate
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Square meters (sq m)
                      </th>
                      <td className="p-3 text-slate-600">0.0929</td>
                      <td className="p-3 text-slate-600">1</td>
                      <td className="p-3 text-slate-600">
                        Metric construction
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Square yards (sq yd)
                      </th>
                      <td className="p-3 text-slate-600">0.1111</td>
                      <td className="p-3 text-slate-600">1.1960</td>
                      <td className="p-3 text-slate-600">Carpet, pad</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Square inches (sq in)
                      </th>
                      <td className="p-3 text-slate-600">144</td>
                      <td className="p-3 text-slate-600">1550.00</td>
                      <td className="p-3 text-slate-600">Tile sizes</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Worked example */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: multi-room floor plan
              </h2>
              <p className="leading-7 text-slate-700">
                Suppose you are measuring a multi-room floor layout and
                deducting a stairwell opening:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Room 1:</strong> 12 ft × 8 ft = 96 sq ft.
                </li>
                <li>
                  <strong>Room 2:</strong> 10 ft × 8 ft = 80 sq ft.
                </li>
                <li>
                  <strong>Room 3:</strong> 12 ft × 6.5 ft = 78 sq ft.
                </li>
                <li>
                  <strong>Deduct (stairwell):</strong> −12 sq ft.
                </li>
                <li>
                  <strong>Net Floor Area:</strong> 96 + 80 + 78 − 12 ={" "}
                  <strong>242 sq ft</strong>.
                </li>
                <li>
                  <strong>Cross-conversion:</strong> 242 sq ft ÷ 10.7639 ={" "}
                  <strong>22.48 sq m</strong> (or <strong>26.89 sq yd</strong>).
                </li>
              </ul>
            </section>

            {/* Planning tips */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Tips for measuring floor area
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  Measure from the inside face of the walls (or from the
                  baseboard) for usable interior floor area.
                </li>
                <li>
                  Measure wall-to-wall at the widest and longest points, as
                  older rooms are rarely exact squares.
                </li>
                <li>
                  Include closets if they will receive matching flooring.
                </li>
                <li>
                  Exclude fixed structures like kitchen islands, columns,
                  stairwells, or built-in cabinetry you will not cover.
                </li>
                <li>
                  Break irregular shapes into rectangles and triangles, then
                  sum each section.
                </li>
                <li>
                  This calculator returns net floor area without waste — use a
                  material calculator to add waste for cuts and repairs.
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
                  Floor Area Calculator FAQs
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
                Turn your room measurements into box counts and budgets with our 
                <Link href="/flooring/flooring-calculator" className="font-semibold text-red-700 underline hover:text-red-800">Flooring Calculator</Link>
                , 
                <Link href="/flooring/hardwood-flooring-calculator" className="font-semibold text-red-700 underline hover:text-red-800">Hardwood Flooring Calculator</Link>
                , 
                <Link href="/flooring/laminate-flooring-calculator" className="font-semibold text-red-700 underline hover:text-red-800">Laminate Flooring Calculator</Link>
                , and 
                <Link href="/flooring/flooring-cost-calculator" className="font-semibold text-red-700 underline hover:text-red-800">Flooring Cost Calculator</Link>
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