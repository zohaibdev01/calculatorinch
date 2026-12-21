// app/paint/paint-calculator/page.tsx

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

import PaintCalculatorClient from "./paint-calculator-client";
import { PaintCalculatorVisual } from "./paint-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/paint/paint-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Paint Calculator: Gallons, Liters & Sq Ft Wall Estimator";
const DESCRIPTION =
  "Calculate wall paint in gallons or liters by room size or square footage with door and window deductions, multiple coats, and waste.";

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
    question: "How much paint do I need for a room?",
    answer:
      "Calculate the room's perimeter (2 × length + 2 × width), multiply by wall height to get gross wall area, then subtract the area of doors and windows. Multiply the net wall area by the number of coats, then divide by the paint's coverage rate — typically 350 sq ft per gallon (8.6 sq m per liter) for latex paint. Add a 10% allowance for touch-ups.",
  },
  {
    question: "How to calculate square feet for painting?",
    answer:
      "Measure the length of all walls and add them together to find the room perimeter, then multiply by the ceiling height to get gross square footage. Subtract 21 sq ft per standard door and 15 sq ft per standard window to get net paintable square footage. Multiply by the number of coats to find total coverage area.",
  },
  {
    question: "How many square feet does a gallon of paint cover?",
    answer:
      "A typical gallon of interior latex paint covers about 350 square feet per coat on a smooth, properly primed surface. Some premium paints cover up to 400 sq ft per gallon. Textured, porous, or unpainted surfaces reduce coverage. Always check the product label — coverage varies significantly by brand and sheen.",
  },
  {
    question: "Should I paint 1 coat, 2 coats, or 3 coats?",
    answer:
      "Two coats is the standard for most interior painting — it gives even coverage and good durability. One coat may be enough when repainting the same color over a sound surface. Three coats is recommended for dramatic color changes, bare drywall, or when using a very light color over a dark base.",
  },
  {
    question: "Should I deduct doors and windows from wall area?",
    answer:
      "Yes — deducting openings gives a more accurate paint quantity. This calculator deducts 21 sq ft per standard interior door and 15 sq ft per standard window. Use the additional opening area field for sliding doors, bay windows, and other non-standard openings.",
  },
  {
    question: "How much extra paint should I buy?",
    answer:
      "A 10% waste allowance is typical for touch-ups, roller absorption, and cleanup. It also covers small measurement errors. If the room has many corners, textured walls, or detailed trim, allow more. Keeping extra paint for future touch-ups is usually worthwhile — paint colors can age slightly between batches.",
  },
  {
    question: "Does paint sheen affect coverage?",
    answer:
      "Yes. Flat and matte paints tend to cover slightly better but are harder to clean. Eggshell, satin, and semi-gloss sheens are more durable but may require an extra coat on textured surfaces. Coverage figures on the label usually account for a smooth, primed surface — add extra for porous or previously unpainted walls.",
  },
  {
    question: "Does this calculator include primer or ceiling paint?",
    answer:
      "No — this calculator estimates wall paint only. Use the Primer Calculator for primer quantities, the Ceiling Paint Calculator for ceilings, and the Exterior Paint Calculator for outdoor surfaces. Trim, doors, and baseboards are usually calculated separately.",
  },
  {
    question: "Can I use metric measurements?",
    answer:
      "Yes. Select Metric to enter room length, width, and height in metres (or direct area in sq m). The calculator reports paint volume in liters and coverage in square metres per liter, with a default coverage of 8.6 sq m/L — equivalent to the standard 350 sq ft/gallon.",
  },
  {
    question: "Why does the calculator round up to whole containers?",
    answer:
      "Paint is sold in fixed-size cans (1-gallon cans in the US, 4-liter buckets in metric markets). You can't buy a fraction of a can, so the calculator rounds up to ensure you have enough. Ordering one extra can is also recommended — it saves a return trip and provides touch-up material.",
  },
];

