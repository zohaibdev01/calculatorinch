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
  Ruler,
} from "lucide-react";

import BrickCostCalculatorClient from "./brick-cost-calculator-client";
import { BrickCostCalculatorVisual } from "./brick-cost-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/brick-block/brick-cost-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Brick Cost Calculator: 2026 Cost of Brick, Mortar & Labor";
const DESCRIPTION =
  "Free brick cost calculator for 2026. Estimate the cost of brick per brick, per 1,000, and per sq ft plus mortar bags and masonry labor for any wall or veneer.";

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
    question: "How much is the cost of brick in 2026 (per brick, per 1,000, or per sq ft)?",
    answer:
      "In 2026, standard US retail clay bricks cost $0.35–$0.90 per brick, or roughly $350–$900 per 1,000 bricks (reclaimed or specialty glazed bricks can reach $1.25–$2.50+ each). For modular brick with 3/8-inch joints (6.86 bricks/sq ft), brick material alone runs about $2.40–$6.17 per sq ft before mortar, waste, and labor.",
  },
  {
    question: "How do I calculate the cost of a brick wall or bricking a house?",
    answer:
      "Measure the wall length and height, subtract door and window opening areas to get net wall area, and multiply by the bricks-per-square-foot rate for your brick size. Add waste, multiply by your price per brick (or price per 1,000 ÷ 1,000), and add mortar and labor. For a full house veneer, sum each exterior wall section and deduct all windows, doors, and garage openings.",
  },
  {
    question: "How many bricks are in a square foot?",
    answer:
      "Coverage depends on brick size and joint thickness. With standard 3/8-inch joints, modular brick (7⅝ × 2¼ in) needs about 6.86 bricks per sq ft, queen about 5.76, king about 4.61, roman about 6.0, norman about 4.57, and utility about 3.0. Always confirm the coverage rate from the brick manufacturer.",
  },
  {
    question: "How much does brick wall labor cost?",
    answer:
      "Brick masonry labor is typically $5–$15 per square foot of wall face installed, varying with region, wall height, access, bond pattern, and detail work. Very complex patterns, arches, and heights above one story push labor to the high end or beyond. Enter your contractor's rate in the labor field.",
  },
  {
    question: "How much mortar does a brick wall need?",
    answer:
      "For a single-wythe brick wall with 3/8-inch joints, budget about 0.0204 cu ft of mortar per sq ft of wall, which is roughly 3 bags of 80-lb pre-blended mortar per 100 sq ft (with 10% waste). For a full mortar and bag estimate, use the dedicated Mortar Calculator linked below.",
  },
  {
    question: "What waste allowance should I use for bricks?",
    answer:
      "10% is a standard starting point for standard running bond. Use 5% for simple walls with few cuts and 15%+ for intricate patterns, curved walls, or walls with many openings. The calculator rounds bricks up automatically after applying the waste percentage.",
  },
  {
    question: "Does the calculator include tax, delivery, or scaffolding?",
    answer:
      "No. The estimate covers bricks, mortar, and labor only. Sales tax, delivery, scaffolding, permits, and site preparation are not included — add them separately based on local rates and project needs.",
  },
  {
    question: "Can I use this calculator in metric units?",
    answer:
      "Yes. Toggle Metric to enter wall length and height in metres and openings in square metres. The calculator returns the same brick count, USD cost, and cost per square metre. Brick prices and mortar/labor rates are still entered in USD — the underlying rates are the same worldwide, only the unit labels change.",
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
        dateModified: "2026-12-14",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": calculatorId },
        about: {
          "@type": "Thing",
          name: "Cost of brick and brick wall estimation (bricks, mortar, labor)",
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
      visual={<BrickCostCalculatorVisual />}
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
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Brick Cost Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate the cost of brick, mortar, and labor for a brick wall or
              exterior brick veneer. Enter your wall dimensions, choose a brick
              size, set your price per brick or per 1,000, and get an itemized
              cost breakdown and cost per square foot.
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
              What is the cost of brick &amp; brick wall installation?
            </h2>
            <p className="leading-7 text-slate-800">
              Budget roughly <strong>$8–$20 per square foot</strong> of wall
              face for materials plus labor, depending on brick type, region,
              and detail. The cost of brick alone is commonly{" "}
              <strong>$350–$900 per 1,000 ($0.35–$0.90 each)</strong>; mortar
              is ≈$30 per 100 sq ft; and masonry labor is typically $5–$15 per
              sq ft installed. Use the calculator above for your exact
              dimensions, brick size, and local prices.
            </p>
          </section>

          <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            {/* How to calculate */}
            <section id="how-to-calculate" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Calculator
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                How to calculate brick wall cost
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                A brick cost estimate combines three line items: brick
                quantity × price, mortar bags × bag price, and wall area ×
                labor rate. The brick quantity is what makes brick cost
                calculators different from generic area-based estimates,
                because brick coverage per square foot changes with brick size.
                For bond-pattern adjustments or structural veneer ties, see our{" "}
                <Link
                  href="/brick-block/brick-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  brick calculator
                </Link>{" "}
                and{" "}
                <Link
                  href="/brick-block/brick-wall-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  brick wall calculator
                </Link>
                .
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Basic formula</p>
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
              <p className="mt-4 leading-7 text-slate-700">
                The bricks-per-square-foot rate depends on the brick size and
                on the joint thickness (the calculator assumes 3/8-inch
                joints, the masonry standard). Mortar bags assume 80-lb
                pre-blended bags and a single-wythe brick wall. Labor is
                entered as a per-square-foot rate — the calculator does not
                infer labor from brick count.
              </p>
            </section>

            {/* 2026 Cost of Brick Reference Table */}
            <section id="brick-cost-guide" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <DollarSign
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                2026 Cost of brick &amp; installation reference
              </h2>
              <p className="mb-4 text-sm leading-6 text-slate-600">
                Average US material and installed pricing ranges for common
                residential brick projects (single-wythe running bond, +10%
                waste).
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Brick / Project Type
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Price per Brick
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Price per 1,000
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
                      <td className="p-3 font-mono">$0.35–$0.75</td>
                      <td className="p-3 font-mono">$350–$750</td>
                      <td className="p-3 font-mono">$2.65–$5.65</td>
                      <td className="p-3 font-mono">$8.00–$16.00</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        Queen / King Size
                      </th>
                      <td className="p-3 font-mono">$0.45–$0.90</td>
                      <td className="p-3 font-mono">$450–$900</td>
                      <td className="p-3 font-mono">$2.30–$5.70</td>
                      <td className="p-3 font-mono">$8.50–$17.50</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        Architectural / Glazed
                      </th>
                      <td className="p-3 font-mono">$0.85–$1.80</td>
                      <td className="p-3 font-mono">$850–$1,800</td>
                      <td className="p-3 font-mono">$6.40–$13.50</td>
                      <td className="p-3 font-mono">$13.00–$26.00+</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        Reclaimed / Antique
                      </th>
                      <td className="p-3 font-mono">$1.00–$2.50+</td>
                      <td className="p-3 font-mono">$1,000–$2,500+</td>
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
                Brick types and coverage (3/8-inch joints)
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
                      <td className="p-3 text-slate-600">≈ 6.86</td>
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
                      <td className="p-3 text-slate-600">≈ 5.76</td>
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
                      <td className="p-3 text-slate-600">≈ 4.61</td>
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
                      <td className="p-3 text-slate-600">≈ 6.00</td>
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
                      <td className="p-3 text-slate-600">≈ 4.57</td>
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
                      <td className="p-3 text-slate-600">≈ 3.00</td>
                      <td className="p-3 text-slate-600">
                        Large, low-cost brick
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Coverage assumes standard 3/8-inch joints. Larger joints
                reduce coverage (more bricks per sq ft); confirm with the
                brick manufacturer for specialty sizes.
              </p>
            </section>

            {/* Worked example */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: modular brick wall
              </h2>
              <p className="leading-7 text-slate-700">
                A 20 ft × 8 ft single-wythe brick wall with no openings has a
                net area of 160 sq ft. With modular brick (6.86 bricks per sq
                ft), the wall needs 1,097.6 bricks, rounded up to 1,208 after
                a 10% waste allowance. At $0.60 per brick ($600 per 1,000),
                brick cost is $724.80.
              </p>
              <p className="mt-3 leading-7 text-slate-700">
                Mortar bags = ceil(160 × 0.0291 × 1.1) = 6 bags. At $10 per bag,
                mortar cost is $60. Labor at $5 per sq ft is $800. Total
                estimate: $724.80 + $60 + $800 = $1,584.80, or $9.91 per sq ft.
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Illustrative only — replace the prices and labor rate with
                your own. Brick prices vary widely by style and region, and
                mortar bags depend on the joint thickness and wall type.
              </p>
            </section>

            {/* Planning tips */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                What affects brick wall cost?
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  Brick size and style — larger bricks use fewer units but may
                  cost more per brick.
                </li>
                <li>
                  Wall area — deduct doors, windows, and other openings.
                </li>
                <li>
                  Bond pattern — running bond is cheapest; herringbone, Flemish,
                  and English bonds use more brick and labor.
                </li>
                <li>
                  Waste allowance — 5% for simple walls, 15%+ for complex
                  patterns.
                </li>
                <li>
                  Mortar type and joint thickness — thicker joints use more
                  mortar; see our{" "}
                  <Link
                    href="/brick-block/mortar-calculator"
                    className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                  >
                    mortar calculator
                  </Link>
                  .
                </li>
                <li>
                  Labor rate and access — second-story, curved, or highly
                  detailed walls push labor up.
                </li>
                <li>
                  Delivery, tax, scaffolding, and permits — not included here;
                  add them separately.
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
                  Brick Cost Calculator FAQs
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