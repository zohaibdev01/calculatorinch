// app/concrete/concrete-slab-calculator/page.tsx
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

import ConcreteSlabCalculatorClient from "./concrete-slab-calculator-client";
import { ConcreteSlabCalculatorVisual } from "./concrete-slab-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/concrete/concrete-slab-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const MODIFIED_DATE = "2026-12-22";

const TITLE =
  "Concrete Slab Calculator: Cubic Yards, Cement Bags & 2026 Cost";
const DESCRIPTION =
  "Free concrete slab calculator for patios, driveways, and garages. Estimate cubic yards, 80-lb bags, cement, sand, aggregate, weight, truckloads, and 2026 slab cost.";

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
    question: "How much concrete do I need for a slab?",
    answer:
      "Multiply slab length × width × thickness (all in feet), multiply by the number of identical slabs, add your waste allowance (commonly 10%), and divide by 27 for cubic yards. A 10 ft × 10 ft × 4 in slab is 33.3 ft³ (1.23 yd³), or 1.36 yd³ with 10% waste.",
  },
  {
    question: "How much does a concrete slab cost in 2026?",
    answer:
      "In 2026, a poured concrete slab typically costs $6 to $12 per sq ft installed ($600–$1,200 for a 10×10 patio or $2,400–$4,800 for a 20×20 driveway), including basic formwork, 4–5 inch concrete (~$150–$190/yd³), and finishing. Adding rebar, thickened edges, or stamped finishes increases cost to $12–$18+ per sq ft.",
  },
  {
    question: "How thick should a concrete slab be?",
    answer:
      "Typical residential starting points are 4 in (10 cm) for patios, walkways, and shed floors; 5 in (13 cm) for driveways; and 6 in (15 cm) for garage floors and hot tub pads. Structural slabs or heavy commercial loads should follow an engineer's design.",
  },
  {
    question: "How many cubic yards of concrete do I need for a 20×20 or 30×40 slab?",
    answer:
      "At 4 inches thick (before waste), a 20 ft × 20 ft slab requires 4.94 yd³ (5.43 yd³ with 10% waste) and a 30 ft × 40 ft slab requires 14.81 yd³ (16.30 yd³ with 10% waste). At 6 inches thick, a 30 ft × 40 ft slab requires 22.22 yd³ before waste.",
  },
  {
    question: "How many bags of concrete do I need for a 10×10 slab?",
    answer:
      "A 10 ft × 10 ft × 4 in slab needs about 36.7 ft³ with 10% waste, which equals roughly 62 bags of 80 lb pre-mixed concrete (at 0.60 ft³ yield per bag) or 82 bags of 60 lb mix. For site-mixed concrete (1:2:3 ratio), it uses about 10 bags (94 lb) of Portland cement plus sand and aggregate.",
  },
  {
    question: "What concrete mix ratio is best for a slab?",
    answer:
      "For residential patios, walkways, and shed floors, a 1:2:3 nominal mix (M15 class) is commonly used. For driveways, garage floors, and vehicle traffic, a 1:1.5:3 mix (M20 class) provides higher compressive strength.",
  },
  {
    question: "How much does a concrete slab weigh?",
    answer:
      "Normal-weight concrete weighs approximately 150 lb per cubic foot (4,050 lb per cubic yard or 2,400 kg per cubic meter). A 10 ft × 10 ft × 4 in slab (33.3 ft³) weighs roughly 5,000 lb (2.5 tons) before waste.",
  },
  {
    question: "Should I add rebar or wire mesh to a concrete slab?",
    answer:
      "Reinforcement such as welded wire mesh (e.g., 6×6) or rebar (#3 or #4) helps control crack width caused by shrinkage and temperature changes, especially in driveways and garage slabs. Always support reinforcement near mid-slab depth rather than resting it on the ground.",
  },
  {
    question: "Do I need gravel under a concrete slab?",
    answer:
      "Yes, a compacted granular base (typically 4 inches of crushed stone or gravel over compacted soil) improves drainage, provides uniform support, and reduces uneven settlement cracking.",
  },
  {
    question: "How long does a concrete slab take to cure?",
    answer:
      "Concrete generally supports foot traffic after 24–48 hours, reaches around 70% of design strength in 7 days (typical for passenger vehicles on driveways), and achieves full design strength at 28 days under proper curing conditions.",
  },
  {
    question: "Can I use this concrete slab calculator in metric units?",
    answer:
      "Yes. Switch to Metric (m) to enter slab length and width in metres and thickness in centimetres. Results display cubic metres, 50 kg cement bags, sand and aggregate in m³ and kg, and water in litres.",
  },
];

