// app/paint/room-paint-calculator/page.tsx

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

import RoomPaintCalculatorClient from "./room-paint-calculator-client";
import { RoomPaintCalculatorVisual } from "./room-paint-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/paint/room-paint-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Room Paint Calculator: Walls & Ceiling Paint Estimator";
const DESCRIPTION =
  "Estimate wall and optional ceiling paint in gallons or liters for one or multiple identical rooms with door, window, coat, and coverage inputs.";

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
    question: "How do I calculate how much paint a room needs?",
    answer:
      "Multiply room perimeter (2 × length + 2 × width) by ceiling height to get gross wall area, deduct doors and windows, then multiply by the number of coats and divide by the paint coverage rate — typically 350 sq ft per gallon (8.6 sq m/L). Add a 10% waste allowance and round up to whole cans. If painting the ceiling, add ceiling area (length × width per room) separately.",
  },
  {
    question: "How much paint is needed for a 10 × 12 room?",
    answer:
      "A 10 × 12 ft room with 8 ft ceilings has a 44 ft perimeter and 352 sq ft gross wall area. Deducting one door (21 sq ft) and one window (15 sq ft) leaves 316 sq ft net wall area. Two coats require 632 sq ft, which at 350 sq ft/gallon plus 10% waste is about 1.99 gallons — order 2 gallons.",
  },
  {
    question: "How much paint for a typical 12 × 12 foot bedroom?",
    answer:
      "A 12 × 12 ft bedroom with 8 ft ceilings has a 48 ft perimeter and 384 sq ft gross wall area. Deducting one door (21 sq ft) and two windows (30 sq ft) gives 333 sq ft of net wall area. Two coats require 666 sq ft of paint, which at 350 sq ft/gallon needs 1.90 gallons — order 2 gallons. Ceiling at 144 sq ft (12 × 12 × 2 coats = 288 sq ft) adds about 0.82 gallons more.",
  },
  {
    question: "How do I paint multiple rooms at once?",
    answer:
      "Enter the number of identical rooms in the room-count field. The calculator multiplies per-room wall area, doors, windows, and ceiling area by the room count. If rooms have different dimensions, run the calculation separately for each room group and add the results. This is useful for apartments, offices, and whole-house repaints.",
  },
  {
    question: "Should I include the ceiling in the paint calculation?",
    answer:
      "Only if you are painting the ceiling. Ceilings are usually painted with a different product — typically flat white ceiling paint — so keeping the ceiling volume separate from the wall volume helps you buy the right amount of each. Toggle 'Include ceiling paint' to add ceiling area, and use the separate ceiling volume in the results to order your ceiling paint.",
  },
  {
    question: "Should I deduct doors and windows from wall area?",
    answer:
      "Yes — deducting openings gives a more accurate paint quantity. This calculator deducts 21 sq ft per standard interior door and 15 sq ft per standard window per room. For sliding doors, bay windows, or other non-standard openings, use the additional opening field.",
  },
  {
    question: "How much extra paint should I buy?",
    answer:
      "A 10% waste allowance is typical for touch-ups, roller absorption, and cleanup. Buy one extra canister per room color for future touch-ups — paint colors age slightly, and having matching paint on hand saves you from re-mixing a batch. Keeping a labeled can of each room color is a common practice.",
  },
  {
    question: "Does paint sheen affect coverage?",
    answer:
      "Yes. Flat and matte paints cover slightly better on smooth surfaces, while eggshell, satin, and semi-gloss are more durable but may need an extra coat on textured walls. Check the product label for coverage rate — the manufacturer's rate is your most reliable guide.",
  },
  {
    question: "How is this different from the Paint Calculator?",
    answer:
      "The Paint Calculator handles a single room (walls only). This Room Paint Calculator adds two capabilities: multiple identical rooms (1–20) and an optional ceiling. It reports wall paint and ceiling paint volumes separately so you can buy the right amount of each product. For a single wall or accent wall, use the Wall Paint Calculator.",
  },
  {
    question: "Can I use metric measurements?",
    answer:
      "Yes. Select Metric to enter room length, width, and height in metres. The calculator reports paint volume in liters and coverage in square metres per liter, with a default coverage of 8.6 sq m/L — equivalent to the standard 350 sq ft/gallon.",
  },
  {
    question: "Why does the calculator round up to whole containers?",
    answer:
      "Paint is sold in fixed-size cans (1-gallon cans in the US, 4-liter buckets in metric markets). You cannot buy a fraction of a can, so the calculator rounds up to ensure you have enough for the job. Ordering one extra container per color is also recommended.",
  },
];

