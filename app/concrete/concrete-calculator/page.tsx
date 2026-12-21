// app/concrete/concrete-calculator/page.tsx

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

import ConcreteCalculatorClient from "./concrete-calculator-client";
import { ConcreteCalculatorVisual } from "./concrete-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/concrete/concrete-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Concrete Calculator: Yards, Bags & Mix Estimator";
const DESCRIPTION =
  "Free concrete calculator for slabs, footings, and Sonotubes. Instantly estimate cubic yards, 80-lb & 60-lb bags, weight, and mix ratios.";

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
    question: "How do I calculate yards of concrete?",
    answer:
      "Multiply length (ft) × width (ft) × thickness (ft) to get cubic feet, then divide by 27 to get cubic yards. For example, a 10 ft × 10 ft × 4 in (0.333 ft) slab equals 33.33 ft³ ÷ 27 = 1.23 cubic yards. Add 10% waste to order 1.36 cubic yards.",
  },
  {
    question: "How many bags of concrete are in a cubic yard?",
    answer:
      "One cubic yard (27 cubic feet) of concrete equals 45 bags of 80-lb pre-mixed concrete (0.60 ft³ per bag), 60 bags of 60-lb concrete (0.45 ft³ per bag), or 90 bags of 40-lb concrete (0.30 ft³ per bag). In metric, one cubic meter equals 80 bags of 25-kg concrete mix.",
  },
  {
    question: "How much concrete do I need for a 10×10 slab?",
    answer:
      "A 10 ft × 10 ft concrete slab at 4 inches thick requires 1.23 cubic yards (33.3 ft³) before waste, or 1.36 cubic yards with 10% waste — equal to 62 bags of 80-lb concrete or 82 bags of 60-lb concrete. At 6 inches thick, it requires 1.85 cubic yards (2.04 yd³ with 10% waste).",
  },
  {
    question: "How many bags of cement per cubic yard for site mixing?",
    answer:
      "For a standard 1:2:3 concrete mix (M15), 1 cubic yard requires about 7 bags of 94-lb Portland cement (7.4 bags of 50-kg cement per m³). Stronger 1:1.5:3 structural mixes (M20) require about 8 bags per cubic yard, while leaner 1:2:4 mixes (M10) need about 6 bags per cubic yard.",
  },
  {
    question: "What is the best concrete mix ratio for a slab or driveway?",
    answer:
      "For residential patios, walkways, and slabs, a 1:2:3 mix (1 part cement, 2 parts sand, 3 parts coarse aggregate) or 3,000–3,500 psi ready-mix is standard. For driveways and structural footings, use 1:1.5:3 (M20) or 4,000 psi concrete.",
  },
  {
    question: "How do I calculate concrete for a Sonotube or round column?",
    answer:
      "Switch the project shape to Column / Sonotube, enter the tube diameter in inches and depth in inches, and set the number of piers. The formula is π × (Diameter ÷ 2)² × Depth ÷ 1,728 to get cubic feet, then divide by 27 for cubic yards.",
  },
  {
    question: "What does the 1.54 dry-volume factor mean?",
    answer:
      "Dry ingredients (cement, sand, and gravel) have air voids between particles. Multiplying wet concrete volume by 1.54 converts finished wet volume into the dry loose material volume needed so the concrete yields the full target volume once mixed with water.",
  },
  {
    question: "How much does a cubic yard of concrete weigh?",
    answer:
      "Normal-weight concrete weighs approximately 4,000 lb per cubic yard (148 lb per cubic foot, or 2,400 kg per cubic meter). Reinforced concrete weighs roughly 4,150 lb per cubic yard. The calculator displays the estimated total weight automatically.",
  },
  {
    question: "How much extra concrete should I order for waste?",
    answer:
      "Order 5% to 10% extra for standard formed slabs and footings, and 10% to 15% extra for uneven subgrades, thickened edges, or concrete pump lines. Ordering slightly more prevents cold joints caused by running short mid-pour.",
  },
  {
    question: "Does this calculator include rebar, gravel base, or concrete cost?",
    answer:
      "This tool calculates concrete volume (yd³, ft³, m³), pre-mixed bags, concrete weight, and site-batch ingredients. Use our dedicated Concrete Cost Calculator for pricing, Rebar Calculator for steel reinforcement, and Gravel Calculator for sub-base stone.",
  },
];

