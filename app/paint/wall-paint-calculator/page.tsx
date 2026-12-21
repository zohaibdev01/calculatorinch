// app/paint/wall-paint-calculator/page.tsx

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

import WallPaintCalculatorClient from "./wall-paint-calculator-client";
import { WallPaintCalculatorVisual } from "./wall-paint-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/paint/wall-paint-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE =
  "Wall Paint Calculator: Single, Accent & Multiple Walls (Gallons & 2026 Cost)";
const DESCRIPTION =
  "Estimate wall paint in gallons or liters and 2026 paint cost for a single accent wall or multiple identical walls with door, window, coat, and coverage inputs.";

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
    question: "How much paint do I need for one wall?",
    answer:
      "Multiply wall length by wall height to get the wall area, deduct doors and windows, then multiply by the number of coats and divide by the paint coverage rate — typically 350 sq ft per gallon (8.6 sq m/L). For a 12 ft × 8 ft wall with one window (15 sq ft), net area is 81 sq ft; two coats need 162 sq ft; at 350 sq ft/gallon that is about 0.46 gallons — round up to 1 gallon.",
  },
  {
    question: "How much paint does an accent wall need?",
    answer:
      "An accent wall is usually one full wall painted a contrasting color. Use the single wall dimensions (length × height) and select 2 coats. A typical 10 × 8 ft to 15 × 8 ft accent wall needs about 1 gallon with 10% waste. Buy the same brand and finish as the adjacent walls so future touch-ups match.",
  },
  {
    question: "How much does it cost to paint a wall or accent wall in 2026?",
    answer:
      "For DIY, a single 10×8 to 15×8 ft accent wall needs 1 gallon of quality interior paint ($35–$85) plus ~$20–$40 for a roller, tray, and painter's tape, totaling roughly $55–$125. Hiring a professional painter for a single accent wall typically costs $150–$450 depending on wall height, prep work, and extra coats for dark or bold colors.",
  },
  {
    question: "How much paint is needed per square foot of wall?",
    answer:
      "At a standard coverage rate of 350 sq ft per gallon, 1 coat takes about 0.0029 gallons per sq ft (~115 sq ft per quart), and 2 coats take about 0.0057 gallons per sq ft (plus 10% waste = ~0.0063 gallons per sq ft, or roughly 159 sq ft of net wall per gallon for 2 coats).",
  },
  {
    question: "How do I calculate paint for multiple identical walls?",
    answer:
      "Calculate the area of one wall, then multiply by the number of identical walls. For example, four interior walls of a 12 × 8 ft room have the same wall area — enter 4 in the wall-count field. Deductions for doors and windows should be entered as the total across all walls.",
  },
  {
    question: "Should I deduct doors and windows from wall area?",
    answer:
      "Yes — deducting openings gives more accurate paint quantities, especially when there are several large windows or doors. This calculator deducts 21 sq ft per interior door and 15 sq ft per window. For non-standard openings, use the additional opening area field.",
  },
  {
    question: "How much extra paint should I buy?",
    answer:
      "A 10% waste allowance is typical for touch-ups, roller absorption, and cleanup. Buy one extra canister for the same wall for future touch-ups — paint colors age slightly, and having matching paint on hand saves you from re-mixing a batch.",
  },
  {
    question: "Does paint sheen affect coverage?",
    answer:
      "Yes. Flat and matte paints cover slightly better on smooth surfaces. Eggshell, satin, and semi-gloss are more durable but may need an extra coat on textured walls. Check the product label for the coverage rate — that rate is your most reliable guide.",
  },
  {
    question: "How is this different from the Room Paint Calculator?",
    answer:
      "The Room Paint Calculator computes all four walls at once from room length, width, and height — ideal when you paint a whole room. This Wall Paint Calculator handles a single wall or a set of identical walls — ideal for accent walls, garage sides, and exterior facing walls where each wall profile may differ.",
  },
  {
    question: "Does this calculator include primer or ceiling paint?",
    answer:
      "No — this calculator estimates wall paint only. Use the Primer Calculator for primer quantities and the Ceiling Paint Calculator for ceilings. Trim, doors, and baseboards are usually calculated separately.",
  },
  {
    question: "Can I use metric measurements?",
    answer:
      "Yes. Select Metric to enter wall length and height in metres. The calculator reports paint volume in liters and coverage in square metres per liter, with a default coverage of 8.6 sq m/L — equivalent to the standard 350 sq ft/gallon.",
  },
  {
    question: "Why does the calculator round up to whole containers?",
    answer:
      "Paint is sold in fixed-size cans (1-gallon cans in the US, 4-liter buckets in metric markets). You can't buy a fraction of a can, so the calculator rounds up to ensure you have enough for the job. Ordering one extra container is also recommended.",
  },
];

