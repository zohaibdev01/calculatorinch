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

const TITLE =
  "Mortar Calculator: Exact Bags, Sand & Mix Ratio (Bricks/Blocks)";
const DESCRIPTION =
  "Calculate how many bags of mortar mix, sand, and cement you need for brick or CMU block walls. Includes joint thickness, 5–10% waste, and imperial/metric units.";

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
    question: "How many bags of mortar per 1,000 bricks?",
    answer:
      "For pre-blended 80 lb mortar mix (yielding ~0.65–0.70 cu ft, laying ~35–37 standard bricks), you need roughly 28 to 30 bags per 1,000 bricks at 3/8-inch joints. For site-mixed mortar using 70 lb masonry cement plus sand (1 bag lays ~130–145 bricks), you need about 7 to 8 bags of masonry cement plus ~1 ton (20 cu ft) of masonry sand.",
  },
  {
    question: "How many bags of mortar do I need for 100 concrete blocks?",
    answer:
      "An 80 lb bag of pre-blended mortar mix lays roughly 12 to 13 standard 8×8×16 CMU blocks with 3/8-inch joints, so plan on 8 to 10 bags per 100 blocks (including waste). If mixing site-batched masonry cement and sand, budget about 3 bags of 70 lb masonry cement per 100 blocks.",
  },
  {
    question: "How much mortar do I need for a brick wall?",
    answer:
      "For a single-wythe brick wall (3-5/8 inches thick) with 3/8-inch joints, budget roughly 0.0204 cubic feet of mortar per square foot of wall face (or ~3 bags of 80 lb pre-blended mortar per 100 sq ft). Multiply the net wall area by this rate and add a 10% waste allowance.",
  },
  {
    question: "How much mortar does a concrete block wall need?",
    answer:
      "For a standard 8-inch CMU block wall with 3/8-inch joints, budget roughly 0.024 cubic feet of mortar per square foot of wall face (~4 bags of 80 lb pre-blended mortar per 100 sq ft). Thin 4-inch blocks use ~0.015 cu ft/sq ft, while 12-inch blocks use ~0.032 cu ft/sq ft.",
  },
  {
    question: "How much does mortar cost for brick or block in 2026?",
    answer:
      "In 2026, an 80-lb bag of pre-blended Type N or Type S mortar mix costs roughly $7–$10, putting material cost around $21–$30 per 100 sq ft of single-wythe brick (~3 bags) or $28–$40 per 100 sq ft of 8-inch CMU block (~4 bags). For 1,000 bricks, pre-blended mortar runs ~$210–$300 (28–30 bags), while site-mixing 7–8 bags of 70-lb masonry cement ($14–$18 each) with 1 ton of masonry sand ($50–$75) cuts mortar cost to ~$150–$220.",
  },
  {
    question: "How many bags of mortar mix do I need?",
    answer:
      "Divide the total mortar volume (with waste) by the bag yield. An 80 lb bag of pre-blended mortar yields about 0.65 to 0.70 cubic feet of mortar, a 60 lb bag yields about 0.50 cubic feet, and a 25 kg bag yields about 0.0136 cubic meters. Always round up to the next whole bag.",
  },
  {
    question: "What is mortar made of, and how do Type N and Type S differ?",
    answer:
      "Masonry mortar is made of cementitious binder (portland cement and/or masonry cement), hydrated lime, clean masonry sand, and water. Type N (~750 PSI) is medium-strength mortar for general above-grade walls, chimneys, and brick veneers; Type S (~1,800 PSI) provides higher flexural and compressive strength for below-grade, retaining, and structural CMU walls.",
  },
  {
    question: "Should I use pre-blended mortar mix or site-mix (cement + sand)?",
    answer:
      "Pre-blended mortar mix (just add water) is convenient and consistent for small to medium DIY projects. Site-mixed mortar (masonry cement + sand, or Type N 1:1:6 / Type S 2:1:8.5) is more economical for large jobs over 500+ bricks or blocks.",
  },
  {
    question: "Does joint thickness affect how much mortar I need?",
    answer:
      "Yes. Thicker joints (such as 1/2-inch) consume about 25% to 33% more mortar than standard 3/8-inch joints. This calculator scales the mortar rate linearly with joint thickness relative to 3/8 inch.",
  },
  {
    question: "Does wall thickness affect mortar usage?",
    answer:
      "Yes. A double-wythe brick wall (8 inches) uses roughly twice the mortar of a single-wythe wall (3-5/8 inches) plus collar joint fill. Similarly, 10-inch and 12-inch CMU blocks require deeper mortar beds than 6-inch or 8-inch blocks.",
  },
  {
    question: "Can I use metric measurements?",
    answer:
      "Yes. Select Metric to enter wall length and height in meters. The calculator converts wall area to square meters, reports mortar volume in cubic meters, and estimates 25 kg pre-blended mortar bags.",
  },
];