const relatedCalculators = [
  ["Concrete Slab Calculator", "/concrete/concrete-slab-calculator"],
  ["Concrete Yard Calculator", "/concrete/concrete-yard-calculator"],
  ["Concrete Bag Calculator", "/concrete/concrete-bag-calculator"],
  ["Concrete Cost Calculator", "/concrete/concrete-cost-calculator"],
  ["Concrete Footing Calculator", "/concrete/concrete-footing-calculator"],
  ["Concrete Column Calculator", "/concrete/concrete-column-calculator"],
  ["Concrete Stairs Calculator", "/concrete/concrete-stairs-calculator"],
  ["Concrete Driveway Calculator", "/concrete/concrete-driveway-calculator"],
  ["Concrete Mix Calculator", "/concrete/concrete-mix-calculator"],
  ["Concrete Volume Calculator", "/concrete/concrete-volume-calculator"],
  ["Concrete Weight Calculator", "/concrete/concrete-weight-calculator"],
  ["Cement Calculator", "/concrete/cement-calculator"],
  ["Sand Calculator", "/concrete/sand-calculator"],
  ["Flow Fill Calculator", "/concrete/flow-fill-calculator"],
  ["Gravel Calculator", "/concrete/gravel-calculator"],
  ["Rebar Calculator", "/concrete/rebar-calculator"],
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
          name: "Concrete cubic yards, pre-mixed bags, weight, and mix ratio estimation",
        },
        breadcrumb: { "@id": breadcrumbId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": calculatorId,
        name: "Concrete Calculator",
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
            name: "Concrete",
            item: `${SITE_URL}/concrete`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Concrete Calculator",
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
    <ConcreteCalculatorClient
      initialShape={readParam(params.s)}
      initialLength={readParam(params.l)}
      initialWidth={readParam(params.w)}
      initialDiameter={readParam(params.d)}
      initialThickness={readParam(params.t)}
      initialSlabCount={readParam(params.n)}
      initialMixRatio={readParam(params.m)}
      initialWaste={readParam(params.waste)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function ConcreteCalculatorPage({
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
                <Link href="/concrete" className="hover:text-red-700">
                  Concrete
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="font-semibold text-slate-700">
                Concrete Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Concrete Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Calculate how much concrete you need in cubic yards, cubic feet,
              cubic meters, and pre-mixed bags (80-lb, 60-lb, 40-lb, or 25-kg)
              for slabs, footings, walls, and Sonotube columns — or compare pour
              types across{" "}
              <Link
                href="/concrete"
                className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
              >
                all concrete calculators
              </Link>
              .
            </p>
          </header>

          {/* Calculator */}
          <section
            id="calculator"
            aria-label="Concrete quantity calculator"
            className="mb-10 scroll-mt-6"
          >
            <Suspense
              fallback={
                <div
                  className="grid gap-5 lg:grid-cols-12"
                  aria-label="Loading calculator"
                >
                  <div className="h-[700px] animate-pulse rounded-2xl bg-white lg:col-span-5" />
                  <div className="h-[700px] animate-pulse rounded-2xl bg-slate-100 lg:col-span-7" />
                </div>
              }
            >
              <CalculatorSection searchParams={searchParams} />
            </Suspense>
          </section>

          <div className="mb-8">
            <ConcreteCalculatorVisual />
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
              How do you calculate how much concrete you need?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply <strong>Length × Width × Thickness</strong> (in feet) to
              find cubic feet, divide by <strong>27</strong> to get{" "}
              <strong>cubic yards</strong>, and add <strong>10% waste</strong>.
              For bagged concrete, multiply cubic feet by{" "}
              <strong>1.67</strong> for 80-lb bags (45 bags per yd³) or by{" "}
              <strong>2.22</strong> for 60-lb bags (60 bags per yd³). Once you
              have your yardage or bag count, estimate delivery and labor in our{" "}
              <Link
                href="/concrete/concrete-cost-calculator"
                className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
              >
                concrete cost calculator
              </Link>
              .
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
                How to calculate concrete yards, bags, and materials
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Whether you are ordering ready-mix concrete by the cubic yard,
                buying pre-mixed bags at a hardware store, or batching raw
                cement, sand, and gravel on site, every estimate starts with
                wet volume — which you can also check step by step in our{" "}
                <Link
                  href="/concrete/concrete-volume-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  concrete volume calculator
                </Link>
                .
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">
                  Core concrete formulas
                </p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Rectangular volume (ft³) = Length (ft) × Width (ft) ×
                  (Thickness in ÷ 12)
                  <br />
                  Column / Sonotube volume (ft³) = π × (Diameter in ÷ 24)² ×
                  (Depth in ÷ 12)
                  <br />
                  Cubic yards (yd³) = (Total ft³ × (1 + Waste %)) ÷ 27
                  <br />
                  80-lb pre-mixed bags = ceil(Total ft³ with waste ÷ 0.60)
                  <br />
                  60-lb pre-mixed bags = ceil(Total ft³ with waste ÷ 0.45)
                  <br />
                  Dry batch volume = Volume with waste × 1.54
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                Use the <strong>Number of identical pours</strong> input when
                estimating multiple fence post holes, deck piers, or pad
                footings of the same size — or see our guide on{" "}
                <Link
                  href="/guides/how-many-80lb-bags-of-concrete-for-a-fence-post"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  how many 80lb bags of concrete for a fence post
                </Link>{" "}
                for hole-depth and gravel charts. Always include 5%–10% extra
                for spillage, form deflection, and uneven subgrades.
              </p>
            </section>

            {/* Bags per cubic yard table */}
            <section id="bags-per-yard" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Pre-mixed concrete bags per cubic yard &amp; slab size
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">Bag size</th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Yield per bag
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Bags per 1 yd³
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Bags for 10×10×4&quot; slab (incl. 10% waste)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr className="bg-red-50/40">
                      <th scope="row" className="p-3 text-left font-semibold text-slate-800">
                        80 lb bag (US standard)
                      </th>
                      <td className="p-3 font-mono text-slate-700">0.60 ft³</td>
                      <td className="p-3 font-mono font-bold text-slate-800">
                        45 bags
                      </td>
                      <td className="p-3 font-mono text-slate-700">62 bags</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        60 lb bag
                      </th>
                      <td className="p-3 font-mono text-slate-700">0.45 ft³</td>
                      <td className="p-3 font-mono text-slate-700">60 bags</td>
                      <td className="p-3 font-mono text-slate-700">82 bags</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        40 lb bag
                      </th>
                      <td className="p-3 font-mono text-slate-700">0.30 ft³</td>
                      <td className="p-3 font-mono text-slate-700">90 bags</td>
                      <td className="p-3 font-mono text-slate-700">123 bags</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        25 kg bag (Metric)
                      </th>
                      <td className="p-3 font-mono text-slate-700">
                        0.0125 m³
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        ≈ 62 bags (80 / m³)
                      </td>
                      <td className="p-3 font-mono text-slate-700">84 bags</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                For pours larger than 1.5 to 2 cubic yards (more than 70–90
                eighty-pound bags), ordering a ready-mix concrete truck is
                usually faster, more consistent, and more economical than mixing
                bags by hand — check truckloads in our{" "}
                <Link
                  href="/concrete/concrete-yard-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  concrete yard calculator
                </Link>
                .
              </p>
            </section>

            {/* Mix ratios table */}
            <section id="mix-ratios" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Site-batch concrete mix ratios (cement : sand : aggregate)
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">Mix ratio</th>
                      <th scope="col" className="p-3 font-bold text-slate-800">Grade</th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Cement bags / yd³ (94 lb)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Cement bags / m³ (50 kg)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Typical use
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-mono font-normal text-slate-700">1 : 1 : 2</th>
                      <td className="p-3 text-slate-700">M25</td>
                      <td className="p-3 font-mono text-slate-700">≈ 11.3</td>
                      <td className="p-3 font-mono text-slate-700">≈ 11.8</td>
                      <td className="p-3 text-slate-700">Heavy structural</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-mono font-normal text-slate-700">
                        1 : 1.5 : 3
                      </th>
                      <td className="p-3 text-slate-700">M20</td>
                      <td className="p-3 font-mono text-slate-700">≈ 8.0</td>
                      <td className="p-3 font-mono text-slate-700">≈ 8.3</td>
                      <td className="p-3 text-slate-700">
                        Driveways, structural slabs
                      </td>
                    </tr>
                    <tr className="bg-red-50/40">
                      <th scope="row" className="p-3 text-left font-mono font-bold text-slate-800">
                        1 : 2 : 3
                      </th>
                      <td className="p-3 font-bold text-slate-800">M15</td>
                      <td className="p-3 font-mono font-bold text-slate-800">
                        ≈ 6.9
                      </td>
                      <td className="p-3 font-mono font-bold text-slate-800">
                        ≈ 7.4
                      </td>
                      <td className="p-3 font-bold text-slate-800">
                        Standard slabs, patios
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-mono font-normal text-slate-700">1 : 2 : 4</th>
                      <td className="p-3 text-slate-700">M10</td>
                      <td className="p-3 font-mono text-slate-700">≈ 5.6</td>
                      <td className="p-3 font-mono text-slate-700">≈ 6.0</td>
                      <td className="p-3 text-slate-700">
                        Light duty, footpaths
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-mono font-normal text-slate-700">1 : 3 : 6</th>
                      <td className="p-3 text-slate-700">M7.5</td>
                      <td className="p-3 font-mono text-slate-700">≈ 4.1</td>
                      <td className="p-3 font-mono text-slate-700">≈ 4.4</td>
                      <td className="p-3 text-slate-700">
                        Mass fill, non-structural
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Bag counts are for nominal volume batching at w/c = 0.5. Always
                follow the structural engineer&apos;s mix specification on
                permitted work.
              </p>
            </section>

            {/* Worked example */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: 10 ft × 10 ft patio slab
              </h2>
              <p className="leading-7 text-slate-700">
                For a 10 ft × 10 ft slab, 4 in thick, with 10% waste and a 1:2:3
                mix (you can also run flatwork presets in our{" "}
                <Link
                  href="/concrete/concrete-slab-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  calculator for a concrete slab
                </Link>
                ):
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 leading-7 text-slate-700">
                <li>
                  Wet volume = 10 × 10 × 0.333 = <strong>33.3 ft³</strong>{" "}
                  (1.23 yd³)
                </li>
                <li>
                  With 10% waste = <strong>36.7 ft³</strong> (
                  <strong>1.36 yd³</strong> / 1.04 m³)
                </li>
                <li>
                  Pre-mixed bags = <strong>62 bags</strong> of 80-lb concrete (or{" "}
                  <strong>82 bags</strong> of 60-lb concrete)
                </li>
                <li>
                  Estimated concrete weight = <strong>5,432 lb</strong> (2,494
                  kg)
                </li>
                <li>
                  Site-batch dry volume = 36.7 × 1.54 ={" "}
                  <strong>56.5 ft³</strong> → <strong>10 bags</strong> (9.42
                  exact) of 94-lb cement, <strong>18.8 ft³</strong> sand,{" "}
                  <strong>28.3 ft³</strong> aggregate, and{" "}
                  <strong>53 gal</strong> water
                </li>
              </ul>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Illustrative example only. Confirm mix design and quantities
                with your ready-mix supplier or structural engineer.
              </p>
            </section>

            {/* Planning tips */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                What affects how much concrete you need?
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Slab dimensions &amp; shape</strong> — rectangular
                  slabs use Length × Width × Thickness; round Sonotube piers
                  use π × r² × Depth.
                </li>
                <li>
                  <strong>Thickness</strong> — 4 in for patios and sidewalks,
                  5–6 in for residential driveways, 8–12 in for structural
                  footings.
                </li>
                <li>
                  <strong>Number of identical pours</strong> — multiply single
                  pier or footing volume by total count.
                </li>
                <li>
                  <strong>Waste allowance</strong> — 5%–10% for formed slabs,
                  10%–15% for uneven subgrade or pump loss.
                </li>
                <li>
                  <strong>Ready-mix vs. bagged concrete</strong> — orders under
                  1 yd³ are convenient with 60-lb or 80-lb bags; larger slabs
                  are more economical via ready-mix truck.
                </li>
                <li>
                  <strong>Subgrade compaction</strong> — a properly compacted
                  4-inch gravel base prevents settling and avoids accidental
                  over-pouring.
                </li>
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
                  Concrete Calculator FAQs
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
                Related Concrete Calculators
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Explore specialized calculators for slabs, yards, bags,
                footings, columns, stairs, rebar, and concrete project costs.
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