const relatedCalculators = [
  ["Paint Calculator", "/paint/paint-calculator"],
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
          name: "Wall paint quantity and 2026 cost estimation for single walls and identical wall sets",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Wall Paint Calculator",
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
            name: "Wall Paint Calculator",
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
    <WallPaintCalculatorClient
      initialLength={readParam(params.l)}
      initialHeight={readParam(params.h)}
      initialWallCount={readParam(params.n)}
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

export default function WallPaintCalculatorPage({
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
                Wall Paint Calculator
              </li>
            </ol>
          </nav>

          {/* Compact header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free wall painting calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Wall Paint Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Calculate how much paint you need for a single wall or several
              identical walls. Enter wall length, height, doors, windows, coats,
              and coverage rate to get gallons or liters instantly.
            </p>
          </header>

          {/* Calculator — first thing the user sees */}
          <section
            id="calculator"
            aria-label="Wall paint quantity calculator"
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
            <WallPaintCalculatorVisual />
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
              How much paint do I need for a wall?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply the wall length by its height to get the area, deduct
              doors (21 sq ft each) and windows (15 sq ft each), then multiply
              by the number of coats. Divide by the coverage rate — about{" "}
              <strong>350 sq ft per gallon</strong> (8.6 sq m/L) — and add a
              10% waste allowance. A standard 10×8 to 15×8 ft accent wall takes{" "}
              <strong>1 gallon</strong> (~$35–$85 for paint in 2026). For
              several identical walls, multiply the wall area by the wall count
              before deducting openings.
            </p>
          </section>

          <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <section id="how-to-calculate" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Calculator aria-hidden="true" className="h-5 w-5 text-red-700" />
                How to calculate wall paint
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                A wall paint estimate starts with the paintable wall area, then
                factors in coats and coverage rate.
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Wall paint formula</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Wall area = Wall length × Wall height
                  <br />
                  Gross wall area = Wall area × Number of walls
                  <br />
                  Net wall area = Gross wall area − Door area − Window area
                  <br />
                  Total paint area = Net wall area × Number of coats
                  <br />
                  Paint needed = Total paint area ÷ Coverage × (1 + Waste %)
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                Use the wall count field to enter multiple identical walls —
                four interior walls of a room, a row of identical exterior
                walls, or several matching accent walls. Enter doors and
                windows as totals across all painted walls. For whole-room
                estimates by direct square footage, use our{" "}
                <Link
                  href="/paint/paint-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  paint calculator
                </Link>
                . If you are painting over bare drywall or a dark color,
                estimate base coat gallons with the{" "}
                <Link
                  href="/paint/primer-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  primer calculator
                </Link>
                , or check per-gallon material pricing with the{" "}
                <Link
                  href="/paint/paint-cost-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  paint cost calculator
                </Link>
                .
              </p>
            </section>

            <section id="wall-size-table" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Quick paint &amp; 2026 cost guide by wall size (2 coats, 350 sq ft/gal, +10% waste)
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Wall Size (Length × Height)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Gross Area
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Paint Needed
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        1-Gallon Cans
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Est. Paint Cost (2026)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        10 × 8 ft (1 wall)
                      </th>
                      <td className="p-3 font-mono text-slate-700">80 sq ft</td>
                      <td className="p-3 font-mono text-slate-700">0.50 gal</td>
                      <td className="p-3 font-mono text-slate-700">1 can</td>
                      <td className="p-3 font-mono text-slate-700">$35–$85</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        12 × 8 ft (1 wall)
                      </th>
                      <td className="p-3 font-mono text-slate-700">96 sq ft</td>
                      <td className="p-3 font-mono text-slate-700">0.60 gal</td>
                      <td className="p-3 font-mono text-slate-700">1 can</td>
                      <td className="p-3 font-mono text-slate-700">$35–$85</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        15 × 8 ft (1 wall)
                      </th>
                      <td className="p-3 font-mono text-slate-700">120 sq ft</td>
                      <td className="p-3 font-mono text-slate-700">0.75 gal</td>
                      <td className="p-3 font-mono text-slate-700">1 can</td>
                      <td className="p-3 font-mono text-slate-700">$35–$85</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        20 × 10 ft (1 wall)
                      </th>
                      <td className="p-3 font-mono text-slate-700">200 sq ft</td>
                      <td className="p-3 font-mono text-slate-700">1.26 gal</td>
                      <td className="p-3 font-mono text-slate-700">2 cans</td>
                      <td className="p-3 font-mono text-slate-700">$70–$170</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        4 Walls (12 × 12 × 8 ft room)
                      </th>
                      <td className="p-3 font-mono text-slate-700">384 sq ft</td>
                      <td className="p-3 font-mono text-slate-700">2.42 gal</td>
                      <td className="p-3 font-mono text-slate-700">3 cans</td>
                      <td className="p-3 font-mono text-slate-700">$105–$255</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Paint cost assumes $35–$85 per gallon in 2026 before deducting
                openings. Painting all four walls of a room or pricing a full
                interior? Use the{" "}
                <Link
                  href="/paint/room-paint-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Room Paint Calculator
                </Link>{" "}
                or{" "}
                <Link
                  href="/paint/house-painting-cost-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  House Painting Cost Calculator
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
                Worked example: painting an accent wall
              </h2>
              <p className="leading-7 text-slate-700">
                A single 12 ft × 8 ft accent wall with one window (15 sq ft) has
                a gross area of 96 sq ft. Deducting the window leaves 81 sq ft
                net. Two coats need 162 sq ft of paint. At 350 sq ft/gallon,
                that&apos;s 0.46 gallons. With 10% waste, order 1 gallon — a
                single 1-gallon can.
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                This is an illustrative example. Confirm rates and quantities
                with your paint supplier — coverage varies by product.
              </p>
            </section>

            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                What affects how much wall paint you need?
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>Wall dimensions — length × height gives the area per wall.</li>
                <li>Number of identical walls — multiply the per-wall area.</li>
                <li>Openings — doors, windows, and other features reduce paintable area.</li>
                <li>Number of coats — two coats is standard; more for color changes.</li>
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
                  Wall Paint Calculator FAQs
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
                Explore these related tools or view the{" "}
                <Link
                  href="/paint"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  paint calculator hub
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