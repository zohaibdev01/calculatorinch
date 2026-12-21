// app/tile/tile-cost-calculator/page.tsx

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

import TileCostCalculatorClient from "./tile-cost-calculator-client";
import { TileCostCalculatorVisual } from "./tile-cost-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/tile/tile-cost-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Tile Installation Cost Calculator: Per Sq Ft (2026)";
const DESCRIPTION =
  "Estimate tile installation cost per sq ft: ceramic, porcelain and stone material, labor, thinset and grout, with DIY vs pro totals.";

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
    question: "How do I calculate the cost of tile and tile installation?",
    answer:
      "Multiply floor (and any shower/wall) length by width to get net area, multiply by (1 + waste % ÷ 100), divide by box coverage and round up to whole boxes. Multiply boxes by price per box, then add setting materials, labor (per sq ft or hourly), removal, sales tax, and contingency.",
  },
  {
    question: "How much does it cost to tile 600 square feet?",
    answer:
      "Derived from sourced per-sq-ft ranges (not a standalone 600 sq ft quote), 600 sq ft of ceramic or porcelain tile runs roughly $300–$6,000 for tile material alone ($0.50–$10/sq ft, Angi Oct 25, 2026 secondary), or $3,600–$15,000 derived pro-installed ($6–$25/sq ft porcelain material + labor, excluding site prep and waste).",
  },
  {
    question: "How much does it cost to install tile in a 1,000 or 2,000 sq ft house?",
    answer:
      "Derived from sourced porcelain ranges ($6–$25/sq ft material + labor, excluding prep), 1,000 sq ft runs $6,000–$25,000 derived and 2,000 sq ft runs $12,000–$50,000 derived. Stated HomeGuide totals (byline Dec 7, 2023) are available for smaller rooms: 100 sq ft runs $1,000–$5,000 and 200 sq ft runs $2,000–$10,000 ($6,000 avg).",
  },
  {
    question: "How much does tile installation labor typically cost?",
    answer:
      "Per Angi's general tile guide (secondary extract, updated Sep 10, 2026), tile installation labor typically runs $3–$15 per sq ft—or $60–$120/hr as an alternative hourly billing basis (not additive)—with site prep at $1–$5/sq ft. Shower and wall work often carries higher labor than flat floors.",
  },
  {
    question: "How much extra tile should I buy for waste and cuts?",
    answer:
      "A 10% waste allowance is common for straightforward rectangular layouts, while 15% or more is often recommended for diagonal, offset, or herringbone patterns, rooms with many corners or shower niches, and keeping spare tiles for future repairs.",
  },
  {
    question: "Does this tile cost calculator include grout, thinset, and adhesive?",
    answer:
      "Yes, when you enter a Thinset & Grout rate per square foot or square metre. We carry $1–$3/sq ft as a page benchmark (no 2026 dated thinset/grout figure was found in sourced pricing). For exact bag counts, use our Tile Grout Calculator and Tile Adhesive Calculator.",
  },
  {
    question: "How much area does a box of tile usually cover?",
    answer:
      "Box coverage depends on tile size and thickness rather than a single fixed number—many boxes cover roughly 8 to 15+ square feet depending on format and pack count. Always check the box label or product specification for exact coverage.",
  },
  {
    question: "Does this estimate include old tile removal, waterproofing, or tax?",
    answer:
      "Yes, when you enter them in the calculator. Old tile removal typically runs $2–$7/sq ft (HomeGuide flooring guide Feb 5, 2026 & HomeGuide tile page byline Dec 7, 2023). Shower/wall waterproofing has no dated 2026 figure in our sources, so enter your local quote or leave blank, plus optional sales tax and contingency.",
  },
  {
    question: "Can I use this tile cost calculator in metric units?",
    answer:
      "Yes. Switch to Metric (m) to enter dimensions in metres, box coverage in square metres, and rates per square metre while viewing currency estimates in USD ($).",
  },
];

