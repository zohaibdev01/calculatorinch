// app/brick-block/mortar-calculator/page.tsx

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

import MortarCalculatorClient from "./mortar-calculator-client";
import { MortarCalculatorVisual } from "./mortar-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/brick-block/mortar-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Mortar Calculator: How Much Mortar Do I Need?";
const DESCRIPTION =
  "Estimate mortar volume and pre-blended bags for brick and block walls from wall dimensions, wall type, joint thickness, and waste allowance.";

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
    question: "How much mortar do I need for a brick wall?",
    answer:
      "For a single-wythe brick wall (3-5/8 inches thick) with 3/8-inch joints, budget roughly 0.0204 cubic feet of mortar per square foot of wall face. Multiply the net wall area by this rate and add a waste allowance. Bagged pre-blended mortar yields about 0.7 cu ft per 80-lb bag.",
  },
  {
    question: "How much mortar does a concrete block wall need?",
    answer:
      "For a standard 8-inch CMU block wall with 3/8-inch joints, budget roughly 0.024 cubic feet of mortar per square foot of wall face. Thin 4-inch blocks use less (~0.015 cu ft/sq ft), while 12-inch blocks use more (~0.032 cu ft/sq ft).",
  },
  {
    question: "How many bags of mortar mix do I need?",
    answer:
      "Divide the total mortar volume by the bag yield. An 80-lb bag of pre-blended mortar makes about 0.7 cubic feet of mortar, and a 25-kg bag makes about 0.0136 cubic meters. Round up to the next whole bag.",
  },
  {
    question: "What is mortar made of, and how do Type N and Type S differ?",
    answer:
      "Masonry mortar is made of cementitious binder (portland cement and/or masonry cement), hydrated lime, clean masonry sand, and water. Type N is medium-strength mortar common for general above-grade walls and veneers; Type S provides higher flexural and compressive strength for below-grade, retaining, or higher-load masonry.",
  },
  {
    question: "Should I use pre-blended mortar mix or site-mix (cement + sand)?",
    answer:
      "Pre-blended mortar mix is convenient, consistent, and easy for small to medium projects. Site-mixed mortar is more economical for large projects and lets you control the cement:lime:sand ratio (for example, Type N ≈ 1:1:6, Type S ≈ 2:1:8.5). This calculator reports pre-blended bag counts.",
  },
  {
    question: "Does joint thickness affect how much mortar I need?",
    answer:
      "Yes. Thicker joints contain more mortar volume and require more bags. This calculator scales the mortar rate linearly with joint thickness relative to the 3/8-inch standard.",
  },
  {
    question: "Does wall thickness affect mortar usage?",
    answer:
      "Yes. A double-wythe brick wall (8 inches) uses roughly twice the mortar of a single-wythe wall (3-5/8 inches). Similarly, thicker CMU blocks use more mortar per square foot of wall face.",
  },
  {
    question: "Can I use metric measurements?",
    answer:
      "Yes. Select Metric to enter wall length and height in metres. The calculator converts the wall area to square metres, reports mortar volume in cubic metres, and estimates bags of 25-kg pre-blended mortar mix.",
  },
];

const relatedCalculators = [
  ["Brick Calculator", "/brick-block/brick-calculator"],
  ["Brick Paver Calculator", "/brick-block/brick-paver-calculator"],
  ["Brick Wall Calculator", "/brick-block/brick-wall-calculator"],
  ["Concrete Block Calculator", "/brick-block/concrete-block-calculator"],
  ["Cinder Block Calculator", "/brick-block/cinder-block-calculator"],
  ["Block Wall Calculator", "/brick-block/block-wall-calculator"],
  ["Mortar Mix Calculator", "/brick-block/mortar-mix-calculator"],
  ["Brick Cost Calculator", "/brick-block/brick-cost-calculator"],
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
        dateModified: "2026-12-04",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": calculatorId },
        about: {
          "@type": "Thing",
          name: "Mortar volume estimation for brick and concrete block walls",
        },
        breadcrumb: { "@id": breadcrumbId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": calculatorId,
        name: "Mortar Calculator",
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
            name: "Mortar Calculator",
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
    <MortarCalculatorClient
      initialLength={readParam(params.l)}
      initialHeight={readParam(params.h)}
      initialOpeningArea={readParam(params.oa)}
      initialWallType={readParam(params.type)}
      initialJoint={readParam(params.joint)}
      initialWaste={readParam(params.waste)}
      initialUnit={readParam(params.u)}
      visual={<MortarCalculatorVisual />}
    />
  );
}

