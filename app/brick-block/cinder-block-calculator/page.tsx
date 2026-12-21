// app/brick-block/cinder-block-calculator/page.tsx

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
  Layers,
  Ruler,
  Scale,
} from "lucide-react";

import CinderBlockCalculatorClient from "./cinder-block-calculator-client";
import { CinderBlockCalculatorVisual } from "./cinder-block-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/brick-block/cinder-block-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE =
  "Cinder Block Calculator: Blocks, Half/Cap Blocks, Weight & Cost";
const DESCRIPTION =
  "Free cinder block calculator to estimate cinder blocks, half blocks, cap blocks, mortar bags, wall weight, and 2026 material costs by wall height or courses.";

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
    question: "How many cinder blocks do I need per square foot?",
    answer:
      "For standard 8 × 8 × 16 inch cinder blocks with 3/8 inch mortar joints, you need 1.125 blocks per square foot of wall face. That is the same coverage as concrete block (CMU) because both are nominally 8 × 16 inch on the face. Coverage stays 1.125 per sq ft regardless of block depth (4, 6, 8, 10, or 12 inch).",
  },
  {
    question: "How much do cinder blocks cost in 2026?",
    answer:
      "Standard 8 × 8 × 16 inch hollow cinder blocks typically cost $1.80 to $3.00 per block in 2026 (about $2.05 to $3.40 per sq ft of wall face for blocks alone). Adding mortar ($7–$10 per 80-lb bag), cap blocks, and delivery puts DIY material costs around $3.00 to $4.50 per sq ft, while professional masonry installation ranges from $12 to $25+ per sq ft.",
  },
  {
    question: "How much does a cinder block weigh?",
    answer:
      "A hollow 8 × 8 × 16 inch cinder block typically weighs 28–35 lb — slightly less than a concrete block (about 35–45 lb) because cinder blocks use cinders or fly ash instead of gravel aggregate. Common hollow weights: 4-inch ≈ 25 lb, 6-inch ≈ 30 lb, 8-inch ≈ 35 lb, 10-inch ≈ 42 lb, 12-inch ≈ 48 lb. Fully grouted blocks weigh 2× to 3× more.",
  },
  {
    question: "What is the difference between a cinder block and a concrete block?",
    answer:
      "Cinder blocks are made with cinders or fly ash as the aggregate, making them lighter and slightly less strong. Concrete blocks (CMU) use sand and gravel and are stronger and heavier. Both share the same nominal 8 × 16 inch face, so blocks-per-square-foot is identical. For load-bearing, grouted, or reinforced walls, prefer concrete block and use the Concrete Block Calculator.",
  },
  {
    question: "How many cinder blocks are in a course?",
    answer:
      "A course is one horizontal row of blocks. For standard 16-inch nominal length with 3/8 inch joints, one course covers 16 inches of wall length, so the number of blocks per course equals wall length in inches divided by 16. A 20-foot wall (240 inches) has 15 blocks per course.",
  },
  {
    question: "How tall is a wall of cinder blocks?",
    answer:
      "Each cinder block course is 8 inches tall including the mortar joint. So a wall of N courses is N × 8 inches tall. Six courses equal 48 inches (4 ft), twelve courses equal 96 inches (8 ft). Garden and landscape walls are usually 3–6 courses; foundation walls often 10–14 courses.",
  },
  {
    question: "Should I add cap blocks on top of a garden wall?",
    answer:
      "Yes — cap blocks are strongly recommended for garden, landscape, and freestanding walls. They finish the top of the wall, protect the cores from water, and help shed water away from the wall. Cap blocks are typically 2 to 4 inches thick and match the wall width. Plan for about 1 cap block per 16 inches of wall length for one top row.",
  },
  {
    question: "How many half blocks should I order?",
    answer:
      "Half blocks (8 × 8 × 8 inch) are used at corners, ends of walls, and around openings to maintain the running bond. A common rule of thumb is about 10% of the standard block count. This calculator shows the half-block estimate separately so you can order them with your full blocks.",
  },
  {
    question: "How much does a cinder block wall weigh?",
    answer:
      "Hollow cinder block walls weigh roughly 30–40 psf of wall face for 8-inch block, or about 240–320 lb per linear foot of an 8-foot-tall wall. Fully grouted walls weigh about twice that. Wall weight matters for footing design, beam sizing, and transport planning. This calculator shows total weight, wall psf, and dead load per linear foot.",
  },
  {
    question: "How much mortar do I need for a cinder block wall?",
    answer:
      "One 80 lb bag of masonry mortar typically covers about 25 to 30 blocks, or about 22 square feet of 8-inch block wall face. Coverage varies with block depth and joint workmanship. This calculator estimates mortar bags from the net wall area, block depth, and a waste allowance.",
  },
  {
    question: "Can I build a retaining wall with cinder blocks?",
    answer:
      "Only with engineered design. Standard hollow cinder blocks are not appropriate for retaining walls without reinforcement, grouting, and a proper footing and drainage design. For a retaining wall, use the Concrete Block Calculator to plan grout and rebar, and have the wall designed by a licensed engineer or use a proprietary segmental retaining-wall system.",
  },
];

