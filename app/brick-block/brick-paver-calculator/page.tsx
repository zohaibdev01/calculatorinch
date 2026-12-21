// app/brick-block/brick-paver-calculator/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Grid3X3,
  HelpCircle,
  Home,
  Layers,
  Ruler,
} from "lucide-react";

import BrickPaverCalculatorClient from "./brick-paver-calculator-client";
import { BrickPaverCalculatorVisual } from "./brick-paver-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/brick-block/brick-paver-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Brick Paver Calculator: How Many Pavers, Base & Sand?";
const DESCRIPTION =
  "Estimate brick pavers, pallets, compacted base gravel, bedding sand, polymeric sand, and edge restraint for patios, walkways, and driveways.";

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
    question: "How many brick pavers do I need per square foot?",
    answer:
      "A standard 4 × 8 inch brick paver covers 32 square inches (0.222 sq ft), or 4.5 pavers per square foot before joints and waste. With a 1/8-inch joint, coverage is about 4.3 pavers per sq ft; with a 3/8-inch joint, about 3.94 per sq ft. The calculator adjusts automatically for the paver size and joint width you enter.",
  },
  {
    question: "How many pavers do I need for a 10×10 or 12×12 patio?",
    answer:
      "For a 10 × 10 ft patio (100 sq ft), standard 4 × 8 inch brick pavers take about 450 base pavers—order roughly 473 pavers with 5% waste (running bond) or 495 pavers with 10% waste (herringbone). For a 12 × 12 ft patio (144 sq ft), you need 144 base 12 × 12 inch pavers (152–159 with 5%–10% waste) or 648 base 4 × 8 inch pavers (681–713 with 5%–10% waste).",
  },
  {
    question: "How much waste should I add for brick pavers?",
    answer:
      "Add 5% for straight running bond or stack bond layouts with simple square edges. Add 8%–10% for basketweave or 90° herringbone, and 10%–15% for 45° herringbone, diagonal layouts, curves, and projects with many cuts around steps or posts. The calculator sets the waste allowance automatically when you pick a pattern, and you can override it.",
  },
  {
    question: "How much base gravel do I need under pavers?",
    answer:
      "Compacted base depth depends on load: 4 inches for walkways, 4–6 inches for patios, and 8–12 inches for driveways. Base volume in cubic yards = area (sq ft) × depth (in) ÷ 324. Because crushed stone compacts, this calculator applies a 1.15× compaction factor so you order enough loose gravel to achieve the finished compacted thickness.",
  },
  {
    question: "How much bedding sand goes under brick pavers?",
    answer:
      "A typical bedding sand layer is 1 inch (25 mm), screeded level over the compacted base. Sand volume = area × depth ÷ 324. Unlike base gravel, bedding sand is not compacted before laying pavers, so no compaction factor is applied. About 1 ton (0.74 cu yd) of washed concrete sand covers 240 square feet at 1 inch deep.",
  },
  {
    question: "How much polymeric sand do I need for paver joints?",
    answer:
      "Polymeric sand coverage depends on joint width, paver thickness, and brand. A 50 lb bag typically covers 40–60 square feet for 1/4–3/8 inch joints, and 65–85 square feet for narrower 1/8 inch joints. This calculator uses 50 square feet per bag as a working estimate—always check the bag label for your specific paver thickness and joint width.",
  },
  {
    question: "How many pavers are on a pallet?",
    answer:
      "Most suppliers palletize standard brick pavers at roughly 100–144 square feet per pallet (around 450–640 standard 4 × 8 pavers). This calculator uses 120 square feet per pallet as an average and rounds up to full pallets. Confirm exact pallet coverage and minimum order rules with your supplier.",
  },
  {
    question: "Do I need edge restraint for a paver patio?",
    answer:
      "Yes. Plastic, aluminum, or concrete edge restraint keeps the outer pavers from shifting and opening joints under foot or vehicle traffic. This calculator estimates linear feet of edge restraint from the project perimeter plus 5% for corners, and spike count at 2-foot spacing.",
  },
  {
    question: "Can I use this calculator for metric measurements?",
    answer:
      "Yes. Switch to Metric to enter patio length and width in metres, base and sand depths in millimetres, and joint width in millimetres. Base gravel, bedding sand, and edge restraint are reported in cubic metres, metric tons, and metres.",
  },
];