// Internal linking — paint calculators only (excluding Room Paint Calculator itself)
const relatedCalculators = [
  ["Paint Calculator", "/paint/paint-calculator"],
  ["Wall Paint Calculator", "/paint/wall-paint-calculator"],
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
          name: "Room paint quantity estimation for single or multiple rooms with optional ceiling",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Room Paint Calculator",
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
            name: "Room Paint Calculator",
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
    <RoomPaintCalculatorClient
      initialLength={readParam(params.l)}
      initialWidth={readParam(params.w)}
      initialHeight={readParam(params.h)}
      initialRoomCount={readParam(params.n)}
      initialIncludeCeiling={readParam(params.ceil)}
      initialDoorsPerRoom={readParam(params.d)}
      initialWindowsPerRoom={readParam(params.win)}
      initialAdditionalOpening={readParam(params.oa)}
      initialCoats={readParam(params.coats)}
      initialCoverage={readParam(params.cov)}
      initialWaste={readParam(params.waste)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function RoomPaintCalculatorPage({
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
                Room Paint Calculator
              </li>
            </ol>
          </nav>

          {/* Compact header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free room painting calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Room Paint Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate paint by room size for one room or many identical rooms —
              with an optional ceiling. Wall and ceiling paint volumes are
              reported separately so you can buy the right product for each
              surface.
            </p>
          </header>

          {/* Calculator — first thing the user sees */}
          <section
            id="calculator"
            aria-label="Room paint quantity calculator"
            className="mb-10 scroll-mt-6"
          >
            <Suspense
              fallback={
                <div
                  className="grid gap-5 lg:grid-cols-12"
                  aria-label="Loading calculator"
                >
                  <div className="h-[680px] animate-pulse rounded-2xl bg-white lg:col-span-5" />
                  <div className="h-[680px] animate-pulse rounded-2xl bg-slate-100 lg:col-span-7" />
                </div>
              }
            >
              <CalculatorSection searchParams={searchParams} />
            </Suspense>
          </section>

          <div className="mb-8">
            <RoomPaintCalculatorVisual />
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
              How much paint does a room need?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply room perimeter (2 × L + 2 × W) by ceiling height to get
              gross wall area, deduct doors (21 sq ft) and windows (15 sq ft),
              then multiply by the number of coats. Divide by{" "}
              <strong>350 sq ft/gallon</strong> (8.6 sq m/L) and add 10% waste.
              For multiple rooms, multiply by room count. Add ceiling area (L ×
              W per room) separately if painting ceilings.
            </p>
          </section>

          <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <section id="how-to-calculate" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Calculator aria-hidden="true" className="h-5 w-5 text-red-700" />
                How to calculate room paint
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                A room paint estimate combines perimeter × height (walls) with
                length × width (ceiling, if included), then deducts openings
                and applies coats and coverage rate.
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Room paint formula</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Perimeter = 2 × (Room length + Room width)
                  <br />
                  Wall area per room = Perimeter × Ceiling height
                  <br />
                  Ceiling area per room = Length × Width (optional)
                  <br />
                  Total area = (Wall area − Openings) + Ceiling area
                  <br />
                  Paint area = Total area × Number of coats
                  <br />
                  Paint needed = Paint area ÷ Coverage × (1 + Waste %)
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                For multiple identical rooms, everything scales linearly with
                the room count. For rooms of differing dimensions, run the
                calculation once per room group and add the results. If you only
                need one accent wall or exterior side, use our{" "}
                <Link
                  href="/paint/wall-paint-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  wall paint calculator
                </Link>
                , or estimate a single room by direct square footage with the{" "}
                <Link
                  href="/paint/paint-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  paint calculator
                </Link>
                . For ceiling-only repaints, see the{" "}
                <Link
                  href="/paint/ceiling-paint-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  ceiling paint calculator
                </Link>
                , and to budget labor plus materials for the whole home, use our{" "}
                <Link
                  href="/paint/house-painting-cost-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  house painting cost calculator
                </Link>
                .
              </p>
            </section>

            <section id="room-size-table" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Wall paint by common room size (8 ft ceiling, 1 door, 1 window, 2 coats, +10% waste)
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Room Size (L × W)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Perimeter
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Net Wall Area
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Wall Paint (2 Coats + 10%)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        10 × 10 ft
                      </th>
                      <td className="p-3 font-mono text-slate-700">40 ft</td>
                      <td className="p-3 font-mono text-slate-700">284 sq ft</td>
                      <td className="p-3 font-mono text-slate-700">1.78 gal (2 cans)</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        10 × 12 ft
                      </th>
                      <td className="p-3 font-mono text-slate-700">44 ft</td>
                      <td className="p-3 font-mono text-slate-700">316 sq ft</td>
                      <td className="p-3 font-mono text-slate-700">1.99 gal (2 cans)</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        12 × 12 ft
                      </th>
                      <td className="p-3 font-mono text-slate-700">48 ft</td>
                      <td className="p-3 font-mono text-slate-700">348 sq ft</td>
                      <td className="p-3 font-mono text-slate-700">2.19 gal (3 cans)</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        14 × 16 ft
                      </th>
                      <td className="p-3 font-mono text-slate-700">60 ft</td>
                      <td className="p-3 font-mono text-slate-700">444 sq ft</td>
                      <td className="p-3 font-mono text-slate-700">2.79 gal (3 cans)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                At 350 sq ft/gallon coverage. Need a cost estimate too? Check the{" "}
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
                        Flat / matte (interior walls)
                      </th>
                      <td className="p-3 font-mono text-slate-700">350–400</td>
                      <td className="p-3 font-mono text-slate-700">8.6–9.8</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Eggshell / satin (interior walls)
                      </th>
                      <td className="p-3 font-mono text-slate-700">350–375</td>
                      <td className="p-3 font-mono text-slate-700">8.6–9.2</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Flat ceiling white
                      </th>
                      <td className="p-3 font-mono text-slate-700">350–400</td>
                      <td className="p-3 font-mono text-slate-700">8.6–9.8</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Semi-gloss (trim &amp; doors)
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
                Worked example: 12 × 10 ft bedroom with ceiling
              </h2>
              <p className="leading-7 text-slate-700">
                A 12 × 10 ft bedroom with 8 ft ceilings has a 44 ft perimeter
                and 352 sq ft of gross wall area. Deducting one door (21 sq ft)
                and one window (15 sq ft) gives 316 sq ft net wall area. Two
                coats on walls = 632 sq ft → 1.81 gallons. Ceiling area is 120
                sq ft × 2 coats = 240 sq ft → 0.69 gallons. With 10% waste,
                order 2 gallons of wall paint and 1 gallon of ceiling paint.
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                This is an illustrative example. Confirm rates and quantities
                with your paint supplier — coverage varies by product.
              </p>
            </section>

            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                What affects how much room paint you need?
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>Room dimensions — perimeter × ceiling height gives wall area.</li>
                <li>Number of identical rooms — multiply the per-room area.</li>
                <li>Ceiling toggle — adds length × width per room.</li>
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
                  Room Paint Calculator FAQs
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
                Explore these related tools or browse our{" "}
                <Link
                  href="/paint"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  paint calculators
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