// app/paint/ceiling-paint-calculator/page.tsx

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

import CeilingPaintCalculatorClient from "./ceiling-paint-calculator-client";
import { CeilingPaintCalculatorVisual } from "./ceiling-paint-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/paint/ceiling-paint-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE =
  "Ceiling Paint Calculator: Gallons, Liters & Cost Estimator";
const DESCRIPTION =
  "Estimate ceiling paint in gallons or liters and ceiling painting cost for flat, textured, or vaulted ceilings with fixture deductions and waste %.";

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

const roomEstimates = [
  {
    room: "Small Bedroom / Office (10 × 10 ft)",
    area: "100 sq ft",
    oneCoat: "0.31 gal (1.2 L)",
    twoCoats: "0.63 gal (2.4 L)",
    order: "1 gallon (1 can)",
    costEst: "$35–$60 DIY / $150–$300 Pro",
  },
  {
    room: "Standard Bedroom (12 × 12 ft)",
    area: "144 sq ft",
    oneCoat: "0.45 gal (1.7 L)",
    twoCoats: "0.91 gal (3.4 L)",
    order: "1 gallon (1 can)",
    costEst: "$35–$60 DIY / $200–$400 Pro",
  },
  {
    room: "Living Room (15 × 20 ft)",
    area: "300 sq ft",
    oneCoat: "0.94 gal (3.6 L)",
    twoCoats: "1.89 gal (7.1 L)",
    order: "2 gallons (2 cans)",
    costEst: "$70–$120 DIY / $350–$800 Pro",
  },
  {
    room: "Open Floor Plan / Basement (1,000 sq ft)",
    area: "1,000 sq ft",
    oneCoat: "3.14 gal (11.9 L)",
    twoCoats: "6.29 gal (23.8 L)",
    order: "7 gallons (7 cans)",
    costEst: "$210–$350 DIY / $1,100–$2,500 Pro",
  },
];

const faqs = [
  {
    question: "How much paint do I need for a ceiling?",
    answer:
      "Multiply ceiling length by ceiling width to get the area, deduct fixtures and skylights, then multiply by the number of coats and divide by the coverage rate — typically 350 sq ft per gallon (8.6 sq m/L) for flat ceiling paint. Add a 10% waste allowance and round up to whole cans.",
  },
  {
    question: "How much does it cost to paint a ceiling?",
    answer:
      "Flat ceiling paint costs $25 to $45 per gallon, so DIY ceiling painting runs $35 to $120 per room including rollers and drop cloths. Hiring a professional painter typically costs $1.00 to $2.50 per sq ft for smooth flat ceilings, or $1.50 to $3.50+ per sq ft for popcorn, textured, or vaulted ceilings.",
  },
  {
    question: "How to calculate ceiling area for painting?",
    answer:
      "For a flat rectangular ceiling, multiply Length × Width (for example, 15 ft × 20 ft = 300 sq ft). For an L-shaped ceiling, split it into two rectangles, calculate each area separately, and add them together before subtracting skylights or large recessed light fixtures.",
  },
  {
    question: "How to calculate ceiling paint per square foot?",
    answer:
      "Divide 1 gallon by the paint's spread rate. At the standard 350 sq ft per gallon, one coat requires 0.00286 gallons per square foot, and two coats require 0.00571 gallons per square foot (about 0.0063 gallons/sq ft including 10% waste).",
  },
  {
    question:
      "How to calculate paint gallons needed for a vaulted or cathedral ceiling?",
    answer:
      "Select a vaulted or cathedral pitch preset in the calculator, or measure the sloped ceiling length from the wall top plate to the ridge peak and multiply by room width. Roof pitch factors are roughly 1.12× for a 6/12 pitch and 1.41× for a 12/12 pitch.",
  },
  {
    question: "How much paint for a 15×20 room ceiling?",
    answer:
      "A 15 × 20 ft ceiling equals 300 sq ft. Two coats cover 600 sq ft of paintable surface. At 350 sq ft per gallon plus 10% waste, you need 1.89 gallons — round up and buy two 1-gallon cans.",
  },
  {
    question: "How to calculate how much paint for walls and ceiling?",
    answer:
      "Calculate the ceiling and walls separately because ceiling paint is formulated to be flat and splatter-resistant while wall paint is washable. Use this Ceiling Paint Calculator for the overhead area, then use our Wall Paint Calculator or Room Paint Calculator for the vertical walls.",
  },
  {
    question: "Should I use ceiling paint or wall paint on ceilings?",
    answer:
      "Ceiling paint is specifically formulated for ceilings — usually flat white, splatter-resistant, and formulated to hide surface imperfections. Wall paint can be used but may show roller marks and reflections more clearly.",
  },
  {
    question: "How many coats of ceiling paint do I need?",
    answer:
      "Two coats is standard for most ceilings. One coat may suffice if repainting the same color over a sound surface. Three coats is recommended for dramatic color changes, bare drywall, or covering sealed water stains.",
  },
  {
    question: "Can I use metric measurements?",
    answer:
      "Yes. Select Metric to enter ceiling length and width in metres. The calculator reports paint volume in liters and coverage in square metres per liter, with a default coverage of 8.6 sq m/L — equivalent to 350 sq ft/gallon.",
  },
  {
    question: "Why does the calculator round up to whole containers?",
    answer:
      "Paint is sold in fixed-size cans (1-gallon cans in the US, 4-liter buckets in metric markets). Rounding up ensures you do not run short mid-coat.",
  },
];

