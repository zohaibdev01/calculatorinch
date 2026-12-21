// app/concrete/cement-calculator/page.tsx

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

import CementCalculatorClient from "./cement-calculator-client";
import { CementCalculatorVisual } from "./cement-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/concrete/cement-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Cement Calculator: Free Cement Bag, Sand & Aggregate Estimator";
const DESCRIPTION =
  "Free cement bag calculator for concrete, plaster, and mortar. Calculate 94-lb or 50-kg Portland cement bags, cubic yards, sand, and aggregate instantly.";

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
    question: "How many bags of cement do I need?",
    answer:
      "Multiply wet volume by the dry factor (1.54 for concrete, 1.33 for mortar), multiply by the cement part ÷ total parts, then convert to bags. In imperial units, 1 ft³ of cement equals 1 bag of 94 lb. In metric units, cement weight (kg) = cement volume (m³) × 1,440, divided by 50 for 50 kg bags. Always round up to the next whole bag.",
  },
  {
    question: "How do you calculate cement yardage or cement per cubic yard?",
    answer:
      "One cubic yard equals 27 ft³ of wet concrete. Multiply 27 ft³ by 1.54 (dry volume factor) = 41.58 ft³ of dry materials, then multiply by the cement share of your mix ratio. For a 1:2:3 mix (1/6 cement), 41.58 ÷ 6 = 6.93 ft³ ≈ 7 bags of 94-lb cement per cubic yard.",
  },
  {
    question: "What is the best mix ratio for plaster or mortar?",
    answer:
      "1:4 (cement : sand) is standard for interior wall plaster. 1:5 or 1:6 is common for external rough coats and brick mortar. 1:3 is a richer mix used for waterproof plaster, floor screeds, or repair work.",
  },
  {
    question: "How much cement per square foot of plaster?",
    answer:
      "For 1/2 in thick 1:4 plaster, plan on about 0.045 bags of 94 lb cement per ft². For 1/2 in thick 1:3, about 0.055 bags per ft². For 1/2 in thick 1:5, about 0.038 bags per ft². Doubling thickness roughly doubles bag count.",
  },
  {
    question: "Why does the calculator use 1.54 for concrete and 1.33 for mortar?",
    answer:
      "The dry volume factor accounts for voids between aggregate particles and bulking of damp sand. Concrete needs about 54% more dry material than wet finished volume; mortar and plaster need about 33% more.",
  },
  {
    question: "What cement bag weight is standard?",
    answer:
      "In US imperial calculations, standard Portland cement is 94 lb (1 ft³), while pre-mixed concrete bags are sold in 80 lb, 60 lb, and 40 lb weights. In metric calculations, 50 kg is standard (with 40 kg and 25 kg bags also used). This calculator uses 94 lb bags in imperial mode and 50 kg bags in metric mode.",
  },
  {
    question: "Can I use this calculator for brick mortar or footings?",
    answer:
      "Yes. Choose Mortar / Plaster for wall plaster, screed, or mortar bed volume, or choose Concrete / Direct volume for slabs, footings, and pours. For footings and slabs, use 1:2:3 (M15) or 1:1.5:3 (M20) depending on structural requirements.",
  },
  {
    question: "How do you calculate the water-cement ratio?",
    answer:
      "Water-cement ratio (w/c) = Weight of water ÷ Weight of cement. A typical w/c ratio of 0.50 means 0.50 lb of water per 1 lb of cement — about 47 lb (≈ 5.6 US gallons) of water per 94-lb bag of cement, or 25 kg (25 L) of water per 50-kg bag.",
  },
  {
    question: "Why does a richer mix need more cement?",
    answer:
      "Richer mixes allocate a larger share of the dry volume to cement. In a 1:1:2 mix, cement is 1/4 (25%) of the dry volume; in a 1:3:6 mix, cement is 1/10 (10%). That means 1:1:2 requires roughly 2.5× as much cement as 1:3:6 for the same volume.",
  },
  {
    question: "Can I use metric measurements?",
    answer:
      "Yes. Switch to Metric (m) to enter dimensions in metres, thickness in centimetres, and area in square metres. The calculator outputs 50 kg cement bags, cement weight in kg, and sand and aggregate in m³ and kg.",
  },
  {
    question: "How many cubic feet are in a bag of cement?",
    answer:
      "One standard 94-lb bag of Portland cement equals about 1 cubic foot (1 ft³) of dry cement. For pre-mixed concrete bags, an 80-lb bag yields about 0.60 ft³, a 60-lb bag yields about 0.45 ft³, and a 40-lb bag yields about 0.30 ft³.",
  },
  {
    question: "How many bags of cement are on a pallet?",
    answer:
      "A standard pallet typically holds 35 to 40 bags of 94-lb Portland cement (or 40 bags of 50-kg metric cement, equal to 2 metric tons). For pre-mixed concrete, pallets usually hold 42 bags of 80-lb mix, 56 bags of 60-lb mix, or 80 bags of 40-lb mix depending on the supplier.",
  },
  {
    question: "How many bags of cement are in 1 ton or 1 cubic meter of concrete?",
    answer:
      "One metric ton (1,000 kg) equals exactly 20 bags of 50-kg cement, while one US short ton (2,000 lb) equals about 21.3 bags of 94-lb Portland cement. For 1 m³ of M20 (1:1.5:3) concrete, dry volume is 1.54 m³, cement volume is 1.54 ÷ 5.5 = 0.28 m³, which equals about 403 kg or 8.1 bags (9 bags rounded up) of 50-kg cement.",
  },
];