const relatedCalculators = [
  ["Brick Calculator", "/brick-block/brick-calculator"],
  ["Brick Paver Calculator", "/brick-block/brick-paver-calculator"],
  ["Brick Wall Calculator", "/brick-block/brick-wall-calculator"],
  ["Concrete Block Calculator", "/brick-block/concrete-block-calculator"],
  ["Cinder Block Calculator", "/brick-block/cinder-block-calculator"],
  ["Block Wall Calculator", "/brick-block/block-wall-calculator"],
  ["Block Fill Calculator", "/brick-block/block-fill-calculator"],
  ["Mortar Mix Calculator", "/brick-block/mortar-mix-calculator"],
  ["Brick Cost Calculator", "/brick-block/brick-cost-calculator"],
  ["Concrete Block Fill Calculator", "/concrete/concrete-block-fill-calculator"],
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
        dateModified: "2026-12-22",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": calculatorId },
        about: {
          "@type": "Thing",
          name: "Mortar volume, bag count, and 2026 cost estimation for brick and concrete block walls",
        },
        breadcrumb: { "@id": breadcrumbId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": calculatorId,
        name: "Mortar Calculator for Brick and Block",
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
              Mortar Calculator for Brick &amp; Block
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate how much mortar you need for a brick or concrete block wall.
              Enter wall dimensions, subtract openings, pick wall type and joint
              thickness, and calculate cubic volume and bag counts instantly.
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

          <div className="mb-8">
            <MortarCalculatorVisual />
          </div>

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
              How much mortar do I need for brick or block?
            </h2>
            <p className="leading-7 text-slate-800">
              One 80-lb bag of pre-blended mortar mix (yielding ~0.70 cu ft, ~$7–$10 in 2026) lays about{" "}
              <strong>35 to 37 standard bricks</strong> or{" "}
              <strong>12 to 13 standard 8×8×16 CMU blocks</strong> at 3/8-inch joints.
              That works out to roughly <strong>28–30 pre-blended 80-lb bags per 1,000 bricks</strong>{" "}
              (or <strong>7–8 bags of 70-lb masonry cement + 20 cu ft sand</strong> for site-mixed mortar)
              and <strong>8–10 pre-blended bags per 100 blocks</strong>.
            </p>
          </section>

          <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <section id="how-to-calculate" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Calculator
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                How to calculate mortar for a brick or block wall
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                A mortar estimate starts with the net wall area (gross area minus doors
                and windows) multiplied by the mortar rate for your masonry unit and joint thickness.
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Mortar estimation formula</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Net wall area = (Wall length × Wall height) − Opening area
                  <br />
                  Mortar volume = Net wall area × Mortar rate × (1 + Waste % ÷ 100)
                  <br />
                  80-lb Pre-blended bags = Mortar volume ÷ 0.70 cu ft per bag
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                Mortar rate depends on the masonry type (brick vs. block), the
                wall thickness (single-wythe vs. double-wythe brick, or 4&quot; to 12&quot; block),
                and joint thickness. The 3/8-inch joint is standard; thicker 1/2-inch joints
                increase consumption proportionally. If you still need unit counts or pricing first, start with our{" "}
                <Link
                  href="/brick-block/brick-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  brick calculator
                </Link>
                ,{" "}
                <Link
                  href="/brick-block/concrete-block-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  concrete block calculator
                </Link>
                , or{" "}
                <Link
                  href="/brick-block/brick-cost-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  brick cost calculator
                </Link>
                . For batching cement, lime, and sand on site instead of buying pre-blended bags, use our{" "}
                <Link
                  href="/brick-block/mortar-mix-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  mortar mix calculator
                </Link>
                .
              </p>
            </section>

            <section id="typical-rates" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Typical mortar rates, bag coverage &amp; 2026 cost (3/8-inch joints)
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
                        80-lb bags / 100 sq ft
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Typical yield / 80-lb bag
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Est. cost / 100 sq ft (2026)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-normal text-slate-700">
                        Brick — single wythe (3-5/8 in)
                      </th>
                      <td className="p-3 font-mono text-slate-700">0.0204</td>
                      <td className="p-3 text-slate-600">~3 bags</td>
                      <td className="p-3 text-slate-600">~35–37 bricks</td>
                      <td className="p-3 font-mono text-slate-700">~$21–$30</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-normal text-slate-700">
                        Brick — double wythe (8 in)
                      </th>
                      <td className="p-3 font-mono text-slate-700">0.0410</td>
                      <td className="p-3 text-slate-600">~6 bags</td>
                      <td className="p-3 text-slate-600">~18 bricks</td>
                      <td className="p-3 font-mono text-slate-700">~$42–$60</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-normal text-slate-700">
                        4&quot; CMU block
                      </th>
                      <td className="p-3 font-mono text-slate-700">0.0150</td>
                      <td className="p-3 text-slate-600">~3 bags</td>
                      <td className="p-3 text-slate-600">~16 blocks</td>
                      <td className="p-3 font-mono text-slate-700">~$21–$30</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-normal text-slate-700">
                        6&quot; CMU block
                      </th>
                      <td className="p-3 font-mono text-slate-700">0.0200</td>
                      <td className="p-3 text-slate-600">~3 bags</td>
                      <td className="p-3 text-slate-600">~14 blocks</td>
                      <td className="p-3 font-mono text-slate-700">~$21–$30</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-normal text-slate-700">
                        8&quot; CMU block (standard)
                      </th>
                      <td className="p-3 font-mono text-slate-700">0.0240</td>
                      <td className="p-3 text-slate-600">~4 bags</td>
                      <td className="p-3 text-slate-600">~12–13 blocks</td>
                      <td className="p-3 font-mono text-slate-700">~$28–$40</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-normal text-slate-700">
                        10&quot; CMU block
                      </th>
                      <td className="p-3 font-mono text-slate-700">0.0280</td>
                      <td className="p-3 text-slate-600">~4 bags</td>
                      <td className="p-3 text-slate-600">~10–11 blocks</td>
                      <td className="p-3 font-mono text-slate-700">~$28–$40</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-normal text-slate-700">
                        12&quot; CMU block
                      </th>
                      <td className="p-3 font-mono text-slate-700">0.0320</td>
                      <td className="p-3 text-slate-600">~5 bags</td>
                      <td className="p-3 text-slate-600">~9–10 blocks</td>
                      <td className="p-3 font-mono text-slate-700">~$35–$50</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Values shown are for estimating only ($7–$10 per 80-lb pre-blended
                bag in 2026). Actual mortar use depends on brand yield (e.g.,
                Sakrete, QUIKRETE, Spec Mix), tooling, and workmanship.
              </p>
            </section>

            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: estimating mortar for a brick wall
              </h2>
              <p className="leading-7 text-slate-700">
                Suppose a 20 ft × 8 ft single-wythe brick wall has no openings.
                Its net area is 160 sq ft (~1,080 modular bricks). With 3/8-inch joints,
                the base mortar rate is 0.0204 cu ft/sq ft, so base mortar volume is 3.26 cu ft.
                Adding 10% waste gives 3.59 cu ft, which rounds up to <strong>6 bags</strong> of
                80-lb pre-blended mortar mix (3.59 ÷ 0.7 = 5.13 → 6) based on net wall volume,
                or check your manufacturer bag yield (~35 bricks/bag) for heavy full-bed masonry.
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                If you are filling hollow block cores with grout after laying blocks, calculate
                that separately with our{" "}
                <Link
                  href="/concrete/concrete-block-fill-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  Concrete Block Fill Calculator
                </Link>
                .
              </p>
            </section>

            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                What affects mortar quantity &amp; selection?
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li><strong>Wall type:</strong> brick vs. block, and single vs. double wythe.</li>
                <li><strong>Mortar grade:</strong> Type N for above-grade veneer and general brick; Type S for below-grade, retaining, and structural CMU block walls.</li>
                <li><strong>Joint thickness:</strong> 1/2-inch joints require roughly 33% more mortar than 3/8-inch joints.</li>
                <li><strong>Openings:</strong> subtract doors, windows, and vents from gross wall area.</li>
                <li><strong>Waste allowance:</strong> budget 5%–10% extra for mixing board loss, head-joint trimming, and cleanup.</li>
                <li>
                  <strong>Core grout:</strong> structural concrete grout inside hollow CMU cores is measured separately and is not included in laying mortar.
                </li>
              </ul>
            </section>

                        <section
              id="mortar-lookup-and-mix-types"
              data-seo-upgrade-batch2="mortar"
              className="mb-10 scroll-mt-6"
            >
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Mortar Bags per 100 Blocks &amp; 1,000 Bricks (Type N vs. Type O)
              </h2>
              <p className="mb-4 text-sm leading-7 text-slate-700">
                Masonry mortar shrinks once water is added, so estimators apply a <strong>Ã—1.33 wet-to-dry factor</strong> when converting wet joint volume to dry bag quantities. For standard 3/8&quot; joints, expect roughly <strong>1.125 blocks per sq ft</strong> (8Ã—8Ã—16 CMU) and <strong>6.55 modular bricks per sq ft</strong>.
              </p>

              <div className="mb-5 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Masonry Unit</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Approx. 60 lb Bags</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Approx. 80 lb Bags</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Typical 60 lb Bag Cost</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700">
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">100 Standard Blocks (8Ã—8Ã—16)</th>
                      <td className="border-b p-3 font-mono">~9 bags</td>
                      <td className="border-b p-3 font-mono">~8â€“9 bags (~12 blocks/bag)</td>
                      <td className="border-b p-3 font-mono">$7 â€“ $10 / bag</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 font-semibold">1,000 Modular Bricks</th>
                      <td className="p-3 font-mono">~28â€“32 bags</td>
                      <td className="p-3 font-mono">~21â€“24 bags</td>
                      <td className="p-3 font-mono">$7 â€“ $10 / bag</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                <p className="mb-2 font-semibold text-slate-900">
                  Choosing the right mortar type (ASTM C270 ratios)
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>
                    <strong>Type N (1 : 1 : 6 â€” cement : lime : sand, ~750 psi):</strong> The everyday choice for above-grade exterior brick, CMU block walls, and chimney repairs.
                  </li>
                  <li>
                    <strong>Type O (1 : 2 : 9 â€” lower strength):</strong> Softer mix used mainly for interior non-load-bearing walls and repointing older, softer brick.
                  </li>
                  <li>
                    Filling the hollow cores inside your block wall too? Check our{" "}
                    <Link
                      href="/guides/how-much-concrete-to-fill-cmu-block"
                      className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                    >
                      CMU block core fill chart (6&quot;, 8&quot;, 10&quot;, 12&quot;)
                    </Link>
                    .
                  </li>
                </ul>
              </div>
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
                Explore these related tools or browse our{" "}
                <Link
                  href="/brick-block"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  brick and block calculators
                </Link>{" "}
                for brick counts, mortar mix ratios, and masonry cost estimates.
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