// app/paint/exterior-paint-calculator/page.tsx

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

import ExteriorPaintCalculatorClient from "./exterior-paint-calculator-client";
import { ExteriorPaintCalculatorVisual } from "./exterior-paint-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/paint/exterior-paint-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Exterior Paint Calculator: Gallons, Coverage & Cost Estimator";
const DESCRIPTION =
  "Free exterior paint estimator for siding, walls, and gables. Calculate gallons or liters for 1-story and 2-story houses with openings, coverage rates, and 2026 exterior painting cost.";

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
    question: "How much paint do I need to paint the exterior of my house?",
    answer:
      "Add up the total length of all exterior walls, multiply by the average wall height, then add the area of any gables. Deduct doors, windows, garage doors, and other openings. Multiply the net area by the number of coats and divide by the exterior paint coverage rate — typically 300–350 sq ft per gallon for smooth siding, 200–250 sq ft per gallon for stucco or brick.",
  },
  {
    question: "How many gallons of paint for a 2,000 sq. ft. house exterior?",
    answer:
      "A 2,000 sq ft home typically has about 1,800 to 2,000 sq ft of paintable exterior wall area after subtracting doors and windows. For two coats at 325 sq ft per gallon plus 10% waste, you will need roughly 12 to 14 gallons of exterior paint (or two 5-gallon buckets plus 3–4 single gallons), not counting trim or primer.",
  },
  {
    question: "How many gallons of exterior paint does a two-story house take?",
    answer:
      "A typical 2,500 to 3,000 sq ft two-story house has roughly 3,100 to 3,400 sq ft of net exterior wall area (about 200 linear ft perimeter at 18–20 ft height minus openings). Two coats at 325 sq ft/gallon plus 10% waste require approximately 21 to 24 gallons of siding paint, plus 2 to 4 gallons for trim, fascia, and doors.",
  },
  {
    question: "How much does exterior house painting cost?",
    answer:
      "DIY exterior painting typically costs $450 to $1,800 for paint, primer, and supplies depending on house size. Hiring professional painters averages $2.00 to $5.50 per sq ft of paintable wall area — roughly $3,000 to $7,000 for a single-story home and $6,500 to $12,000+ for a two-story house including prep and labor.",
  },
  {
    question: "How much exterior paint for a 1,500 sq ft single-story house?",
    answer:
      "A typical 1,500 sq ft single-story house has about 160 linear feet of exterior wall at 9–10 ft average height (including gable), giving roughly 1,500–1,700 sq ft of gross exterior area. After deducting doors and windows (~250 sq ft), you have about 1,300–1,450 sq ft net. Two coats need 2,600–2,900 sq ft. At 325–350 sq ft/gallon plus 10% waste, that is about 9–10 gallons.",
  },
  {
    question: "How many coats of exterior paint do I need?",
    answer:
      "Two coats is standard for exterior painting — it provides better weather resistance and durability than one coat. One coat may be acceptable for a same-color refresh on sound, previously painted surfaces. Three coats is recommended when changing colors dramatically or painting over bare or weathered surfaces.",
  },
  {
    question: "How do I calculate gable area?",
    answer:
      "A gable is a triangle above the rectangular wall section. Area = 0.5 × base × height, where base is the wall width and height is the vertical distance from the eave to the peak. Add all gable areas together. For example, a gable with a 20 ft base and 6 ft peak height is 60 sq ft.",
  },
  {
    question: "Should I deduct garage doors and windows?",
    answer:
      "Yes — garage doors are large and shouldn't be painted as part of the wall. Standard doors and windows should also be deducted. Use the standard door (21 sq ft) and window (15 sq ft) fields for those, and the additional openings field for garage doors, sliding doors, or other large openings.",
  },
  {
    question: "Does exterior paint cover less than interior paint?",
    answer:
      "Usually yes — exterior surfaces like stucco, brick, and rough wood absorb more paint than smooth interior drywall. Smooth exterior siding covers around 300–350 sq ft per gallon, but stucco and brick cover only 200–250 sq ft per gallon, and rough wood or concrete 150–200 sq ft per gallon. Check the product label for the specific coverage rate.",
  },
  {
    question: "Does exterior paint need a primer?",
    answer:
      "In many cases, yes — especially for bare wood, masonry, or when changing from oil-based to latex paint. Primer seals the surface, improves adhesion, and can reduce the number of topcoats needed. Use the Primer Calculator to estimate primer separately.",
  },
  {
    question: "What about trim, fascia, doors, and shutters?",
    answer:
      "These are painted with different products — typically a semi-gloss or gloss paint designed for trim and doors. They are not included in the exterior wall paint quantity. Measure trim separately by its linear feet × width, or use a dedicated trim paint calculation.",
  },
  {
    question: "Can I use metric measurements?",
    answer:
      "Yes. Select Metric to enter total wall length and average wall height in metres. The calculator reports paint volume in liters and coverage in square metres per liter, with a default of 8.0 sq m/L — equivalent to the standard 325 sq ft/gallon exterior paint.",
  },
  {
    question: "Why does the calculator round up to whole containers?",
    answer:
      "Paint is sold in fixed-size cans (1-gallon cans in the US, 4-liter buckets in metric markets). You cannot buy a fraction of a can, so the calculator rounds up. Ordering an extra can is recommended for touch-ups — exterior paint takes more wear than interior paint and touch-ups are common.",
  },
];

