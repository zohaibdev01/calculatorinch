// app/brick-block/block-wall-calculator/page.tsx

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

import BlockWallCalculatorClient from "./block-wall-calculator-client";
import { BlockWallCalculatorVisual } from "./block-wall-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/brick-block/block-wall-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Block Wall Calculator: Blocks, Mortar, Grout & Rebar";
const DESCRIPTION =
  "Free block wall calculator to estimate concrete blocks (CMU), mortar bags, core grout, and rebar for partitions, exterior walls, and retaining walls.";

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
    question: "How do I calculate how many blocks I need for a block wall?",
    answer:
      "Multiply wall length by wall height, subtract door or window opening area to get net wall area, multiply by 1.125 blocks per square foot for standard 8 × 16 inch nominal block faces with 3/8-inch mortar joints, and add a waste allowance (typically 3%–5% for straight walls). In metric units, 1.125 blocks/sq ft equals about 12.11 blocks per square metre.",
  },
  {
    question: "How many concrete blocks are in a 100 sq ft wall?",
    answer:
      "A 100 sq ft net wall area with no openings takes 112.5 base blocks (1.125 × 100). Adding a 5% waste allowance brings the order to 119 full blocks, plus roughly 12 half blocks for corners and wall ends.",
  },
  {
    question: "How do block depth, grouting, and rebar affect a block wall?",
    answer:
      "Block face size (8 × 16 inches) controls block count per square foot, while block depth (4, 6, 8, 10, or 12 inches) changes wall thickness, mortar consumption, and core grout volume. Partial grouting fills vertical rebar cells and bond beams; full grouting fills every core for added strength and mass.",
  },
  {
    question: "Can I use a block wall calculator for a retaining wall?",
    answer:
      "You can use it for a preliminary block, mortar, grout, and rebar takeoff, but retaining walls resist lateral soil and water pressure. Always have a structural engineer specify block thickness, footing size, drainage, grouting, and rebar spacing for retaining walls.",
  },
  {
    question: "How many courses are in an 8-foot block wall?",
    answer:
      "Each standard CMU course is 8 inches tall including its 3/8-inch mortar joint. An 8-foot (96-inch) wall takes 12 courses (96 ÷ 8 = 12).",
  },
  {
    question: "How much mortar do I need for a block wall?",
    answer:
      "Coverage depends on block thickness and joint tooling. One 80-lb bag of masonry mortar typically lays about 22.2 sq ft of 8-inch block wall, around 26.7 sq ft for 4-inch block, or about 17.8 sq ft for 12-inch block before waste.",
  },
  {
    question:
      "What is the difference between a block wall calculator and a brick wall calculator?",
    answer:
      "A block wall calculator estimates larger concrete or cinder blocks (typically 8 × 16 inch nominal face) along with core grout and structural rebar. A brick wall calculator estimates smaller clay or modular bricks, wythes, veneer wall ties, and bed-joint reinforcement.",
  },
  {
    question: "Can I switch between feet/sq ft and metres/sq m?",
    answer:
      "Yes. Toggle between Imperial (ft / sq ft / cu yd / 80-lb bags) and Metric (m / sq m / m³ / 25-kg bags) at the top of the calculator and convert entered dimensions automatically.",
  },
];

const relatedCalculators = [
  ["Concrete Block Calculator", "/brick-block/concrete-block-calculator"],
  ["Cinder Block Calculator", "/brick-block/cinder-block-calculator"],
  ["Brick Wall Calculator", "/brick-block/brick-wall-calculator"],
  ["Brick Calculator", "/brick-block/brick-calculator"],
  ["Brick Paver Calculator", "/brick-block/brick-paver-calculator"],
  ["Mortar Calculator", "/brick-block/mortar-calculator"],
  ["Mortar Mix Calculator", "/brick-block/mortar-mix-calculator"],
  ["Brick Cost Calculator", "/brick-block/brick-cost-calculator"],
];

