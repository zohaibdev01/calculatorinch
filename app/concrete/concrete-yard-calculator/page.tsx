// app/concrete/concrete-yard-calculator/page.tsx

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
  Truck,
} from "lucide-react";

import ConcreteYardCalculatorClient from "./concrete-yard-calculator-client";
import { ConcreteYardCalculatorVisual } from "./concrete-yard-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/concrete/concrete-yard-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE =
  "Concrete Yard Calculator | Cubic Yards, Truckloads & Bags";
const DESCRIPTION =
  "Calculate cubic yards and cubic meters of concrete from length, width, and thickness (or round columns), plus ready-mix truckloads, bags, and weight.";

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
    question: "How do I calculate cubic yards of concrete?",
    answer:
      "Multiply length × width × thickness (all in feet), then divide by 27 (since 1 cubic yard = 27 cubic feet). For example, a 10 ft × 10 ft × 4 in (0.333 ft) slab is 33.33 ft³ ÷ 27 = 1.23 yd³, or about 1.36 yd³ with 10% waste.",
  },
  {
    question: "How many cubic yards is a 10×10 concrete slab?",
    answer:
      "It depends on thickness: at 4 inches thick, a 10 ft × 10 ft slab is 1.23 yd³ (1.36 yd³ with 10% waste); at 5 inches thick it is 1.54 yd³; and at 6 inches thick it is 1.85 yd³ before waste.",
  },
  {
    question: "How many cubic feet are in a cubic yard of concrete?",
    answer:
      "There are 27 cubic feet in 1 cubic yard (3 ft × 3 ft × 3 ft). In metric units, 1 cubic yard equals approximately 0.7646 cubic meters, and 1 cubic meter equals approximately 1.308 cubic yards.",
  },
  {
    question: "How much does a cubic yard of concrete weigh?",
    answer:
      "Normal-weight concrete weighs approximately 4,050 lb (about 1,837 kg or roughly 2 tons) per cubic yard, depending on aggregate density, moisture, and mix design.",
  },
  {
    question: "How many bags of concrete equal 1 cubic yard?",
    answer:
      "At standard yield ratings, 1 cubic yard (27 ft³) equals approximately 45 bags of 80 lb mix (at 0.60 ft³ per bag), 60 bags of 60 lb mix (at 0.45 ft³ per bag), or 54 bags of 40 kg metric mix (at 0.0185 m³ per bag).",
  },
  {
    question: "Why do people say 'square yards of concrete' instead of 'cubic yards'?",
    answer:
      "In construction, concrete volume is ordered in cubic yards (yd³), not square yards (yd²), because slab thickness determines volume. If you already know your surface area in square feet, multiply square feet by thickness in feet and divide by 27 to get cubic yards.",
  },
  {
    question: "How many cubic yards does a ready-mix concrete truck hold?",
    answer:
      "Standard ready-mix trucks commonly carry around 8 to 10 cubic yards, though local road weight limits often cap normal-weight concrete loads near 8 cubic yards. Confirm truck capacity and minimum order rules with your supplier.",
  },
  {
    question: "What thickness should I use for slabs, driveways, and footings?",
    answer:
      "Common residential starting points are 4 in (10 cm) for patios and walkways, 5–6 in (13–15 cm) for driveways and garage floors, and 8–12 in (20–30 cm) or per structural plans for footings.",
  },
  {
    question: "Can I order less than 1 cubic yard of ready-mix concrete?",
    answer:
      "Most suppliers deliver small orders, though orders below a minimum threshold (often 3–4 cubic yards) typically incur a short-load fee. For pours under 0.5–1 cubic yard, bagged concrete is often more economical.",
  },
  {
    question: "How do I convert cubic meters to cubic yards?",
    answer:
      "Multiply cubic meters by 1.30795 to get cubic yards, or switch this calculator to Metric (m) mode to view both m³ and yd³ simultaneously.",
  },
];

