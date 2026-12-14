// app/paint/house-painting-cost-calculator/page.tsx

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

import HousePaintingCostCalculatorClient from "./house-painting-cost-calculator-client";
import { PaintCostCalculatorVisual } from "../paint-cost-calculator/paint-cost-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/paint/house-painting-cost-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE =
  "House Painting Cost Calculator: Interior & Exterior (2026)";
const DESCRIPTION =
  "Estimate 2026 interior and exterior house painting costs for 700 to 2,700+ sq ft homes. Price paint gallons, primer, supplies, and pro labor.";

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
    question: "How much does it cost to paint the interior of a house in 2026?",
    answer:
      "In 2026, professional interior house painting averages $2.00 to $6.00 per square foot of wall area (roughly $1.50 to $3.50 per sq ft of floor space). A 1,500–2,000 sq ft home typically costs $3,500–$8,500 with a pro crew, or $900–$2,200 in DIY paint and supplies.",
  },
  {
    question: "How much does it cost to paint a 700, 1,700, 2,000, or 2,700 sq ft house?",
    answer:
      "For a typical interior repaint (walls, 2 coats): a 700 sq ft apartment/house runs $1,200–$2,800 pro ($350–$750 DIY); a 1,700 sq ft home runs $3,000–$6,800 pro ($800–$1,600 DIY); a 2,000 sq ft home runs $3,800–$8,500 pro ($1,000–$2,000 DIY); and a 2,700 sq ft home runs $5,000–$11,500 pro ($1,400–$2,800 DIY).",
  },
  {
    question: "How much should I charge to paint a house?",
    answer:
      "Contractors typically charge $2.00–$6.00 per sq ft of paintable wall area for interior jobs ($40–$85 per hour per painter), or $1.50–$5.50 per sq ft for exterior siding. Add extra line items for ceiling height over 9 ft, heavy drywall patching, trim/doors, and cabinet painting.",
  },
  {
    question: "How much is exterior house painting cost?",
    answer:
      "Exterior house painting averages $2,500–$6,000 for a single-story home (1,000–1,800 sq ft) and $5,000–$12,000 for a two-story home (2,000–3,000+ sq ft), depending on siding texture, pressure washing, scraping, and scaffolding.",
  },
  {
    question: "How many gallons of paint do I need for a 2,000 sq ft house?",
    answer:
      "A 2,000 sq ft home typically has around 2,200–2,800 sq ft of paintable interior wall area (after subtracting windows and doors), requiring roughly 13 to 18 gallons of interior paint for two coats. Exterior siding on a 2,000 sq ft home typically takes 10 to 15 gallons for two coats.",
  },
  {
    question: "What is the labor cost to paint interior walls per square foot?",
    answer:
      "Painter labor alone generally runs $1.50 to $4.50 per square foot of wall area (often 70%–80% of a professional quote), while paint, primer, and supplies make up the remaining 20%–30%.",
  },
  {
    question: "What adds the most to a whole-house painting quote?",
    answer:
      "High or vaulted ceilings (10+ ft), painting baseboards, crown molding, interior doors, heavy drywall/stucco repairs, and dark-to-light color changes requiring tinted primer typically add 20%–40% to a base wall-only quote.",
  },
  {
    question: "How do I estimate interior house painting costs accurately?",
    answer:
      "Multiply average room perimeter by wall height and number of rooms, subtract 21 sq ft per door and 15 sq ft per window, multiply by coats (usually 2), divide by 350 sq ft/gallon, add 10% waste, and add primer, supplies, and labor per sq ft.",
  },
];

