// app/tile/tile-grout-calculator/page.tsx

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
  Layers,
  Ruler,
} from "lucide-react";

import TileGroutCalculatorClient from "./tile-grout-calculator-client";
import { TileGroutCalculatorVisual } from "./tile-grout-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/tile/tile-grout-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE =
  "Tile Grout Calculator: 10 lb & 25 lb Bag Coverage (Metric & Imperial)";
const DESCRIPTION =
  "Free tile grout calculator: estimate grout weight, 10 lb or 25 lb bags needed, and coverage for 12×12, 18×18, 4×4, subway, and 2-inch hex tiles in inches or metric (mm/kg).";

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
    question: "How do I calculate how much grout I need for tiles?",
    answer:
      "Multiply tiled area by tile thickness and joint width, multiply by (Tile Length + Tile Width) ÷ (Tile Length × Tile Width) to account for joint linear length per unit area, multiply by grout density (about 100 lb/cu ft or 1,600 kg/m³ for cementitious grout), add waste allowance, and divide by bag weight.",
  },
  {
    question: "How much grout do I need for 30 square feet?",
    answer:
      "For 30 sq ft with 3/8-inch thick tiles and 1/8-inch joints (including 10% waste), you need roughly 2.2 lbs for 12×12 tiles, 5.5 to 8.5 lbs for 3×6 subway tiles, or 12 to 15 lbs for dense 2-inch hex mosaics. One 10 lb bag is enough for most 30 sq ft subway or floor jobs, while small mosaics may need two 10 lb bags or one 25 lb bag.",
  },
  {
    question: "How much does a 25 lb bag of grout cover?",
    answer:
      "With 3/8-inch thick tiles and a 1/8-inch grout joint, a 25 lb bag of grout covers roughly 375 sq ft of 12×12 tiles, 560 sq ft of 18×18 tiles, 185 sq ft of 6×6 tiles, or about 100 sq ft of 3×6 subway tiles.",
  },
  {
    question: "How many square feet does a 10 lb bag of grout cover?",
    answer:
      "Coverage depends heavily on tile size, thickness, and grout joint width. For 3/8-inch thick tiles with a 1/8-inch joint, a 10 lb bag roughly covers about 150 sq ft for 12×12 tiles, about 75 sq ft for 6×6 tiles, and about 40 sq ft for 3×6 subway tiles because smaller tiles create more grout lines per square foot.",
  },
  {
    question: "What grout line size should I use for 18x18 or 4-inch tiles?",
    answer:
      "For 18×18 rectified porcelain tiles, a 1/8-inch grout line is most common (use 3/16-inch if edges are non-rectified). For 4×4 ceramic wall tiles, a 1/8-inch joint is standard, while hand-made or rustic 4-inch tiles often use 3/16-inch spacing.",
  },
  {
    question: "How do you calculate grout for 2-inch hex mosaic tiles?",
    answer:
      "Small 2-inch hex tiles have very dense grout lines. At 1/4-inch to 3/8-inch tile thickness and a 1/8-inch joint, a 10 lb bag typically covers only 15 to 25 sq ft—so always enter 2×2 dimensions (or use the mosaic row) and add 10%–15% waste.",
  },
  {
    question: "Does tile thickness affect how much grout I need?",
    answer:
      "Yes. Grout joint depth matches tile thickness, so doubling tile thickness from 3/16 inch to 3/8 inch roughly doubles the grout volume needed for the same joint width and tile size.",
  },
  {
    question: "What is the standard grout joint width?",
    answer:
      "Common grout joints for ceramic and porcelain tiles often range from 1/16 inch to 3/16 inch, while rustic or natural stone tiles may use wider joints such as 1/4 inch or 3/8 inch depending on tile edge calibration and manufacturer instructions.",
  },
  {
    question: "Should I add a waste allowance for grout?",
    answer:
      "Yes. Adding about 10% waste helps cover mixing loss, bucket residue, spillage, and minor variations in joint width or depth.",
  },
  {
    question: "What is grout in tiles and what types of grout are used?",
    answer:
      "Grout is the filler material applied between tiled joints after setting to lock tiles in place, resist moisture or debris entry, and finish the surface. Common options include unsanded cementitious grout (typically for narrow joints up to 1/8 inch and delicate stone/glass), sanded cementitious grout (for wider joints to reduce shrinkage), and epoxy grout (chemical- and stain-resistant, calculated by kit yield).",
  },
  {
    question: "Is epoxy grout calculated differently from cement grout?",
    answer:
      "Yes. Epoxy grout has a different density and is usually packaged in volume kits rather than dry weight bags, so always check the manufacturer's coverage chart for epoxy products.",
  },
  {
    question: "How much does tile grout cost in 2026?",
    answer:
      "Standard sanded or unsanded cementitious tile grout typically costs $12 to $20 per 10 lb bag and $22 to $38 per 25 lb bag in 2026. Stain-resistant pre-mixed or epoxy grout kits generally range from $50 to $120+ per kit.",
  },
  {
    question: "Can I use this tile grout calculator in metric units?",
    answer:
      "Yes. Switch to Metric (m) to enter room length and width in metres, tile dimensions, thickness, and joint width in millimetres, and bag size in kilograms.",
  },
];