const relatedCalculators = [
  { name: "Tile Calculator", href: "/tile/tile-calculator" },
  { name: "Floor Tile Calculator", href: "/tile/floor-tile-calculator" },
  { name: "Wall Tile Calculator", href: "/tile/wall-tile-calculator" },
  { name: "Bathroom Tile Calculator", href: "/tile/bathroom-tile-calculator" },
  { name: "Shower Tile Calculator", href: "/tile/shower-tile-calculator" },
  { name: "Backsplash Tile Calculator", href: "/tile/backsplash-tile-calculator" },
  { name: "Tile Grout Calculator", href: "/tile/tile-grout-calculator" },
  { name: "Tile Adhesive Calculator", href: "/tile/tile-adhesive-calculator" },
  { name: "Tile Spacing Calculator", href: "/tile/tile-spacing-calculator" },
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
          name: "Tile material, labor, and installation cost estimation",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Tile Installation Cost Calculator",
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
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Tile",
            item: `${SITE_URL}/tile`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Tile Cost Calculator",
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
    <TileCostCalculatorClient
      initialRoomLength={readParam(params.rl)}
      initialRoomWidth={readParam(params.rw)}
      initialWallArea={readParam(params.wa)}
      initialBoxPrice={readParam(params.bp)}
      initialBoxCoverage={readParam(params.bc)}
      initialWaste={readParam(params.w)}
      initialLaborMode={readParam(params.lm)}
      initialLaborRate={readParam(params.lr)}
      initialWallLaborRate={readParam(params.wlr)}
      initialLaborHours={readParam(params.lh)}
      initialLaborHourlyRate={readParam(params.lhr)}
      initialMaterialRate={readParam(params.mr)}
      initialWaterproofingRate={readParam(params.wp)}
      initialRemovalRate={readParam(params.rr)}
      initialTaxRate={readParam(params.tax)}
      initialContingency={readParam(params.cont)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function TileCostCalculatorPage({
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
                <Link href="/tile" className="hover:text-red-700">
                  Tile
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li
                aria-current="page"
                className="font-semibold text-slate-700"
              >
                Tile Cost Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Tile Installation Cost Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate tile floor and shower/wall installation cost per sq ft —
              including ceramic, porcelain, and stone presets, tile boxes,
              thinset and grout, removal, and DIY vs pro totals.
            </p>
          </header>

          {/* 1. CALCULATOR */}
          <section
            id="calculator"
            aria-label="Tile cost and installation estimate calculator"
            className="mb-10 scroll-mt-6"
          >
            <Suspense
              fallback={
                <div
                  className="grid gap-5 lg:grid-cols-12"
                  aria-label="Loading calculator"
                >
                  <div className="h-[640px] animate-pulse rounded-2xl bg-white lg:col-span-5" />
                  <div className="h-[640px] animate-pulse rounded-2xl bg-slate-100 lg:col-span-7" />
                </div>
              }
            >
              <CalculatorSection searchParams={searchParams} />
            </Suspense>
          </section>

          <div className="mb-8">
            <TileCostCalculatorVisual />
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
              How much does tile installation cost per sq ft?
            </h2>
            <p className="leading-7 text-slate-800">
              Overall tile installation runs <strong>$10–$50 per sq ft</strong>{" "}
              (HomeGuide flooring guide, Feb 5, 2026). Material-only ranges run{" "}
              <strong>$0.50–$7/sq ft</strong> for ceramic,{" "}
              <strong>$3–$10/sq ft</strong> for porcelain, and{" "}
              <strong>$5–$35/sq ft</strong> for natural stone (Angi Oct 25, 2026
              secondary), while labor runs <strong>$3–$15/sq ft</strong> or{" "}
              <strong>$60–$120/hr</strong> (Angi Sep 10, 2026 secondary).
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
                How to calculate tile material and labor cost
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                A complete tile project budget combines tile boxes (calculated
                from floor plus shower/wall area including waste), setting
                materials, installation labor, optional removal/waterproofing,
                tax, and contingency. If you want exact piece counts first, run
                our{" "}
                <Link
                  href="/tile/tile-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  tile calculator
                </Link>{" "}
                or{" "}
                <Link
                  href="/tile/floor-tile-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  floor tile calculator
                </Link>{" "}
                before pricing boxes.
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Basic formulas</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Total Tile Area = Floor Area + Shower/Wall Area
                  <br />
                  Area with Waste = Total Tile Area × (1 + Waste % ÷ 100)
                  <br />
                  Boxes Needed = ceil(Area with Waste ÷ Box Coverage)
                  <br />
                  DIY Total = (Boxes × Box Price) + Setting Materials +
                  Waterproofing + Tax
                  <br />
                  Pro Total = DIY Total + Floor/Wall Labor + Removal +
                  Contingency
                </p>
              </div>
            </section>

            {/* Dated Pricing Tables */}
            <section id="coverage" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <DollarSign
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                Tile Material, Labor &amp; Installed Cost Benchmarks
              </h2>

              <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-slate-700">
                Material-only &amp; Labor (Angi Secondary Extracts)
              </h3>
              <div className="mb-5 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Category
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Range
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Source / Date Label
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Ceramic Tile (material only)
                      </th>
                      <td className="p-3 text-slate-600">$0.50–$7/sq ft</td>
                      <td className="p-3 text-xs text-slate-500">
                        Angi tile floor guide (secondary, updated Oct 25, 2026)
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Porcelain Tile (material only)
                      </th>
                      <td className="p-3 text-slate-600">$3–$10/sq ft</td>
                      <td className="p-3 text-xs text-slate-500">
                        Angi tile floor guide (secondary, updated Oct 25, 2026)
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Natural Stone Tile (material only)
                      </th>
                      <td className="p-3 text-slate-600">$5–$35/sq ft</td>
                      <td className="p-3 text-xs text-slate-500">
                        Angi tile floor guide (secondary, updated Oct 25, 2026)
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Installation Labor (per sq ft)
                      </th>
                      <td className="p-3 text-slate-600">$3–$15/sq ft</td>
                      <td className="p-3 text-xs text-slate-500">
                        Angi general tile guide (secondary, updated Sep 10, 2026)
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Installation Labor (hourly alternative)
                      </th>
                      <td className="p-3 text-slate-600">$60–$120/hr (not additive)</td>
                      <td className="p-3 text-xs text-slate-500">
                        Angi general tile guide (secondary, updated Sep 10, 2026)
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Site Prep
                      </th>
                      <td className="p-3 text-slate-600">$1–$5/sq ft</td>
                      <td className="p-3 text-xs text-slate-500">
                        Angi general tile guide (secondary, updated Sep 10, 2026)
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Old Tile Removal
                      </th>
                      <td className="p-3 text-slate-600">$2–$7/sq ft</td>
                      <td className="p-3 text-xs text-slate-500">
                        HomeGuide flooring guide (Feb 5, 2026) &amp; tile page (byline Dec 7, 2023)
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Thinset &amp; Grout
                      </th>
                      <td className="p-3 text-slate-600">$1–$3/sq ft</td>
                      <td className="p-3 text-xs text-slate-500">
                        Page benchmark (no 2026 dated figure found)
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Shower / Wall Labor
                      </th>
                      <td className="p-3 text-slate-600">$8–$14+/sq ft</td>
                      <td className="p-3 text-xs text-slate-500">
                        Page benchmark (undated; no 2026 waterproofing rate found)
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-slate-700">
                Installed Totals (HomeGuide)
              </h3>
              <div className="mb-5 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Scope
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Range $/sq ft
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Source / Date Label
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Tile (flooring guide row)
                      </th>
                      <td className="p-3 font-semibold text-slate-900">$10–$50/sq ft</td>
                      <td className="p-3 text-xs text-slate-500">
                        HomeGuide flooring guide, &quot;February 5, 2026&quot;
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Tile overall installed
                      </th>
                      <td className="p-3 text-slate-600">$10–$50/sq ft</td>
                      <td className="p-3 text-xs text-slate-500">
                        HomeGuide tile page, byline Dec 7, 2023
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Ceramic installed
                      </th>
                      <td className="p-3 text-slate-600">$12–$40/sq ft</td>
                      <td className="p-3 text-xs text-slate-500">
                        HomeGuide tile page, byline Dec 7, 2023
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Porcelain installed
                      </th>
                      <td className="p-3 text-slate-600">$15–$50/sq ft</td>
                      <td className="p-3 text-xs text-slate-500">
                        HomeGuide tile page, byline Dec 7, 2023
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Stone installed
                      </th>
                      <td className="p-3 text-slate-600">$10–$50/sq ft</td>
                      <td className="p-3 text-xs text-slate-500">
                        HomeGuide tile page, byline Dec 7, 2023
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mb-5 text-xs leading-5 text-slate-600">
                Angi general-guide material figures differ (glazed ceramic
                $4–$15, unglazed $4–$35, porcelain $2–$15), and Angi installed
                extracts ($5–$45 general vs $15–$20 flooring) conflict with
                each other and with HomeGuide ($10–$50); they are not merged.
              </p>

              <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-slate-700">
                Project Size Totals (Stated &amp; Derived)
              </h3>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Project Size
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        DIY Material Only (Derived)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Installed Total
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        100 sq ft (Bathroom Floor)
                      </th>
                      <td className="p-3 text-slate-600">$300–$1,000 derived (porcelain $3–$10 × 100)</td>
                      <td className="p-3 font-semibold text-slate-900">
                        $1,000–$5,000 stated (HomeGuide byline Dec 7, 2023)
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        200 sq ft (Kitchen / Bath)
                      </th>
                      <td className="p-3 text-slate-600">$600–$2,000 derived (porcelain $3–$10 × 200)</td>
                      <td className="p-3 font-semibold text-slate-900">
                        $2,000–$10,000, avg $6,000 stated (HomeGuide byline Dec 7, 2023)
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        600 sq ft (Open Floor Area)
                      </th>
                      <td className="p-3 text-slate-600">$1,800–$6,000 derived (porcelain $3–$10 × 600)</td>
                      <td className="p-3 font-semibold text-slate-900">
                        $3,600–$15,000 derived excl. prep (porcelain $6–$25 × 600)
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        1,000 sq ft (Main Level)
                      </th>
                      <td className="p-3 text-slate-600">$3,000–$10,000 derived (porcelain $3–$10 × 1,000)</td>
                      <td className="p-3 font-semibold text-slate-900">
                        $6,000–$25,000 derived excl. prep (porcelain $6–$25 × 1,000)
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        2,000 sq ft (Whole House)
                      </th>
                      <td className="p-3 text-slate-600">$6,000–$20,000 derived (porcelain $3–$10 × 2,000)</td>
                      <td className="p-3 font-semibold text-slate-900">
                        $12,000–$50,000 derived excl. prep (porcelain $6–$25 × 2,000)
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs leading-5 text-slate-600">
                Note: No stated 500/1,000/2,000 sq ft tile totals exist in our
                sources; 600/1,000/2,000 sq ft rows above are derived from
                sourced porcelain material ($3–$10/sq ft) + labor ($3–$15/sq ft).
              </p>
            </section>

            {/* Worked examples */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked examples: 120 sq ft floor &amp; 200 sq ft porcelain
              </h2>
              <p className="leading-7 text-slate-700">
                <strong>Example 1 (120 sq ft floor):</strong> Suppose a floor
                measures 10 ft × 12 ft, each tile box costs $25 and covers 10
                sq ft, waste is 10%, labor is $6/sq ft, and setting materials are
                $2/sq ft:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Net Area:</strong> 10 ft × 12 ft = 120 sq ft (132 sq ft
                  with 10% waste → <strong>14 boxes</strong>).
                </li>
                <li>
                  <strong>DIY Total:</strong> Tile (14 × $25 = $350) + Setting
                  Materials (120 × $2 = $240) = <strong>$590</strong>.
                </li>
                <li>
                  <strong>Pro Installed Total:</strong> $590 + Labor (120 × $6 =
                  $720) = <strong>$1,310</strong> ($10.92/sq ft net).
                </li>
              </ul>
              <p className="mt-4 leading-7 text-slate-700">
                <strong>Example 2 (Porcelain 200 sq ft, derived):</strong> Using
                Angi secondary porcelain material ($3–$10/sq ft) and labor
                ($3–$15/sq ft), 200 sq ft comes to{" "}
                <strong>$600–$2,000 derived</strong> for DIY tile material,{" "}
                <strong>$600–$3,000 derived</strong> for labor, and{" "}
                <strong>$1,200–$5,000 derived</strong> pro subtotal excluding
                site prep (<strong>$200–$1,000 derived</strong> at $1–$5/sq ft).
              </p>
            </section>

            {/* Planning tips */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Tips for budgeting and controlling tile costs
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  Verify box coverage and buy enough boxes from the same dye
                  lot/batch, including waste and spare tiles.
                </li>
                <li>
                  Compare straight-lay grid patterns against diagonal or
                  herringbone layouts, which generally increase cuts and labor
                  time.
                </li>
                <li>
                  Account for substrate leveling, waterproofing, trim pieces, and
                  demolition separately if not included in base rates.
                </li>
                <li>
                  Dial in exact setting-material quantities with our{" "}
                  <Link
                    href="/tile/tile-adhesive-calculator"
                    className="font-semibold text-red-700 underline hover:text-red-800"
                  >
                    tile adhesive calculator
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/tile/tile-grout-calculator"
                    className="font-semibold text-red-700 underline hover:text-red-800"
                  >
                    tile grout calculator
                  </Link>{" "}
                  before comparing installer quotes.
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
                  Tile Cost Calculator FAQs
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
                Related Tile Calculators
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Visit the{" "}
                <Link
                  href="/tile"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  tile calculator hub
                </Link>{" "}
                or explore these related tools for other tiling and construction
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
