// app/brick-block/concrete-block-calculator/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  BookOpen,
  BrickWall,
  Calculator,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  Home,
  Ruler,
  ShieldCheck,
} from "lucide-react";

import ConcreteBlockCalculatorClient from "./concrete-block-calculator-client";
import { ConcreteBlockCalculatorVisual } from "./concrete-block-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/brick-block/concrete-block-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE =
  "Concrete Block & CMU Grout Calculator: How Many Blocks Do I Need?";
const DESCRIPTION =
  "Free concrete block and CMU grout calculator. Estimate how many cinder or concrete blocks, mortar bags, core-fill grout volume, and rebar you need by block depth (4–12 in).";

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
    question: "How many concrete blocks do I need per square foot?",
    answer:
      "For a standard 8 × 8 × 16 inch CMU or cinder block (nominal with 3/8 inch mortar joints), you need 1.125 blocks per square foot of wall face. Each nominal block face is 8 × 16 inches (128 sq in), so 144 ÷ 128 = 1.125 blocks per sq ft before waste.",
  },
  {
    question: "How many cinder blocks do I need for a 10×10 or 20×8 wall?",
    answer:
      "A 10 × 10 ft wall (100 sq ft) needs 113 base blocks, or 119 blocks with 5% waste. A 20 × 8 ft wall (160 sq ft) with no openings needs 180 base blocks, or 189 blocks with 5% waste. Subtract door or window openings before multiplying by 1.125 blocks per sq ft.",
  },
  {
    question: "How much grout do I need to fill CMU concrete blocks?",
    answer:
      "A fully grouted 8-inch CMU wall takes roughly 0.30 cubic feet of grout per square foot of wall face (about 1.11 cubic yards per 100 sq ft, or ~101 blocks per cubic yard). One 80-lb bag of core-fill grout yields ~0.60–0.65 cu ft (~45–46 bags per cubic yard). Partially grouted walls with rebar at 32\"–48\" on center use roughly 35%–40% of the full grout volume.",
  },
  {
    question: "How many concrete blocks are in a square metre?",
    answer:
      "Using a standard 8 × 8 × 16 inch CMU, one square metre of wall face takes about 12.11 blocks before waste (1.125 blocks/sq ft × 10.7639 sq ft/sq m).",
  },
  {
    question: "How many concrete blocks are on a pallet?",
    answer:
      "Standard 8 × 8 × 16 inch CMU are commonly palletized at 75 to 108 blocks per pallet, or about 65 to 90 square feet of wall area. Exact pallet counts vary by block depth and manufacturer — confirm with your supplier before ordering.",
  },
  {
    question: "What is the difference between concrete block and cinder block?",
    answer:
      "Concrete block (CMU) uses Portland cement, sand, and gravel aggregate, while cinder block traditionally uses cinders or coal ash, making it lighter and lower strength. Today 'cinder block' is often used casually for any CMU. This calculator uses standard CMU coverage for both, but verify actual dimensions and compressive strength with your supplier.",
  },
  {
    question: "How much mortar do I need for a concrete block wall?",
    answer:
      "One 80 lb bag of masonry mortar typically lays about 25 to 30 eight-inch CMU, or roughly 22.2 square feet of 8-inch block wall. Thicker blocks (10 or 12 inch) use more mortar per square foot, while thinner 4 or 6 inch blocks use less. This calculator estimates bags by wall depth and waste allowance.",
  },
  {
    question: "How much does a concrete block weigh?",
    answer:
      "A hollow 8 × 8 × 16 inch CMU weighs about 28 to 35 pounds. When filled with grout, the same block weighs roughly 55 to 65 pounds or more, and solid blocks weigh about 50 to 55 pounds hollow. Check footing capacity and lifting limits with your engineer or contractor.",
  },
  {
    question: "Do I need to fill block cells with grout?",
    answer:
      "Not every wall requires full grouting. Non-load-bearing partitions may stay hollow, while walls with vertical rebar, bond beams, corners, lintels, or lateral/retaining loads typically require grouting in specified cells or full cores per the structural drawings.",
  },
  {
    question: "Can I use this calculator for a retaining wall?",
    answer:
      "You can use it for an initial material estimate, but retaining walls must be engineered for soil pressure, surcharge loads, drainage, footing width, block thickness, grouting, and rebar spacing. Always follow a structural engineer's design for retaining walls.",
  },
  {
    question: "What is a concrete block course?",
    answer:
      "A course is one continuous horizontal row of masonry blocks. Standard CMU has an 8-inch nominal height (including the mortar joint), so an 8-foot wall equals 12 courses and a 10-foot wall equals 15 courses.",
  },
];

