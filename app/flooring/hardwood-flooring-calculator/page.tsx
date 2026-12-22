// app/flooring/hardwood-flooring-calculator/page.tsx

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

import HardwoodFlooringCalculatorClient from "./hardwood-flooring-calculator-client";
import { HardwoodFlooringCalculatorVisual } from "./hardwood-flooring-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/flooring/hardwood-flooring-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE =
  "Hardwood Flooring Calculator: Free Online Hardwood Floor Quote & Cost";
const DESCRIPTION =
  "Get an instant online hardwood flooring quote and wood floor estimate. Calculate square footage, boxes, linear feet, and 2026 installation cost with waste.";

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
    question: "How do I get an accurate online hardwood flooring quote?",
    answer:
      "Measure your room length and width in feet, subtract fixed islands or cabinets, add 10% waste (15% for diagonal), and multiply the total square footage by your material plus labor rate per sq ft. Most 2026 residential quotes fall between $6.50 and $16.50+ per sq ft installed depending on solid vs. engineered wood and subfloor prep.",
  },
  {
    question: "How much does 1,000 sq ft of hardwood flooring cost installed?",
    answer:
      "For 1,000 sq ft (1,100 sq ft ordered with 10% waste, or 55 boxes at 20 sq ft/box), engineered hardwood typically totals $6,500 to $12,000 installed, while solid oak or maple ranges from $8,000 to $16,500 installed including materials and professional labor.",
  },
  {
    question: "How do I calculate how much hardwood flooring I need?",
    answer:
      "Measure the length and width of the room in feet and multiply them to get square footage. Subtract any areas you won't cover (like a kitchen island). Add 10% for waste, then divide by the square footage per box printed on the hardwood carton. Round up to the next whole box. You can also use the linear-feet estimate to know how much board length to look for.",
  },
  {
    question: "How do you measure a room or floor for flooring square footage?",
    answer:
      "Measure the longest length and widest width of the room in feet (including closets getting matching hardwood). Multiply Length × Width for rectangular rooms. For L-shaped rooms, split the layout into separate rectangles, calculate each area, and add them together.",
  },
  {
    question: "How much does hardwood floor installation cost per square foot?",
    answer:
      "Hardwood floor installation typically costs around $3.00 to $8.00+ per sq ft for labor depending on subfloor prep, staple/nail vs glue-down or floating method, stairs, and trim. Total project cost (materials plus installation) commonly ranges from roughly $6.50 to $16.50+ per sq ft depending on wood species and finish.",
  },
  {
    question: "How much does it cost to replace carpet with hardwood?",
    answer:
      "Replacing carpet with hardwood adds carpet removal and disposal ($1.00 to $2.00 per sq ft, plus subfloor leveling or tack-strip removal if needed) on top of hardwood material and installation costs. Enter your rate per sq ft in the calculator above to estimate your project total.",
  },
  {
    question: "How much waste should I add for hardwood flooring?",
    answer:
      "Add 10% for a straight lay in a rectangular room. Use 15% for diagonal layouts, rooms with many corners, or flooring laid in multiple rooms. Use 20% for herringbone patterns. Hardwood is shipped in random lengths, so more waste is normal than with plank products that have consistent lengths.",
  },
  {
    question: "What is the most common hardwood board width?",
    answer:
      "3.25-inch (approximately 82 mm) plank is the most common residential hardwood width. Traditional strip oak flooring is 2.25 inches (57 mm), while modern wide-plank hardwood ranges from 5 inches to 8 inches (127 mm to 203 mm). Very wide planks cost more per square foot but are more visually dramatic.",
  },
  {
    question: "How do you convert square feet to linear feet for wood flooring?",
    answer:
      "Divide the board width in inches by 12 to get its width in feet, then divide your floor square footage by that width — or use Linear Feet = Sq Ft × 12 ÷ Board Width (in). For example, 100 sq ft with 3.25-inch boards equals 100 × 12 ÷ 3.25 ≈ 369.2 linear feet before waste.",
  },
  {
    question: "Should I deduct kitchen islands or cabinets?",
    answer:
      "Yes. Deduct islands, base cabinets, vanities, and other fixed structures you won't lay flooring under. If you're laying hardwood under appliances like a refrigerator, do not deduct those areas — the appliance will sit on the finished floor.",
  },
  {
    question: "What's the difference between solid and engineered hardwood?",
    answer:
      "Solid hardwood is a single piece of wood (typically 3/4 inch thick) that can be sanded and refinished many times. Engineered hardwood has a real wood wear layer on top of a plywood cross-ply core; it's more dimensionally stable and can be installed over concrete. Both are calculated the same way — only the waste and installation method differ.",
  },
  {
    question: "Do I need to acclimate hardwood before installing?",
    answer:
      "Yes. Solid hardwood should acclimate in the room where it will be installed for at least 3–7 days (longer for humid climates). Engineered hardwood usually needs 48–72 hours. Acclimation prevents gaps and buckling caused by moisture movement after installation.",
  },
  {
    question: "Can I install hardwood flooring over concrete?",
    answer:
      "Solid hardwood should not be installed directly over concrete (except with a plywood subfloor). Engineered hardwood can often be glued or floated over a properly prepared concrete slab. Always test for moisture and follow the manufacturer's installation instructions.",
  },
  {
    question: "Which direction should I lay hardwood planks?",
    answer:
      "Run planks parallel to the longest wall of the room, or perpendicular to the floor joists for structural stability. In rooms that open into each other, keep the plank direction consistent to make the space feel larger and more cohesive.",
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
        dateModified: "2026-12-22",
        isPartOf: { "@id": websiteId },
        about: {
          "@type": "Thing",
          name: "Hardwood flooring quote, square footage, box, linear foot, and installation cost estimation",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Hardwood Flooring Calculator",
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
            name: "Hardwood Flooring Calculator",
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
    <HardwoodFlooringCalculatorClient
      initialLength={readParam(params.l)}
      initialWidth={readParam(params.w)}
      initialDeductArea={readParam(params.da)}
      initialBoardWidth={readParam(params.bw)}
      initialCustomWidth={readParam(params.cw)}
      initialWaste={readParam(params.waste)}
      initialBoxCoverage={readParam(params.box)}
      initialInstallRate={readParam(params.rate)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function HardwoodFlooringCalculatorPage({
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
                Hardwood Flooring Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Hardwood Flooring Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Build an instant online hardwood flooring quote and wood floor
              estimate. Calculate square footage, boxes, linear feet, and
              installation cost for solid or engineered hardwood with waste
              allowance.
            </p>
          </header>

          {/* 1. CALCULATOR */}
          <section
            id="calculator"
            aria-label="Hardwood flooring quantity calculator"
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
            <HardwoodFlooringCalculatorVisual />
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
              How much hardwood flooring &amp; budget do I need?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply room length by width, subtract fixed islands or cabinets,
              and add <strong>10% waste</strong> (15% for diagonal), then divide
              by box coverage (typically 20 sq ft/box) and round up. For a 2026
              installed hardwood flooring quote, budget{" "}
              <strong>$6.50 to $12.00/sq ft</strong> for engineered wood or{" "}
              <strong>$8.00 to $16.50+/sq ft</strong> for solid hardwood
              (materials + labor).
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
                How to calculate hardwood flooring &amp; measure room square feet
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                A hardwood flooring estimate is straightforward. Measure the
                length and width of the room in feet, multiply them to get
                square footage, subtract any obstructions like islands or fixed
                cabinets, and add a waste allowance for cuts and future repairs.
                Then divide by the square footage per box. Because hardwood is
                sold in random lengths, converting area to linear feet helps you
                understand how much board length you&apos;re actually buying.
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
                  Linear Feet = Net Area × 12 ÷ Board Width (inches)
                  <br />
                  Linear Feet with Waste = Linear Feet × (1 + Waste %)
                  <br />
                  Boxes Needed = ceil(Area with Waste ÷ Box Coverage)
                  <br />
                  Estimated Cost = Area with Waste × Cost per Sq Ft
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                For example, a 12 ft × 10 ft room has 120 sq ft. With 3.25&quot;
                wide hardwood planks, you need approximately 443 linear feet
                of board (120 × 12 ÷ 3.25). Add 10% for waste and order about
                487 linear feet — or, if the carton covers 20 sq ft, order 7
                boxes (120 × 1.1 ÷ 20 = 6.6, rounded up).
              </p>
            </section>

            {/* 2026 Hardwood Flooring Quote & Cost Table */}
            <section id="hardwood-cost-quote" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <DollarSign
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                Online hardwood flooring quote &amp; cost guide (2026)
              </h2>
              <p className="mb-4 text-sm leading-6 text-slate-700">
                Use these 2026 national cost benchmarks (per sq ft and by room
                size, assuming 10% waste and 20 sq ft/box) to sanity-check your
                wood floor estimate before requesting contractor bids.
              </p>

              <div className="mb-5 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Hardwood Type
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Material / sq ft
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Labor / sq ft
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Total Installed / sq ft
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Engineered Hardwood
                      </th>
                      <td className="p-3 text-slate-600">$3.50 – $6.50</td>
                      <td className="p-3 text-slate-600">$3.00 – $5.50</td>
                      <td className="p-3 font-semibold text-slate-900">
                        $6.50 – $12.00
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Solid Oak / Maple (Domestic)
                      </th>
                      <td className="p-3 text-slate-600">$4.50 – $9.00</td>
                      <td className="p-3 text-slate-600">$3.50 – $7.50</td>
                      <td className="p-3 font-semibold text-slate-900">
                        $8.00 – $16.50
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Wide-Plank / Exotic Species
                      </th>
                      <td className="p-3 text-slate-600">$7.00 – $14.00+</td>
                      <td className="p-3 text-slate-600">$4.00 – $8.50</td>
                      <td className="p-3 font-semibold text-slate-900">
                        $11.00 – $22.50+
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
                        Room / Project Size
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        With 10% Waste
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Boxes (20 sq ft)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Est. Installed Quote ($8–$14/sq ft)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        120 sq ft (10×12 Bedroom)
                      </th>
                      <td className="p-3 text-slate-600">132 sq ft</td>
                      <td className="p-3 text-slate-600">7 boxes</td>
                      <td className="p-3 font-semibold text-slate-900">
                        $1,056 – $1,848
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        300 sq ft (Living Room)
                      </th>
                      <td className="p-3 text-slate-600">330 sq ft</td>
                      <td className="p-3 text-slate-600">17 boxes</td>
                      <td className="p-3 font-semibold text-slate-900">
                        $2,640 – $4,620
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        500 sq ft (Open Living/Dining)
                      </th>
                      <td className="p-3 text-slate-600">550 sq ft</td>
                      <td className="p-3 text-slate-600">28 boxes</td>
                      <td className="p-3 font-semibold text-slate-900">
                        $4,400 – $7,700
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        1,000 sq ft (Main Level)
                      </th>
                      <td className="p-3 text-slate-600">1,100 sq ft</td>
                      <td className="p-3 text-slate-600">55 boxes</td>
                      <td className="p-3 font-semibold text-slate-900">
                        $8,800 – $15,400
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        1,500 sq ft (Whole Home)
                      </th>
                      <td className="p-3 text-slate-600">1,650 sq ft</td>
                      <td className="p-3 text-slate-600">83 boxes</td>
                      <td className="p-3 font-semibold text-slate-900">
                        $13,200 – $23,100
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Board widths table */}
            <section id="board-widths" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Common hardwood board widths
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Board Width (inches)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Linear Feet per 100 sq ft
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
                        2.25&quot; (strip)
                      </th>
                      <td className="p-3 text-slate-600">533</td>
                      <td className="p-3 text-slate-600">
                        Traditional oak strip — classic look
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        3.25&quot; (plank)
                      </th>
                      <td className="p-3 text-slate-600">369</td>
                      <td className="p-3 text-slate-600">
                        Most common residential plank
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        3.5&quot; (plank)
                      </th>
                      <td className="p-3 text-slate-600">343</td>
                      <td className="p-3 text-slate-600">
                        Slightly wider traditional look
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        4&quot; (plank)
                      </th>
                      <td className="p-3 text-slate-600">300</td>
                      <td className="p-3 text-slate-600">
                        Transitional style
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        5&quot; (wide plank)
                      </th>
                      <td className="p-3 text-slate-600">240</td>
                      <td className="p-3 text-slate-600">
                        Modern wide plank
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        6&quot; (wide plank)
                      </th>
                      <td className="p-3 text-slate-600">200</td>
                      <td className="p-3 text-slate-600">
                        Modern open-plan rooms
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        7&quot; (extra-wide)
                      </th>
                      <td className="p-3 text-slate-600">171</td>
                      <td className="p-3 text-slate-600">
                        High-end contemporary
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        8&quot; (extra-wide)
                      </th>
                      <td className="p-3 text-slate-600">150</td>
                      <td className="p-3 text-slate-600">
                        Luxury / designer look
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
                Worked example: 12 ft × 10 ft hardwood room
              </h2>
              <p className="leading-7 text-slate-700">
                Let&apos;s say you have a 12 ft × 10 ft room and you&apos;re
                using 3.25&quot; wide solid hardwood planks with a 10% waste
                allowance and 20 sq ft per box.
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Total Area:</strong> 12 ft × 10 ft = 120 sq ft.
                </li>
                <li>
                  <strong>Linear Feet (no waste):</strong> 120 × 12 ÷ 3.25 =
                  443 linear feet.
                </li>
                <li>
                  <strong>Add Waste:</strong> 443 × 1.10 = 487 linear feet.
                </li>
                <li>
                  <strong>Area with Waste:</strong> 120 × 1.10 = 132 sq ft.
                </li>
                <li>
                  <strong>Boxes:</strong> 132 ÷ 20 = 6.6. Round up to{" "}
                  <strong>7 boxes</strong>.
                </li>
              </ul>
            </section>

            {/* Planning tips */}
                        <section
              id="hardwood-quote-checklist"
              data-seo-upgrade-batch3="hardwood"
              className="mb-10 scroll-mt-6"
            >
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Hardwood Flooring Quote Checklist &amp; Line-Item Comparison
              </h2>
              <p className="mb-4 text-sm leading-7 text-slate-700">
                Online hardwood flooring quotes look simple until add-ons show up on the final invoice. Before signing, verify that every line item below is listed separatelyâ€”especially waste allowance (<strong>10% straight</strong>, <strong>15% diagonal or herringbone</strong>) and subfloor leveling.
              </p>

              <div className="mb-5 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Quote Line Item</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Typical 2026 Range</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">What to Verify</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700">
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">Engineered Hardwood Material</th>
                      <td className="border-b p-3 font-mono">$4 â€“ $10 / sq ft</td>
                      <td className="border-b p-3">Wear-layer thickness (2â€“4 mm) &amp; full-box rounding</td>
                    </tr>
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">Solid Hardwood Material</th>
                      <td className="border-b p-3 font-mono">$5 â€“ $12 / sq ft</td>
                      <td className="border-b p-3">3/4&quot; solid plank grade &amp; 72+ hr acclimation</td>
                    </tr>
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">Installation Labor</th>
                      <td className="border-b p-3 font-mono">$3 â€“ $7 / sq ft</td>
                      <td className="border-b p-3">Nail-down vs. glue-down vs. floating</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 font-semibold">Subfloor Prep &amp; Trim</th>
                      <td className="p-3 font-mono">$1 â€“ $3 / sq ft</td>
                      <td className="p-3">Old flooring tear-out, shoe molding &amp; stair nosing</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                <p>
                  Comparing waterproof alternatives before ordering? Try our{" "}
                  <Link
                    href="/flooring/vinyl-flooring-calculator"
                    className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                  >
                    vinyl flooring calculator
                  </Link>{" "}
                  to compare LVP carton counts and glue-down adhesive side by side.
                </p>
              </div>
            </section>

<section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Tips for buying hardwood flooring
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  Always buy 10% extra for straight lays and 15–20% for diagonal
                  or herringbone patterns. Random-length hardwood naturally
                  generates more waste than fixed-length planks.
                </li>
                <li>
                  Order all boxes from the same mill run to guarantee consistent
                  color and grain — hardwood dye lots vary significantly.
                </li>
                <li>
                  Acclimate the boxes in the room for 3–7 days (solid) or 2–3
                  days (engineered) before installing.
                </li>
                <li>
                  Keep at least one full spare box from the same run for future
                  repairs.
                </li>
                <li>
                  Run planks parallel to the longest wall or perpendicular to
                  the floor joists.
                </li>
                <li>
                  Solid hardwood needs a wood subfloor; engineered hardwood can
                  often be installed over concrete.
                </li>
                <li>
                  Plan transitions at doorways and room changes so planks meet
                  cleanly without awkward cuts.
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
                  Hardwood Flooring Calculator FAQs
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
                Compare options or estimate subfloor padding and total budget with our 
                <Link href="/flooring/flooring-calculator" className="font-semibold text-red-700 underline hover:text-red-800">Flooring Calculator</Link>
                , 
                <Link href="/flooring/laminate-flooring-calculator" className="font-semibold text-red-700 underline hover:text-red-800">Laminate Flooring Calculator</Link>
                , 
                <Link href="/flooring/floor-underlayment-calculator" className="font-semibold text-red-700 underline hover:text-red-800">Floor Underlayment Calculator</Link>
                , and 
                <Link href="/flooring/flooring-cost-calculator" className="font-semibold text-red-700 underline hover:text-red-800">Flooring Cost Calculator</Link>
                , or visit our 
                <Link href="/flooring" className="font-semibold text-red-700 underline hover:text-red-800">flooring calculator hub</Link>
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