const relatedCalculators: [string, string][] = [
  ["Concrete Block Calculator", "/brick-block/concrete-block-calculator"],
  ["Block Fill Calculator", "/brick-block/block-fill-calculator"],
  ["Concrete Block Fill Calculator", "/concrete/concrete-block-fill-calculator"],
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
          name: "Cinder block quantity, cap block, wall weight, and cost estimation",
        },
        breadcrumb: { "@id": breadcrumbId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": calculatorId,
        name: "Cinder Block Calculator",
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
            name: "Cinder Block Calculator",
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
    <CinderBlockCalculatorClient
      initialLength={readParam(params.l)}
      initialHeight={readParam(params.h)}
      initialCourses={readParam(params.c)}
      initialHeightMode={readParam(params.hm)}
      initialDepth={readParam(params.depth)}
      initialApplication={readParam(params.app)}
      initialCap={readParam(params.cap)}
      initialWaste={readParam(params.waste)}
      initialUnit={readParam(params.u)}
      initialOpeningArea={readParam(
        params.oa ?? params.openingArea ?? params.opening,
      )}
    />
  );
}

export default function CinderBlockCalculatorPage({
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
        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
              <li>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1 hover:text-red-700"
                >
                  <Home aria-hidden="true" className="h-4 w-4" />
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4" />
              </li>
              <li>
                <Link href="/brick-block" className="hover:text-red-700">
                  Brick &amp; Block
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4" />
              </li>
              <li aria-current="page" className="font-semibold text-slate-900">
                Cinder Block Calculator
              </li>
            </ol>
          </nav>

          <header className="mb-7 max-w-3xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Cinder Block Calculator
            </h1>
            <p className="text-base leading-7 text-slate-700">
              Estimate how many cinder blocks you need for a wall — plus half
              blocks, cap blocks, mortar bags, and total wall weight. Specify the
              wall by height or by number of 8-inch courses, ideal for garden
              walls and quick estimates.
            </p>
          </header>

          <section
            id="calculator"
            aria-label="Cinder block quantity calculator"
            className="mb-12 scroll-mt-6"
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
            <CinderBlockCalculatorVisual />
          </div>

          <section
            aria-labelledby="quick-answer-heading"
            className="mb-8 rounded-xl border border-red-200 bg-red-50/70 p-4 sm:p-5"
          >
            <h2
              id="quick-answer-heading"
              className="mb-2 flex items-center gap-2 font-bold text-slate-950"
            >
              <CheckCircle2
                aria-hidden="true"
                className="h-5 w-5 text-red-700"
              />
              How many cinder blocks do I need?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply wall length by wall height to get the gross area, then
              subtract doors and windows. Multiply the net area by{" "}
              <strong>1.125 blocks per square foot</strong> for standard 8 × 8
              × 16 inch cinder blocks with 3/8 inch joints. Add about 5% waste,
              plus ~10% in half blocks for corners and ends. For garden and
              landscape walls, add one row of cap blocks on top (about 1 cap per
              16 inches of length). This calculator also estimates mortar bags and
              total wall weight.
            </p>
          </section>

          <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <section id="how-to-calculate" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Calculator
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                How to calculate cinder blocks for a wall
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                A cinder block wall takeoff starts with the wall face area and
                the block coverage rate — identical to concrete block.
                Cinder-block-specific touches are half blocks at corners, cap
                blocks on top of garden walls, and wall weight for foundation
                planning.
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Basic formulas</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Gross wall area = Length × Height
                  <br />
                  Net wall area = Gross wall area − Openings
                  <br />
                  Base blocks = Net area × 1.125 (blocks/sq ft)
                  <br />
                  Blocks to order = Base blocks × (1 + Waste% ÷ 100)
                  <br />
                  Half blocks ≈ 10% of standard blocks
                  <br />
                  Cap blocks = ceil(Length in inches ÷ 16) — one top row
                  <br />
                  Courses = Wall height in inches ÷ 8
                  <br />
                  Mortar bags ≈ Net area ÷ coverage per 80-lb bag
                  <br />
                  Wall weight = Total blocks × block weight × 1.03
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                If you specify the wall by courses instead of height, wall
                height equals courses × 8 inches. This is handy for garden walls,
                where &quot;4 courses&quot; or &quot;6 courses&quot; is more
                natural than &quot;32 inches&quot; or &quot;48 inches.&quot; For
                multi-wall layouts or structural CMU takeoffs, see our{" "}
                <Link
                  href="/brick-block/block-wall-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  block wall calculator
                </Link>
                , and estimate 80-lb mortar bag counts in detail with the{" "}
                <Link
                  href="/brick-block/mortar-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  mortar calculator
                </Link>
                .
              </p>
            </section>

            {/* 2026 Cinder Block Wall Sizes & Material Cost */}
            <section id="wall-size-chart" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <DollarSign
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                2026 Cinder block wall sizes, quantities &amp; material cost
              </h2>
              <p className="mb-4 text-sm leading-6 text-slate-600">
                Quick estimates for standard 8 × 8 × 16 inch hollow cinder
                blocks (including +5% waste, 80-lb mortar bags, and typical 2026
                DIY material costs before delivery or footing concrete).
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Wall Size (Courses)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Wall Area
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Blocks (+5% Waste)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Half / Cap &amp; Mortar
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Est. Material Cost
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        10 × 4 ft Garden (6 courses)
                      </th>
                      <td className="p-3 font-mono">40 sq ft</td>
                      <td className="p-3 font-mono">48 blocks</td>
                      <td className="p-3 font-mono">5 half / 8 cap · 2 bags</td>
                      <td className="p-3 font-mono">$110–$160</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        20 × 4 ft Garden (6 courses)
                      </th>
                      <td className="p-3 font-mono">80 sq ft</td>
                      <td className="p-3 font-mono">95 blocks</td>
                      <td className="p-3 font-mono">10 half / 15 cap · 4 bags</td>
                      <td className="p-3 font-mono">$210–$310</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        10 × 8 ft Partition (12 courses)
                      </th>
                      <td className="p-3 font-mono">80 sq ft</td>
                      <td className="p-3 font-mono">95 blocks</td>
                      <td className="p-3 font-mono">10 half · 4 bags</td>
                      <td className="p-3 font-mono">$200–$290</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        20 × 8 ft Shed Wall (12 courses)
                      </th>
                      <td className="p-3 font-mono">160 sq ft</td>
                      <td className="p-3 font-mono">189 blocks</td>
                      <td className="p-3 font-mono">19 half · 8 bags</td>
                      <td className="p-3 font-mono">$400–$580</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        30 × 8 ft Perimeter (12 courses)
                      </th>
                      <td className="p-3 font-mono">240 sq ft</td>
                      <td className="p-3 font-mono">284 blocks</td>
                      <td className="p-3 font-mono">28 half · 11 bags</td>
                      <td className="p-3 font-mono">$600–$870</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Need core-fill grout or rebar estimates? Use our{" "}
                <Link
                  href="/brick-block/concrete-block-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Concrete Block &amp; CMU Grout Calculator
                </Link>{" "}
                or{" "}
                <Link
                  href="/brick-block/block-fill-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Block Fill Calculator
                </Link>
                .
              </p>
            </section>

            <section id="cinder-vs-concrete" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Layers aria-hidden="true" className="h-5 w-5 text-red-700" />
                Cinder block vs concrete block
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-left">
                      <th scope="col" className="py-2 pr-4 font-semibold text-slate-900">
                        Property
                      </th>
                      <th scope="col" className="py-2 pr-4 font-semibold text-slate-900">
                        Cinder block
                      </th>
                      <th scope="col" className="py-2 font-semibold text-slate-900">
                        Concrete block (CMU)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700">
                    <tr className="border-b border-slate-100">
                      <th scope="row" className="py-2 pr-4 text-left font-semibold">Aggregate</th>
                      <td className="py-2 pr-4">Cinders / fly ash</td>
                      <td className="py-2">Sand + gravel</td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <th scope="row" className="py-2 pr-4 text-left font-semibold">Typical 8&quot; hollow weight</th>
                      <td className="py-2 pr-4">28–35 lb</td>
                      <td className="py-2">35–45 lb</td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <th scope="row" className="py-2 pr-4 text-left font-semibold">Compressive strength</th>
                      <td className="py-2 pr-4">Lower</td>
                      <td className="py-2">Higher</td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <th scope="row" className="py-2 pr-4 text-left font-semibold">Coverage (per sq ft)</th>
                      <td className="py-2 pr-4">1.125 blocks</td>
                      <td className="py-2">1.125 blocks</td>
                    </tr>
                    <tr>
                      <th scope="row" className="py-2 pr-4 text-left font-semibold">Common use</th>
                      <td className="py-2 pr-4">
                        Interior, garden, light walls
                      </td>
                      <td className="py-2">
                        Structural, foundation, reinforced walls
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs leading-5 text-slate-500">
                Because both share the 8 × 16 inch face, the block count formula
                is the same. Use cinder blocks for light, non-structural work;
                use concrete block (CMU) wherever you need grouting,
                reinforcement, or higher compressive strength.
              </p>
            </section>

            <section id="weights" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Scale aria-hidden="true" className="h-5 w-5 text-red-700" />
                Cinder block weight and wall dead load
              </h2>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-sm font-bold text-slate-900">
                    Hollow block weight
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-500">
                    Per block
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    4&quot; ≈ 25 lb · 6&quot; ≈ 30 lb · 8&quot; ≈ 35 lb ·
                    10&quot; ≈ 42 lb · 12&quot; ≈ 48 lb (hollow cinder blocks
                    with mortar).
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-sm font-bold text-slate-900">
                    Wall weight
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-500">
                    psf of wall face
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Hollow 8&quot; cinder block wall ≈ 40 psf. Fully grouted ≈
                    80–90 psf. Multiply by wall height to get dead load per
                    linear foot.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-sm font-bold text-slate-900">
                    Foundation planning
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-500">
                    Why it matters
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Wall dead load affects footing width, beam sizing, and
                    transport planning. This calculator shows total weight, psf,
                    and lb/ft for structural checks.
                  </p>
                </div>
              </div>
            </section>

            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: 24 ft × 6-course garden wall
              </h2>
              <p className="leading-7 text-slate-700">
                24 ft long × 6 courses (48 inches = 4 ft tall) has a gross area
                of 96 sq ft. With no openings, net area is 96 sq ft. Base blocks
                = 96 × 1.125 = 108 blocks. With 5% waste, order 114 standard
                blocks plus ~12 half blocks and 18 cap blocks (24 ft = 288
                inches ÷ 16 = 18). Mortar at 8-inch depth ≈ 5 bags of 80 lb.
                Wall weight ≈ 114 × 35 lb × 1.03 ≈ 4,113 lb (about 2.06 US
                tons), or ~43 psf, or ~171 lb/ft dead load.
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                This is an illustrative example. Confirm all quantities, weights,
                and dead loads with your supplier and — for anything structural —
                with a licensed engineer.
              </p>
            </section>

            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                What affects cinder block quantity?
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>Wall face area and door/window openings.</li>
                <li>
                  Block depth (4, 6, 8, 10, 12 in) — affects mortar and weight,
                  not block count.
                </li>
                <li>
                  Number of courses — 8 in each, including the mortar joint.
                </li>
                <li>Bond pattern and corners — adds half blocks and cuts.</li>
                <li>
                  Cap blocks — one extra top row for garden and landscape walls.
                </li>
                <li>
                  Waste — typically 3% interior, 5% exterior/garden, higher for
                  complex shapes.
                </li>
                <li>
                  Block weight class — cinder (lighter) vs concrete (heavier).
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
                  Cinder Block Calculator FAQs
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
                  full brick and block calculator directory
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