const relatedCalculators: [string, string][] = [
  ["Block Fill Calculator", "/brick-block/block-fill-calculator"],
  ["Concrete Block Fill Calculator", "/concrete/concrete-block-fill-calculator"],
  ["Cinder Block Calculator", "/brick-block/cinder-block-calculator"],
  ["Block Wall Calculator", "/brick-block/block-wall-calculator"],
  ["Mortar Calculator", "/brick-block/mortar-calculator"],
  ["Mortar Mix Calculator", "/brick-block/mortar-mix-calculator"],
  ["Brick Calculator", "/brick-block/brick-calculator"],
  ["Brick Wall Calculator", "/brick-block/brick-wall-calculator"],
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
          name: "Concrete masonry unit (CMU) block and grout quantity estimation",
        },
        breadcrumb: { "@id": breadcrumbId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": calculatorId,
        name: "Concrete Block & CMU Grout Calculator",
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
            name: "Concrete Block Calculator",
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

function readParam(value: string | string[] | undefined, maxLength = 24) {
  return typeof value === "string" ? value.slice(0, maxLength) : "";
}

async function CalculatorSection({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;

  return (
    <ConcreteBlockCalculatorClient
      initialLength={readParam(params.l)}
      initialHeight={readParam(params.h)}
      initialDepth={readParam(params.depth)}
      initialGrouting={readParam(params.grout)}
      initialReinforcement={readParam(params.rebar)}
      initialWaste={readParam(params.waste)}
      initialUnit={readParam(params.u)}
      initialOpeningArea={readParam(
        params.oa ?? params.openingArea ?? params.opening,
      )}
    />
  );
}

export default function ConcreteBlockCalculatorPage({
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
                Concrete Block Calculator
              </li>
            </ol>
          </nav>

          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free CMU &amp; cinder block estimator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Concrete Block &amp; CMU Grout Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate how many concrete blocks (CMU) or cinder blocks you need
              for a wall, plus mortar bags, core-fill grout volume, and rebar.
              Choose your block depth (4–12 in), grouting level, and
              reinforcement for a complete masonry takeoff.
            </p>
          </header>

          {/* 1. CALCULATOR */}
          <section
            id="calculator"
            aria-label="Concrete block quantity calculator"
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
            <ConcreteBlockCalculatorVisual />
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
              How many concrete or cinder blocks do I need?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply wall length by wall height, subtract door or window
              openings to get net wall area, and multiply by 1.125 blocks per
              square foot for standard 8 × 8 × 16 inch CMU (with 3/8 inch
              mortar joints). Add a 3%–5% waste allowance for cuts and
              breakage. This calculator also estimates mortar bags, CMU core-fill
              grout volume (cu ft and yd³), and rebar based on block depth and
              reinforcement.
            </p>
          </section>

          {/* 3. ARTICLE */}
          <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <section id="how-to-calculate" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Calculator
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                How to calculate concrete blocks for a wall
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                A concrete block (CMU) wall takeoff combines the wall face area,
                the block coverage rate, and the material for joints, cores, and
                reinforcement. Standard 8 × 8 × 16 inch CMU with 3/8 inch joints
                covers 1.125 blocks per square foot, regardless of block depth.
                Block depth (4 to 12 inches) affects mortar, grout, and
                reinforcement.
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Basic formulas</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Gross wall area = Length × Height
                  <br />
                  Net wall area = Gross wall area − Openings
                  <br />
                  Base blocks = Net wall area × 1.125 (blocks/sq ft)
                  <br />
                  Blocks to order = Base blocks × (1 + Waste% ÷ 100)
                  <br />
                  Courses = Height ÷ 8 in
                  <br />
                  Mortar bags ≈ Net wall area ÷ coverage per 80-lb bag
                  <br />
                  Grout ≈ Net wall area × 0.30 cu ft/sq ft (8&quot; CMU) ×
                  grouting factor
                  <br />
                  Vertical rebar bars = ceil(Length ÷ 4 ft) + 1
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                For blocks of different lengths or heights, or with unusual joint
                widths, replace the 1.125 blocks-per-square-foot factor with 144
                ÷ ((block length + joint) × (block height + joint)) — the same
                logic used in brick calculation. For multi-section layouts or
                course-by-course wall takeoffs, try our{" "}
                <Link
                  href="/brick-block/block-wall-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  block wall calculator
                </Link>
                . If you are working with lighter fly-ash units or garden walls,
                see the{" "}
                <Link
                  href="/brick-block/cinder-block-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  cinder block calculator
                </Link>
                .
              </p>
            </section>

            <section id="cmu-sizes" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Common CMU sizes and typical uses
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Block depth
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Nominal face
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Typical use
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        4 in (100 mm)
                      </th>
                      <td className="p-3">8 × 16 in</td>
                      <td className="p-3">
                        Interior partitions, non-bearing walls
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        6 in (150 mm)
                      </th>
                      <td className="p-3">8 × 16 in</td>
                      <td className="p-3">
                        Interior walls, some exterior veneer
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        8 in (200 mm)
                      </th>
                      <td className="p-3">8 × 16 in</td>
                      <td className="p-3">
                        Most common — exterior and structural walls
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        10 in (250 mm)
                      </th>
                      <td className="p-3">8 × 16 in</td>
                      <td className="p-3">
                        Load-bearing, some retaining walls
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        12 in (300 mm)
                      </th>
                      <td className="p-3">8 × 16 in</td>
                      <td className="p-3">
                        Reinforced structural and retaining walls
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section id="grout-and-rebar" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <ShieldCheck
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                CMU block grout volume &amp; reinforcement guide
              </h2>
              <div className="mb-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-sm font-bold text-slate-900">No grout</p>
                  <p className="mt-1 text-xs font-semibold text-slate-500">
                    Hollow block only
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Common for interior partitions and non-structural walls. No
                    core filling required.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-sm font-bold text-slate-900">
                    Partial grout
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-500">
                    Verticals + bond beam
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Grout only in cells with rebar, plus the bond beam course.
                    Standard residential reinforced wall practice.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-sm font-bold text-slate-900">
                    Fully grouted
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-500">
                    All cells filled
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Highest strength. Required for some structural, retaining,
                    and high-wind walls. Uses the most grout.
                  </p>
                </div>
              </div>

              <h3 className="mb-2 text-base font-bold text-slate-900">
                CMU block grout volume &amp; coverage by block depth
              </h3>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        CMU Block Depth
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Full Grout (cu ft / sq ft)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Full Grout (yd³ / 100 sq ft)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Blocks Filled / yd³
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Partial Grout (32&quot;–48&quot; OC)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        4 in (100 mm)
                      </th>
                      <td className="p-3 font-mono">~0.14 cu ft</td>
                      <td className="p-3 font-mono">~0.52 yd³</td>
                      <td className="p-3 font-mono">~215 blocks</td>
                      <td className="p-3 font-mono">~0.05–0.06 cu ft/sq ft</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        6 in (150 mm)
                      </th>
                      <td className="p-3 font-mono">~0.22 cu ft</td>
                      <td className="p-3 font-mono">~0.81 yd³</td>
                      <td className="p-3 font-mono">~138 blocks</td>
                      <td className="p-3 font-mono">~0.08–0.09 cu ft/sq ft</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        8 in (200 mm)
                      </th>
                      <td className="p-3 font-mono">~0.30 cu ft</td>
                      <td className="p-3 font-mono">~1.11 yd³</td>
                      <td className="p-3 font-mono">~101 blocks</td>
                      <td className="p-3 font-mono">~0.11–0.12 cu ft/sq ft</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        10 in (250 mm)
                      </th>
                      <td className="p-3 font-mono">~0.38 cu ft</td>
                      <td className="p-3 font-mono">~1.41 yd³</td>
                      <td className="p-3 font-mono">~80 blocks</td>
                      <td className="p-3 font-mono">~0.14–0.15 cu ft/sq ft</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        12 in (300 mm)
                      </th>
                      <td className="p-3 font-mono">~0.46 cu ft</td>
                      <td className="p-3 font-mono">~1.70 yd³</td>
                      <td className="p-3 font-mono">~66 blocks</td>
                      <td className="p-3 font-mono">~0.17–0.18 cu ft/sq ft</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                One 80-lb bag of masonry core-fill grout yields roughly
                0.60–0.65 cu ft (about 45–46 bags per cubic yard). To calculate{" "}
                <Link
                  href="/concrete/concrete-block-fill-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  how much concrete to fill a concrete block
                </Link>{" "}
                cell-by-cell (in cu yd or 60-lb / 80-lb bags), use our Concrete
                Block Fill Calculator. For ASTM C476 core-fill grout volume in 80-lb
                grout bags, use our{" "}
                <Link
                  href="/brick-block/block-fill-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  block fill calculator
                </Link>
                , and estimate bed/head joint bags separately with the{" "}
                <Link
                  href="/brick-block/mortar-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  mortar calculator
                </Link>
                .
              </p>
            </section>

            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <BrickWall
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                Worked example: 20 × 8 ft reinforced block wall
              </h2>
              <p className="leading-7 text-slate-700">
                A 20 ft × 8 ft wall has 160 sq ft gross area. With a 24 sq ft
                door opening, net wall area is 136 sq ft. Using standard 8-inch
                CMU (1.125 blocks/sq ft), that&apos;s 153 base blocks. With 5%
                waste, order 161 blocks. Standard reinforcement adds 6 vertical
                #4 bars (~60 ft) and one bond beam course (~22 ft), plus ladder
                reinforcement on alternate courses (~120 ft). Partially grouting
                adds about 16 cu ft (~0.6 cu yd) of grout. Mortar at 8-inch
                depth: about 7 bags of 80-lb mortar.
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                This is an illustrative example. Confirm block, mortar, grout,
                and reinforcement quantities with your supplier and structural
                engineer.
              </p>
            </section>

            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                What affects concrete block quantity?
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  Block depth (wall thickness) — affects mortar, grout, and
                  reinforcement, not block count.
                </li>
                <li>
                  Block dimensions and joint width — standard 8 × 16 face
                  yields 1.125 blocks/sq ft.
                </li>
                <li>Wall dimensions and door/window openings.</li>
                <li>
                  Bond pattern and corner details — usually a running bond with
                  half blocks at offsets.
                </li>
                <li>
                  Grouting level — partial vs fully grouted affects grout
                  quantity, not block count.
                </li>
                <li>
                  Reinforcement — vertical bars, bond beams, and ladder
                  reinforcement.
                </li>
                <li>
                  Waste — typically 3%–5% for standard walls, higher for
                  complex geometry.
                </li>
              </ul>
            </section>

            {/* FAQ — always expanded */}
            <section id="faq" className="mb-10 scroll-mt-6">
              <div className="mb-4 flex items-center gap-2">
                <HelpCircle
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                <h2 className="text-xl font-bold text-slate-950">
                  Concrete Block Calculator FAQs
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
                Explore these related tools or view the{" "}
                <Link
                  href="/brick-block"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  brick &amp; block calculator hub
                </Link>{" "}
                for other masonry and construction estimates.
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