const relatedCalculators = [
  ["Paint Cost Calculator", "/paint/paint-cost-calculator"],
  ["Paint Calculator", "/paint/paint-calculator"],
  ["Wall Paint Calculator", "/paint/wall-paint-calculator"],
  ["Room Paint Calculator", "/paint/room-paint-calculator"],
  ["Ceiling Paint Calculator", "/paint/ceiling-paint-calculator"],
  ["Exterior Paint Calculator", "/paint/exterior-paint-calculator"],
  ["Primer Calculator", "/paint/primer-calculator"],
  ["Paint Coverage Calculator", "/paint/paint-coverage-calculator"],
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
          name: "Whole-house interior and exterior painting cost estimation including paint gallons, primer, supplies, and labor",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "House Painting Cost Calculator",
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
            name: "House Painting Cost Calculator",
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
    <HousePaintingCostCalculatorClient
      initialLength={readParam(params.l)}
      initialWidth={readParam(params.w)}
      initialHeight={readParam(params.h)}
      initialRoomCount={readParam(params.n)}
      initialDoorsPerRoom={readParam(params.d)}
      initialWindowsPerRoom={readParam(params.win)}
      initialCoats={readParam(params.coats)}
      initialCoverage={readParam(params.cov)}
      initialPaintPrice={readParam(params.pprice)}
      initialIncludePrimer={readParam(params.pinc)}
      initialPrimerPrice={readParam(params.pprprice)}
      initialSupplies={readParam(params.sup)}
      initialLaborMode={readParam(params.lmode)}
      initialLabor={readParam(params.lab)}
      initialWaste={readParam(params.waste)}
      initialUnit={readParam(params.u)}
      visual={<PaintCostCalculatorVisual />}
    />
  );
}

