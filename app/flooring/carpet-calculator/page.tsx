// app/flooring/carpet-calculator/page.tsx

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

import CarpetCalculatorClient from "./carpet-calculator-client";
import { CarpetCalculatorVisual } from "./carpet-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/flooring/carpet-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Carpet Calculator: Square Yards, Rolls, Pad & Cost";
const DESCRIPTION =
  "Estimate square yards, linear feet of roll, carpet pad rolls, and installation cost with waste allowance and room measuring guide.";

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
    question: "How do I calculate how much carpet I need?",
    answer:
      "Measure the length and width of the room in feet and multiply them to get square footage, then divide by 9 to convert to square yards. Subtract any fixed areas you will not cover, add 10% for waste (15% for patterned carpet, up to 20% for stairs), and round up to the next whole square yard. Roll width (12 ft or 15 ft) determines how many pieces you need and where seams fall.",
  },
  {
    question: "How many square feet are in a square yard of carpet?",
    answer:
      "One square yard equals 9 square feet (3 ft × 3 ft). Divide square footage by 9 to get square yards, or multiply square yards by 9 to convert back to square feet.",
  },
  {
    question: "How do you measure a room for carpet installation?",
    answer:
      "Measure the longest length and widest width of the room in feet, including closets or hallways getting matching carpet. For rectangular rooms, multiply Length × Width. For L-shaped rooms, split the layout into separate rectangles, calculate each area, and add them together.",
  },
  {
    question: "How much does carpet installation or replacement cost?",
    answer:
      "Carpet installation and replacement typically range from roughly $2.50 to $6.50+ per sq ft (about $22.50 to $58.50+ per sq yd) installed, depending on carpet fiber, pile weight, carpet pad, old carpet removal, stairs, and local labor rates.",
  },
  {
    question: "How much does it cost to carpet stairs?",
    answer:
      "Carpeting stairs generally costs more per step than flat rooms because installers wrap treads and risers and cut more angles. A typical 13-step flight often runs around $250 to $700+ depending on carpet grade, bullnose wrapping, and labor rates.",
  },
  {
    question: "How much does it cost to carpet a 12x12 room or 1,000 sq ft?",
    answer:
      "A 12 ft × 12 ft room is 144 sq ft (16 sq yd before waste), which often costs around $360 to $900+ installed depending on materials and labor. A 1,000 sq ft area (about 111.1 sq yd before waste) commonly ranges from roughly $2,500 to $6,500+ installed.",
  },
  {
    question: "How much waste should I add for carpet?",
    answer:
      "Add 10% for a straight lay in a standard rectangular room. Use 15% for patterned carpet that requires pattern matching or rooms with many corners, and up to 20% for stairs, closets, or complex multi-room layouts.",
  },
  {
    question: "What is the most common carpet roll width?",
    answer:
      "Most residential carpet is made on 12 ft (3.66 m) or 15 ft (4.57 m) wide rolls. Choosing a 15 ft roll for a room between 12 and 15 ft wide can eliminate a seam.",
  },
  {
    question: "Should I choose a 12 ft or 15 ft roll?",
    answer:
      "Select the roll width that matches your room width with the fewest seams and least waste. If two pieces are required side by side, both pieces must run in the same pile direction so the seam does not stand out.",
  },
  {
    question: "How much carpet pad do I need?",
    answer:
      "Estimate carpet pad based on your net floor area in square yards (or square metres). A standard pad roll often covers about 20 sq yd (180 sq ft), though exact roll sizes vary by manufacturer.",
  },
  {
    question: "Does pile direction matter?",
    answer:
      "Yes. Carpet fibers lean in a single pile direction. If adjacent pieces are laid in opposite directions, light reflects differently on each side and makes the seam more visible.",
  },
  {
    question: "Can I use this calculator in metric units?",
    answer:
      "Yes. Switch to Metric (m) to enter room dimensions in metres, calculate area in square metres and linear roll length in linear metres, and estimate carpet and installation costs per square metre.",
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
          name: "Carpet square yard, roll, pad, and installation cost estimation",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Carpet Calculator",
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
            name: "Carpet Calculator",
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
    <CarpetCalculatorClient
      initialLength={readParam(params.l)}
      initialWidth={readParam(params.w)}
      initialDeductArea={readParam(params.da)}
      initialRollWidth={readParam(params.rw)}
      initialCustomWidth={readParam(params.cw)}
      initialWaste={readParam(params.waste)}
      initialPadCoverage={readParam(params.pad)}
      initialCarpetCostPerUnit={readParam(params.crate)}
      initialInstallCostPerUnit={readParam(params.irate)}
      initialCostUnit={readParam(params.cunit)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function CarpetCalculatorPage({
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
                Carpet Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Carpet Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate how many square yards, linear feet of roll, carpet pad
              rolls, and carpet installation or replacement costs you need. Enter
              room dimensions, choose a roll width, add waste and cost rates,
              and calculate.
            </p>
          </header>

          {/* 1. CALCULATOR */}
          <section
            id="calculator"
            aria-label="Carpet quantity and cost calculator"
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
            <CarpetCalculatorVisual />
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
              How much carpet do I need &amp; how much does it cost?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply room length by width to get square feet, divide by 9 to
              convert to square yards (1 sq yd = 9 sq ft), and add 10% for
              waste (15% for patterned carpet, up to 20% for stairs). Installed
              carpet commonly costs around $2.50 to $6.50+ per sq ft ($22.50 to
              $58.50+ per sq yd) depending on fiber, pad, tear-out, and labor.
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
                How to measure a room &amp; calculate carpet &amp; cost
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                To measure a room for carpet installation, measure the longest
                length and widest width in feet (including closets or hallways
                getting the same carpet). Subtract any fixed areas you will not
                carpet, divide square feet by 9 to get square yards, and add a
                waste allowance. Because carpet is manufactured on fixed-width
                rolls, roll width determines how many pieces you need and where
                seams fall.
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">
                  Carpet &amp; cost formulas
                </p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Net Area (sq ft) = (Room Length × Width) − Deductions
                  <br />
                  Area with Waste (sq ft) = Net Area × (1 + Waste % ÷ 100)
                  <br />
                  Square Yards = Area with Waste ÷ 9
                  <br />
                  Pieces Needed = ceil(Room Width ÷ Roll Width)
                  <br />
                  Linear Feet of Roll = Pieces × Room Length × (1 + Waste %)
                  <br />
                  Pad Rolls = ceil(Net Sq Yd ÷ Pad Coverage per Roll)
                  <br />
                  Estimated Cost = Billed Area × Cost per Sq Yd (or Sq Ft / Sq M)
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                For example, a 12 ft × 10 ft room is 120 sq ft = 13.33 sq yd.
                With 10% waste, you need 132 sq ft or 14.67 sq yd (round up to{" "}
                <strong>15 sq yd</strong>). With a 12 ft roll covering the 10 ft
                width in 1 piece, you need about 13.2 linear ft (14 linear ft
                rounded up).
              </p>
            </section>

            {/* Cost & room size reference table */}
            <section id="cost-estimates" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <DollarSign
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                Typical carpet installation &amp; replacement cost benchmarks
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Actual quotes vary by region, carpet fiber (polyester, nylon,
                triexta, wool), cushion density, old carpet removal, and stairs.
                Use these general ranges alongside the calculator above:
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Project / Room Size
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Approx. Area
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Typical Installed Range
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Key Cost Factors
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        12×12 Room
                      </th>
                      <td className="p-3 text-slate-600">
                        144 sq ft (16 sq yd)
                      </td>
                      <td className="p-3 text-slate-600">$360 – $900+</td>
                      <td className="p-3 text-slate-600">
                        Fits on a single 12 ft roll with zero seams
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        20×20 Room
                      </th>
                      <td className="p-3 text-slate-600">
                        400 sq ft (44.4 sq yd)
                      </td>
                      <td className="p-3 text-slate-600">$1,000 – $2,600+</td>
                      <td className="p-3 text-slate-600">
                        Seam placement and waste allowance matter
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Stairs (13 steps)
                      </th>
                      <td className="p-3 text-slate-600">
                        ~40–65 sq ft equiv.
                      </td>
                      <td className="p-3 text-slate-600">$250 – $700+</td>
                      <td className="p-3 text-slate-600">
                        Riser/tread cuts, bullnose wrapping, labor time
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        1,000 Sq Ft Area
                      </th>
                      <td className="p-3 text-slate-600">
                        1,000 sq ft (111.1 sq yd)
                      </td>
                      <td className="p-3 text-slate-600">$2,500 – $6,500+</td>
                      <td className="p-3 text-slate-600">
                        Carpet grade, pad thickness, tear-out &amp; disposal
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Carpet roll widths table */}
            <section id="roll-widths" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Carpet roll widths &amp; room fit
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Roll Width
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Best Room Width
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Seams Needed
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
                        12 ft (3.66 m)
                      </th>
                      <td className="p-3 text-slate-600">Up to 12 ft</td>
                      <td className="p-3 text-slate-600">0</td>
                      <td className="p-3 text-slate-600">
                        Bedrooms, hallways, small living rooms
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        15 ft (4.57 m)
                      </th>
                      <td className="p-3 text-slate-600">Up to 15 ft</td>
                      <td className="p-3 text-slate-600">0</td>
                      <td className="p-3 text-slate-600">
                        Master bedrooms, large living rooms, basements
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        12 ft roll + 12 ft roll
                      </th>
                      <td className="p-3 text-slate-600">13–24 ft</td>
                      <td className="p-3 text-slate-600">1</td>
                      <td className="p-3 text-slate-600">
                        Great rooms, open-plan spaces
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        15 ft roll + 15 ft roll
                      </th>
                      <td className="p-3 text-slate-600">16–30 ft</td>
                      <td className="p-3 text-slate-600">1</td>
                      <td className="p-3 text-slate-600">
                        Wide open-plan areas, commercial
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-slate-500">
                When two or more pieces are needed, all pieces must run the same
                pile direction — otherwise the seam will be visible.
              </p>
            </section>

            {/* Worked example */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: 12 ft × 10 ft carpet room &amp; cost
              </h2>
              <p className="leading-7 text-slate-700">
                Suppose you are carpeting a 12 ft × 10 ft room with a 12 ft
                wide roll, 10% waste allowance, 20 sq yd pad rolls, $25/sq yd
                for carpet, and $8/sq yd for installation and pad.
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Total Area:</strong> 12 ft × 10 ft = 120 sq ft.
                </li>
                <li>
                  <strong>Square Yards (no waste):</strong> 120 ÷ 9 = 13.33 sq yd.
                </li>
                <li>
                  <strong>Area with 10% Waste:</strong> 13.33 × 1.10 = 14.67 sq yd
                  (round order up to <strong>15 sq yd</strong>).
                </li>
                <li>
                  <strong>Roll Pieces &amp; Linear Length:</strong> 10 ft width ≤
                  12 ft roll → <strong>1 piece</strong>, 12 × 1.10 ={" "}
                  <strong>13.2 linear ft</strong> (14 linear ft rounded up).
                </li>
                <li>
                  <strong>Pad Rolls:</strong> 13.33 ÷ 20 = 0.67 →{" "}
                  <strong>1 pad roll</strong>.
                </li>
                <li>
                  <strong>Estimated Cost:</strong> Carpet: 14.67 × $25 ={" "}
                  <strong>$366.67</strong>; Install/Pad: 14.67 × $8 ={" "}
                  <strong>$117.33</strong>; Total:{" "}
                  <strong>$484.00</strong>.
                </li>
              </ul>
            </section>

            {/* Planning tips */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Tips for buying &amp; budgeting carpet
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  Add 10% waste for standard rectangular rooms, 15% for
                  patterned carpet or many corners, and up to 20% for stairs or
                  complex multi-room jobs.
                </li>
                <li>
                  Buy all carpet for a project from the same dye lot to avoid
                  noticeable shade differences between rolls.
                </li>
                <li>
                  Choose the roll width that minimizes seams and ensures all
                  seamed pieces share the same pile direction.
                </li>
                <li>
                  Confirm whether installer quotes include old carpet removal,
                  disposal, tack strip, stair labor, and furniture moving.
                </li>
                <li>
                  Save leftover carpet remnants from the same dye lot for future
                  spot repairs.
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
                  Carpet Calculator FAQs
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
                Planning another room or material? Measure room square footage with our 
                <Link href="/flooring/floor-area-calculator" className="font-semibold text-red-700 underline hover:text-red-800">Floor Area Calculator</Link>
                , estimate padding with the 
                <Link href="/flooring/floor-underlayment-calculator" className="font-semibold text-red-700 underline hover:text-red-800">Floor Underlayment Calculator</Link>
                , compare total project budgets using our 
                <Link href="/flooring/flooring-cost-calculator" className="font-semibold text-red-700 underline hover:text-red-800">Flooring Cost Calculator</Link>
                 and 
                <Link href="/flooring/flooring-calculator" className="font-semibold text-red-700 underline hover:text-red-800">Flooring Calculator</Link>
                , or browse 
                <Link href="/flooring" className="font-semibold text-red-700 underline hover:text-red-800">all flooring calculators</Link>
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