export default function MortarCalculatorPage({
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
          {/* Compact breadcrumb */}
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
                Mortar Calculator
              </li>
            </ol>
          </nav>

          {/* Compact header — H1 + calculator both above the fold */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Mortar Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate how much mortar you need for a brick or block wall.
              Enter your wall dimensions, choose wall type and joint thickness,
              and calculate volume and bags instantly.
            </p>
          </header>

          {/* Calculator — first thing the user sees */}
          <section
            id="calculator"
            aria-label="Mortar quantity calculator"
            className="mb-10 scroll-mt-6"
          >
            <Suspense
              fallback={
                <div
                  className="grid gap-5 lg:grid-cols-12"
                  aria-label="Loading calculator"
                >
                  <div className="h-[480px] animate-pulse rounded-2xl bg-white lg:col-span-5" />
                  <div className="h-[480px] animate-pulse rounded-2xl bg-slate-100 lg:col-span-7" />
                </div>
              }
            >
              <CalculatorSection searchParams={searchParams} />
            </Suspense>
          </section>

          {/* Quick answer — moved below the calculator */}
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
              How much mortar do I need?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply the net wall area by a mortar rate that depends on wall
              type and joint thickness. A single-wythe brick wall with 3/8-inch
              joints uses about 0.0204 cu ft per sq ft; an 8-inch CMU block
              wall uses about 0.024 cu ft per sq ft. Divide the total volume by
              0.7 cu ft per 80-lb bag of pre-blended mortar to estimate bags.
            </p>
          </section>

          <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <section id="how-to-calculate" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Calculator
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                How to calculate mortar for a wall
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                A mortar estimate starts with the net wall area and the mortar
                rate for your wall type and joint thickness.
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Basic formula</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Net wall area = Wall length × Wall height − Opening area
                  <br />
                  Mortar volume = Net wall area × Mortar rate × (1 + Waste % ÷
                  100)
                  <br />
                  Bags = Mortar volume ÷ Bag yield
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                Mortar rate depends on the masonry type (brick vs. block), the
                wall thickness (single-wythe vs. double-wythe brick, block
                thickness), and the joint thickness. The standard 3/8-inch
                joint is a common reference; thicker or thinner joints scale
                the rate proportionally.
              </p>
            </section>

            <section id="typical-rates" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Typical mortar rates (3/8-inch joints)
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">Wall type</th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Mortar rate (cu ft / sq ft)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Approx. bags per 100 sq ft
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-normal text-slate-700">
                        Brick — single wythe (3-5/8 in)
                      </th>
                      <td className="p-3 font-mono text-slate-700">0.0204</td>
                      <td className="p-3 text-slate-600">~3</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-normal text-slate-700">
                        Brick — double wythe (8 in)
                      </th>
                      <td className="p-3 font-mono text-slate-700">0.0410</td>
                      <td className="p-3 text-slate-600">~6</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-normal text-slate-700">
                        4&quot; CMU block
                      </th>
                      <td className="p-3 font-mono text-slate-700">0.0150</td>
                      <td className="p-3 text-slate-600">~3</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-normal text-slate-700">
                        6&quot; CMU block
                      </th>
                      <td className="p-3 font-mono text-slate-700">0.0200</td>
                      <td className="p-3 text-slate-600">~3</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-normal text-slate-700">
                        8&quot; CMU block (standard)
                      </th>
                      <td className="p-3 font-mono text-slate-700">0.0240</td>
                      <td className="p-3 text-slate-600">~4</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-normal text-slate-700">
                        10&quot; CMU block
                      </th>
                      <td className="p-3 font-mono text-slate-700">0.0280</td>
                      <td className="p-3 text-slate-600">~4</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-normal text-slate-700">
                        12&quot; CMU block
                      </th>
                      <td className="p-3 font-mono text-slate-700">0.0320</td>
                      <td className="p-3 text-slate-600">~5</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Values shown are for estimating only. Actual mortar use depends
                on the mix, workmanship, and product yield.
              </p>
            </section>

            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: estimating mortar
              </h2>
              <p className="leading-7 text-slate-700">
                Suppose a 20 ft × 8 ft single-wythe brick wall has no openings.
                Its net area is 160 sq ft. With 3/8-inch joints, the base
                mortar rate is 0.0204 cu ft/sq ft, so mortar volume is 3.26 cu
                ft. Adding 10% waste gives 3.59 cu ft, which rounds up to 6
                bags of 80-lb pre-blended mortar mix (3.59 ÷ 0.7 = 5.13 → 6).
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                This is an illustrative example. Confirm the mortar rate using
                the actual wall construction, product yield, and project
                specification.
              </p>
            </section>

            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                What affects mortar quantity?
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>Wall type — brick vs. block, single vs. double wythe.</li>
                <li>Block thickness — thicker blocks consume more mortar.</li>
                <li>Joint thickness — thicker joints require more mortar.</li>
                <li>Wall area, minus doors, windows, and other openings.</li>
                <li>Waste allowance for mixing loss, spillage, and cleanup.</li>
                <li>
                  Grout for reinforced, core-filled walls is measured
                  separately and is not included here.
                </li>
              </ul>
            </section>

            <section id="faq" className="mb-10 scroll-mt-6">
              <div className="mb-4 flex items-center gap-2">
                <HelpCircle
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                <h2 className="text-xl font-bold text-slate-950">
                  Mortar Calculator FAQs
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

            <section id="related-calculators" className="scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <BookOpen aria-hidden="true" className="h-5 w-5 text-red-700" />
                Related Brick &amp; Block Calculators
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Explore these related tools for other masonry and construction
                estimates.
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