export default function HousePaintingCostCalculatorPage({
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
                House Painting Cost Calculator
              </li>
            </ol>
          </nav>

          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free interior &amp; exterior house paint estimator (2026)
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              House Painting Cost Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate whole-house interior and exterior painting costs for
              700 to 2,700+ sq ft homes—including paint gallons, primer,
              supplies, and pro labor. Only pricing a single room? Use our{" "}
              <Link
                href="/paint/paint-cost-calculator"
                className="font-semibold text-red-700 underline hover:text-red-800"
              >
                Paint Cost Calculator
              </Link>
              .
            </p>
          </header>

          <section
            id="calculator"
            aria-label="House painting cost calculator"
            className="mb-10 scroll-mt-6"
          >
            <Suspense
              fallback={
                <div
                  className="grid gap-5 lg:grid-cols-12"
                  aria-label="Loading calculator"
                >
                  <div className="h-[720px] animate-pulse rounded-2xl bg-white lg:col-span-5" />
                  <div className="h-[720px] animate-pulse rounded-2xl bg-slate-100 lg:col-span-7" />
                </div>
              }
            >
              <CalculatorSection searchParams={searchParams} />
            </Suspense>
          </section>

          <section
            aria-labelledby="quick-answer-heading"
            className="mb-8 rounded-xl border border-red-200 bg-red-50/70 p-4 sm:p-5"
          >
            <h2
              id="quick-answer-heading"
              className="mb-2 flex items-center gap-2 font-bold text-slate-950"
            >
              <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-red-700" />
              How much does it cost to paint a house?
            </h2>
            <p className="leading-7 text-slate-800">
              In 2026, interior house painting costs{" "}
              <strong>$2.00–$6.00 per sq ft</strong> of wall area with a
              professional painter (or <strong>$0.50–$1.20 per sq ft</strong>{" "}
              for DIY materials). A typical <strong>1,700–2,000 sq ft home</strong>{" "}
              runs <strong>$3,500–$8,500</strong> for full interior walls, or{" "}
              <strong>$2,500–$12,000</strong> for exterior siding depending on
              stories and prep work.
            </p>
          </section>

          <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <section id="house-size-costs" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Calculator aria-hidden="true" className="h-5 w-5 text-red-700" />
                2026 House Painting Cost by Home Size (Interior &amp; Exterior)
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Whole-house estimates scale with floor square footage, ceiling
                height, number of coats, and trim complexity. Use the table
                below to benchmark contractor quotes or DIY budgets:
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Home Floor Size
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Est. Paint Needed (2 Coats)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        DIY Materials (Paint + Supplies)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Pro Interior Cost
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Pro Exterior Cost
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        700 sq ft (1-Bed / Condo)
                      </th>
                      <td className="p-3 font-mono text-slate-700">5–7 gal</td>
                      <td className="p-3 font-mono text-slate-700">$350–$750</td>
                      <td className="p-3 font-mono text-slate-700">$1,200–$2,800</td>
                      <td className="p-3 font-mono text-slate-700">$1,500–$3,200</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        1,200 sq ft (2–3 Bed)
                      </th>
                      <td className="p-3 font-mono text-slate-700">8–11 gal</td>
                      <td className="p-3 font-mono text-slate-700">$550–$1,150</td>
                      <td className="p-3 font-mono text-slate-700">$2,200–$4,800</td>
                      <td className="p-3 font-mono text-slate-700">$2,400–$5,200</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        1,700 sq ft (3-Bed Home)
                      </th>
                      <td className="p-3 font-mono text-slate-700">11–15 gal</td>
                      <td className="p-3 font-mono text-slate-700">$800–$1,600</td>
                      <td className="p-3 font-mono text-slate-700">$3,000–$6,800</td>
                      <td className="p-3 font-mono text-slate-700">$3,200–$6,800</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        2,000 sq ft (3–4 Bed)
                      </th>
                      <td className="p-3 font-mono text-slate-700">13–18 gal</td>
                      <td className="p-3 font-mono text-slate-700">$1,000–$2,000</td>
                      <td className="p-3 font-mono text-slate-700">$3,800–$8,500</td>
                      <td className="p-3 font-mono text-slate-700">$4,000–$8,500</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        2,700 sq ft (4–5 Bed)
                      </th>
                      <td className="p-3 font-mono text-slate-700">18–24 gal</td>
                      <td className="p-3 font-mono text-slate-700">$1,400–$2,800</td>
                      <td className="p-3 font-mono text-slate-700">$5,000–$11,500</td>
                      <td className="p-3 font-mono text-slate-700">$5,500–$12,000</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Estimates assume 8–9 ft ceilings and mid-grade paint ($35–$55/gal).
                Painting ceilings, baseboards, doors, or cabinets adds 20%–40%.
                Use our{" "}
                <Link
                  href="/paint/ceiling-paint-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Ceiling Paint Calculator
                </Link>{" "}
                or{" "}
                <Link
                  href="/paint/exterior-paint-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Exterior Paint Calculator
                </Link>{" "}
                for dedicated surfaces.
              </p>
            </section>

            <section id="how-to-estimate" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                How to estimate interior house painting costs
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Whether you are budgeting a DIY weekend project or quoting a
                client job, use this standard estimating formula:
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">
                  House painting estimate formula
                </p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Net wall area = (Room perimeter × Height × Rooms) − Doors − Windows
                  <br />
                  Gallons needed = ⌈(Net wall area × Coats ÷ 350) × (1 + Waste %)⌉
                  <br />
                  Material cost = (Paint gal × Price) + Primer + Supplies
                  <br />
                  Total cost = Material cost + (Net wall area × Labor rate per sq ft)
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                Need exact primer quantities for new drywall or dark-to-light
                color changes? Check our{" "}
                <Link
                  href="/paint/primer-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Primer Calculator
                </Link>{" "}
                and{" "}
                <Link
                  href="/paint/paint-coverage-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Paint Coverage Calculator
                </Link>
                .
              </p>
            </section>

            <section id="faq" className="mb-10 scroll-mt-6">
              <div className="mb-4 flex items-center gap-2">
                <HelpCircle aria-hidden="true" className="h-5 w-5 text-red-700" />
                <h2 className="text-xl font-bold text-slate-950">
                  House Painting Cost Calculator FAQs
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
                Explore these dedicated painting estimators across our{" "}
                <Link
                  href="/paint"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Paint Calculators Hub
                </Link>
                .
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