const relatedCalculators = [
  ["Concrete Calculator", "/concrete/concrete-calculator"],
  ["Concrete Bag Calculator", "/concrete/concrete-bag-calculator"],
  ["Concrete Yard Calculator", "/concrete/concrete-yard-calculator"],
  ["Concrete Slab Calculator", "/concrete/concrete-slab-calculator"],
  ["Concrete Footing Calculator", "/concrete/concrete-footing-calculator"],
  ["Concrete Column Calculator", "/concrete/concrete-column-calculator"],
  ["Concrete Stairs Calculator", "/concrete/concrete-stairs-calculator"],
  ["Concrete Volume Calculator", "/concrete/concrete-volume-calculator"],
  ["Concrete Curb Calculator", "/concrete/concrete-curb-calculator"],
  ["Concrete Block Fill Calculator", "/concrete/concrete-block-fill-calculator"],
  ["Concrete Cost Calculator", "/concrete/concrete-cost-calculator"],
  ["Sand Calculator", "/concrete/sand-calculator"],
  ["Flow Fill Calculator", "/concrete/flow-fill-calculator"],
  ["Gravel Calculator", "/concrete/gravel-calculator"],
  ["Concrete Driveway Calculator", "/concrete/concrete-driveway-calculator"],
  ["Concrete Patio Calculator", "/concrete/concrete-patio-calculator"],
  ["Mortar Calculator", "/brick-block/mortar-calculator"],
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
          name: "Cement bag estimation for concrete and mortar applications",
        },
        breadcrumb: { "@id": breadcrumbId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": calculatorId,
        name: "Cement Calculator",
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
            name: "Cement Calculator",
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
    <CementCalculatorClient
      initialApplication={readParam(params.app)}
      initialLength={readParam(params.l)}
      initialWidth={readParam(params.w)}
      initialThickness={readParam(params.t)}
      initialArea={readParam(params.a)}
      initialVolume={readParam(params.v)}
      initialCount={readParam(params.n)}
      initialMix={readParam(params.m)}
      initialWaste={readParam(params.waste)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function CementCalculatorPage({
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
                Cement Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Cement Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Calculate how many bags of cement you need for concrete slabs,
              footings, plaster, screed, or mortar. Enter dimensions, area, or
              wet volume, choose a mix ratio, and get cement bags, cement
              weight, sand, and aggregate instantly.
            </p>
          </header>

          {/* Calculator */}
          <section
            id="calculator"
            aria-label="Cement quantity calculator"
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
            <CementCalculatorVisual />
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
              How many bags of cement do I need?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply wet volume by <strong>1.54</strong> (concrete) or{" "}
              <strong>1.33</strong> (mortar), then multiply by the cement share
              of your mix ratio. In imperial units, 1 ft³ of cement equals 1
              bag of 94 lb. For a 10 ft × 10 ft × 4 in slab at 1:2:3 (with 10%
              waste), plan on <strong>10 bags</strong> (9.42 exact). For 100 ft²
              of 1/2-inch 1:4 plaster, plan on <strong>2 bags</strong>.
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
                How to calculate cement quantity
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Cement is a fraction of the dry mix, so the calculation follows
                a clear sequence: wet volume → dry volume → cement volume →
                cement bags and weight. If you want pre-blended bag counts or
                ready-mix yardage instead of loose Portland cement, start with
                our{" "}
                <Link
                  href="/concrete/concrete-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  concrete calculator
                </Link>
                , or compute irregular pour shapes first in our{" "}
                <Link
                  href="/concrete/concrete-volume-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  concrete volume calculator
                </Link>
                .
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Basic formula</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Wet volume = Length × Width × Thickness (concrete) or Area ×
                  Thickness (plaster)
                  <br />
                  Total wet volume = Wet volume × Number of pours
                  <br />
                  Volume with waste = Total wet volume × (1 + Waste %)
                  <br />
                  Dry volume = Volume with waste × 1.54 (concrete) or × 1.33
                  (mortar)
                  <br />
                  Cement volume = Dry volume × Cement part ÷ Total parts
                  <br />
                  Cement bags (imperial) = Cement volume (ft³) [94 lb per bag]
                  <br />
                  Cement kg (metric) = Cement volume (m³) × 1,440
                  <br />
                  Cement bags (metric) = Cement kg ÷ 50
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                <strong>Imperial reference:</strong> 1 bag of Portland cement =
                94 lb ≈ 1 ft³. <strong>Metric reference:</strong> 1 bag = 50 kg,
                cement density ≈ 1,440 kg/m³, so 1 bag ≈ 0.0347 m³.
              </p>
            </section>

            {/* Application mix table */}
            <section id="application-mixes" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Typical mixes by application
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th className="p-3 font-bold text-slate-800">
                        Application
                      </th>
                      <th className="p-3 font-bold text-slate-800">
                        Mix ratio
                      </th>
                      <th className="p-3 font-bold text-slate-800">
                        Dry factor
                      </th>
                      <th className="p-3 font-bold text-slate-800">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="p-3 text-slate-700">
                        Structural concrete
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        1 : 1.5 : 3 (M20)
                      </td>
                      <td className="p-3 font-mono text-slate-700">1.54</td>
                      <td className="p-3 text-slate-700">
                        Beams, columns, heavy slabs
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">Residential slab</td>
                      <td className="p-3 font-mono text-slate-700">
                        1 : 2 : 3 (M15)
                      </td>
                      <td className="p-3 font-mono text-slate-700">1.54</td>
                      <td className="p-3 text-slate-700">
                        Patios, floors, footings
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">Light concrete</td>
                      <td className="p-3 font-mono text-slate-700">
                        1 : 2 : 4 (M10)
                      </td>
                      <td className="p-3 font-mono text-slate-700">1.54</td>
                      <td className="p-3 text-slate-700">
                        Footpaths, non-structural
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">Mass fill</td>
                      <td className="p-3 font-mono text-slate-700">
                        1 : 3 : 6 (M7.5)
                      </td>
                      <td className="p-3 font-mono text-slate-700">1.54</td>
                      <td className="p-3 text-slate-700">
                        Blinding, backfill
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">Interior plaster</td>
                      <td className="p-3 font-mono text-slate-700">1 : 4</td>
                      <td className="p-3 font-mono text-slate-700">1.33</td>
                      <td className="p-3 text-slate-700">Wall finish, ceiling</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">External plaster</td>
                      <td className="p-3 font-mono text-slate-700">1 : 5</td>
                      <td className="p-3 font-mono text-slate-700">1.33</td>
                      <td className="p-3 text-slate-700">Weathered surfaces</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">Brick mortar</td>
                      <td className="p-3 font-mono text-slate-700">
                        1 : 5 or 1 : 6
                      </td>
                      <td className="p-3 font-mono text-slate-700">1.33</td>
                      <td className="p-3 text-slate-700">General masonry</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">Screed underlay</td>
                      <td className="p-3 font-mono text-slate-700">
                        1 : 3 or 1 : 4
                      </td>
                      <td className="p-3 font-mono text-slate-700">1.33</td>
                      <td className="p-3 text-slate-700">Floor leveling</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Dry volume factors may vary slightly by region — always check
                local guidance. Some suppliers quote 1.57 for concrete and
                1.30–1.35 for mortar. For brick and block masonry joints, you
                can also compare sand and mortar bag quantities in our{" "}
                <Link
                  href="/brick-block/mortar-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  mortar calculator
                </Link>
                .
              </p>
            </section>

            {/* Worked example */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: 100 ft² of 1/2 in 1:4 plaster
              </h2>
              <p className="leading-7 text-slate-700">
                A 100 ft² wall with 1/2 in thick plaster at a 1:4 mix, 10%
                waste:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 leading-7 text-slate-700">
                <li>
                  Thickness = 0.5 ÷ 12 = <strong>0.0417 ft</strong>
                </li>
                <li>
                  Wet volume = 100 × 0.0417 = <strong>4.17 ft³</strong>
                </li>
                <li>
                  With 10% waste = <strong>4.58 ft³</strong>
                </li>
                <li>
                  Dry volume = 4.58 × 1.33 = <strong>6.09 ft³</strong>
                </li>
                <li>Cement fraction at 1:4 = 1 ÷ 5 = 0.20</li>
                <li>
                  Cement volume = 6.09 × 0.20 = <strong>1.22 ft³</strong>
                </li>
                <li>
                  Cement bags = <strong>2 bags</strong> (rounded up from 1.22)
                </li>
                <li>
                  Cement weight = 2 × 94 = <strong>188 lb</strong>
                </li>
                <li>
                  Sand volume = 6.09 × 4 ÷ 5 = <strong>4.87 ft³</strong> (≈ 487
                  lb)
                </li>
              </ul>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Illustrative only. Real plaster jobs often use less than 1/2 in
                for skim coats and up to 5/8 in on rough surfaces. For interior
                plaster over smooth masonry, 3/8 in is typical.
              </p>
            </section>

            {/* Tips */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Tips for buying cement
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Buy fresh cement</strong> — older bags clump and lose
                  strength within 3–6 months.
                </li>
                <li>
                  <strong>Store dry and off the floor</strong> — even damp air
                  sets cement prematurely.
                </li>
                <li>
                  <strong>Use the whole bag</strong> — mixed bags store worse
                  than dry.
                </li>
                <li>
                  <strong>Add one spare bag per 10</strong> — small extras for
                  touch-ups, weep holes, or form edges.
                </li>
                <li>
                  <strong>Follow the bag weight</strong> — 94 lb is standard US;
                  50 kg standard metric.
                </li>
                <li>
                  <strong>Check the mix grade</strong> — richer mixes (1:1:2,
                  1:1.5:3) are for structural work only.
                </li>
                <li>
                  <strong>Don&apos;t over-water</strong> — w/c 0.5 max; extra
                  water weakens cement.
                </li>
                <li>
                  <strong>Compare prices by weight</strong> — smaller bags often
                  cost more per pound.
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
                  Cement Calculator FAQs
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
                Explore these related tools for volume, bags, ready-mix
                ordering, sand, aggregate, reinforcement, and project costs, or
                browse{" "}
                <Link
                  href="/concrete"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  all concrete calculators
                </Link>{" "}
                across the hub.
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