const relatedCalculators: [string, string][] = [
  ["Brick Calculator", "/brick-block/brick-calculator"],
  ["Brick Wall Calculator", "/brick-block/brick-wall-calculator"],
  ["Brick Cost Calculator", "/brick-block/brick-cost-calculator"],
  ["Concrete Block Calculator", "/brick-block/concrete-block-calculator"],
  ["Cinder Block Calculator", "/brick-block/cinder-block-calculator"],
  ["Block Wall Calculator", "/brick-block/block-wall-calculator"],
  ["Mortar Calculator", "/brick-block/mortar-calculator"],
  ["Mortar Mix Calculator", "/brick-block/mortar-mix-calculator"],
  ["Block Fill Calculator", "/brick-block/block-fill-calculator"],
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
          name: "Brick paver quantity and hardscape material estimation",
        },
        breadcrumb: { "@id": breadcrumbId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": calculatorId,
        name: "Brick Paver Calculator",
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
            name: "Brick Paver Calculator",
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
    <BrickPaverCalculatorClient
      initialLength={readParam(params.l)}
      initialWidth={readParam(params.w)}
      initialPaverSize={readParam(params.size)}
      initialCustomLength={readParam(params.cl)}
      initialCustomWidth={readParam(params.cw)}
      initialPattern={readParam(params.pattern)}
      initialBaseDepth={readParam(params.base)}
      initialSandDepth={readParam(params.sand)}
      initialJoint={readParam(params.joint)}
      initialWaste={readParam(params.waste)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function BrickPaverCalculatorPage({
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
                Brick Paver Calculator
              </li>
            </ol>
          </nav>

          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Brick Paver Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate how many brick pavers you need for a patio, walkway, or
              driveway — plus pallets, compacted base gravel, bedding sand,
              polymeric joint sand, and edge restraint. Choose your paver size
              and laying pattern, and the calculator applies the right waste
              allowance.
            </p>
          </header>

          {/* 1. CALCULATOR */}
          <section
            id="calculator"
            aria-label="Brick paver quantity calculator"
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
            <BrickPaverCalculatorVisual />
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
              How many brick pavers do I need?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply project length by width to find total square footage,
              divide by the coverage of one paver (face size plus joint), and
              add a waste allowance — 5% for running bond or stack bond, 8%–10%
              for basketweave or 90° herringbone, and 15% for 45° herringbone or
              diagonal cuts. Standard 4 × 8 inch brick pavers cover about 4.5
              pavers per sq ft before joints and waste.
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
                How to calculate brick pavers for a patio or walkway
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                A paver takeoff has two parts: the surface pavers and everything
                underneath. Measure the finished area, choose a paver size and
                pattern, then add waste for cuts and breakage. Calculate base
                gravel with a compaction factor, bedding sand loose, and joint
                sand from coverage assumptions. For vertical walls or garden
                borders instead of flat paving, use our{" "}
                <Link
                  href="/brick-block/brick-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  brick calculator
                </Link>{" "}
                or{" "}
                <Link
                  href="/brick-block/brick-wall-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  brick wall calculator
                </Link>
                .
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Basic formulas</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Project area = Length × Width
                  <br />
                  Paver coverage (sq ft) = (paver length + joint) × (paver width
                  + joint) ÷ 144
                  <br />
                  Pavers to order = ceil(Area ÷ Paver coverage × (1 + Waste% ÷
                  100))
                  <br />
                  Base gravel (cu yd) = Area × Base depth (in) ÷ 324 × 1.15
                  compaction
                  <br />
                  Bedding sand (cu yd) = Area × Sand depth (in) ÷ 324
                  <br />
                  Polymeric sand (bags) ≈ Area ÷ 50 sq ft per bag
                  <br />
                  Edge restraint (lf) ≈ Perimeter × 1.05
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                For irregular shapes, split the area into rectangles, triangles,
                and partial circles, calculate each section, and add the
                results. Measure border bands separately if they use a different
                color, size, or paver style.
              </p>
            </section>

            <section id="paver-sizes" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Grid3X3 aria-hidden="true" className="h-5 w-5 text-red-700" />
                Common brick paver sizes and coverage
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Paver size
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Face area
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Pavers / sq ft
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        100 sq ft patio (base)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        4 × 8 in (standard brick)
                      </th>
                      <td className="p-3">0.222 sq ft</td>
                      <td className="p-3">4.50</td>
                      <td className="p-3">450 pavers</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">6 × 6 in</th>
                      <td className="p-3">0.250 sq ft</td>
                      <td className="p-3">4.00</td>
                      <td className="p-3">400 pavers</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">6 × 9 in</th>
                      <td className="p-3">0.375 sq ft</td>
                      <td className="p-3">2.67</td>
                      <td className="p-3">267 pavers</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">8 × 8 in</th>
                      <td className="p-3">0.444 sq ft</td>
                      <td className="p-3">2.25</td>
                      <td className="p-3">225 pavers</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">12 × 12 in</th>
                      <td className="p-3">1.000 sq ft</td>
                      <td className="p-3">1.00</td>
                      <td className="p-3">100 pavers</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">12 × 18 in</th>
                      <td className="p-3">1.500 sq ft</td>
                      <td className="p-3">0.67</td>
                      <td className="p-3">67 pavers</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">16 × 16 in</th>
                      <td className="p-3">1.778 sq ft</td>
                      <td className="p-3">0.56</td>
                      <td className="p-3">57 pavers</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs leading-5 text-slate-500">
                Coverage shown before joints and waste. Joint width reduces
                pavers per square foot because each unit occupies more area.
              </p>
            </section>

            <section id="base-and-sand" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Layers aria-hidden="true" className="h-5 w-5 text-red-700" />
                Base gravel, bedding sand, and joint sand
              </h2>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-sm font-bold text-slate-900">
                    Compacted base gravel
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-500">
                    4–6 in patios · 8–12 in driveways
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Crushed stone or DGA base compacted in 2-inch lifts. This
                    calculator applies a 1.15× compaction factor so you order
                    enough loose gravel.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-sm font-bold text-slate-900">
                    Bedding sand
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-500">
                    ~1 in (25 mm), screeded
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Washed concrete sand screeded over the base. Do not compact
                    before laying pavers. About one ton covers 240 sq ft at 1
                    inch.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-sm font-bold text-slate-900">
                    Polymeric joint sand
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-500">
                    50 sq ft / bag assumption
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Swept into joints after laying. Coverage varies with joint
                    width and paver thickness — check the bag for the
                    manufacturer&apos;s stated coverage.
                  </p>
                </div>
              </div>
            </section>

            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: 12 × 16 ft patio with 4 × 8 pavers
              </h2>
              <p className="leading-7 text-slate-700">
                A 12 × 16 ft patio is 192 sq ft. Using 4 × 8 inch brick pavers
                (4.5 per sq ft before joints), the base count is 864 pavers.
                With a 10% waste allowance, order 951 pavers. Base gravel at 4
                inches compacted: 192 × 4 ÷ 324 × 1.15 ≈ 2.7 cu yd (about 3.8
                tons). Bedding sand at 1 inch: 192 ÷ 12 ≈ 0.6 cu yd (about 0.8
                tons). Polymeric sand: 192 ÷ 50 ≈ 4 bags. Edge restraint:
                perimeter 56 ft × 1.05 ≈ 59 linear ft. You can also price out
                brick quantities and project labor with our{" "}
                <Link
                  href="/brick-block/brick-cost-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  brick cost calculator
                </Link>
                .
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                This is an illustrative example. Confirm paver coverage, base
                depth, and sand coverage with your supplier and project
                specification.
              </p>
            </section>

            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                What affects paver quantity and waste?
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  Paver dimensions and joint width — wider joints mean fewer
                  pavers per square foot.
                </li>
                <li>
                  Laying pattern — running bond ~5%, herringbone ~10%,
                  diagonal/herringbone 45° ~15%.
                </li>
                <li>
                  Edge conditions — curves, circles, steps, and posts increase
                  cutting and waste.
                </li>
                <li>Breakage during transport and installation.</li>
                <li>Supplier pallet coverage and minimum order quantities.</li>
                <li>
                  Base depth and compaction requirements for the intended use.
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
                  Brick Paver Calculator FAQs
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
                Visit the{" "}
                <Link
                  href="/brick-block"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  brick &amp; block calculator hub
                </Link>{" "}
                or explore these related tools for other masonry and
                construction estimates.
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