const relatedCalculators = [
  ["Wall Paint Calculator", "/paint/wall-paint-calculator"],
  ["Room Paint Calculator", "/paint/room-paint-calculator"],
  ["Ceiling Paint Calculator", "/paint/ceiling-paint-calculator"],
  ["Exterior Paint Calculator", "/paint/exterior-paint-calculator"],
  ["Primer Calculator", "/paint/primer-calculator"],
  ["Paint Coverage Calculator", "/paint/paint-coverage-calculator"],
  ["Paint Cost Calculator", "/paint/paint-cost-calculator"],
  ["House Painting Cost Calculator", "/paint/house-painting-cost-calculator"],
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
        dateModified: "2026-12-14",
        isPartOf: { "@id": websiteId },
        about: {
          "@type": "Thing",
          name: "Interior wall paint quantity and square footage estimation for rooms",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Paint Calculator",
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
            name: "Paint",
            item: `${SITE_URL}/paint`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Paint Calculator",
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
    <PaintCalculatorClient
      initialLength={readParam(params.l)}
      initialWidth={readParam(params.w)}
      initialHeight={readParam(params.h)}
      initialArea={readParam(params.area)}
      initialDoors={readParam(params.d)}
      initialWindows={readParam(params.win)}
      initialAdditionalOpening={readParam(params.oa)}
      initialCoats={readParam(params.coats)}
      initialCoverage={readParam(params.cov)}
      initialWaste={readParam(params.waste)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function PaintCalculatorPage({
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
                <Link href="/paint" className="hover:text-red-700">
                  Paint
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="font-semibold text-slate-700">
                Paint Calculator
              </li>
            </ol>
          </nav>

          {/* Compact header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free painting estimate calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Paint Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Calculate how much paint you need by room dimensions or square
              footage. Enter wall measurements, doors, windows, and paint
              coverage rate to get gallons or liters instantly.
            </p>
          </header>

          {/* Calculator — first thing the user sees */}
          <section
            id="calculator"
            aria-label="Paint quantity calculator"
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
            <PaintCalculatorVisual />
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
              <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-red-700" />
              How much paint do I need?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply room perimeter by ceiling height to get gross wall
              area, then deduct doors (21 sq ft each) and windows (15 sq ft
              each). Multiply net wall area by the number of coats and divide by
              the paint coverage rate — about{" "}
              <strong>350 sq ft per gallon</strong> (8.6 sq m/L) for latex
              paint. Add a 10% waste allowance for touch-ups and round up to
              whole cans.
            </p>
          </section>

          <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <section id="how-to-calculate" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Calculator aria-hidden="true" className="h-5 w-5 text-red-700" />
                How to calculate how much paint you need
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                A paint estimate starts with the total paintable square footage,
                then factors in coats and coverage rate.
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Paint square footage formula</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Perimeter = 2 × (Room length + Room width)
                  <br />
                  Gross wall area = Perimeter × Wall height
                  <br />
                  Net wall area = Gross wall area − Door area − Window area
                  <br />
                  Total paint area = Net wall area × Number of coats
                  <br />
                  Paint needed = Total paint area ÷ Coverage rate × (1 + Waste %)
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                Deduct doors and windows when you know their dimensions. The
                standard deductions this calculator uses are 21 sq ft per
                interior door and 15 sq ft per window — enter any non-standard
                openings in the additional opening area field. If you are
                painting a single accent wall, use our{" "}
                <Link
                  href="/paint/wall-paint-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  wall paint calculator
                </Link>
                ; for multiple rooms plus ceilings, switch to the{" "}
                <Link
                  href="/paint/room-paint-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  room paint calculator
                </Link>
                . Bare drywall or dramatic color changes also need a base coat
                from the{" "}
                <Link
                  href="/paint/primer-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  primer calculator
                </Link>
                , and you can price a full interior or exterior project with our{" "}
                <Link
                  href="/paint/house-painting-cost-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  house painting cost calculator
                </Link>
                .
              </p>
            </section>

            <section id="room-reference-table" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Quick paint chart by room size (2 coats, 8 ft ceilings)
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Room Size
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Net Wall Area
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Paint Needed (2 Coats + 10%)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        1-Gallon Cans
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Small bedroom / office (10 × 10 ft)
                      </th>
                      <td className="p-3 font-mono text-slate-700">284 sq ft</td>
                      <td className="p-3 font-mono text-slate-700">1.79 gal</td>
                      <td className="p-3 font-mono text-slate-700">2 cans</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Standard bedroom (12 × 10 ft)
                      </th>
                      <td className="p-3 font-mono text-slate-700">316 sq ft</td>
                      <td className="p-3 font-mono text-slate-700">1.99 gal</td>
                      <td className="p-3 font-mono text-slate-700">2 cans</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Primary bedroom (14 × 12 ft)
                      </th>
                      <td className="p-3 font-mono text-slate-700">380 sq ft</td>
                      <td className="p-3 font-mono text-slate-700">2.39 gal</td>
                      <td className="p-3 font-mono text-slate-700">3 cans</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Living room (15 × 20 ft)
                      </th>
                      <td className="p-3 font-mono text-slate-700">509 sq ft</td>
                      <td className="p-3 font-mono text-slate-700">3.20 gal</td>
                      <td className="p-3 font-mono text-slate-700">4 cans</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Assumes 1 door (21 sq ft), 1–2 windows (15 sq ft each), and 350
                sq ft/gallon coverage. Estimating budget too? Try the{" "}
                <Link
                  href="/paint/paint-cost-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Paint Cost Calculator
                </Link>
                .
              </p>
            </section>

            <section id="coverage-rates" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Typical paint coverage rates
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Paint type / sheen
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
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Flat / matte (interior)
                      </th>
                      <td className="p-3 font-mono text-slate-700">350–400</td>
                      <td className="p-3 font-mono text-slate-700">8.6–9.8</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Eggshell / satin (interior)
                      </th>
                      <td className="p-3 font-mono text-slate-700">350–375</td>
                      <td className="p-3 font-mono text-slate-700">8.6–9.2</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Semi-gloss (interior trim)
                      </th>
                      <td className="p-3 font-mono text-slate-700">300–350</td>
                      <td className="p-3 font-mono text-slate-700">7.4–8.6</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Exterior acrylic
                      </th>
                      <td className="p-3 font-mono text-slate-700">300–350</td>
                      <td className="p-3 font-mono text-slate-700">7.4–8.6</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Values are approximate. Textured, porous, or unpainted surfaces
                reduce coverage significantly. Always check the product
                label — the manufacturer&apos;s stated rate takes precedence.
              </p>
            </section>

            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: painting a 12 × 10 ft room
              </h2>
              <p className="leading-7 text-slate-700">
                A 12 ft × 10 ft room with 8 ft ceilings has a 44 ft perimeter
                and 352 sq ft of gross wall area. Deducting one door (21 sq ft)
                and one window (15 sq ft) gives 316 sq ft of net paintable
                area. Two coats require 632 sq ft of paint. At 350 sq ft/gallon
                coverage, that&apos;s 1.81 gallons. With 10% waste, order 2
                gallons — typically 2 × 1-gallon cans.
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                This is an illustrative example. Confirm rates and quantities
                with your paint supplier — coverage varies by product.
              </p>
            </section>

            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                What affects how much paint you need?
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>Room size — perimeter × ceiling height gives gross wall area.</li>
                <li>Openings — doors, windows, and other features reduce paintable area.</li>
                <li>Number of coats — two coats is standard; more for dramatic color changes.</li>
                <li>Surface texture — rough or porous walls absorb more paint.</li>
                <li>Paint sheen — glossier paints sometimes cover slightly less.</li>
                <li>Coverage rate from the product label — usually 350 sq ft per gallon.</li>
                <li>Waste allowance — 10% covers touch-ups, roller loss, and cleanup.</li>
              </ul>
            </section>

            <section id="faq" className="mb-10 scroll-mt-6">
              <div className="mb-4 flex items-center gap-2">
                <HelpCircle aria-hidden="true" className="h-5 w-5 text-red-700" />
                <h2 className="text-xl font-bold text-slate-950">
                  Paint Calculator FAQs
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
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  all paint calculators
                </Link>{" "}
                for other painting and coating estimates.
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