// Internal linking — paint calculators only (excluding Exterior Paint Calculator itself)
const relatedCalculators = [
  ["House Painting Cost Calculator", "/paint/house-painting-cost-calculator"],
  ["Paint Cost Calculator", "/paint/paint-cost-calculator"],
  ["Paint Coverage Calculator", "/paint/paint-coverage-calculator"],
  ["Paint Calculator", "/paint/paint-calculator"],
  ["Wall Paint Calculator", "/paint/wall-paint-calculator"],
  ["Room Paint Calculator", "/paint/room-paint-calculator"],
  ["Ceiling Paint Calculator", "/paint/ceiling-paint-calculator"],
  ["Primer Calculator", "/paint/primer-calculator"],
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
        dateModified: "2026-12-22",
        isPartOf: { "@id": websiteId },
        about: {
          "@type": "Thing",
          name: "Exterior house paint quantity and cost estimation for 1-story and 2-story homes",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Exterior Paint Calculator",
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
            name: "Exterior Paint Calculator",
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
    <ExteriorPaintCalculatorClient
      initialTotalLength={readParam(params.l)}
      initialWallHeight={readParam(params.h)}
      initialGableArea={readParam(params.g)}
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

export default function ExteriorPaintCalculatorPage({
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
                Exterior Paint Calculator
              </li>
            </ol>
          </nav>

          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free exterior house paint estimator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Exterior Paint Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate exterior house paint for siding, walls, and gables on
              1-story and 2-story homes. Enter wall length, height, and openings
              to get gallons, liters, and coverage estimates instantly.
            </p>
          </header>

          <section
            id="calculator"
            aria-label="Exterior paint quantity calculator"
            className="mb-10 scroll-mt-6"
          >
            <Suspense
              fallback={
                <div
                  className="grid gap-5 lg:grid-cols-12"
                  aria-label="Loading calculator"
                >
                  <div className="h-[620px] animate-pulse rounded-2xl bg-white lg:col-span-5" />
                  <div className="h-[620px] animate-pulse rounded-2xl bg-slate-100 lg:col-span-7" />
                </div>
              }
            >
              <CalculatorSection searchParams={searchParams} />
            </Suspense>
          </section>

          <div className="mb-8">
            <ExteriorPaintCalculatorVisual />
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
              How much paint for the exterior of a house?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply total wall length by average wall height, add gable
              area, deduct doors and windows, then multiply by coats and divide
              by coverage. Exterior coverage is typically 300–350 sq ft per
              gallon for smooth siding, or 200–250 sq ft per gallon for stucco
              and brick. Add 10% waste and round up to whole cans.
            </p>
          </section>

          <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <section id="how-to-calculate" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Calculator aria-hidden="true" className="h-5 w-5 text-red-700" />
                How to calculate exterior paint
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Exterior paint starts with the total wall area (rectangular
                walls plus gables), then factors in openings, coats, and
                coverage rate.
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Basic formula</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Rectangular wall area = Total wall length × Average wall
                  height
                  <br />
                  Gable area = 0.5 × Base × Peak height (per gable)
                  <br />
                  Gross exterior area = Rectangular walls + Gables
                  <br />
                  Net exterior area = Gross − Doors − Windows − Openings
                  <br />
                  Paint needed = Net area × Coats ÷ Coverage × (1 + Waste %)
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                Bare siding, weathered wood, or masonry also needs a base coat —
                estimate primer gallons separately with our{" "}
                <Link
                  href="/paint/primer-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  primer calculator
                </Link>
                , or compare spread rates by surface texture in the{" "}
                <Link
                  href="/paint/paint-coverage-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  paint coverage calculator
                </Link>
                .
              </p>
            </section>

            <section id="house-size-estimates" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Exterior paint &amp; cost estimates by house size (2 coats, +10%
                waste)
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        House Profile
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Approx. Wall Perimeter
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Approx. Net Paint Area
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Est. Paint (325 sq ft/gal)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Est. Cost (DIY / Pro)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Small single-story (~1,000 sq ft)
                      </th>
                      <td className="p-3 font-mono text-slate-700">~130 ft</td>
                      <td className="p-3 font-mono text-slate-700">
                        ~1,050 sq ft
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        ~7.1 gal (8 cans)
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        $350–$650 / $2,200–$4,000
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Typical single-story (~1,500 sq ft)
                      </th>
                      <td className="p-3 font-mono text-slate-700">~160 ft</td>
                      <td className="p-3 font-mono text-slate-700">
                        ~1,450 sq ft
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        ~9.8 gal (10 cans)
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        $450–$850 / $3,000–$5,500
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Medium home (~2,000 sq ft)
                      </th>
                      <td className="p-3 font-mono text-slate-700">~185 ft</td>
                      <td className="p-3 font-mono text-slate-700">
                        ~1,850 sq ft
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        ~12.5 gal (13 cans)
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        $600–$1,100 / $3,800–$7,000
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Two-story home (~2,500–3,000 sq ft)
                      </th>
                      <td className="p-3 font-mono text-slate-700">
                        ~200 ft (18–20 ft tall)
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        ~3,100–3,400 sq ft
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        ~21–24 gal (22–24 cans)
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        $1,100–$2,000 / $6,500–$12,000+
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Actual exterior area varies by story height, roof pitch, gables,
                and openings. For full project labor and material quotes, see our{" "}
                <Link
                  href="/paint/house-painting-cost-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  House Painting Cost Calculator
                </Link>{" "}
                or{" "}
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
                Exterior paint coverage by surface
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Surface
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
                        Smooth siding (vinyl, fiber cement, primed wood)
                      </th>
                      <td className="p-3 font-mono text-slate-700">300–350</td>
                      <td className="p-3 font-mono text-slate-700">7.4–8.6</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Stucco, textured masonry
                      </th>
                      <td className="p-3 font-mono text-slate-700">200–250</td>
                      <td className="p-3 font-mono text-slate-700">4.9–6.1</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Brick, concrete block
                      </th>
                      <td className="p-3 font-mono text-slate-700">200–250</td>
                      <td className="p-3 font-mono text-slate-700">4.9–6.1</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Rough wood, weathered concrete
                      </th>
                      <td className="p-3 font-mono text-slate-700">150–200</td>
                      <td className="p-3 font-mono text-slate-700">3.7–4.9</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Values are approximate. Always check the product label — the
                manufacturer&apos;s rate takes precedence. The default 325
                sq ft/gallon covers a mix of smooth and mildly textured siding.
              </p>
            </section>

            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: painting a small house exterior
              </h2>
              <p className="leading-7 text-slate-700">
                A small house with 160 linear ft of exterior wall at 10 ft
                average height has 1,600 sq ft of rectangular wall area. Adding
                120 sq ft of gable area gives 1,720 sq ft gross. Deducting 2
                doors (42 sq ft) and 8 windows (120 sq ft) leaves 1,558 sq ft
                net. Two coats need 3,116 sq ft of paint. At 350 sq ft/gallon,
                that&apos;s 8.9 gallons. With 10% waste, order 10 gallons — ten
                1-gallon cans or two 5-gallon buckets.
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                This is an illustrative example. Confirm rates and quantities
                with your paint supplier — coverage varies by product and
                surface.
              </p>
            </section>

                        <section
              id="exterior-siding-coverage-chart"
              data-seo-upgrade-batch5="exterior-paint"
              className="mb-10 scroll-mt-6"
            >
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Exterior Paint Coverage by Siding Type &amp; House Size (2 Coats)
              </h2>
              <p className="mb-4 text-sm leading-7 text-slate-700">
                Surface porosity shifts exterior paint estimates dramatically: weathered wood drinks <strong>40â€“50% more paint</strong> than vinyl siding, and rough stucco can cut coverage in half. Include triangular gables using{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">(Base Ã— Height) Ã· 2</code>, then subtract roughly <strong>21 sq ft per door</strong> and <strong>15 sq ft per window</strong>.
              </p>

              <div className="mb-5 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Exterior Surface</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Coverage / Gallon</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Prep &amp; Primer Note</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700">
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">Vinyl Siding (Vinyl-Safe)</th>
                      <td className="border-b p-3 font-mono">350 â€“ 400 sq ft</td>
                      <td className="border-b p-3">Best coverage; avoid dark colors that warp panels</td>
                    </tr>
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">Fiber Cement (HardiePlank)</th>
                      <td className="border-b p-3 font-mono">320 â€“ 370 sq ft</td>
                      <td className="border-b p-3">Light texture; second coat spreads farther</td>
                    </tr>
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">Weathered Wood / T1-11</th>
                      <td className="border-b p-3 font-mono">200 â€“ 250 sq ft</td>
                      <td className="border-b p-3">Open grain absorbs heavily; prime bare areas</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 font-semibold">Rough Stucco / Unpainted Brick</th>
                      <td className="p-3 font-mono">125 â€“ 225 sq ft</td>
                      <td className="p-3">Use masonry primer first (200â€“300 sq ft/gal)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mb-4 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">House Size</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Typical Paintable Wall Area</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Body Paint (2 Coats)</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700">
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">1,000 sq ft Ranch</th>
                      <td className="border-b p-3 font-mono">900 â€“ 1,100 sq ft</td>
                      <td className="border-b p-3 font-mono">4 â€“ 6 gal</td>
                    </tr>
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">1,500 sq ft Single-Story</th>
                      <td className="border-b p-3 font-mono">1,200 â€“ 1,500 sq ft</td>
                      <td className="border-b p-3 font-mono">6 â€“ 8 gal</td>
                    </tr>
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">2,000 sq ft Two-Story</th>
                      <td className="border-b p-3 font-mono">1,700 â€“ 2,100 sq ft</td>
                      <td className="border-b p-3 font-mono">8 â€“ 12 gal</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 font-semibold">2,500 sq ft Two-Story</th>
                      <td className="p-3 font-mono">2,100 â€“ 2,600 sq ft</td>
                      <td className="p-3 font-mono">10 â€“ 14 gal</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                <p>
                  Add roughly <strong>1 gallon of trim paint per 6â€“8 gallons of body paint</strong> (~150 linear feet per gallon). See full interior + exterior math in our{" "}
                  <Link href="/guides/how-many-gallons-of-paint-for-a-house" className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800">
                    whole-house paint gallon guide
                  </Link>
                  .
                </p>
              </div>
            </section>

<section id="faq" className="mb-10 scroll-mt-6">
              <div className="mb-4 flex items-center gap-2">
                <HelpCircle aria-hidden="true" className="h-5 w-5 text-red-700" />
                <h2 className="text-xl font-bold text-slate-950">
                  Exterior Paint Calculator FAQs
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
                  more paint calculators
                </Link>{" "}
                for other painting estimates.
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