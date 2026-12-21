// app/brick-block/brick-cost-calculator/page.tsx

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
  Info,
  Layers,
  Ruler,
} from "lucide-react";

import BrickCostCalculatorClient from "./brick-cost-calculator-client";
import { BrickCostCalculatorVisual } from "./brick-cost-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/brick-block/brick-cost-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE =
  "Brick Cost Calculator: Cost Per Brick, Per 1,000, Per Pallet & Sq Ft (2026)";
const DESCRIPTION =
  "Free 2026 brick cost calculator. Estimate brick prices per brick ($0.35–$0.90), per 1,000 ($350–$900), per pallet ($140–$470), and per sq ft plus mortar and labor.";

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
    question: "What is the average cost for a brick?",
    answer:
      "The average cost of a brick for standard US clay brick in 2026 is $0.35–$0.90 each. That covers ordinary face, engineer, and red brick. Specialty, reclaimed, and glazed bricks cost more ($1.25–$2.50+ each, and specialty glazed up to $2.60–$6.70).",
  },
  {
    question: "What is the price of one single brick?",
    answer:
      "One single standard brick costs $0.35–$0.90 at the unit ranges used on this page. Buy singles only for small repairs or samples. For a wall, price by the pallet ($140–$470 for 400–525 bricks) or per 1,000 and compare like with like.",
  },
  {
    question: "How much do 1,000 bricks cost?",
    answer:
      "1,000 standard bricks cost $350–$900. By type, red brick is $400–$900 per 1,000, face brick is $350–$800 per 1,000, and engineering brick is $400–$900 per 1,000. The calculator accepts a per-1,000 price directly, so you do not need to divide it yourself.",
  },
  {
    question: "Is brick cheaper than lumber?",
    answer:
      "Do not decide that from the per-brick price alone. Brick material at $0.35–$0.90 per brick is only the first line item. A finished brick wall also needs mortar and labor, which is why installed brickwork reaches $5–$16+ per sq ft. Compare a complete brick wall total per sq ft against a complete lumber-framed wall total per sq ft for the same opening deductions, finish, and local labor rates.",
  },
  {
    question: "How do I calculate the cost of a brick wall or bricking a house?",
    answer:
      "Measure wall length × height, subtract door and window opening areas, then multiply net area by the bricks-per-sq-ft rate for your brick size. Add waste, multiply by price per brick (or price per 1,000 ÷ 1,000), then add mortar bags and labor per sq ft. For a full house veneer, sum each exterior wall section and deduct all windows, doors, and garage openings.",
  },
  {
    question: "How many bricks are in a square foot?",
    answer:
      "With 3/8-inch joints, modular brick needs about 6.86 bricks per sq ft, queen about 5.76, king about 4.61, roman about 6.00, norman about 4.57, and utility about 3.00. A pallet holds 400–525 bricks depending on size, and a single-layer wall needs about 6–7 bricks per sq ft at standard size. Confirm the coverage rate from the brick manufacturer.",
  },
  {
    question: "How much does brick wall labor cost?",
    answer:
      "Brick masonry labor is typically $5–$15 per sq ft of wall face installed on this page's existing reference. HomeGuide states $300–$800 per 1,000 bricks to lay and $1.00–$1.25 per brick for smaller projects. Region, wall height, access, bond pattern, and detail work move the rate. Enter your contractor's rate in the labor field.",
  },
  {
    question: "How much mortar does a brick wall need?",
    answer:
      "For a single-wythe wall with 3/8-inch joints, budget about 3 bags of 80-lb pre-blended mortar per 100 sq ft with 10% waste. The calculator uses 0.0291 bags per sq ft before waste, rounded up. For a full mortar and bag estimate, use the Mortar Calculator linked below.",
  },
  {
    question: "What waste allowance should I use for bricks?",
    answer:
      "Use 10% as the default for standard running bond. Use 5% for simple walls with few cuts and 15%+ for intricate patterns, curved walls, or walls with many openings. The calculator rounds bricks up automatically after applying the waste percentage.",
  },
  {
    question: "Does the calculator include tax, delivery, or scaffolding?",
    answer:
      "No. The estimate covers bricks, mortar, and labor only. Sales tax, delivery, scaffolding, permits, and site preparation are not included. Add delivery at $60–$200 per load and check refundable pallet deposits ($15–$35 per pallet) separately.",
  },
  {
    question: "Can I use this calculator in metric units?",
    answer:
      "Yes. Toggle Metric to enter wall length and height in metres and openings in square metres. The calculator returns the same brick count, USD cost, and cost per square metre. Brick prices and mortar and labor rates are still entered in USD. Only the unit labels change.",
  },
];

