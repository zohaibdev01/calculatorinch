// app/brick-block/brick-calculator/page.tsx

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
  Ruler,
} from "lucide-react";

import BrickCalculatorClient from "./brick-calculator-client";
import { BrickCalculatorVisual } from "./brick-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/brick-block/brick-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Brick Calculator: How Many Bricks Do I Need & Wall Cost?";
const DESCRIPTION =
  "Estimate how many bricks, mortar bags, and budget you need for a single or 9-inch brick wall from length, height, openings, brick size, and waste.";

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
    question: "How many bricks do I need for a wall?",
    answer:
      "Multiply the net wall area by the bricks-per-square-foot rate for your brick size and joint thickness, apply any bond-pattern correction, then add a waste allowance. A 20 ft × 8 ft wall using modular brick with 3/8-inch joints needs about 1,097 bricks before waste — roughly 1,208 bricks with 10% waste.",
  },
  {
    question: "How many bricks are in 1 square foot of a 9-inch wall?",
    answer:
      "A 9-inch double-wythe brick wall uses two brick layers side-by-side. With US modular bricks (3/8-inch joints), that equals about 13.7 bricks per sq ft (2 × 6.86). In regions using standard 9×4.5×3-inch clay bricks, a 9-inch wall requires roughly 10 to 11 bricks per square foot.",
  },
  {
    question: "How much does a brick cost (and what is the cost of 1,000 bricks)?",
    answer:
      "Standard clay facing bricks typically cost $0.50 to $1.10 per brick, or $500 to $1,100 per 1,000 bricks for materials alone. Installed brickwork (bricks, mortar, and mason labor) commonly runs $12 to $30+ per square foot of wall area.",
  },
  {
    question: "How many bricks are in a cube?",
    answer:
      "A standard cube of modular clay bricks usually contains 500 bricks (roughly 70–75 sq ft of single-wythe wall coverage). Larger brick formats like Norman or Utility often ship with 350 to 450 bricks per cube.",
  },
  {
    question: "How many bricks do I need for a 10x10 room?",
    answer:
      "A 10×10 ft room with 8 ft walls has 320 sq ft of gross wall area (about 284 sq ft net after subtracting 1 door and 1 window). Using modular brick at 6.86 bricks/sq ft plus 10% waste, you need roughly 2,143 bricks for single-wythe walls (or ~4,285 for double-wythe 9-inch walls).",
  },
  {
    question: "How many bricks are in a square foot?",
    answer:
      "With standard 3/8-inch joints, modular brick (7⅝ × 2¼ in) needs about 6.86 bricks per sq ft, standard brick (8 × 2¼ in) about 6.55, queen about 5.76, king about 4.61, Roman about 6.0, Norman about 4.57, utility about 3.0, and closure about 4.5. Coverage changes with joint thickness.",
  },
  {
    question: "How does mortar joint thickness affect brick count?",
    answer:
      "Thicker joints mean fewer bricks per square foot. A modular brick with a 1/4-inch joint needs about 7.3 bricks per sq ft; with a 3/8-inch joint about 6.86; and with a 1/2-inch joint about 6.45. Always match the joint thickness your mason will use.",
  },
  {
    question: "What waste allowance should I use for bricks?",
    answer:
      "5% is typical for simple running-bond walls with few cuts. Use 10% for walls with openings, corners, or pattern changes, and 15%+ for intricate patterns, curved walls, or restoration work. The calculator rounds the final brick count up.",
  },
  {
    question: "Do different bond patterns change the brick quantity?",
    answer:
      "Yes, when the bond uses full headers that turn through the wall. Running bond and stack bond are the base. Common bond with full headers every fifth course adds about 20%, English bond about 50%, and Flemish bond about 33%. The calculator applies BIA Technical Note 10 correction factors.",
  },
  {
    question: "How much mortar do I need for a brick wall?",
    answer:
      "This calculator gives an approximate 80-lb mortar bag estimate based on brick count and face size. For a detailed mortar estimate by joint thickness and wall type, use the Mortar Calculator or Mortar Mix Calculator linked below.",
  },
  {
    question: "Can I use this calculator for metric measurements?",
    answer:
      "Yes. Switch to Metric to enter length and height in metres and openings in square metres. Coverage is reported per square metre. Brick sizes are still shown in inches on the selector; the calculator converts internally.",
  },
  {
    question: "How do I calculate bricks for a wall with openings?",
    answer:
      "Measure the gross wall area, subtract the area of doors, windows, and other openings to get the net wall area, then multiply by the coverage rate. The calculator deducts openings before applying bond corrections and waste.",
  },
];