function jsonLd() {
  const websiteId = `${SITE_URL}/#website`;
  const pageId = `${PAGE_URL}#webpage`;
  const calculatorId = `${PAGE_URL}#calculator`;
  const breadcrumbId = `${PAGE_URL}#breadcrumb`;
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
        dateModified: "2026-12-14",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": calculatorId },
        about: {
          "@type": "Thing",
          name: "Block wall material takeoff: blocks, mortar, core grout, and rebar",
        },
        breadcrumb: { "@id": breadcrumbId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": calculatorId,
        name: "Block Wall Calculator",
        url: PAGE_URL,
        description: DESCRIPTION,
        applicationCategory: "UtilityApplication",
        applicationSubCategory: "Construction Calculator",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        browserRequirements: "Requires JavaScript",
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
            name: "Brick & Block",
            item: `${SITE_URL}/brick-block`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Block Wall Calculator",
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
    <BlockWallCalculatorClient
      initialLength={readParam(params.l)}
      initialHeight={readParam(params.h)}
      initialOpeningArea={readParam(params.oa)}
      initialWallType={readParam(params.wt)}
      initialDepth={readParam(params.depth)}
      initialGrout={readParam(params.grout)}
      initialWaste={readParam(params.waste)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function BlockWallCalculatorPage({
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
                <Link href="/brick-block" className="hover:text-red-700">
                  Brick &amp; Block
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="font-semibold text-slate-700">
                Block Wall Calculator
              </li>
            </ol>
          </nav>

          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Block Wall Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate concrete blocks (CMU), mortar bags, core grout, and
              reinforcing steel for partitions, exterior walls, and retaining
              walls. Enter dimensions, deduct openings, and select block depth
              and grouting.
            </p>
          </header>

          <section
            id="calculator"
            aria-label="Block wall material calculator"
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
            <BlockWallCalculatorVisual />
          </div>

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
              How many blocks do I need for a block wall?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply wall length by wall height, subtract door or window
              opening area to get net wall area, and multiply by{" "}
              <strong>1.125 blocks per square foot</strong> (144 ÷ (16 × 8)) for
              standard 8 × 16 inch nominal block faces with 3/8-inch mortar
              joints. Add 3%–5% waste for cuts and breakage, then estimate
              mortar bags by block depth and grout if filling cores.
            </p>
          </section>

          <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <section id="how-to-calculate" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Calculator
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                How to calculate a block wall
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Calculating a block wall starts with net wall face area and the
                standard 8 × 16 inch nominal module (including a 3/8-inch
                mortar joint), which yields 1.125 blocks per square foot. Block
                thickness (4 to 12 inches) governs mortar coverage per bag,
                core grout volume, and structural reinforcement. For block-only
                takeoffs or lightweight garden walls, see our{" "}
                <Link
                  href="/brick-block/concrete-block-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  concrete block calculator
                </Link>{" "}
                and{" "}
                <Link
                  href="/brick-block/cinder-block-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  cinder block calculator
                </Link>
                .
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Basic formulas</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Net wall area = Wall length × Wall height − Opening area
                  <br />
                  Base blocks = Net wall area (sq ft) × 1.125
                  <br />
                  Blocks to order = Base blocks × (1 + Waste % ÷ 100)
                  <br />
                  Courses = ceil((Wall height in ft × 12) ÷ 8)
                  <br />
                  Mortar bags ≈ Net wall area ÷ coverage per bag
                  <br />
                  Grout = Net area × (0.30 × Depth ÷ 8) × Grout factor
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                Always round block and bag counts up to whole units, and set
                aside roughly 10% half blocks (8 × 8 × 8 in nominal) for
                corners, wall ends, and opening jambs to maintain staggered
                head joints.
              </p>
            </section>

            <section id="wall-types" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Layers aria-hidden="true" className="h-5 w-5 text-red-700" />
                Block wall types compared
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">Wall type</th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Typical depth
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">Grouting</th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Reinforcement
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Typical use
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Partition
                      </th>
                      <td className="p-3 text-slate-600">4 in (100 mm)</td>
                      <td className="p-3 text-slate-600">None (hollow)</td>
                      <td className="p-3 text-slate-600">Optional</td>
                      <td className="p-3 text-slate-600">
                        Interior dividing walls
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Standard CMU
                      </th>
                      <td className="p-3 text-slate-600">8 in (200 mm)</td>
                      <td className="p-3 text-slate-600">Partial</td>
                      <td className="p-3 text-slate-600">
                        Verticals + bond beam
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Retaining wall
                      </th>
                      <td className="p-3 text-slate-600">8–12 in</td>
                      <td className="p-3 text-slate-600">Full or partial</td>
                      <td className="p-3 text-slate-600">
                        Engineered rebar schedule
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Fully reinforced
                      </th>
                      <td className="p-3 text-slate-600">10–12 in</td>
                      <td className="p-3 text-slate-600">Full cores</td>
                      <td className="p-3 text-slate-600">
                        Vertical + horizontal bars
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Structural, foundation, and retaining walls require project-specific
                engineering for soil loads, wind/seismic zones, and footing
                dimensions.
              </p>
            </section>

            <section id="coverage" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Block wall coverage and mortar by block depth
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Block depth
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Blocks / sq ft
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Sq ft / 80-lb mortar bag
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Full grout / sq ft
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        4 in (100 mm)
                      </th>
                      <td className="p-3 text-slate-600">1.125</td>
                      <td className="p-3 text-slate-600">≈ 26.7 sq ft</td>
                      <td className="p-3 text-slate-600">≈ 0.15 cu ft</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        6 in (150 mm)
                      </th>
                      <td className="p-3 text-slate-600">1.125</td>
                      <td className="p-3 text-slate-600">≈ 24.9 sq ft</td>
                      <td className="p-3 text-slate-600">≈ 0.225 cu ft</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        8 in (200 mm)
                      </th>
                      <td className="p-3 text-slate-600">1.125</td>
                      <td className="p-3 text-slate-600">≈ 22.2 sq ft</td>
                      <td className="p-3 text-slate-600">≈ 0.30 cu ft</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        10 in (250 mm)
                      </th>
                      <td className="p-3 text-slate-600">1.125</td>
                      <td className="p-3 text-slate-600">≈ 19.6 sq ft</td>
                      <td className="p-3 text-slate-600">≈ 0.375 cu ft</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        12 in (300 mm)
                      </th>
                      <td className="p-3 text-slate-600">1.125</td>
                      <td className="p-3 text-slate-600">≈ 17.8 sq ft</td>
                      <td className="p-3 text-slate-600">≈ 0.45 cu ft</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Block count per square foot stays constant at 1.125 for standard
                8 × 16 inch nominal faces, while thicker blocks consume more
                mortar and grout per square foot.
              </p>
            </section>

            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: 24 ft × 8 ft standard 8-inch block wall
              </h2>
              <p className="leading-7 text-slate-700">
                A 24 ft × 8 ft wall has a gross area of 192 sq ft. Subtracting a
                20 sq ft opening leaves 172 sq ft of net wall area across 12
                courses. Base blocks: 172 × 1.125 = 193.5 blocks. With 5% waste,
                order 204 full blocks plus ~21 half blocks. Mortar at 8-inch
                depth (22.2 sq ft/bag + 5% waste): ceil((172 ÷ 22.2) × 1.05) = 9
                bags of 80-lb mortar. Refine joint mortar with our{" "}
                <Link
                  href="/brick-block/mortar-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  mortar calculator
                </Link>
                , or size core-fill grout separately in the{" "}
                <Link
                  href="/brick-block/block-fill-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  block fill calculator
                </Link>
                .
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Illustrative only. Verify block dimensions, joint thickness,
                grouting, and reinforcement schedules with your supplier and
                engineer. For clay-brick veneer walls instead of CMU, try the{" "}
                <Link
                  href="/brick-block/brick-wall-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  brick wall calculator
                </Link>
                .
              </p>
            </section>

            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                What affects a block wall estimate?
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  Net wall area — subtract doors, windows, and vents from gross
                  length × height.
                </li>
                <li>
                  Block depth (4–12 in) — changes mortar bags, core grout, and
                  wall mass.
                </li>
                <li>
                  Grouting level — hollow, partial cells, or full core fill.
                </li>
                <li>
                  Waste allowance — 3%–5% for straight walls; more for corners,
                  steps, and cuts.
                </li>
                <li>
                  Half blocks and bond beam blocks — plan for corner offsets and
                  top horizontal reinforcement.
                </li>
              </ul>
            </section>

            <section id="faq" className="mb-10 scroll-mt-6">
              <div className="mb-4 flex items-center gap-2">
                <HelpCircle
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                <h2 className="text-xl font-bold text-slate-950">
                  Block Wall Calculator FAQs
                </h2>
              </div>
              <div className="space-y-4">
                {faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-xl border border-slate-200 bg-slate-50/40 p-4 sm:p-5"
                  >
                    <h3 className="text-base font-bold text-slate-900">
                      {faq.question}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-700">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section id="related-calculators" className="scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <BookOpen aria-hidden="true" className="h-5 w-5 text-red-700" />
                Related Brick &amp; Block Calculators
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Explore all{" "}
                <Link
                  href="/brick-block"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  brick and block calculators
                </Link>{" "}
                or use these related tools for other masonry and construction
                estimates.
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