// app/flooring/flooring-cost-calculator/page.tsx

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

import FlooringCostCalculatorClient from "./flooring-cost-calculator-client";
import { FlooringCostCalculatorVisual } from "./flooring-cost-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/flooring/flooring-cost-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Flooring Cost Calculator: Hardwood, Laminate & Vinyl (2026)";
const DESCRIPTION =
  "Estimate hardwood, laminate and vinyl cost per sq ft installed or DIY. Material, labor, removal and waste for any room size.";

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
    question: "How much does flooring installation cost?",
    answer:
      "Per HomeGuide's February 5, 2026 flooring guide, installed flooring averages $4–$15 per sq ft overall ($2–$7/sq ft materials and $2–$8/sq ft labor). By material, installed totals run $4–$14/sq ft for laminate, $4–$16/sq ft for vinyl LVP/LVT, $7–$20/sq ft for engineered hardwood, and $11–$25/sq ft for solid hardwood (Feb 2026 guide), while tile runs $10–$50/sq ft.",
  },
  {
    question: "How do I calculate the total cost of flooring?",
    answer:
      "Calculate net floor area (Length × Width minus deductions), multiply area with waste (10–15%+) by material price per sq ft, and add labor (charged per sq ft or hourly). Add underlayment, adhesive or trim supplies, and old flooring removal if needed, apply sales tax to goods, and add a 5–10% contingency buffer.",
  },
  {
    question: "How do you calculate price per square foot for flooring?",
    answer:
      "Divide the total cost (either material alone, labor alone, or the all-in project total) by the floor area in square feet. For example, a $975.62 total project for a 120 sq ft room equals $8.13 per sq ft all-in.",
  },
  {
    question: "How much does flooring cost for 1,000 square feet?",
    answer:
      "Per HomeGuide's February 5, 2026 flooring guide, 1,000 sq ft of installed flooring runs $4,000–$15,000 overall (and 500 sq ft runs $2,000–$7,500). Derived per-material 1,000 sq ft totals run $4,000–$14,000 installed ($1,100–$6,600 DIY material w/ 10% waste) for laminate, $4,000–$16,000 ($2,200–$11,000 DIY) for vinyl LVP/LVT, and $11,000–$25,000 ($4,400–$16,500 DIY) for solid hardwood.",
  },
  {
    question: "How much laminate do I need?",
    answer:
      "Multiply net room area (Length × Width) by (1 + Waste % ÷ 100), then divide by the square-foot coverage per carton and round up to whole boxes. For exact plank and box counts, use our Laminate Flooring Calculator.",
  },
  {
    question: "How to calculate carpet costs?",
    answer:
      "Multiply room length by width (in feet) to find square feet, divide by 9 to convert to square yards, add 10% waste for seams and pattern matching, and multiply by carpet + pad + installation rates. You can size rolls and seams with our Carpet Calculator.",
  },
  {
    question: "How much does it cost to have 1000 sq ft of hardwood refinished?",
    answer:
      "No verified 2026 hardwood refinishing dollar figure is included in our sourced 2026 data, so we do not publish an unverified refinishing rate. If you are comparing new hardwood material or replacement quantities instead, use our Hardwood Flooring Calculator.",
  },
  {
    question: "Is it cheaper to install flooring yourself?",
    answer:
      "Yes — HomeGuide (Feb 5, 2026) notes that DIY installation saves on labor ($2–$8/sq ft typical overall), leaving you with material-only costs ($1–$6/sq ft for laminate, $2–$10/sq ft for vinyl LVP/LVT, or $4–$15/sq ft for hardwood). Secondary Angi data notes around 30% typical DIY savings.",
  },
  {
    question: "Do I pay sales tax on flooring labor?",
    answer:
      "In many jurisdictions, sales tax applies to materials and goods (flooring, underlayment, supplies) while installation labor may be exempt or taxed differently depending on local rules. This calculator applies tax to goods and keeps services separate.",
  },
  {
    question: "How much does it cost to remove old flooring?",
    answer:
      "Per HomeGuide's February 5, 2026 flooring guide, old carpet removal typically runs $0.70–$1.60 per sq ft, while old tile removal runs $2–$7 per sq ft depending on adhesive and disposal.",
  },
  {
    question: "Should I add a contingency and extra waste to my flooring budget?",
    answer:
      "Yes. Adding about 10% waste for straight lays (15–20% for diagonal or herringbone) covers cut-offs and whole boxes, while a 5–10% contingency buffer covers unexpected subfloor repairs or transitions.",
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
        dateModified: "2026-12-15",
        isPartOf: { "@id": websiteId },
        about: {
          "@type": "Thing",
          name: "Flooring project material, labor, and total cost estimation",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Flooring Cost Calculator",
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
            name: "Flooring Cost Calculator",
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
    <FlooringCostCalculatorClient
      initialLength={readParam(params.l)}
      initialWidth={readParam(params.w)}
      initialDeductArea={readParam(params.da)}
      initialWaste={readParam(params.waste)}
      initialMaterialCost={readParam(params.mc)}
      initialBoxCoverage={readParam(params.bc)}
      initialUnderlaymentCost={readParam(params.uc)}
      initialSuppliesCost={readParam(params.sc)}
      initialLaborMode={readParam(params.lm)}
      initialLaborRate={readParam(params.lr)}
      initialLaborHours={readParam(params.lh)}
      initialLaborHourlyRate={readParam(params.lhr)}
      initialRemovalCost={readParam(params.rc)}
      initialTaxRate={readParam(params.tax)}
      initialContingency={readParam(params.cont)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function FlooringCostCalculatorPage({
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
                Flooring Cost Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Flooring Cost Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate hardwood, laminate, vinyl, carpet, and tile flooring
              costs installed or DIY — including boxes needed, labor,
              underlayment, supplies, removal, tax, and contingency.
            </p>
          </header>

          {/* 1. CALCULATOR */}
          <section
            id="calculator"
            aria-label="Flooring cost calculator"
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
            <FlooringCostCalculatorVisual />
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
              How much does flooring cost?
            </h2>
            <p className="leading-7 text-slate-800">
              All flooring installed runs <strong>$4–$15 per sq ft</strong> on
              average ($2–$7/sq ft materials and $2–$8/sq ft labor; HomeGuide,
              Feb 5, 2026). Installed totals run <strong>$4–$14/sq ft</strong>{" "}
              for laminate, <strong>$4–$16/sq ft</strong> for vinyl LVP/LVT,{" "}
              <strong>$7–$20/sq ft</strong> for engineered hardwood, and{" "}
              <strong>$11–$25/sq ft</strong> for solid hardwood. Multiply net
              area with waste by material price, add labor on net area, apply
              tax to goods, and add a 5–10% contingency buffer.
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
                How to calculate flooring cost
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                A complete flooring estimate combines material, labor,
                underlayment, supplies, removal, tax, and contingency. Material
                is calculated on <strong>area including waste</strong> (for
                cuts and whole boxes/rolls), while labor is typically calculated
                on <strong>net floor area</strong>.
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">
                  Total cost formula
                </p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Net Area = (Room Length × Width) − Deductions
                  <br />
                  Material Area = Net Area × (1 + Waste %)
                  <br />
                  Boxes Needed = ceil(Material Area ÷ Coverage per Box)
                  <br />
                  Material Cost = Material Area × Price/sq ft
                  <br />
                  Labor Cost = Net Area × Rate/sq ft &nbsp;OR&nbsp; Hours ×
                  Hourly Rate
                  <br />
                  Goods Subtotal = Material + Underlayment + Supplies
                  <br />
                  DIY Total = Goods Subtotal + (Goods Subtotal × Tax %)
                  <br />
                  Pro Subtotal = DIY Total + Labor + Removal
                  <br />
                  <strong>Pro Total = Pro Subtotal × (1 + Contingency %)</strong>
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                For example, a 12 ft × 10 ft room (120 sq ft net) with $4/sq ft
                laminate, 10% waste (132 sq ft material), $2.50/sq ft labor
                ($300), $0.50/sq ft underlayment ($60), 7% tax on goods ($41.16),
                and 5% contingency ($46.46) comes to <strong>$975.62</strong>{" "}
                installed ($8.13/sq ft), or <strong>$629.16</strong> DIY
                materials + tax.
              </p>
            </section>

            {/* Dated 2026 Cost per sq ft table */}
            <section id="cost-table" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <DollarSign
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                2026 Flooring Cost Benchmarks (Material, Labor &amp; Installed)
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Material
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Material only $/sq ft (DIY basis)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Labor $/sq ft
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Installed total $/sq ft
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Source / date
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Hardwood (all types)
                      </th>
                      <td className="p-3 text-slate-600">
                        $4–$15 (flooring guide); $6–$15 (hardwood page)
                      </td>
                      <td className="p-3 text-slate-600">$3–$10</td>
                      <td className="p-3 font-semibold text-slate-900">
                        $11–$25 solid (Feb 2026); $9–$20 engineered (Aug 2025) /
                        $7–$20 engineered (Feb 2026)
                      </td>
                      <td className="p-3 text-xs text-slate-500">
                        HomeGuide flooring guide (Feb 5, 2026); HomeGuide
                        hardwood page (byline Aug 4, 2025)
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Laminate
                      </th>
                      <td className="p-3 text-slate-600">$1–$6</td>
                      <td className="p-3 text-slate-600">$3–$8</td>
                      <td className="p-3 font-semibold text-slate-900">
                        $4–$14
                      </td>
                      <td className="p-3 text-xs text-slate-500">
                        HomeGuide flooring guide (Feb 5, 2026) for
                        material/installed; laminate page (byline Sep 27, 2024)
                        for labor
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Vinyl LVP / LVT
                      </th>
                      <td className="p-3 text-slate-600">$2–$10</td>
                      <td className="p-3 text-slate-600">$2–$6</td>
                      <td className="p-3 font-semibold text-slate-900">
                        $4–$16
                      </td>
                      <td className="p-3 text-xs text-slate-500">
                        HomeGuide flooring guide (Feb 5, 2026) for
                        material/installed; luxury vinyl page (byline Jun 3,
                        2025) for labor
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs leading-5 text-slate-600">
                <strong>DIY figure = material range only.</strong> No sourced
                DIY $/sq ft total exists — HomeGuide (Feb 5, 2026) states DIY
                labor savings qualitatively only. Secondary Angi installed
                extracts differ (hardwood $6–$12, laminate $3–$13, vinyl $2–$14
                flooring guide / $2–$22 vinyl page) and are not merged above.
              </p>
            </section>

            {/* Add-ons table */}
            <section id="addons-table" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Additional Flooring Costs: Removal, Underlayment &amp; Subfloor
                Prep
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Add-on
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Range
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Source / date
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Underlayment, installed
                      </th>
                      <td className="p-3 text-slate-600">$0.50–$3.50/sq ft</td>
                      <td className="p-3 text-xs text-slate-500">HomeGuide flooring guide, Feb 5, 2026</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Carpet padding, installed
                      </th>
                      <td className="p-3 text-slate-600">$0.75–$1.75/sq ft</td>
                      <td className="p-3 text-xs text-slate-500">HomeGuide flooring guide, Feb 5, 2026</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Subfloor replacement (materials + labor)
                      </th>
                      <td className="p-3 text-slate-600">$2.20–$4.75/sq ft</td>
                      <td className="p-3 text-xs text-slate-500">HomeGuide flooring guide, Feb 5, 2026</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Remove old carpet
                      </th>
                      <td className="p-3 text-slate-600">$0.70–$1.60/sq ft</td>
                      <td className="p-3 text-xs text-slate-500">HomeGuide flooring guide, Feb 5, 2026</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Remove old tile
                      </th>
                      <td className="p-3 text-slate-600">$2–$7/sq ft</td>
                      <td className="p-3 text-xs text-slate-500">HomeGuide flooring guide, Feb 5, 2026</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Furniture moving
                      </th>
                      <td className="p-3 text-slate-600">$25–$75/room</td>
                      <td className="p-3 text-xs text-slate-500">HomeGuide flooring guide, Feb 5, 2026</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Carpet stairs
                      </th>
                      <td className="p-3 text-slate-600">$10–$45/step ($150–$600 avg)</td>
                      <td className="p-3 text-xs text-slate-500">HomeGuide flooring guide, Feb 5, 2026</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs leading-5 text-slate-600">
                Rates vary by region. FlooringCalcs (updated April 12, 2026)
                notes adjusting ±10–30% yourself for local markets; request 2–3
                local quotes for your ZIP code.
              </p>
            </section>

            {/* 500 / 1,000 sq ft totals */}
            <section id="project-size-totals" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                500 &amp; 1,000 Sq Ft Flooring Cost Totals
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Per HomeGuide (Feb 5, 2026), stated all-flooring installed
                totals run <strong>$2,000–$7,500</strong> for{" "}
                <strong>500 sq ft</strong> and <strong>$4,000–$15,000</strong>{" "}
                for <strong>1,000 sq ft</strong>. The per-material 1,000 sq ft
                table below is <strong>derived</strong> by multiplying the Feb
                2026 per-sq-ft ranges by 1,000 sq ft (with 10% waste applied to
                DIY material only):
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Material (1,000 sq ft)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        DIY Material w/ 10% Waste (Derived)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Pro Installed Total (Derived)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Laminate
                      </th>
                      <td className="p-3 text-slate-600">
                        $1,100–$6,600 derived ($1–$6 × 1.10 × 1,000)
                      </td>
                      <td className="p-3 font-semibold text-slate-900">
                        $4,000–$14,000 derived ($4–$14 × 1,000)
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Vinyl (LVP / LVT)
                      </th>
                      <td className="p-3 text-slate-600">
                        $2,200–$11,000 derived ($2–$10 × 1.10 × 1,000)
                      </td>
                      <td className="p-3 font-semibold text-slate-900">
                        $4,000–$16,000 derived ($4–$16 × 1,000)
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Solid Hardwood
                      </th>
                      <td className="p-3 text-slate-600">
                        $4,400–$16,500 derived ($4–$15 × 1.10 × 1,000)
                      </td>
                      <td className="p-3 font-semibold text-slate-900">
                        $11,000–$25,000 derived ($11–$25 × 1,000)
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Worked examples */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked examples: 120 sq ft room &amp; 1,000 sq ft comparison
              </h2>
              <p className="leading-7 text-slate-700">
                <strong>Example 1 (120 sq ft laminate install):</strong> A 12 ft
                × 10 ft room with $4/sq ft laminate, 10% waste, $2.50/sq ft
                labor, $0.50/sq ft underlayment, 7% tax on goods, and 5%
                contingency:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Net Area:</strong> 12 × 10 = 120 sq ft (Material area
                  with 10% waste = 132 sq ft).
                </li>
                <li>
                  <strong>Goods &amp; Tax:</strong> Material ($528) +
                  Underlayment ($60) = $588; Tax (7%) = $41.16 →{" "}
                  <strong>DIY Total = $629.16</strong>.
                </li>
                <li>
                  <strong>Labor &amp; Contingency:</strong> Labor ($300) brings
                  subtotal to $929.16; 5% contingency ($46.46) →{" "}
                  <strong>Pro Total = $975.62</strong> ($8.13/sq ft).
                </li>
              </ul>
              <p className="mt-4 leading-7 text-slate-700">
                <strong>Example 2 (1,000 sq ft derived comparison):</strong> At
                1,000 sq ft net (1,100 sq ft material with 10% waste), derived
                DIY material vs pro installed ranges run{" "}
                <strong>$1,100–$6,600 DIY / $4,000–$14,000 installed</strong>{" "}
                for laminate,{" "}
                <strong>$2,200–$11,000 DIY / $4,000–$16,000 installed</strong>{" "}
                for vinyl LVP/LVT, and{" "}
                <strong>$4,400–$16,500 DIY / $11,000–$25,000 installed</strong>{" "}
                for solid hardwood (all derived from HomeGuide Feb 5, 2026).
              </p>
            </section>

            {/* Planning tips */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Tips for budgeting a flooring project
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  Compare 2–3 itemized local quotes that separate material,
                  underlayment, removal, trim, and installation labor.
                </li>
                <li>
                  Include 10% waste for straight layouts and 15–20% for
                  diagonal, herringbone, or complex room layouts.
                </li>
                <li>
                  Keep a 5–10% contingency buffer for subfloor leveling,
                  transitions, or unexpected repairs.
                </li>
                <li>
                  Factor in old flooring tear-out, debris hauling, and
                  furniture moving if not handled yourself.
                </li>
                <li>
                  Include baseboards, quarter-round, and door transition strips
                  in your supplies estimate.
                </li>
                <li>
                  Order all flooring from the same production/dye lot at once
                  for consistent color and pattern matching.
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
                  Flooring Cost Calculator FAQs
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
                Calculate exact box and square-footage needs first with our{" "}
                <Link
                  href="/flooring/flooring-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Flooring Calculator
                </Link>
                ,{" "}
                <Link
                  href="/flooring/floor-area-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Floor Area Calculator
                </Link>
                ,{" "}
                <Link
                  href="/flooring/hardwood-flooring-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Hardwood Flooring Calculator
                </Link>
                ,{" "}
                <Link
                  href="/flooring/laminate-flooring-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Laminate Flooring Calculator
                </Link>
                , and{" "}
                <Link
                  href="/flooring/carpet-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Carpet Calculator
                </Link>
                , or browse our{" "}
                <Link
                  href="/flooring"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  full flooring calculator directory
                </Link>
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