// Internal linking — concrete calculators only.
// Concrete Yard Calculator itself is intentionally EXCLUDED.
const relatedCalculators = [
  ["Concrete Calculator", "/concrete/concrete-calculator"],
  ["Concrete Bag Calculator", "/concrete/concrete-bag-calculator"],
  ["Concrete Slab Calculator", "/concrete/concrete-slab-calculator"],
  ["Concrete Footing Calculator", "/concrete/concrete-footing-calculator"],
  ["Concrete Column Calculator", "/concrete/concrete-column-calculator"],
  ["Concrete Stairs Calculator", "/concrete/concrete-stairs-calculator"],
  ["Concrete Mix Calculator", "/concrete/concrete-mix-calculator"],
  ["Concrete Cost Calculator", "/concrete/concrete-cost-calculator"],
  ["Cement Calculator", "/concrete/cement-calculator"],
  ["Sand Calculator", "/concrete/sand-calculator"],
  ["Gravel Calculator", "/concrete/gravel-calculator"],
  ["Rebar Calculator", "/concrete/rebar-calculator"],
  ["Concrete Weight Calculator", "/concrete/concrete-weight-calculator"],
  ["Concrete Driveway Calculator", "/concrete/concrete-driveway-calculator"],
  ["Concrete Patio Calculator", "/concrete/concrete-patio-calculator"],
  ["Concrete Volume Calculator", "/concrete/concrete-volume-calculator"],
  ["Flow Fill Calculator", "/concrete/flow-fill-calculator"],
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
        dateModified: "2026-12-14",
        isPartOf: { "@id": websiteId },
        about: {
          "@type": "Thing",
          name: "Cubic yard calculation for ready-mix concrete ordering",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Concrete Yard Calculator",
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
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Concrete",
            item: `${SITE_URL}/concrete`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Concrete Yard Calculator",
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
    <ConcreteYardCalculatorClient
      initialShape={readParam(params.shape)}
      initialLength={readParam(params.l)}
      initialWidth={readParam(params.w)}
      initialThickness={readParam(params.t)}
      initialDiameter={readParam(params.d)}
      initialHeight={readParam(params.h)}
      initialVolume={readParam(params.v)}
      initialPourCount={readParam(params.n)}
      initialWaste={readParam(params.waste)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function ConcreteYardCalculatorPage({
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
              <li
                aria-current="page"
                className="font-semibold text-slate-700"
              >
                Concrete Yard Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Concrete Yard Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Calculate cubic yards and cubic meters of concrete for slabs,
              footings, walls, and round columns. See estimated ready‑mix
              truckloads, bag equivalents, and total weight, or browse{" "}
              <Link
                href="/concrete"
                className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
              >
                concrete calculators
              </Link>{" "}
              by pour type.
            </p>
          </header>

          {/* Calculator */}
          <section
            id="calculator"
            aria-label="Concrete cubic yardage calculator"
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

          <div className="mb-8">
            <ConcreteYardCalculatorVisual />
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
              How many cubic yards of concrete do I need?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply length × width × thickness in feet, divide by 27 to
              convert cubic feet to cubic yards, and add a waste allowance
              (typically 5–10% for formed slabs). For example, a 10 ft × 10 ft ×
              4 in slab is 33.3 ft³ (1.23 yd³), or about 1.36 yd³ with 10%
              waste.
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
                How to calculate cubic yards of concrete
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Ready‑mix concrete is ordered by volume in cubic yards (yd³) in
                the US and cubic meters (m³) in metric regions. Convert all
                dimensions to feet first before dividing by 27, or verify
                raw cubic feet in our{" "}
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
                  Concrete yardage formulas
                </p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Rectangular volume (ft³) = Length (ft) × Width (ft) ×
                  Thickness (ft)
                  <br />
                  Round column volume (ft³) = π × (Diameter ÷ 2)² × Height
                  <br />
                  Total volume (ft³) = Volume per pour × Number of pours
                  <br />
                  Volume with waste (ft³) = Total volume × (1 + Waste % ÷ 100)
                  <br />
                  Cubic yards (yd³) = Volume with waste (ft³) ÷ 27
                  <br />
                  Cubic meters (m³) = Cubic yards × 0.764555
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                <strong>Unit tips:</strong> Divide thickness in inches by 12 to
                get feet (e.g., 4 in ÷ 12 = 0.333 ft). If you want to start
                from dimensions and also see mix ratios, use our general{" "}
                <Link
                  href="/concrete/concrete-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  concrete calculator
                </Link>
                .
              </p>
            </section>

            {/* Quick reference table */}
            <section id="quick-reference" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Common concrete yardage chart (before waste)
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Pour size
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Thickness
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">Volume</th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Cubic yards
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-normal text-slate-700">
                        4 ft × 4 ft post pad
                      </th>
                      <td className="p-3 font-mono text-slate-700">12 in</td>
                      <td className="p-3 font-mono text-slate-700">16.0 ft³</td>
                      <td className="p-3 font-mono text-slate-700">0.59 yd³</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-normal text-slate-700">
                        8 ft × 4 ft walkway
                      </th>
                      <td className="p-3 font-mono text-slate-700">4 in</td>
                      <td className="p-3 font-mono text-slate-700">10.7 ft³</td>
                      <td className="p-3 font-mono text-slate-700">0.40 yd³</td>
                    </tr>
                    <tr className="bg-red-50/40">
                      <th scope="row" className="p-3 text-left font-bold text-slate-800">
                        10 ft × 10 ft patio
                      </th>
                      <td className="p-3 font-mono font-bold text-slate-800">
                        4 in
                      </td>
                      <td className="p-3 font-mono font-bold text-slate-800">
                        33.3 ft³
                      </td>
                      <td className="p-3 font-mono font-bold text-slate-800">
                        1.23 yd³
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-normal text-slate-700">
                        12 ft × 12 ft garage pad
                      </th>
                      <td className="p-3 font-mono text-slate-700">6 in</td>
                      <td className="p-3 font-mono text-slate-700">72.0 ft³</td>
                      <td className="p-3 font-mono text-slate-700">2.67 yd³</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-normal text-slate-700">
                        20 ft × 20 ft driveway
                      </th>
                      <td className="p-3 font-mono text-slate-700">5 in</td>
                      <td className="p-3 font-mono text-slate-700">
                        166.7 ft³
                      </td>
                      <td className="p-3 font-mono text-slate-700">6.17 yd³</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-normal text-slate-700">
                        30 ft × 40 ft shop floor
                      </th>
                      <td className="p-3 font-mono text-slate-700">6 in</td>
                      <td className="p-3 font-mono text-slate-700">
                        600.0 ft³
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        22.22 yd³
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Table figures are net geometric volumes before waste allowance.
                Add 5–15% waste depending on subgrade evenness and form setup.
              </p>
            </section>

            {/* Worked example */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: 12 ft × 12 ft slab (6 in thick)
              </h2>
              <p className="leading-7 text-slate-700">
                Calculating concrete yardage for a 12 ft × 12 ft × 6 in pour
                with 10% waste:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 leading-7 text-slate-700">
                <li>
                  Thickness = 6 in ÷ 12 = <strong>0.5 ft</strong>
                </li>
                <li>
                  Net volume = 12 × 12 × 0.5 = <strong>72 ft³</strong>
                </li>
                <li>
                  Net cubic yards = 72 ÷ 27 = <strong>2.67 yd³</strong>
                </li>
                <li>
                  With 10% waste = 2.67 × 1.10 = <strong>2.93 yd³</strong>{" "}
                  (often rounded to 3.0 yd³ when ordering)
                </li>
                <li>
                  Estimated weight ≈ 2.93 × 4,050 ={" "}
                  <strong>11,880 lb</strong> (~5,390 kg)
                </li>
                <li>
                  Bag equivalent = ceil((72 × 1.10) ÷ 0.60) ={" "}
                  <strong>132 bags</strong> of 80 lb mix
                </li>
              </ul>
            </section>

            {/* Truck vs bags */}
            <section id="truck-vs-bags" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Truck aria-hidden="true" className="h-5 w-5 text-red-700" />
                Ready‑mix truck vs. bagged concrete comparison
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Order size
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Ready‑mix delivery
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        80 lb bags (0.60 ft³)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Typical approach
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-normal text-slate-700">Under 0.5 yd³</th>
                      <td className="p-3 text-slate-700">
                        Usually below minimum load
                      </td>
                      <td className="p-3 font-mono text-slate-700">≤ 23</td>
                      <td className="p-3 font-semibold text-slate-800">
                        Bagged concrete
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-normal text-slate-700">0.5 – 1.0 yd³</th>
                      <td className="p-3 text-slate-700">
                        Short‑load fee typically applies
                      </td>
                      <td className="p-3 font-mono text-slate-700">23 – 45</td>
                      <td className="p-3 font-semibold text-slate-800">
                        Bags or small trailer mix
                      </td>
                    </tr>
                    <tr className="bg-amber-50/40">
                      <th scope="row" className="p-3 text-left font-semibold text-slate-800">
                        1.0 – 3.0 yd³
                      </th>
                      <td className="p-3 text-slate-700">
                        Part load + short‑load fee
                      </td>
                      <td className="p-3 font-mono text-slate-700">45 – 135</td>
                      <td className="p-3 font-semibold text-slate-800">
                        Compare delivered vs. bags
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-normal text-slate-700">3.0 – 8.0 yd³</th>
                      <td className="p-3 text-slate-700">
                        Single standard truckload
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        135 – 360
                      </td>
                      <td className="p-3 font-semibold text-slate-800">
                        Ready‑mix truck
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-normal text-slate-700">Over 8.0 yd³</th>
                      <td className="p-3 text-slate-700">
                        Multiple trucks scheduled
                      </td>
                      <td className="p-3 font-mono text-slate-700">&gt; 360</td>
                      <td className="p-3 font-semibold text-slate-800">
                        Ready‑mix trucks
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Bag counts use 0.60 ft³ yield per 80 lb bag (45 bags per cubic
                yard). Once you know your yardage, price per-yard delivery and
                short-load fees in our{" "}
                <Link
                  href="/concrete/concrete-cost-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  concrete cost calculator
                </Link>
                .
              </p>
            </section>

            {/* Tips */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Tips for ordering concrete by the yard
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Include a waste buffer:</strong> 5–10% is common for
                  tightly formed slabs, while 10–15% helps cover uneven subgrade
                  or pump line loss.
                </li>
                <li>
                  <strong>Round to supplier increments:</strong> Ready‑mix
                  plants typically accept orders in quarter‑yard or half‑yard
                  increments.
                </li>
                <li>
                  <strong>Check minimum yardage and truck limits:</strong>{" "}
                  Ask about short‑load fees and maximum legal load per truck
                  before scheduling.
                </li>
                <li>
                  <strong>Complete forms and reinforcement first:</strong>{" "}
                  Subgrade compaction, forms, rebar/mesh, and tools should be
                  ready before the truck arrives.
                </li>
              </ul>
            </section>

            {/* FAQ — ALL OPEN FOR AEO / GEO */}
            <section id="faq" className="mb-10 scroll-mt-6">
              <div className="mb-4 flex items-center gap-2">
                <HelpCircle
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                <h2 className="text-xl font-bold text-slate-950">
                  Concrete Yard Calculator FAQs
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
                Related Concrete Calculators
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Explore these related tools for slabs, footings, columns,
                materials, reinforcement, and project costs.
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