const relatedCalculators = [
  ["Brick Calculator", "/brick-block/brick-calculator"],
  ["Brick Paver Calculator", "/brick-block/brick-paver-calculator"],
  ["Brick Wall Calculator", "/brick-block/brick-wall-calculator"],
  ["Concrete Block Calculator", "/brick-block/concrete-block-calculator"],
  ["Cinder Block Calculator", "/brick-block/cinder-block-calculator"],
  ["Block Wall Calculator", "/brick-block/block-wall-calculator"],
  ["Mortar Calculator", "/brick-block/mortar-calculator"],
  ["Mortar Mix Calculator", "/brick-block/mortar-mix-calculator"],
];

function jsonLd() {
  const websiteId = `${SITE_URL}/#website`;
  const pageId = `${PAGE_URL}#webpage`;
  const calculatorId = `${PAGE_URL}#calculator`;
  const breadcrumbId = `${PAGE_URL}#breadcrumb`;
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
        mainEntity: { "@id": calculatorId },
        about: {
          "@type": "Thing",
          name: "Cost of brick per brick, per 1,000, per pallet, and per square foot plus mortar and masonry labor",
        },
        breadcrumb: { "@id": breadcrumbId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": calculatorId,
        name: "Brick Cost Calculator",
        url: PAGE_URL,
        description: DESCRIPTION,
        applicationCategory: "UtilityApplication",
        applicationSubCategory: "Construction Calculator",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        browserRequirements: "Requires JavaScript",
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
            name: "Brick & Block",
            item: `${SITE_URL}/brick-block`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Brick Cost Calculator",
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
    <BrickCostCalculatorClient
      initialLength={readParam(params.l)}
      initialHeight={readParam(params.h)}
      initialOpeningArea={readParam(params.oa)}
      initialBrickType={readParam(params.bt)}
      initialBrickPrice={readParam(params.bp)}
      initialPriceUnit={readParam(params.bpu)}
      initialWaste={readParam(params.waste)}
      initialMortarCost={readParam(params.mc)}
      initialLaborCost={readParam(params.lc)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function BrickCostCalculatorPage({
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
                <Link href="/brick-block" className="hover:text-red-700">
                  Brick &amp; Block
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="font-semibold text-slate-700">
                Brick Cost Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator (2026)
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Brick Cost Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate the cost of brick per brick, per 1,000, per pallet, and
              per square foot—plus mortar bags and masonry labor for any wall or
              exterior veneer. Only need a brick count? Use our{" "}
              <Link
                href="/brick-block/brick-calculator"
                className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
              >
                Brick Calculator
              </Link>
              .
            </p>
          </header>

          {/* Calculator */}
          <section
            id="calculator"
            aria-label="Brick cost calculator"
            className="mb-10 scroll-mt-6"
          >
            <Suspense
              fallback={
                <div
                  className="grid gap-5 lg:grid-cols-12"
                  aria-label="Loading calculator"
                >
                  <div className="h-[600px] animate-pulse rounded-2xl bg-white lg:col-span-5" />
                  <div className="h-[600px] animate-pulse rounded-2xl bg-slate-100 lg:col-span-7" />
                </div>
              }
            >
              <CalculatorSection searchParams={searchParams} />
            </Suspense>
          </section>

          <div className="mb-8">
            <BrickCostCalculatorVisual />
          </div>

          {/* Quick answer */}
          <section
            aria-labelledby="quick-answer-heading"
            className="mb-8 rounded-xl border border-red-200 bg-red-50/70 p-4 sm:p-5"
          >
            <h2
              id="quick-answer-heading"
              className="mb-2 flex items-center gap-2 font-bold text-slate-950"
            >
              <CheckCircle2
                aria-hidden="true"
                className="h-5 w-5 text-red-700"
              />
              How much does a brick cost in 2026?
            </h2>
            <p className="leading-7 text-slate-800">
              In 2026, standard US clay bricks cost{" "}
              <strong>$0.35–$0.90 per brick</strong>, roughly{" "}
              <strong>$350–$900 per 1,000 bricks</strong>,{" "}
              <strong>$140–$470 per pallet</strong> (400–525 bricks), and{" "}
              <strong>$2.00–$6.25 per sq ft</strong> for brick materials alone.
              Reclaimed or glazed specialty bricks can reach{" "}
              <strong>$1.25–$2.50+ each</strong>. Installed brickwork adds
              mortar and labor—running <strong>$5–$13 per sq ft</strong> in
              HomeGuide&apos;s framing or <strong>$8–$16 per sq ft</strong> for
              standard single-wythe modular clay walls.
            </p>
          </section>

          <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            {/* Unit breakdown: per brick, per 1,000, per pallet, per sq ft */}
            <section id="unit-pricing" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <DollarSign
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                How much does a brick cost? Per brick, per 1,000, per pallet &amp;
                per square foot
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Start with the unit you are buying. A pallet price looks small
                next to a per-1,000 price, but both describe the same bricks.
              </p>

              <div className="mb-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
                    Per brick ($0.35–$0.90)
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Standard face, engineer, and red bricks cost{" "}
                    <strong>$0.35–$0.90 each</strong> at retail in the US in
                    2026. Use single-brick pricing for small repairs or
                    samples; for a wall, convert to per-1,000 so you can compare
                    pallet and bulk quotes on the same basis.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
                    Per 1,000 bricks ($350–$900)
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Standard bricks cost <strong>$350–$900 per 1,000</strong>{" "}
                    overall: Face brick runs <strong>$350–$800</strong>, Red
                    brick <strong>$400–$900</strong>, and Engineering brick{" "}
                    <strong>$400–$900</strong>. Multiply per-brick price by
                    1,000 (for example, $0.60 × 1,000 = $600 per 1,000 bricks).
                  </p>
                </div>
              </div>

              <h3 className="mb-2 text-base font-bold text-slate-900">
                Per pallet ($140–$470 for 400–525 bricks)
              </h3>
              <p className="mb-3 text-sm leading-6 text-slate-700">
                A pallet normally holds <strong>400–525 bricks</strong>,
                depending on brick size, and weighs{" "}
                <strong>1,500–2,600 lb</strong> loaded. Budget{" "}
                <strong>$60–$200</strong> for delivery on top of the brick
                price, and divide the pallet price by the brick count on that
                pallet before comparing suppliers.
              </p>
              <div className="mb-6 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Bricks on Pallet
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Pallet Price (Materials Only)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr>
                      <th scope="row" className="p-3 text-left font-medium">
                        400 bricks
                      </th>
                      <td className="p-3 font-mono">$140–$360</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-medium">
                        500 bricks
                      </th>
                      <td className="p-3 font-mono">$175–$450</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-medium">
                        525 bricks
                      </th>
                      <td className="p-3 font-mono">$180–$470</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3 className="mb-2 text-base font-bold text-slate-900">
                Per square foot ($2.00–$6.25 materials | $5–$16 installed)
              </h3>
              <p className="text-sm leading-6 text-slate-700">
                For brick materials only, most brick types cost{" "}
                <strong>$2.00–$6.25 per sq ft</strong>. Installed brickwork costs
                more because mortar and masonry labor are added: HomeGuide&apos;s
                framing puts material-inclusive installed work commonly at{" "}
                <strong>$5–$13 per sq ft</strong>, while our single-wythe
                modular clay reference table puts installed work at{" "}
                <strong>$8–$16 per sq ft</strong>. Treat these as different
                published framings depending on brick size, bond pattern, access,
                and local labor.
              </p>
            </section>

            {/* Price of a brick by type */}
            <section id="brick-cost-guide" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Price of a brick by type (2026 materials &amp; installed)
              </h2>
              <p className="mb-4 text-sm leading-6 text-slate-600">
                All per-brick and per-1,000 figures below are for brick
                materials only. Specialty shapes and finishes cost more per unit
                even when wall area stays the same.
              </p>
              <div className="mb-6 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Brick Type
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Price per Brick
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Price per 1,000
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        Standard Modular Clay
                      </th>
                      <td className="p-3 font-mono">$0.35–$0.75</td>
                      <td className="p-3 font-mono">$350–$750</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        Face brick
                      </th>
                      <td className="p-3 font-mono">$0.35–$0.80</td>
                      <td className="p-3 font-mono">$350–$800</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        Common red brick
                      </th>
                      <td className="p-3 font-mono">$0.40–$0.90</td>
                      <td className="p-3 font-mono">$400–$900</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        Engineering brick
                      </th>
                      <td className="p-3 font-mono">$0.40–$0.90</td>
                      <td className="p-3 font-mono">$400–$900</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        Queen / King size
                      </th>
                      <td className="p-3 font-mono">$0.45–$0.90</td>
                      <td className="p-3 font-mono">$450–$900</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        Cement / concrete brick
                      </th>
                      <td className="p-3 font-mono">$0.45–$0.80</td>
                      <td className="p-3 font-mono">$450–$800</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        Thin brick
                      </th>
                      <td className="p-3 font-mono">$0.80–$1.65</td>
                      <td className="p-3 font-mono">$800–$1,650</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        Architectural / Glazed (existing reference)
                      </th>
                      <td className="p-3 font-mono">$0.85–$1.80</td>
                      <td className="p-3 font-mono">$850–$1,800</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        Used brick
                      </th>
                      <td className="p-3 font-mono">$0.25–$2.00</td>
                      <td className="p-3 font-mono">$250–$2,000</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        Reclaimed / Antique
                      </th>
                      <td className="p-3 font-mono">$1.00–$2.50+</td>
                      <td className="p-3 font-mono">$1,000–$2,500+</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        Adobe brick
                      </th>
                      <td className="p-3 font-mono">$1.50–$4.00</td>
                      <td className="p-3 font-mono">$1,500–$4,000</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        Bullnose brick
                      </th>
                      <td className="p-3 font-mono">$1.50–$2.50</td>
                      <td className="p-3 font-mono">$1,500–$2,500</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        Fire / refractory brick
                      </th>
                      <td className="p-3 font-mono">$1.70–$3.00</td>
                      <td className="p-3 font-mono">$1,700–$3,000</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        Specialty glazed brick (HomeGuide range)
                      </th>
                      <td className="p-3 font-mono">$2.60–$6.70</td>
                      <td className="p-3 font-mono">$2,600–$6,700</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <ul className="mb-6 list-disc space-y-1.5 pl-5 text-sm leading-6 text-slate-600">
                <li>
                  Old red used brick is commonly <strong>$0.25–$1.75 each</strong>{" "}
                  inside the wider used-brick range above. Rare stamped antique
                  bricks can reach <strong>$10–$30 each</strong>—do not use
                  that figure for a standard new wall.
                </li>
                <li>
                  Keep the two glazed rows separate: $0.85–$1.80 is this
                  page&apos;s existing architectural/glazed reference, while
                  $2.60–$6.70 is HomeGuide&apos;s specialty glazed range.
                </li>
                <li>
                  For concrete masonry units rather than fired clay brick, use
                  the{" "}
                  <Link
                    href="/brick-block/concrete-block-calculator"
                    className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                  >
                    Concrete Block Calculator
                  </Link>{" "}
                  instead of forcing a brick coverage rate onto a block wall.
                </li>
              </ul>

              <h3 className="mb-2 text-base font-bold text-slate-900">
                Installed brick wall cost per sq ft (single-wythe running bond,
                +10% waste)
              </h3>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Brick / Project Tier
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Bricks Only / sq ft
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Total Installed / sq ft
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        Standard Modular Clay
                      </th>
                      <td className="p-3 font-mono">$2.65–$5.65</td>
                      <td className="p-3 font-mono">$8.00–$16.00</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        Queen / King Size
                      </th>
                      <td className="p-3 font-mono">$2.30–$5.70</td>
                      <td className="p-3 font-mono">$8.50–$17.50</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        Architectural / Glazed
                      </th>
                      <td className="p-3 font-mono">$6.40–$13.50</td>
                      <td className="p-3 font-mono">$13.00–$26.00+</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        Reclaimed / Antique
                      </th>
                      <td className="p-3 font-mono">$7.50–$18.80+</td>
                      <td className="p-3 font-mono">$15.00–$32.00+</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Brick sizes and coverage */}
            <section id="brick-sizes" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Bricks per square foot by size (3/8-inch joints)
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Brick type
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Nominal size (in)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Bricks / sq ft
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Typical use
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Modular
                      </th>
                      <td className="p-3 font-mono text-slate-700">
                        7⅝ × 2¼ × 3⅝
                      </td>
                      <td className="p-3 text-slate-600">6.86</td>
                      <td className="p-3 text-slate-600">
                        Most common US face brick
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Queen
                      </th>
                      <td className="p-3 font-mono text-slate-700">
                        7⅝ × 2¾ × 3⅛
                      </td>
                      <td className="p-3 text-slate-600">5.76</td>
                      <td className="p-3 text-slate-600">
                        Taller modular, modern look
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        King
                      </th>
                      <td className="p-3 font-mono text-slate-700">
                        9⅝ × 2¾ × 3
                      </td>
                      <td className="p-3 text-slate-600">4.61</td>
                      <td className="p-3 text-slate-600">
                        Longer brick, fewer joints
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Roman
                      </th>
                      <td className="p-3 font-mono text-slate-700">
                        11⅝ × 1⅝ × 3⅝
                      </td>
                      <td className="p-3 text-slate-600">6.00</td>
                      <td className="p-3 text-slate-600">
                        Long, thin, decorative
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Norman
                      </th>
                      <td className="p-3 font-mono text-slate-700">
                        11⅝ × 2¼ × 3⅝
                      </td>
                      <td className="p-3 text-slate-600">4.57</td>
                      <td className="p-3 text-slate-600">
                        Long, standard height
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Utility
                      </th>
                      <td className="p-3 font-mono text-slate-700">
                        11⅝ × 3⅝ × 3⅝
                      </td>
                      <td className="p-3 text-slate-600">3.00</td>
                      <td className="p-3 text-slate-600">
                        Large, low-cost brick
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                A single-layer wall generally needs about{" "}
                <strong>6–7 bricks per sq ft</strong> at standard size. Coverage
                assumes 3/8-inch joints; confirm the exact rate with your brick
                manufacturer before ordering.
              </p>
            </section>

            {/* How to calculate & worked example */}
            <section id="how-to-calculate" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Calculator
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                Calculate your brick wall cost: bricks, mortar &amp; labor
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Use the calculator as a unit-price converter. Enter the wall,
                deduct openings, choose the brick size, then enter your price
                per brick or per 1,000. For a wall-only count, use our{" "}
                <Link
                  href="/brick-block/brick-wall-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  Brick Wall Calculator
                </Link>
                ; for mortar bag estimates, use the{" "}
                <Link
                  href="/brick-block/mortar-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  Mortar Calculator
                </Link>
                .
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Formula</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Net wall area = Wall length × Wall height − Opening area
                  <br />
                  Bricks = Net wall area × Bricks per sq ft × (1 + Waste % ÷
                  100)
                  <br />
                  Brick cost = Bricks × Price per brick
                  <br />
                  Mortar bags = ceil(Net wall area × 0.0291 × (1 + Waste % ÷
                  100))
                  <br />
                  Total cost = Brick cost + Mortar cost + Labor cost
                </p>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Mortar bags assume 80-lb pre-blended bags and a single-wythe
                wall (roughly 3 bags per 100 sq ft with 10% waste). Labor is
                entered directly as a per-square-foot rate—the calculator does
                not infer labor from brick count.
              </p>

              <div className="mt-6 rounded-xl border border-slate-200 p-4 sm:p-5">
                <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
                  <Ruler aria-hidden="true" className="h-4 w-4 text-red-700" />
                  Worked example: 160 sq ft modular brick wall
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  A 20 ft × 8 ft single-wythe wall (<strong>160 sq ft</strong>{" "}
                  net area) using modular brick at 6.86 bricks/sq ft, 10% waste,
                  $0.60 per brick ($600 per 1,000), $10 per mortar bag, and $5
                  per sq ft labor:
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-700">
                  <li>
                    Bricks: 160 × 6.86 × 1.10 = 1,207.36 → rounded up to{" "}
                    <strong>1,208 bricks</strong> ($724.80)
                  </li>
                  <li>
                    Mortar bags: 160 × 0.0291 × 1.10 = 5.12 → rounded up to{" "}
                    <strong>6 bags</strong> ($60.00)
                  </li>
                  <li>
                    Labor: 160 × $5 = <strong>$800.00</strong>
                  </li>
                  <li>
                    Total: $724.80 + $60 + $800 = <strong>$1,584.80</strong> (
                    <strong>$9.91 per sq ft</strong>)
                  </li>
                </ul>
              </div>
            </section>

            {/* Cost by project size */}
            <section id="project-size-costs" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Layers aria-hidden="true" className="h-5 w-5 text-red-700" />
                Cost by project size: walls, fire pits &amp; house veneer
              </h2>
              <p className="mb-4 text-sm leading-6 text-slate-600">
                Material figures below cover bricks at standard per-brick
                ranges ($0.35–$0.90) and exclude mortar, labor, and delivery.
              </p>

              <div className="mb-6 grid gap-6 lg:grid-cols-2">
                <div>
                  <h3 className="mb-2 text-base font-bold text-slate-900">
                    Common garden &amp; boundary walls
                  </h3>
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full text-sm">
                      <thead className="bg-slate-50 text-left">
                        <tr>
                          <th scope="col" className="p-3 font-bold text-slate-800">
                            Wall Size
                          </th>
                          <th scope="col" className="p-3 font-bold text-slate-800">
                            Bricks Needed
                          </th>
                          <th scope="col" className="p-3 font-bold text-slate-800">
                            Brick Material
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        <tr>
                          <th scope="row" className="p-3 text-left font-medium">
                            10 × 4 ft
                          </th>
                          <td className="p-3 font-mono">230–280</td>
                          <td className="p-3 font-mono">$80–$250</td>
                        </tr>
                        <tr>
                          <th scope="row" className="p-3 text-left font-medium">
                            50 × 4 ft
                          </th>
                          <td className="p-3 font-mono">1,150–1,400</td>
                          <td className="p-3 font-mono">$400–$1,250</td>
                        </tr>
                        <tr>
                          <th scope="row" className="p-3 text-left font-medium">
                            10 × 8 ft
                          </th>
                          <td className="p-3 font-mono">460–560</td>
                          <td className="p-3 font-mono">$160–$500</td>
                        </tr>
                        <tr>
                          <th scope="row" className="p-3 text-left font-medium">
                            50 × 8 ft
                          </th>
                          <td className="p-3 font-mono">2,300–2,800</td>
                          <td className="p-3 font-mono">$800–$2,500</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h3 className="mb-2 text-base font-bold text-slate-900">
                    Bricks needed by wall area (8 × 2.25 in)
                  </h3>
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full text-sm">
                      <thead className="bg-slate-50 text-left">
                        <tr>
                          <th scope="col" className="p-3 font-bold text-slate-800">
                            Net Wall Area
                          </th>
                          <th scope="col" className="p-3 font-bold text-slate-800">
                            Bricks Needed
                          </th>
                          <th scope="col" className="p-3 font-bold text-slate-800">
                            Brick Material
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        <tr>
                          <th scope="row" className="p-3 text-left font-medium">
                            100 sq ft
                          </th>
                          <td className="p-3 font-mono">about 650</td>
                          <td className="p-3 font-mono">$230–$580</td>
                        </tr>
                        <tr>
                          <th scope="row" className="p-3 text-left font-medium">
                            200 sq ft
                          </th>
                          <td className="p-3 font-mono">about 1,300</td>
                          <td className="p-3 font-mono">$450–$1,170</td>
                        </tr>
                        <tr>
                          <th scope="row" className="p-3 text-left font-medium">
                            400 sq ft
                          </th>
                          <td className="p-3 font-mono">about 2,600</td>
                          <td className="p-3 font-mono">$900–$2,340</td>
                        </tr>
                        <tr>
                          <th scope="row" className="p-3 text-left font-medium">
                            600 sq ft
                          </th>
                          <td className="p-3 font-mono">about 3,900</td>
                          <td className="p-3 font-mono">$1,360–$3,500</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                <p>
                  <strong>Fire pits &amp; house veneer:</strong> For a fire pit,
                  count actual courses and breaks, add waste, and price
                  heat-facing liners with{" "}
                  <strong>fire / refractory brick ($1.70–$3.00 each)</strong>.
                  For house veneer, measure length × height per exterior wall,
                  deduct windows, doors, and garage openings per section, then
                  apply bricks per sq ft to the net total. For horizontal
                  paving, use our{" "}
                  <Link
                    href="/brick-block/brick-paver-calculator"
                    className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                  >
                    Brick Paver Calculator
                  </Link>{" "}
                  instead of wall coverage.
                </p>
              </div>
            </section>

            {/* What affects brick wall cost */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                What affects brick wall cost?
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Brick size and style</strong> — larger bricks use
                  fewer units per sq ft, while specialty shapes like bullnose
                  sit at the upper end of the by-type table.
                </li>
                <li>
                  <strong>Wall area</strong> — deduct doors, windows, and garage
                  openings before counting bricks.
                </li>
                <li>
                  <strong>Bond pattern</strong> — running bond is cheapest;
                  herringbone, Flemish, and English bonds use more brick and
                  labor.
                </li>
                <li>
                  <strong>Waste allowance</strong> — 10% default; 5% for simple
                  walls, 15%+ for complex patterns or many openings. On a
                  1,000-brick wall, moving from 5% to 15% waste adds 100 bricks.
                </li>
                <li>
                  <strong>Mortar type and joint thickness</strong> — thicker
                  joints use more mortar; see our{" "}
                  <Link
                    href="/brick-block/mortar-calculator"
                    className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                  >
                    Mortar Calculator
                  </Link>
                  .
                </li>
                <li>
                  <strong>Labor rate and access</strong> — brick masonry labor
                  runs <strong>$5–$15 per sq ft</strong> on this page&apos;s
                  reference (HomeGuide cites <strong>$300–$800 per 1,000
                  bricks</strong> or <strong>$1.00–$1.25 per brick</strong> for
                  smaller jobs). Second-story, curved, or detailed walls push
                  labor higher.
                </li>
                <li>
                  <strong>Delivery, pallet deposits, tax &amp; scaffolding</strong>{" "}
                  — delivery typically costs <strong>$60–$200</strong>, with
                  refundable pallet deposits of <strong>$15–$35 per pallet</strong>;
                  add tax, permits, and scaffolding separately.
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
                  Cost of a Brick: Frequently Asked Questions
                </h2>
              </div>
              <div className="space-y-4">
                {faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-xl border border-slate-200 bg-slate-50/40 p-4 sm:p-5"
                  >
                    <h3 className="text-base font-bold text-slate-900">
                      {faq.question}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-700">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Sources & Methodology */}
            <section id="sources-methodology" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Info aria-hidden="true" className="h-5 w-5 text-red-700" />
                Sources &amp; Methodology
              </h2>
              <p className="text-sm leading-7 text-slate-700">
                The ranges on this page are average US material and installed
                pricing ranges for common residential brick projects, using{" "}
                <strong>single-wythe running bond</strong> and{" "}
                <strong>+10% waste</strong> as the reference basis. Per-brick,
                per-1,000, per-pallet, and by-type ranges are drawn from
                published HomeGuide brick-price ranges and existing Calculator
                Inch reference ranges. HomeGuide figures reflect external
                research and member-reported project costs rather than a
                first-party Calculator Inch price measurement; confirm local
                pricing, bricks per pallet, delivery fees, and coverage rates
                with your supplier before ordering.
              </p>
            </section>

            {/* Related calculators */}
            <section id="related-calculators" className="scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <BookOpen aria-hidden="true" className="h-5 w-5 text-red-700" />
                Related Brick &amp; Block Calculators
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Explore{" "}
                <Link
                  href="/brick-block"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  more brick and block calculators
                </Link>{" "}
                or pick one of these related tools for other masonry and
                construction estimates.
              </p>
              <ul className="grid gap-2.5 text-sm sm:grid-cols-2 lg:grid-cols-3">
                {relatedCalculators.map(([name, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="group flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-3 font-semibold text-slate-700 transition hover:border-red-300 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                    >
                      <span>{name}</span>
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
