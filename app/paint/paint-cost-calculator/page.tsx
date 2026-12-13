// app/paint/paint-cost-calculator/page.tsx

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

import PaintCostCalculatorClient from "./paint-cost-calculator-client";
import { PaintCostCalculatorVisual } from "./paint-cost-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/paint/paint-cost-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Paint Cost Calculator | House & Interior Painting Cost";
const DESCRIPTION =
  "Free interior house painting cost calculator. Estimate room and whole-house paint gallons, primer, supplies, and contractor labor cost per square foot.";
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
    question: "How much does it cost to paint a room?",
    answer:
      "A typical 12 × 10 ft bedroom with 8 ft ceilings costs $150–$400 in DIY paint and supplies, or $400–$1,200 if hiring a pro. A larger 15 × 20 ft living room runs $300–$700 DIY or $800–$2,500 professional. Costs scale with wall area, number of coats, paint quality, and local labor rates.",
  },
  {
    question: "How to calculate paint cost per square foot?",
    answer:
      "Divide your total project cost by the net paintable wall area. For DIY materials only, interior painting averages $0.50–$1.20 per sq ft of wall area (or $0.11–$0.25 per sq ft per gallon of paint). With professional labor included, interior painting typically costs $2.00–$6.00 per sq ft.",
  },
  {
    question: "How to calculate labor cost for painting?",
    answer:
      "Professional painters typically charge $2–$6 per square foot of wall area, or $40–$85 per hour per painter. For a standard 12 × 10 ft bedroom (around 315 sq ft of net wall area), expect $400–$900 in labor depending on prep work, ceiling height, and trim complexity.",
  },
  {
    question: "What is the average cost of paint per gallon?",
    answer:
      "In the US, interior wall paint averages $20–$90 per gallon depending on quality tier: budget $20–$30, mid-range $35–$55, and premium $60–$90. Exterior paint runs 20–30% higher. Buying 5-gallon buckets usually saves 15–25% per gallon on multi-room projects.",
  },
  {
    question: "How much paint do I need to buy for a room?",
    answer:
      "A 12 × 10 ft room with 8 ft walls needs about 2 gallons of paint for 2 coats (after deducting 1 door and 1 window and adding 10% waste). Enter your exact dimensions in the calculator above to see both exact volume and whole 1-gallon cans needed.",
  },
  {
    question: "Should I include primer in my paint cost calculation?",
    answer:
      "Yes, when painting bare drywall, bare wood, masonry, patched repairs, or making a dramatic color change. Skip primer only if repainting a similar color over a clean, sound painted surface. Primer typically adds $20–$35 per gallon.",
  },
  {
    question: "What supplies do I need to budget for?",
    answer:
      "Typical supplies include rollers and covers ($15–$30), an angled sash brush for trim ($10–$20), painter's tape ($5–$15), drop cloths ($10–$30), sanding blocks ($5–$10), and caulk ($5–$10). Total supplies for a single room repaint usually run $50–$120.",
  },
  {
    question: "How much does it cost to paint the interior of a whole house?",
    answer:
      "A typical 1,500–2,000 sq ft home costs $1,000–$3,500 for DIY materials only, or $4,000–$10,000 for a full professional interior repaint. Exterior house painting runs $2,500–$12,000 depending on square footage, stories, and siding condition.",
  },
  {
    question: "How do I reduce paint costs without sacrificing quality?",
    answer:
      "Choose mid-range paint ($35–$55/gal) rather than cheap paint that requires 3–4 coats, buy 5-gallon buckets for large areas, ask the store to tint your primer toward the finish color, and handle prep and taping yourself before painters arrive.",
  },
  {
    question: "Can I use metric measurements?",
    answer:
      "Yes. Select Metric to enter room dimensions in metres, coverage in sq m/L, and prices per 4-liter bucket. The calculator reports paint volume in liters and total cost in your input currency.",
  },
  {
    question: "How much should I charge to paint a house?",
    answer:
      "Painters typically charge $2.00–$6.00 per square foot of wall area for interior jobs ($40–$85 per hour per painter), or $1.50–$5.50 per square foot for exterior siding. For a 1,500–2,000 sq ft home interior, full quotes generally range from $4,000 to $10,000 depending on prep work, ceiling height, and trim.",
  },
  {
    question: "How much does it cost to paint a 700 sq ft or 2,700 sq ft house?",
    answer:
      "For a 700 sq ft small home or apartment interior, expect $500–$1,100 in DIY materials or $1,500–$3,200 professionally painted. For a 2,700 sq ft two-story house interior, professional painting typically totals $5,500–$13,500+ ($2,000–$4,500 DIY) depending on ceiling height, trim, and prep work.",
  },
];