const relatedCalculators = [
  ["Brick Cost Calculator", "/brick-block/brick-cost-calculator"],
  ["Brick Wall Calculator", "/brick-block/brick-wall-calculator"],
  ["Brick Paver Calculator", "/brick-block/brick-paver-calculator"],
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
          name: "Brick quantity and wall cost estimation",
        },
        breadcrumb: { "@id": breadcrumbId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": calculatorId,
        name: "Brick Calculator",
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
            name: "Brick Calculator",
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
    <BrickCalculatorClient
      initialLength={readParam(params.l)}
      initialHeight={readParam(params.h)}
      initialOpeningArea={readParam(params.oa)}
      initialBrickType={readParam(params.type)}
      initialJoint={readParam(params.joint)}
      initialBond={readParam(params.bond)}
      initialWaste={readParam(params.waste)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function BrickCalculatorPage({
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
                <Link href="/brick-block" className="hover:text-red-700">
                  Brick &amp; Block
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="font-semibold text-slate-700">
                Brick Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Brick Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate how many bricks and mortar bags you need for a wall. Enter
              wall dimensions, choose brick size, joint thickness, and bond
              pattern, and review 2026 brick cost benchmarks.
            </p>
          </header>

          {/* Calculator */}
          <section
            id="calculator"
            aria-label="Brick quantity calculator"
            className="mb-10 scroll-mt-6"
          >
            <Suspense
              fallback={
                <div
                  className="grid gap-5 lg:grid-cols-12"
                  aria-label="Loading calculator"
                >
                  <div className="h-[540px] animate-pulse rounded-2xl bg-white lg:col-span-5" />
                  <div className="h-[540px] animate-pulse rounded-2xl bg-slate-100 lg:col-span-7" />
                </div>
              }
            >
              <CalculatorSection searchParams={searchParams} />
            </Suspense>
          </section>

          <div className="mb-8">
            <BrickCalculatorVisual />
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
              <CheckCircle2
                aria-hidden="true"
                className="h-5 w-5 text-red-700"
              />
              How many bricks do I need &amp; how much do bricks cost?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply net wall area by bricks per square foot (<strong>~6.86</strong>{" "}
              for modular brick single-wythe, or <strong>~13.7</strong> for a 9-inch
              double-wythe wall) and add 5%–10% waste. Standard clay bricks cost{" "}
              <strong>$0.50 to $1.10 each</strong> ($500–$1,100 per 1,000 bricks),
              or $12 to $30+/sq ft professionally installed.
            </p>
          </section>

          <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            {/* How to calculate */}
            <section id="how-to-calculate" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Calculator
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                How to calculate bricks for a wall
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                A brick estimate starts with the net wall area and the coverage
                rate for your brick size and joint thickness. The coverage rate
                is the number of bricks that fit in one square foot of wall,
                including the mortar joint. If you are building a structural
                veneer with wall ties or double wythes, see our{" "}
                <Link
                  href="/brick-block/brick-wall-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  brick wall calculator
                </Link>
                ; for patios and walkways, use our{" "}
                <Link
                  href="/brick-block/brick-paver-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  brick paver calculator
                </Link>
                .
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Basic formula</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Net wall area = Wall length × Wall height − Opening area
                  <br />
                  Bricks per sq ft = 144 ÷ ((brick length + joint) × (brick height + joint))
                  <br />
                  Bricks = Net area × Coverage × (1 + Bond correction) × (1 + Waste % ÷ 100)
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                All brick and joint dimensions are in inches for the coverage
                formula. For metric, convert the final coverage to bricks per
                square metre by multiplying by 10.7639. Bond corrections apply
                only when full headers turn through the wall — running bond and
                stack bond are the base.
              </p>
            </section>

            {/* Brick coverage table */}
            <section id="brick-coverage" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Brick sizes and coverage (3/8-inch joints)
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">Brick type</th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Face size (L × H, in)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Bricks / sq ft
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Bricks / sq m
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Modular
                      </th>
                      <td className="p-3 font-mono text-slate-700">
                        7⅝ × 2¼
                      </td>
                      <td className="p-3 text-slate-600">≈ 6.86</td>
                      <td className="p-3 text-slate-600">≈ 73.8</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Standard
                      </th>
                      <td className="p-3 font-mono text-slate-700">8 × 2¼</td>
                      <td className="p-3 text-slate-600">≈ 6.55</td>
                      <td className="p-3 text-slate-600">≈ 70.5</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">Queen</th>
                      <td className="p-3 font-mono text-slate-700">
                        7⅝ × 2¾
                      </td>
                      <td className="p-3 text-slate-600">≈ 5.76</td>
                      <td className="p-3 text-slate-600">≈ 62.0</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">King</th>
                      <td className="p-3 font-mono text-slate-700">
                        9⅝ × 2¾
                      </td>
                      <td className="p-3 text-slate-600">≈ 4.61</td>
                      <td className="p-3 text-slate-600">≈ 49.6</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">Roman</th>
                      <td className="p-3 font-mono text-slate-700">
                        11⅝ × 1⅝
                      </td>
                      <td className="p-3 text-slate-600">≈ 6.00</td>
                      <td className="p-3 text-slate-600">≈ 64.6</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Norman
                      </th>
                      <td className="p-3 font-mono text-slate-700">
                        11⅝ × 2¼
                      </td>
                      <td className="p-3 text-slate-600">≈ 4.57</td>
                      <td className="p-3 text-slate-600">≈ 49.2</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Utility
                      </th>
                      <td className="p-3 font-mono text-slate-700">
                        11⅝ × 3⅝
                      </td>
                      <td className="p-3 text-slate-600">≈ 3.00</td>
                      <td className="p-3 text-slate-600">≈ 32.3</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Closure
                      </th>
                      <td className="p-3 font-mono text-slate-700">
                        7⅝ × 3⅝
                      </td>
                      <td className="p-3 text-slate-600">≈ 4.50</td>
                      <td className="p-3 text-slate-600">≈ 48.4</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Coverage assumes standard 3/8-inch joints. Thicker joints
                reduce coverage; thinner joints increase it. Sizes follow ASTM
                C216 and common manufacturer data. Confirm exact dimensions with
                your brick supplier.
              </p>
            </section>

            {/* Brick cost & project benchmarks */}
            <section id="brick-cost-guide" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <DollarSign
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                Brick cost &amp; common wall quantity benchmarks (2026)
              </h2>
              <p className="mb-4 text-sm leading-6 text-slate-700">
                Need a custom material and labor quote? Enter your exact brick
                price in our{" "}
                <Link
                  href="/brick-block/brick-cost-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  Brick Cost Calculator
                </Link>
                , or use these 2026 reference figures (based on modular brick
                with 10% waste):
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Project / Quantity Reference
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Bricks Needed (+10% Waste)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Brick Material Cost ($0.50–$1.10/brick)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        1 sq ft of 9-inch (Double-Wythe) Wall
                      </th>
                      <td className="p-3 text-slate-600">~13.7 modular (10–11 std 9&quot;)</td>
                      <td className="p-3 font-semibold text-slate-900">$7 – $15 / sq ft</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        10×10 ft Wall (100 sq ft, single-wythe)
                      </th>
                      <td className="p-3 text-slate-600">755 bricks</td>
                      <td className="p-3 font-semibold text-slate-900">$378 – $830</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        10×10 Room (4 walls × 8 ft, net 284 sq ft)
                      </th>
                      <td className="p-3 text-slate-600">2,143 bricks</td>
                      <td className="p-3 font-semibold text-slate-900">$1,072 – $2,357</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        1 Cube of Modular Bricks
                      </th>
                      <td className="p-3 text-slate-600">500 bricks (~73 sq ft)</td>
                      <td className="p-3 font-semibold text-slate-900">$250 – $550</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        1,000 Bricks Bulk Order
                      </th>
                      <td className="p-3 text-slate-600">1,000 bricks (~145 sq ft)</td>
                      <td className="p-3 font-semibold text-slate-900">$500 – $1,100</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Worked example */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: 20 ft × 8 ft modular brick wall
              </h2>
              <p className="leading-7 text-slate-700">
                A 20 ft × 8 ft wall with no openings has a net area of 160 sq
                ft. Modular brick with 3/8-inch joints covers 6.86 bricks per
                sq ft, so the base count is 160 × 6.86 = 1,097.6 bricks.
                Running bond needs no correction. Adding 10% waste gives 1,207.4,
                rounded up to 1,208 bricks.
              </p>
              <p className="mt-3 leading-7 text-slate-700">
                If the design calls for English bond (full headers every second
                course), apply a 50% correction before waste: 1,097.6 × 1.5 =
                1,646.4, then × 1.1 = 1,811 bricks. Mortar is approximately
                1,208 ÷ 163 ≈ 8 bags of 80-lb mix — verify exact pre-blended
                bags with our{" "}
                <Link
                  href="/brick-block/mortar-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  mortar calculator
                </Link>{" "}
                or batch cement, lime, and sand with the{" "}
                <Link
                  href="/brick-block/mortar-mix-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  mortar mix calculator
                </Link>
                .
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Illustrative only. Replace the brick type, joint, bond, and
                waste with your project values. Confirm bond requirements with
                the project drawings.
              </p>
            </section>

            {/* Planning tips */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                What affects brick quantity?
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>Brick size — larger bricks cover more wall area per unit.</li>
                <li>Joint thickness — thicker joints mean fewer bricks per sq ft.</li>
                <li>Wall area — deduct doors, windows, and other openings.</li>
                <li>Bond pattern — full-header bonds add 20%–50% bricks.</li>
                <li>Waste allowance — 5% for simple walls, 10%–15% for complex geometry.</li>
                <li>Cutting and corners — more cuts mean more waste.</li>
                <li>Double-wythe walls — multiply the face count by the number of wythes.</li>
              </ul>
            </section>
            {/* FAQ */}
            <section id="faq" className="mb-10 scroll-mt-6">
              <div className="mb-4 flex items-center gap-2">
                <HelpCircle
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                <h2 className="text-xl font-bold text-slate-950">
                  Brick Calculator FAQs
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

            {/* Related calculators */}
            <section id="related-calculators" className="scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <BookOpen aria-hidden="true" className="h-5 w-5 text-red-700" />
                Related Brick &amp; Block Calculators
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Browse{" "}
                <Link
                  href="/brick-block"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  all brick and block calculators
                </Link>{" "}
                or explore these related tools for other masonry and construction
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