const relatedCalculators = [
  ["Paint Calculator", "/paint/paint-calculator"],
  ["Wall Paint Calculator", "/paint/wall-paint-calculator"],
  ["Room Paint Calculator", "/paint/room-paint-calculator"],
  ["Exterior Paint Calculator", "/paint/exterior-paint-calculator"],
  ["Primer Calculator", "/paint/primer-calculator"],
  ["Paint Coverage Calculator", "/paint/paint-coverage-calculator"],
  ["Paint Cost Calculator", "/paint/paint-cost-calculator"],
];

function jsonLd() {
  const websiteId = `${SITE_URL}/#website`;
  const pageId = `${PAGE_URL}#webpage`;
  const breadcrumbId = `${PAGE_URL}#breadcrumb`;
  const appId = `${PAGE_URL}#software`;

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
          name: "Ceiling paint quantity and cost estimation in gallons and liters",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Ceiling Paint Calculator",
        applicationCategory: "UtilityApplication",
        applicationSubCategory: "Construction Calculator",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript",
        isAccessibleForFree: true,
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
            name: "Paint",
            item: `${SITE_URL}/paint`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Ceiling Paint Calculator",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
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
    <CeilingPaintCalculatorClient
      initialLength={readParam(params.l)}
      initialWidth={readParam(params.w)}
      initialCeilingCount={readParam(params.n)}
      initialFixtureArea={readParam(params.fix)}
      initialSkylightArea={readParam(params.sky)}
      initialCoats={readParam(params.coats)}
      initialCoverage={readParam(params.cov)}
      initialWaste={readParam(params.waste)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function CeilingPaintCalculatorPage({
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
                <Link href="/paint" className="hover:text-red-700">
                  Paint
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="font-semibold text-slate-700">
                Ceiling Paint Calculator
              </li>
            </ol>
          </nav>

          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free ceiling paint estimator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Ceiling Paint Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Calculate how much paint and budget you need for a single ceiling
              or multiple identical ceilings. Deduct light fixtures and
              skylights to get exact gallons, liters, and 2026 cost estimates.
            </p>
          </header>

          <section
            id="calculator"
            aria-label="Ceiling paint quantity calculator"
            className="mb-10 scroll-mt-6"
          >
            <Suspense
              fallback={
                <div
                  className="grid gap-5 lg:grid-cols-12"
                  aria-label="Loading calculator"
                >
                  <div className="h-[560px] animate-pulse rounded-2xl bg-white lg:col-span-5" />
                  <div className="h-[560px] animate-pulse rounded-2xl bg-slate-100 lg:col-span-7" />
                </div>
              }
            >
              <CalculatorSection searchParams={searchParams} />
            </Suspense>
          </section>

          <div className="mb-8">
            <CeilingPaintCalculatorVisual />
          </div>

          <section
            aria-labelledby="quick-answer-heading"
            className="mb-8 rounded-xl border border-red-200 bg-red-50/70 p-4 sm:p-5"
          >
            <h2
              id="quick-answer-heading"
              className="mb-2 flex items-center gap-2 font-bold text-slate-950"
            >
              <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-red-700" />
              How much paint &amp; budget does a ceiling need?
            </h2>
            <p className="leading-7 text-slate-800">
              Most ceilings need <strong>1 gallon of paint per 350 sq ft</strong>{" "}
              (8.6 sq m per liter) per coat. A standard 12 × 12 ft ceiling needs{" "}
              <strong>1 gallon</strong> for two coats (~$35–$60 DIY or $200–$400
              installed), while a 15 × 20 ft living room ceiling needs{" "}
              <strong>2 gallons</strong> (~$70–$120 DIY or $350–$800 installed).
            </p>
          </section>

          <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <section id="quick-chart" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <DollarSign aria-hidden="true" className="h-5 w-5 text-red-700" />
                Ceiling paint &amp; cost chart by room size (2026)
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Room / Ceiling Size
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Area
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        1 Coat
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        2 Coats
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Order
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Est. Cost (DIY / Pro)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {roomEstimates.map((row) => (
                      <tr key={row.room}>
                        <th
                          scope="row"
                          className="p-3 text-left font-medium text-slate-800"
                        >
                          {row.room}
                        </th>
                        <td className="p-3 font-mono text-slate-700">
                          {row.area}
                        </td>
                        <td className="p-3 font-mono text-slate-700">
                          {row.oneCoat}
                        </td>
                        <td className="p-3 font-mono text-slate-700">
                          {row.twoCoats}
                        </td>
                        <td className="p-3 font-semibold text-red-700">
                          {row.order}
                        </td>
                        <td className="p-3 font-semibold text-slate-900">
                          {row.costEst}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Calculated at standard flat ceiling paint coverage of 350 sq
                ft/gal (8.6 sq m/L) plus 10% waste allowance. Pro estimates
                assume $1.00–$2.50/sq ft for flat drywall ceilings.
              </p>
            </section>

            <section id="how-to-calculate" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Calculator aria-hidden="true" className="h-5 w-5 text-red-700" />
                How to calculate ceiling paint
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Note that standard ceiling height (8 ft, 9 ft, or 10 ft) does not
                change ceiling paint volume because you are only painting the
                overhead horizontal surface—height only matters when calculating{" "}
                <Link
                  href="/paint/wall-paint-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  wall paint
                </Link>{" "}
                or combined walls and ceilings in our{" "}
                <Link
                  href="/paint/room-paint-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  room paint calculator
                </Link>
                .
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Ceiling paint formula</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Ceiling area = Length × Width × Slope Factor
                  <br />
                  Gross ceiling area = Ceiling area × Number of ceilings
                  <br />
                  Net ceiling area = Gross − Fixtures − Skylights
                  <br />
                  Paint area = Net ceiling area × Number of coats
                  <br />
                  Paint needed = (Paint area ÷ Coverage) × (1 + Waste %)
                </p>
              </div>
            </section>

            <section id="coverage-rates" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Ceiling paint coverage rates by texture
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Ceiling Surface / Product
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Coverage (sq ft/gal)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Coverage (sq m/L)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Smooth drywall — Flat ceiling white
                      </th>
                      <td className="p-3 font-mono text-slate-700">350–400</td>
                      <td className="p-3 font-mono text-slate-700">8.6–9.8</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Orange peel / Knockdown texture
                      </th>
                      <td className="p-3 font-mono text-slate-700">300–350</td>
                      <td className="p-3 font-mono text-slate-700">7.4–8.6</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Popcorn / Acoustic ceiling texture
                      </th>
                      <td className="p-3 font-mono text-slate-700">250–300</td>
                      <td className="p-3 font-mono text-slate-700">6.1–7.4</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Moisture-resistant bathroom ceiling
                      </th>
                      <td className="p-3 font-mono text-slate-700">325–375</td>
                      <td className="p-3 font-mono text-slate-700">8.0–9.2</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Popcorn and bare drywall ceilings absorb up to 30% more paint.
                Apply a{" "}
                <Link
                  href="/paint/primer-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  drywall primer
                </Link>{" "}
                first on bare plaster or water-stained ceilings.
              </p>
            </section>

            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: two identical bedroom ceilings
              </h2>
              <p className="leading-7 text-slate-700">
                Two 12 × 10 ft bedroom ceilings have 240 sq ft gross area.
                Deducting a combined 4 sq ft of light fixtures gives 236 sq ft
                net. Two coats require 472 sq ft. At 350 sq ft/gallon, that&apos;s
                1.35 gallons. With 10% waste, order 2 gallons — two 1-gallon
                cans. Need to budget the job? Estimate material spend with our{" "}
                <Link
                  href="/paint/paint-cost-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Paint Cost Calculator
                </Link>
                .
              </p>
            </section>

            <section id="faq" className="mb-10 scroll-mt-6">
              <div className="mb-4 flex items-center gap-2">
                <HelpCircle aria-hidden="true" className="h-5 w-5 text-red-700" />
                <h2 className="text-xl font-bold text-slate-950">
                  Ceiling Paint Calculator FAQs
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

            <section id="related-calculators" className="scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <BookOpen aria-hidden="true" className="h-5 w-5 text-red-700" />
                Related Paint Calculators
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Explore these related tools or browse{" "}
                <Link
                  href="/paint"
                  className="font-semibold text-red-700 underline underline-offset-2 hover:text-red-800"
                >
                  all paint calculators
                </Link>{" "}
                for complete room and exterior painting estimates.
              </p>
              <ul className="grid gap-2.5 text-sm sm:grid-cols-2 lg:grid-cols-3">
                {relatedCalculators.map(([name, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="group flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-3 font-semibold text-slate-700 transition hover:border-red-300 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                    >
                      <span>{name}</span>
                      <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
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