const relatedCalculators = [
  ["Paint Calculator", "/paint/paint-calculator"],
  ["Wall Paint Calculator", "/paint/wall-paint-calculator"],
  ["Room Paint Calculator", "/paint/room-paint-calculator"],
  ["Ceiling Paint Calculator", "/paint/ceiling-paint-calculator"],
  ["Exterior Paint Calculator", "/paint/exterior-paint-calculator"],
  ["Primer Calculator", "/paint/primer-calculator"],
  ["Paint Coverage Calculator", "/paint/paint-coverage-calculator"],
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
        dateModified: "2026-12-13",
        isPartOf: { "@id": websiteId },
        about: {
          "@type": "Thing",
          name: "Interior and exterior paint project cost estimation including materials and labor",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Paint Cost Calculator",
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
            name: "Paint Cost Calculator",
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
    <PaintCostCalculatorClient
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

export default function PaintCostCalculatorPage({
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
                Paint Cost Calculator
              </li>
            </ol>
          </nav>

          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free painting estimate calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Paint Cost Calculator
            </h1>
<p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Use this free interior house painting cost calculator to estimate
              room or whole-house paint gallons, primer, supplies, labor rates,
              and cost per square foot.
            </p>
          </header>

          <section
            id="calculator"
            aria-label="Paint cost calculator"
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
              How much does it cost to paint a room?
            </h2>
            <p className="leading-7 text-slate-800">
              A typical 12 × 10 ft bedroom costs{" "}
              <strong>$150–$400 in DIY materials</strong> ($0.50–$1.20 per sq
              ft) or <strong>$400–$1,200 with professional labor</strong>{" "}
              ($2.00–$6.00 per sq ft). Two coats require about 2 gallons of
              mid-range interior paint ($35–$55/gal), plus optional primer
              ($25/gal) and supplies ($50–$120).
            </p>
          </section>

          <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <section id="how-to-calculate" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Calculator aria-hidden="true" className="h-5 w-5 text-red-700" />
                How to calculate paint cost per square foot
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Painting estimates combine material quantities (calculated from
                net wall area and coats) with container pricing, supplies, and
                labor rates. Only painting the overhead surface? Use our{" "}
                <Link
                  href="/paint/ceiling-paint-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Ceiling Paint Calculator
                </Link>
                .
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Paint cost formula</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Net wall area = (Perimeter × Height) − Doors − Windows
                  <br />
                  Paint cans = ⌈(Net wall area × Coats ÷ Coverage) × (1 + Waste
                  %)⌉
                  <br />
                  Paint cost = Paint cans × Price per can
                  <br />
                  Total cost = Paint + Primer + Supplies + Labor
                  <br />
                  Cost per sq ft = Total cost ÷ Net wall area
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                Containers are rounded up to whole cans because paint is sold in
                fixed 1-gallon cans or 4-liter buckets.
              </p>
            </section>

            <section id="typical-costs" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Typical interior, exterior &amp; commercial painting costs (US,
                2026)
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Project Type
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        DIY Materials
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Professional (Materials + Labor)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Avg. Labor / sq ft
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Bathroom (5×8 ft, moisture-resistant)
                      </th>
                      <td className="p-3 font-mono text-slate-700">$100–$250</td>
                      <td className="p-3 font-mono text-slate-700">$300–$850</td>
                      <td className="p-3 font-mono text-slate-700">
                        $2.50–$5.00
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Single bedroom (12×10 ft)
                      </th>
                      <td className="p-3 font-mono text-slate-700">$150–$400</td>
                      <td className="p-3 font-mono text-slate-700">
                        $400–$1,200
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        $2.00–$4.50
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Large living room (15×20 ft)
                      </th>
                      <td className="p-3 font-mono text-slate-700">$300–$700</td>
                      <td className="p-3 font-mono text-slate-700">
                        $800–$2,500
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        $2.50–$5.50
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Whole-house interior (1,500–2,000 sq ft)
                      </th>
                      <td className="p-3 font-mono text-slate-700">
                        $1,000–$3,500
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        $4,000–$10,000
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        $2.00–$6.00
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Exterior house (single story)
                      </th>
                      <td className="p-3 font-mono text-slate-700">
                        $600–$1,800
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        $2,500–$6,000
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        $1.50–$4.00
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Exterior house (two story)
                      </th>
                      <td className="p-3 font-mono text-slate-700">
                        $1,000–$3,000
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        $5,000–$12,000
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        $2.50–$5.50
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Commercial office / retail space
                      </th>
                      <td className="p-3 font-mono text-slate-700">
                        $0.40–$0.90/sq ft
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        $1.50–$4.50/sq ft
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        $1.25–$3.50
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Ranges reflect mid-grade paint ($35–$55/gal). High ceilings,
                cabinetry, trim work, and heavy drywall repairs increase labor
                rates. Check{" "}
                <Link
                  href="/paint/exterior-paint-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Exterior Paint Calculator
                </Link>{" "}
                for siding-specific coverage.
              </p>
            </section>

            <section id="paint-price-tiers" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Paint cost per gallon by quality tier
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Paint Tier
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Price per Gallon
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Typical Coats Needed
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Best For
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Budget / Contractor
                      </th>
                      <td className="p-3 font-mono text-slate-700">$20–$30</td>
                      <td className="p-3 text-slate-700">2–3 coats</td>
                      <td className="p-3 text-slate-600">
                        Rental properties, closets, ceilings
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Mid-Grade (Most Popular)
                      </th>
                      <td className="p-3 font-mono text-slate-700">$35–$55</td>
                      <td className="p-3 text-slate-700">2 coats</td>
                      <td className="p-3 text-slate-600">
                        Bedrooms, living rooms, hallways
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Premium / Paint + Primer
                      </th>
                      <td className="p-3 font-mono text-slate-700">$60–$90</td>
                      <td className="p-3 text-slate-700">1–2 coats</td>
                      <td className="p-3 text-slate-600">
                        High-traffic areas, kitchens, dramatic color shifts
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Primer (PVA / Bonding)
                      </th>
                      <td className="p-3 font-mono text-slate-700">$20–$35</td>
                      <td className="p-3 text-slate-700">1 coat</td>
                      <td className="p-3 text-slate-600">
                        Bare drywall, patched repairs, stain blocking
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: painting a bedroom (DIY vs. Pro)
              </h2>
              <p className="leading-7 text-slate-700">
                A 12 × 10 ft bedroom with 8 ft ceilings has 352 sq ft gross
                wall area. Deducting 1 door (21 sq ft) and 1 window (15 sq ft)
                leaves 316 sq ft net. Two coats = 632 sq ft paint area. At 350
                sq ft/gal coverage + 10% waste, that&apos;s 1.99 gallons — 2 cans.
              </p>
              <p className="mt-3 leading-7 text-slate-700">
                At $40/can for mid-range interior paint, paint costs $80. Add
                primer (2 cans × $25 = $50, optional) and supplies ($60 for
                rollers, tape, and drop cloths). Total DIY:{" "}
                <strong>$190</strong> ($0.60/sq ft). Adding $600 for a
                professional painter brings the total project cost to{" "}
                <strong>$790</strong> ($2.50/sq ft).
              </p>
            </section>

            <section id="ways-to-save" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Ways to reduce paint costs
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  Buy mid-range paint — budget paint needs extra coats, while
                  ultra-premium rarely pays back on standard walls.
                </li>
                <li>
                  Use 5-gallon buckets for whole-house projects — typically
                  15–25% cheaper per gallon than individual cans.
                </li>
                <li>
                  Tint your primer toward the topcoat color — usually free at
                  the paint counter and reduces finish coats.
                </li>
                <li>
                  Skip primer on clean, previously painted surfaces of a similar
                  shade.
                </li>
                <li>
                  Do prep work (patching, sanding, taping) yourself even if
                  hiring a painter for spraying or rolling.
                </li>
                <li>
                  Clean and reuse rollers, brushes, and canvas drop cloths
                  between rooms.
                </li>
              </ul>
            </section>

            <section id="faq" className="mb-10 scroll-mt-6">
              <div className="mb-4 flex items-center gap-2">
                <HelpCircle aria-hidden="true" className="h-5 w-5 text-red-700" />
                <h2 className="text-xl font-bold text-slate-950">
                  Paint Cost Calculator FAQs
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
                Explore these related tools for other painting estimates.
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