const relatedCalculators = [
  { name: "Tile Calculator", href: "/tile/tile-calculator" },
  { name: "Floor Tile Calculator", href: "/tile/floor-tile-calculator" },
  { name: "Wall Tile Calculator", href: "/tile/wall-tile-calculator" },
  { name: "Bathroom Tile Calculator", href: "/tile/bathroom-tile-calculator" },
  { name: "Shower Tile Calculator", href: "/tile/shower-tile-calculator" },
  { name: "Backsplash Tile Calculator", href: "/tile/backsplash-tile-calculator" },
  { name: "Tile Adhesive Calculator", href: "/tile/tile-adhesive-calculator" },
  { name: "Tile Spacing Calculator", href: "/tile/tile-spacing-calculator" },
  { name: "Tile Cost Calculator", href: "/tile/tile-cost-calculator" },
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
        dateModified: "2026-12-22",
        isPartOf: { "@id": websiteId },
        about: {
          "@type": "Thing",
          name: "Tile grout quantity, coverage, and bag estimation",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Tile Grout Calculator",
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
            name: "Tile Grout Calculator",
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
    <TileGroutCalculatorClient
      initialRoomLength={readParam(params.rl)}
      initialRoomWidth={readParam(params.rw)}
      initialTileLength={readParam(params.tl)}
      initialTileWidth={readParam(params.tw)}
      initialTileThickness={readParam(params.tt)}
      initialJointWidth={readParam(params.jw)}
      initialWaste={readParam(params.waste)}
      initialBagSize={readParam(params.bag)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function TileGroutCalculatorPage({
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
                Tile Grout Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Tile Grout Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate how much grout you need for floor, wall, subway, or
              mosaic tiles. Enter room dimensions, tile size, tile thickness,
              joint width, waste allowance, and bag size (10 lb, 25 lb, or kg).
            </p>
          </header>

          {/* 1. CALCULATOR */}
          <section
            id="calculator"
            aria-label="Tile grout quantity calculator"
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
            <TileGroutCalculatorVisual />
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
              How much grout do I need?
            </h2>
            <p className="leading-7 text-slate-800">
              Grout quantity depends on total tiled area, tile size, tile
              thickness, joint width, and waste allowance. For 3/8&quot; thick
              tiles with a 1/8&quot; joint, a 10 lb bag covers roughly 150 sq ft
              of 12×12 tiles or 40 sq ft of 3×6 subway tiles (a 25 lb bag covers
              2.5× as much: ~375 sq ft for 12×12 tiles).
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
                How to calculate tile grout
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Grout usage depends on both surface area and joint geometry.
                Smaller tiles pack more grout joints into every square foot or
                square metre, and wider or deeper joints hold more grout per
                linear foot. Before estimating grout, calculate your tile count
                with our{" "}
                <Link
                  href="/tile/tile-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  tile calculator
                </Link>{" "}
                or{" "}
                <Link
                  href="/tile/floor-tile-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  floor tile calculator
                </Link>
                .
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Basic formulas</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Area = Room Length × Room Width
                  <br />
                  Grout Volume = Area × Tile Thickness × Joint Width × (Tile
                  Length + Tile Width) ÷ (Tile Length × Tile Width)
                  <br />
                  Grout Weight = Grout Volume × Density (approx. 100 lb/cu ft or
                  1,600 kg/m³)
                  <br />
                  Total Weight = Grout Weight × (1 + Waste % ÷ 100)
                  <br />
                  Bags Needed = ceil(Total Weight ÷ Bag Size)
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                For example, 100 sq ft of 12&quot; × 12&quot; tiles (3/8&quot;
                thick) with a 1/8&quot; joint needs about 6.5 lbs of grout
                before waste, whereas 100 sq ft of 3&quot; × 6&quot; tiles with
                the same thickness and joint needs roughly four times as much
                grout because of denser joint lines.
              </p>
            </section>

            {/* Grout coverage table */}
            <section id="coverage" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Layers aria-hidden="true" className="h-5 w-5 text-red-700" />
                Approximate Grout Coverage (10 lb &amp; 25 lb Bags)
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Tile Size (inches)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        1/16&quot; Joint (10 lb)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        1/8&quot; Joint (10 lb)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        1/8&quot; Joint (25 lb)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        1/4&quot; Joint (10 lb)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        18&quot; × 18&quot;
                      </th>
                      <td className="p-3 text-slate-600">~450 sq ft</td>
                      <td className="p-3 text-slate-600">~225 sq ft</td>
                      <td className="p-3 font-semibold text-slate-800">~560 sq ft</td>
                      <td className="p-3 text-slate-600">~112 sq ft</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        12&quot; × 12&quot;
                      </th>
                      <td className="p-3 text-slate-600">~300 sq ft</td>
                      <td className="p-3 text-slate-600">~150 sq ft</td>
                      <td className="p-3 font-semibold text-slate-800">~375 sq ft</td>
                      <td className="p-3 text-slate-600">~75 sq ft</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        6&quot; × 6&quot;
                      </th>
                      <td className="p-3 text-slate-600">~150 sq ft</td>
                      <td className="p-3 text-slate-600">~75 sq ft</td>
                      <td className="p-3 font-semibold text-slate-800">~185 sq ft</td>
                      <td className="p-3 text-slate-600">~37 sq ft</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        4&quot; × 4&quot;
                      </th>
                      <td className="p-3 text-slate-600">~100 sq ft</td>
                      <td className="p-3 text-slate-600">~50 sq ft</td>
                      <td className="p-3 font-semibold text-slate-800">~125 sq ft</td>
                      <td className="p-3 text-slate-600">~25 sq ft</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        3&quot; × 6&quot; (Subway)
                      </th>
                      <td className="p-3 text-slate-600">~80 sq ft</td>
                      <td className="p-3 text-slate-600">~40 sq ft</td>
                      <td className="p-3 font-semibold text-slate-800">~100 sq ft</td>
                      <td className="p-3 text-slate-600">~20 sq ft</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        2&quot; × 2&quot; (Mosaic / Hex)
                      </th>
                      <td className="p-3 text-slate-600">~40 sq ft</td>
                      <td className="p-3 text-slate-600">~20 sq ft</td>
                      <td className="p-3 font-semibold text-slate-800">~50 sq ft</td>
                      <td className="p-3 text-slate-600">—</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Assumes approximately 3/8-inch tile thickness. In metric units,
                1 kg of grout covers roughly 1.4 sq m for 300×300 mm (12×12)
                tiles with 3 mm joints (so a 5 kg bag covers ~7 sq m). Always
                verify the manufacturer&apos;s chart printed on your grout
                package, and check joint spacing with our{" "}
                <Link
                  href="/tile/tile-spacing-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  tile spacing calculator
                </Link>{" "}
                or mortar needs with our{" "}
                <Link
                  href="/tile/tile-adhesive-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  tile adhesive calculator
                </Link>
                .
              </p>
            </section>

            {/* Worked example */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: 100 sq ft floor
              </h2>
              <p className="leading-7 text-slate-700">
                Suppose you are grouting a 100 sq ft floor with 12&quot; ×
                12&quot; tiles that are 3/8&quot; (0.375&quot;) thick, using a
                1/8&quot; (0.125&quot;) joint width, 10% waste allowance, and 10
                lb bags:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Area:</strong> 100 sq ft = 14,400 sq in.
                </li>
                <li>
                  <strong>Tile Area &amp; Sum of Sides:</strong> 12 × 12 = 144 sq
                  in; 12 + 12 = 24 in.
                </li>
                <li>
                  <strong>Grout Volume:</strong> 14,400 ÷ 144 × 24 × 0.125 ×
                  0.375 = 112.5 cu in (≈ 0.0651 cu ft).
                </li>
                <li>
                  <strong>Raw Grout Weight:</strong> 0.0651 cu ft × 100 lb/cu ft ≈
                  6.51 lbs.
                </li>
                <li>
                  <strong>Add 10% Waste:</strong> 6.51 lbs × 1.10 ≈ 7.16 lbs.
                </li>
                <li>
                  <strong>Bags Needed:</strong> 7.16 lbs ÷ 10 lb/bag = 0.716 →
                  round up to <strong>1 bag</strong>.
                </li>
              </ul>
            </section>

            {/* Planning tips */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Tips for buying and applying grout
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  Include a 10% waste allowance to account for mixing loss,
                  spillage, and slight joint depth variations.
                </li>
                <li>
                  Keep any unused dry grout sealed in a dry container for future
                  repairs.
                </li>
                <li>
                  Mix batches you can comfortably apply and clean before working
                  time ends.
                </li>
                <li>
                  Match grout type to joint width and tile sensitivity (unsanded
                  for narrow joints and delicate surfaces; sanded for wider
                  joints as recommended by the manufacturer).
                </li>
                <li>
                  Narrower joints on large-format tiles reduce grout volume and
                  keep visual focus on the tile face.
                </li>
              </ul>
            </section>

            {/* FAQ — ALL OPEN FOR AEO / GEO */}
                        <section
              id="sanded-vs-unsanded-grout-chart"
              data-seo-upgrade-batch5="tile-grout"
              className="mb-10 scroll-mt-6"
            >
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Sanded vs. Unsanded vs. Epoxy Grout &amp; Coverage per 100 Sq Ft
              </h2>
              <p className="mb-4 text-sm leading-7 text-slate-700">
                Grout usage varies by more than <strong>5Ã— on the same floor area</strong> depending on tile size and joint width. Using standard cement grout density (~106â€“112 lb/ftÂ³), smaller tiles burn through bags fast because they have far more linear joint footage per square foot.
              </p>

              <div className="mb-5 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Tile Size (1/8&quot; Joint, ~3/8&quot; Thick)</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Est. Grout per 100 sq ft</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Typical Bag Order (+10%)</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700">
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">24&quot; Ã— 24&quot; Large Format</th>
                      <td className="border-b p-3 font-mono">~3.6 lb</td>
                      <td className="border-b p-3 font-mono">1 Ã— 10 lb bag</td>
                    </tr>
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">12&quot; Ã— 24&quot; Porcelain</th>
                      <td className="border-b p-3 font-mono">~5.2 lb</td>
                      <td className="border-b p-3 font-mono">1 Ã— 10 lb bag</td>
                    </tr>
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">12&quot; Ã— 12&quot; Standard Floor</th>
                      <td className="border-b p-3 font-mono">~7.2 lb</td>
                      <td className="border-b p-3 font-mono">1 Ã— 10 lb or 25 lb bag</td>
                    </tr>
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">3&quot; Ã— 6&quot; Subway Tile</th>
                      <td className="border-b p-3 font-mono">~21.5 lb</td>
                      <td className="border-b p-3 font-mono">1 Ã— 25 lb bag</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 font-semibold">2&quot; Ã— 2&quot; Mosaic</th>
                      <td className="p-3 font-mono">~28 â€“ 43 lb</td>
                      <td className="p-3 font-mono">2 Ã— 25 lb bags</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                <ul className="list-disc space-y-1 pl-5">
                  <li>
                    <strong>Unsanded grout:</strong> Required for joints <strong>narrower than 1/8&quot;</strong> and for polished marble, glass, or soft stone that sand can scratch.
                  </li>
                  <li>
                    <strong>Sanded grout:</strong> Best for joints <strong>1/8&quot; and wider</strong> (up to ~1/2&quot;) to resist shrinkage cracking.
                  </li>
                  <li>
                    <strong>Epoxy grout:</strong> Waterproof and stain-proof at any joint width â€” ideal for steam showers and commercial kitchens.
                  </li>
                  <li>
                    <strong>TCNA EJ171 rule:</strong> Use matching silicone caulk (not rigid grout) along room perimeters, tub edges, and wall-to-floor changes of plane.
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
                  Tile Grout Calculator FAQs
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
                Explore these related tools for other tiling and construction
                estimates, or browse{" "}
                <Link
                  href="/tile"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  the tile calculator hub
                </Link>{" "}
                for all surface and setting tools.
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