// Internal linking — verified concrete calculators only (excluding self).
const relatedCalculators = [
  ["Concrete Calculator", "/concrete/concrete-calculator"],
  ["Concrete Bag Calculator", "/concrete/concrete-bag-calculator"],
  ["Concrete Yard Calculator", "/concrete/concrete-yard-calculator"],
  ["Concrete Volume Calculator", "/concrete/concrete-volume-calculator"],
  ["Concrete Footing Calculator", "/concrete/concrete-footing-calculator"],
  ["Concrete Driveway Calculator", "/concrete/concrete-driveway-calculator"],
  ["Concrete Patio Calculator", "/concrete/concrete-patio-calculator"],
  ["Concrete Wall Calculator", "/concrete/concrete-wall-calculator"],
  ["Concrete Column Calculator", "/concrete/concrete-column-calculator"],
  ["Concrete Stairs Calculator", "/concrete/concrete-stairs-calculator"],
  ["Concrete Curb Calculator", "/concrete/concrete-curb-calculator"],
  ["Concrete Block Fill Calculator", "/concrete/concrete-block-fill-calculator"],
  ["Concrete Mix Calculator", "/concrete/concrete-mix-calculator"],
  ["Concrete Weight Calculator", "/concrete/concrete-weight-calculator"],
  ["Concrete Cost Calculator", "/concrete/concrete-cost-calculator"],
  ["Cement Calculator", "/concrete/cement-calculator"],
  ["Sand Calculator", "/concrete/sand-calculator"],
  ["Gravel Calculator", "/concrete/gravel-calculator"],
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
        dateModified: MODIFIED_DATE,
        isPartOf: { "@id": websiteId },
        about: {
          "@type": "Thing",
          name: "Concrete slab volume, yardage, weight, mix ratios, and cost estimation",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Concrete Slab Calculator",
        applicationCategory: "UtilitiesApplication",
        applicationSubCategory: "Construction Calculator",
        operatingSystem: "Any",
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
            name: "Concrete Slab Calculator",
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
    <ConcreteSlabCalculatorClient
      initialSlabType={readParam(params.st)}
      initialLength={readParam(params.l)}
      initialWidth={readParam(params.w)}
      initialThickness={readParam(params.t)}
      initialSlabCount={readParam(params.n)}
      initialMixRatio={readParam(params.m)}
      initialWaste={readParam(params.waste)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function ConcreteSlabCalculatorPage({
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

      <main className="min-h-screen bg-slate-50 text-slate-900">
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
                Concrete Slab Calculator
              </li>
            </ol>
          </nav>

          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Concrete Slab Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Calculate concrete volume, cubic yards, slab weight, ready‑mix
              truckloads, and cement, sand, aggregate, and water quantities for
              patios, walkways, driveways, shed floors, and garage slabs — or
              explore{" "}
              <Link
                href="/concrete"
                className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
              >
                more concrete calculators
              </Link>{" "}
              for footings and posts.
            </p>
          </header>

          <section
            id="calculator"
            aria-label="Concrete slab quantity and material calculator"
            className="mb-10 scroll-mt-6"
          >
            <Suspense
              fallback={
                <div
                  className="grid gap-5 lg:grid-cols-12"
                  aria-label="Loading calculator"
                >
                  <div className="h-[760px] animate-pulse rounded-2xl bg-white lg:col-span-5" />
                  <div className="h-[760px] animate-pulse rounded-2xl bg-slate-100 lg:col-span-7" />
                </div>
              }
            >
              <CalculatorSection searchParams={searchParams} />
            </Suspense>
          </section>

          <div className="mb-8">
            <ConcreteSlabCalculatorVisual />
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
              How much concrete do I need for a slab?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply slab length × width × thickness in feet, divide by 27 to
              get cubic yards, and add a 10% waste allowance. A 10 ft × 10 ft ×
              4 in patio slab equals 1.23 yd³ net (1.36 yd³ with waste), while a
              20 ft × 20 ft × 5 in driveway slab equals 6.17 yd³ net (6.79 yd³
              with waste).
            </p>
          </section>

          <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <section id="how-to-calculate" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Calculator
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                How to calculate concrete and materials for a slab
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                To estimate both ready‑mix yardage and raw batch materials
                (cement, sand, and coarse aggregate), calculate wet volume first
                using the slab thickness and area (or verify custom shapes in our{" "}
                <Link
                  href="/concrete/concrete-volume-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  concrete volume calculator
                </Link>
                ) and apply the dry‑volume bulking factor (1.54).
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">
                  Slab concrete formulas
                </p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Slab volume (ft³) = Length (ft) × Width (ft) × Thickness (ft)
                  <br />
                  Total volume = Slab volume × Number of slabs
                  <br />
                  Volume with waste = Total volume × (1 + Waste % ÷ 100)
                  <br />
                  Cubic yards (yd³) = Volume with waste ÷ 27
                  <br />
                  Dry volume = Volume with waste × 1.54
                  <br />
                  Cement volume = Dry volume × Cement part ÷ Total parts
                  <br />
                  Sand volume = Dry volume × Sand part ÷ Total parts
                  <br />
                  Aggregate volume = Dry volume × Aggregate part ÷ Total parts
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                <strong>Unit conversions:</strong> Divide thickness in inches by
                12 to get feet (4 in ÷ 12 = 0.333 ft). In Metric mode, enter
                length and width in metres and thickness in centimetres (cm ÷
                100 = m) to get cubic metres directly.
              </p>
            </section>

            {/* 2026 Common Slab Sizes, Yardage & Cost */}
            <section id="slab-size-chart" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <DollarSign
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                2026 Concrete slab yardage, bag &amp; cost reference
              </h2>
              <p className="mb-4 text-sm leading-6 text-slate-600">
                Quick estimates for popular residential slab dimensions,
                including 10% waste and typical 2026 installed concrete costs
                ($6–$12/sq ft).
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Slab Size &amp; Thickness
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Net Yardage
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        With +10% Waste
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        80-lb Bags / Trucks
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Est. Installed Cost
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        10 × 10 ft Patio (4&quot;)
                      </th>
                      <td className="p-3 font-mono">1.23 yd³</td>
                      <td className="p-3 font-mono">1.36 yd³</td>
                      <td className="p-3 font-mono">~62 bags (80 lb)</td>
                      <td className="p-3 font-mono">$650–$1,200</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        12 × 12 ft Shed Pad (4&quot;)
                      </th>
                      <td className="p-3 font-mono">1.78 yd³</td>
                      <td className="p-3 font-mono">1.96 yd³</td>
                      <td className="p-3 font-mono">~89 bags (80 lb)</td>
                      <td className="p-3 font-mono">$900–$1,700</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        20 × 20 ft Driveway (4&quot;)
                      </th>
                      <td className="p-3 font-mono">4.94 yd³</td>
                      <td className="p-3 font-mono">5.43 yd³</td>
                      <td className="p-3 font-mono">1 Ready-mix truck</td>
                      <td className="p-3 font-mono">$2,400–$4,800</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        20 × 20 ft Driveway (5&quot;)
                      </th>
                      <td className="p-3 font-mono">6.17 yd³</td>
                      <td className="p-3 font-mono">6.79 yd³</td>
                      <td className="p-3 font-mono">1 Ready-mix truck</td>
                      <td className="p-3 font-mono">$2,800–$5,600</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        24 × 24 ft Garage (6&quot;)
                      </th>
                      <td className="p-3 font-mono">10.67 yd³</td>
                      <td className="p-3 font-mono">11.73 yd³</td>
                      <td className="p-3 font-mono">2 Ready-mix trucks</td>
                      <td className="p-3 font-mono">$4,500–$8,500</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold">
                        30 × 40 ft Shop Slab (4&quot;)
                      </th>
                      <td className="p-3 font-mono">14.81 yd³</td>
                      <td className="p-3 font-mono">16.30 yd³</td>
                      <td className="p-3 font-mono">2 Ready-mix trucks</td>
                      <td className="p-3 font-mono">$7,200–$14,000</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                To break down the{" "}
                <Link
                  href="/concrete/concrete-cost-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  cost of a concrete slab
                </Link>{" "}
                by PSI, short-load fees, and labor (or compare against{" "}
                <Link
                  href="/concrete/concrete-bag-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Concrete Bag Calculator
                </Link>{" "}
                totals), use our dedicated pricing tool.
              </p>
            </section>

            <section id="thickness-guide" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Recommended slab thickness and mix by project type
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th className="p-3 font-bold text-slate-800">
                        Slab type
                      </th>
                      <th className="p-3 font-bold text-slate-800">
                        Typical thickness
                      </th>
                      <th className="p-3 font-bold text-slate-800">
                        Suggested mix
                      </th>
                      <th className="p-3 font-bold text-slate-800">
                        Typical application
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="p-3 text-slate-700">Patio</td>
                      <td className="p-3 font-mono text-slate-700">
                        4 in / 10 cm
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        1 : 2 : 3 (M15)
                      </td>
                      <td className="p-3 text-slate-700">
                        Outdoor seating and foot traffic
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">Walkway</td>
                      <td className="p-3 font-mono text-slate-700">
                        4 in / 10 cm
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        1 : 2 : 3 (M15)
                      </td>
                      <td className="p-3 text-slate-700">
                        Sidewalks and garden paths
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">Shed floor</td>
                      <td className="p-3 font-mono text-slate-700">
                        4 in / 10 cm
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        1 : 2 : 3 (M15)
                      </td>
                      <td className="p-3 text-slate-700">
                        Garden sheds and light storage
                      </td>
                    </tr>
                    <tr className="bg-amber-50/40">
                      <td className="p-3 font-semibold text-slate-800">
                        Driveway
                      </td>
                      <td className="p-3 font-mono font-semibold text-slate-800">
                        5 in / 13 cm
                      </td>
                      <td className="p-3 font-mono font-semibold text-slate-800">
                        1 : 1.5 : 3 (M20)
                      </td>
                      <td className="p-3 font-semibold text-slate-800">
                        Passenger cars and light trucks
                      </td>
                    </tr>
                    <tr className="bg-amber-50/40">
                      <td className="p-3 font-semibold text-slate-800">
                        Garage floor
                      </td>
                      <td className="p-3 font-mono font-semibold text-slate-800">
                        6 in / 15 cm
                      </td>
                      <td className="p-3 font-mono font-semibold text-slate-800">
                        1 : 1.5 : 3 (M20)
                      </td>
                      <td className="p-3 font-semibold text-slate-800">
                        Vehicle storage and shop floors
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">Hot tub pad</td>
                      <td className="p-3 font-mono text-slate-700">
                        6 in / 15 cm
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        1 : 1.5 : 3 (M20)
                      </td>
                      <td className="p-3 text-slate-700">
                        Concentrated static water load
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Values above are general residential guidelines. For vehicle
                aprons and thickened edges, try our{" "}
                <Link
                  href="/concrete/concrete-driveway-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  concrete driveway calculator
                </Link>
                , and for backyard outdoor living pads use our{" "}
                <Link
                  href="/concrete/concrete-patio-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  concrete patio calculator
                </Link>
                . Structural slabs and local frost codes must follow engineered
                drawings.
              </p>
            </section>

            <section id="mix-ratios" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Concrete mix ratios for slabs
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th className="p-3 font-bold text-slate-800">Ratio</th>
                      <th className="p-3 font-bold text-slate-800">Grade</th>
                      <th className="p-3 font-bold text-slate-800">
                        Approx. 28-day strength
                      </th>
                      <th className="p-3 font-bold text-slate-800">Use</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="p-3 font-mono text-slate-700">
                        1 : 1 : 2
                      </td>
                      <td className="p-3 text-slate-700">M25</td>
                      <td className="p-3 font-mono text-slate-700">
                        ≈ 3,600 psi (25 MPa)
                      </td>
                      <td className="p-3 text-slate-700">
                        Heavy structural slabs and columns
                      </td>
                    </tr>
                    <tr className="bg-amber-50/40">
                      <td className="p-3 font-mono font-semibold text-slate-800">
                        1 : 1.5 : 3
                      </td>
                      <td className="p-3 font-semibold text-slate-800">M20</td>
                      <td className="p-3 font-mono font-semibold text-slate-800">
                        ≈ 2,900 psi (20 MPa)
                      </td>
                      <td className="p-3 font-semibold text-slate-800">
                        Driveways, garage floors, pads
                      </td>
                    </tr>
                    <tr className="bg-red-50/40">
                      <td className="p-3 font-mono font-bold text-slate-800">
                        1 : 2 : 3
                      </td>
                      <td className="p-3 font-bold text-slate-800">M15</td>
                      <td className="p-3 font-mono font-bold text-slate-800">
                        ≈ 2,200 psi (15 MPa)
                      </td>
                      <td className="p-3 font-bold text-slate-800">
                        Patios, walkways, shed floors
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-mono text-slate-700">
                        1 : 2 : 4
                      </td>
                      <td className="p-3 text-slate-700">M10</td>
                      <td className="p-3 font-mono text-slate-700">
                        ≈ 1,450 psi (10 MPa)
                      </td>
                      <td className="p-3 text-slate-700">
                        Footpaths and non‑structural sub-base
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-mono text-slate-700">
                        1 : 3 : 6
                      </td>
                      <td className="p-3 text-slate-700">M7.5</td>
                      <td className="p-3 font-mono text-slate-700">
                        ≈ 1,100 psi (7.5 MPa)
                      </td>
                      <td className="p-3 text-slate-700">
                        Mass fill and leveling concrete
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: 10 ft × 10 ft patio slab
              </h2>
              <p className="leading-7 text-slate-700">
                For a 10 ft × 10 ft patio slab, 4 in thick, using a 1:2:3 mix
                and 10% waste allowance:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 leading-7 text-slate-700">
                <li>
                  Thickness = 4 in ÷ 12 = <strong>0.333 ft</strong>
                </li>
                <li>
                  Net volume = 10 × 10 × 0.333 = <strong>33.33 ft³</strong>
                </li>
                <li>
                  With 10% waste = <strong>36.67 ft³</strong> ={" "}
                  <strong>1.36 yd³</strong> (~1.04 m³)
                </li>
                <li>
                  Dry volume = 36.67 × 1.54 = <strong>56.47 ft³</strong>
                </li>
                <li>
                  Cement = 56.47 × 1 ÷ 6 = 9.41 ft³ →{" "}
                  <strong>9.41 bags</strong> (round up to 10 bags of 94 lb)
                </li>
                <li>
                  Sand = 56.47 × 2 ÷ 6 = <strong>18.82 ft³</strong> (~1,882 lb)
                </li>
                <li>
                  Aggregate = 56.47 × 3 ÷ 6 = <strong>28.23 ft³</strong> (~2,823
                  lb)
                </li>
                <li>
                  Water (w/c = 0.5) ≈ <strong>53.0 gallons</strong>
                </li>
              </ul>
            </section>

                        <section
              id="short-load-and-code-notes"
              data-seo-upgrade-2026-12-22="true"
              className="mb-10 scroll-mt-6"
            >
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <DollarSign aria-hidden="true" className="h-5 w-5 text-red-700" />
                Ready-Mix Short-Load Fees &amp; Minimum Code Thickness
              </h2>
              <p className="mb-4 text-sm leading-7 text-slate-700">
                Two surprises routinely blow up small slab budgets on pour day: <strong>short-load delivery surcharges</strong> and <strong>minimum structural thickness rules</strong>. Most US ready-mix suppliers charge a short-load fee (commonly <strong>$40–$60 per missing cubic yard</strong>, or a flat minimum-truck fee) on orders under <strong>10 cubic yards</strong>. For residential floors on ground, <strong>IRC Section R506.1</strong> sets a minimum slab thickness of <strong>3.5 inches</strong> (4 inches nominal is standard for patios and garages).
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                <Link
                  href="/guides/how-much-concrete-for-a-10x10-slab"
                  className="group rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm transition hover:border-red-300 hover:bg-white"
                >
                  <p className="font-bold text-slate-900 group-hover:text-red-700">
                    10×10 Concrete Slab Guide
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Exact yards, 80-lb bag counts, and bag vs. ready-mix break-even math.
                  </p>
                </Link>
                <Link
                  href="/guides/20x20-concrete-slab-cost"
                  className="group rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm transition hover:border-red-300 hover:bg-white"
                >
                  <p className="font-bold text-slate-900 group-hover:text-red-700">
                    20×20 Slab Cost Guide
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    2026 garage &amp; driveway slab breakdown with labor, gravel base, and rebar.
                  </p>
                </Link>
                <Link
                  href="/guides/concrete-slab-cost-guide"
                  className="group rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm transition hover:border-red-300 hover:bg-white"
                >
                  <p className="font-bold text-slate-900 group-hover:text-red-700">
                    Full Slab Cost Guide
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Per-sq-ft pricing ranges, finishes, and budgeting checklist for contractors.
                  </p>
                </Link>
              </div>
            </section>

<section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Concrete slab preparation checklist
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Subgrade &amp; gravel base:</strong> Excavate topsoil,
                  compact native soil, and add ~4 in of compacted crushed stone
                  for uniform support and drainage.
                </li>
                <li>
                  <strong>Forms &amp; slope:</strong> Brace forms firmly and set
                  a 1/8 to 1/4 in per foot slope on exterior slabs for water
                  runoff.
                </li>
                <li>
                  <strong>Reinforcement &amp; vapor barrier:</strong> Place 6 mil
                  polyethylene under interior slabs and support wire mesh or
                  rebar on chairs near mid-slab depth.
                </li>
                <li>
                  <strong>Control &amp; expansion joints:</strong> Isolate slabs
                  from existing walls with expansion strips and space control
                  joints roughly every 8–10 ft to manage shrinkage cracking.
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
                  Concrete Slab Calculator FAQs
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
                <BookOpen
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                Related Concrete Calculators
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Explore these related tools for footings, columns, materials,
                weight, mix ratios, and project costs.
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
      </main>
    </>
  );
}