// app/concrete/concrete-driveway-calculator/page.tsx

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

import ConcreteDrivewayCalculatorClient from "./concrete-driveway-calculator-client";
import { ConcreteDrivewayVisual } from "./concrete-driveway-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/concrete/concrete-driveway-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE =
  "Concrete Driveway Calculator: Volume, Bags & Cost Estimate (yd³, m³)";
const DESCRIPTION =
  "Free concrete driveway calculator. Estimate cubic yards, cubic meters, 80/60/40 lb bags, mix materials, and ready-mix vs bagged concrete cost.";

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
    question: "How much concrete do I need for a driveway?",
    answer:
      "Multiply length × width × thickness (in feet) to get cubic feet, then divide by 27 for cubic yards. For example, a 20 ft × 12 ft × 5 in driveway = 20 × 12 × (5/12) = 100 ft³ = 3.7 yd³. Add 5–10% waste for uneven subgrade and form flex — so order about 4 yd³. Our calculator handles volume, bags, materials, and material cost automatically.",
  },
  {
    question: "How much does it cost to pour a concrete driveway?",
    answer:
      "Ready-mix concrete material typically runs around $120–$200 per cubic yard depending on region and mix strength, while bagged concrete mix is often $4–$7 per 80 lb bag. Total installed driveway costs (including sub-base prep, forms, reinforcement, labor, and finishes) are commonly much higher than concrete material cost alone.",
  },
  {
    question: "How thick should a concrete driveway be?",
    answer:
      "4 inches (10 cm) is the minimum for passenger cars only. 5 inches (12 cm) is the standard for residential driveways carrying cars and light trucks. 6 inches (15 cm) is recommended for SUVs, pickup trucks, RVs, and heavy vehicles. 8+ inches is used for commercial or industrial traffic. Local code may set a minimum — always check with your building department.",
  },
  {
    question: "How wide should a concrete driveway be?",
    answer:
      "Single-car driveways are typically 10–12 ft (3–3.7 m) wide. Double-car driveways are 20–24 ft (6–7.3 m). For RVs or large trucks, allow 12–14 ft. Add extra width at the apron (street entrance) for easier turning. Most jurisdictions require at least 10 ft clear width for a driveway, and many have minimum setbacks from the property line.",
  },
  {
    question: "What is the best mix ratio for a driveway?",
    answer:
      "1:2:3 (M15) is the standard for residential driveways and yields about 2,500 psi — suitable for cars and light trucks. For heavier loads (RVs, commercial), use 1:1.5:3 (M20) for ~3,500 psi. Bagged concrete mixes in stores are pre-blended to about 3,000–4,000 psi when mixed correctly and are fine for most residential driveways.",
  },
  {
    question: "How many bags of concrete do I need for a driveway?",
    answer:
      "Divide the total volume in cubic feet by the bag yield: 80 lb = 0.60 ft³, 60 lb = 0.45 ft³, 40 lb = 0.30 ft³. A 20 ft × 12 ft × 5 in driveway (100 ft³) needs about 167 bags of 80 lb, or 222 bags of 60 lb, or 334 bags of 40 lb. In metric, a 25 kg bag yields about 0.0125 m³. Above about 1 cubic yard (45 bags of 80 lb), ready-mix is usually much more practical.",
  },
  {
    question: "Should I use ready-mix or bagged concrete for a driveway?",
    answer:
      "Ready-mix is strongly recommended for driveways — most driveways are 3+ cubic yards, which would be 150+ bags. Mixing that many bags by hand is exhausting and error-prone. Ready-mix is delivered by truck and is typically much faster and more cost-effective for larger pours. Bagged concrete is mainly practical for small pads, aprons, or repair patches under about 1 cubic yard.",
  },
  {
    question: "Do I need rebar in a concrete driveway?",
    answer:
      "Most codes and best practice call for some reinforcement in driveways. Options include #3 or #4 rebar on a 12–18 in grid, or welded wire mesh placed near mid-depth of the slab. For light residential driveways with a good compacted sub-base, mesh or rebar helps control crack width, while heavier loads or expansive soils often warrant rebar and a thicker slab.",
  },
  {
    question: "Can I pour my driveway in sections?",
    answer:
      "Yes — many driveways are poured in sections with expansion joints (typically 1/2 in fiberboard or pre-molded joint material). Sections should be separated by expansion joints at least every 20–30 ft and at all changes in direction. Our calculator's 'number of identical sections' input handles multi-section pours directly.",
  },
  {
    question: "How long will a concrete driveway last?",
    answer:
      "A well-built concrete driveway lasts 25–50 years. Key factors include a proper compacted sub-base (4–6 in gravel), adequate thickness (5 in standard residential), reinforcement, control/expansion joints, proper drainage slope (1–2%), and proper curing.",
  },
];

// Internal linking — concrete calculators only.
// Concrete Driveway Calculator itself is intentionally EXCLUDED.
const relatedCalculators = [
  ["Concrete Calculator", "/concrete/concrete-calculator"],
  ["Concrete Bag Calculator", "/concrete/concrete-bag-calculator"],
  ["Concrete Yard Calculator", "/concrete/concrete-yard-calculator"],
  ["Concrete Slab Calculator", "/concrete/concrete-slab-calculator"],
  ["Concrete Footing Calculator", "/concrete/concrete-footing-calculator"],
  ["Concrete Column Calculator", "/concrete/concrete-column-calculator"],
  ["Concrete Stairs Calculator", "/concrete/concrete-stairs-calculator"],
  ["Concrete Volume Calculator", "/concrete/concrete-volume-calculator"],
  ["Concrete Mix Calculator", "/concrete/concrete-mix-calculator"],
  ["Concrete Cost Calculator", "/concrete/concrete-cost-calculator"],
  ["Cement Calculator", "/concrete/cement-calculator"],
  ["Sand Calculator", "/concrete/sand-calculator"],
  ["Gravel Calculator", "/concrete/gravel-calculator"],
  ["Rebar Calculator", "/concrete/rebar-calculator"],
  ["Concrete Weight Calculator", "/concrete/concrete-weight-calculator"],
  ["Concrete Patio Calculator", "/concrete/concrete-patio-calculator"],
  ["Concrete Wall Calculator", "/concrete/concrete-wall-calculator"],
  ["Concrete Curb Calculator", "/concrete/concrete-curb-calculator"],
  ["Concrete Block Fill Calculator", "/concrete/concrete-block-fill-calculator"],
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
        dateModified: "2026-12-22",
        isPartOf: { "@id": websiteId },
        about: {
          "@type": "Thing",
          name: "Concrete driveway volume, material, and cost estimation",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Concrete Driveway Calculator",
        applicationCategory: "UtilityApplication",
        applicationSubCategory: "Construction Calculator",
        operatingSystem: "Any",
        isAccessibleForFree: true,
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
            name: "Concrete Driveway Calculator",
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
    <ConcreteDrivewayCalculatorClient
      initialApplication={readParam(params.app)}
      initialLength={readParam(params.l)}
      initialWidth={readParam(params.w)}
      initialThickness={readParam(params.t)}
      initialCount={readParam(params.n)}
      initialVolume={readParam(params.v)}
      initialMix={readParam(params.m)}
      initialWaste={readParam(params.waste)}
      initialUnit={readParam(params.u)}
      initialReadyMixCost={readParam(params.rmCost)}
      initialBagCost={readParam(params.bagCost)}
    />
  );
}

export default function ConcreteDrivewayCalculatorPage({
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
                Concrete Driveway Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Concrete Driveway Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Calculate concrete volume, bagged mix counts, site-mix materials,
              and estimated ready-mix vs bagged concrete cost for a driveway,
              parking pad, or apron. Enter length, width, and thickness — or a
              direct volume — and customize unit prices anytime.
            </p>
          </header>

          {/* Calculator */}
          <section
            id="calculator"
            aria-label="Concrete driveway calculator"
            className="mb-10 scroll-mt-6"
          >
            <Suspense
              fallback={
                <div
                  className="grid gap-5 lg:grid-cols-12"
                  aria-label="Loading calculator"
                >
                  <div className="h-[880px] animate-pulse rounded-2xl bg-white lg:col-span-5" />
                  <div className="h-[880px] animate-pulse rounded-2xl bg-slate-100 lg:col-span-7" />
                </div>
              }
            >
              <CalculatorSection searchParams={searchParams} />
            </Suspense>
          </section>

          <div className="mb-8">
            <ConcreteDrivewayVisual />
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
              How much concrete do I need for a driveway?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply <strong>length × width × thickness</strong> (in feet) by
              the number of identical sections, then divide by <strong>27</strong>{" "}
              for cubic yards. For example, a 20 ft × 12 ft × 5 in driveway =
              100 ft³ = <strong>3.7 yd³</strong>. Add 5–10% waste — about{" "}
              <strong>4.07 yd³</strong> before supplier rounding. Multiply volume
              with waste by your ready-mix price per yd³ (or bag count by your
              price per bag) to estimate material cost.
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
                How to calculate concrete volume and cost for a driveway
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Driveway volume starts with length × width × thickness,
                multiplied by the number of identical sections and adjusted for
                waste. From there, you can convert to ready-mix cubic yards with
                our{" "}
                <Link
                  href="/concrete/concrete-yard-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  concrete yard calculator
                </Link>
                , calculate bagged concrete counts and site-mix constituents,
                and estimate material cost.
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">
                  Volume, bag, and cost formulas
                </p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Wet volume per section = Length × Width × Thickness (ft)
                  <br />
                  Total wet volume = Wet volume per section × Number of sections
                  <br />
                  Volume with waste = Total wet volume × (1 + Waste % ÷ 100)
                  <br />
                  Concrete (yd³) = Volume with waste ÷ 27
                  <br />
                  Bags of 80 lb mix = ceil(Volume with waste ÷ 0.60)
                  <br />
                  Ready-mix cost = Order volume (yd³ or m³) × Cost per unit
                  <br />
                  Bagged cost = Bag count × Cost per bag
                  <br />
                  Dry volume = Volume with waste × 1.54
                  <br />
                  Cement volume = Dry volume × Cement part ÷ Total parts
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                <strong>Imperial reference:</strong> 1 yd³ = 27 ft³.{" "}
                <strong>Metric reference:</strong> 1 m³ = 35.31 ft³. Standard
                bagged concrete yields: 80 lb = 0.60 ft³, 60 lb = 0.45 ft³, 40
                lb = 0.30 ft³, and 25 kg = 0.0125 m³.
              </p>
            </section>

            {/* Typical dimensions table */}
            <section id="driveway-sizes" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Typical driveway dimensions and thickness by use
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Use
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Typical width
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Recommended thickness
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Concrete per 100 ft²
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="p-3 text-slate-700">
                        Footpath / walkway
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        3–4 ft
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        3–4 in
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        25–33 ft³
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">
                        Single car driveway
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        10–12 ft
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        4–5 in
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        33–42 ft³
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">
                        Double car driveway
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        20–24 ft
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        5–6 in
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        42–50 ft³
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">
                        RV / large truck
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        12–14 ft
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        6–8 in
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        50–67 ft³
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">
                        Commercial / industrial
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        24+ ft
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        7–8+ in
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        58–67 ft³
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Concrete per 100 ft² is calculated from the recommended
                thickness (ft³ = 100 ft² × thickness in ft). Add 5–10% waste
                when ordering. Local code may require larger minimum sizes and
                depths below the frost line; for general flatwork and
                slab-thickness comparisons, see our{" "}
                <Link
                  href="/concrete/concrete-slab-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  concrete slab calculator
                </Link>
                .
              </p>
            </section>

            {/* Worked example */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: 12 ft × 20 ft driveway at 4 in
              </h2>
              <p className="leading-7 text-slate-700">
                A 12 ft × 20 ft single-car driveway at 4 in thick, 1:2:3 mix,
                10% waste (with illustrative $150/yd³ ready-mix and $5.50 per
                80 lb bag):
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 leading-7 text-slate-700">
                <li>
                  Thickness = 4 ÷ 12 = <strong>0.333 ft</strong>
                </li>
                <li>
                  Wet volume = 12 × 20 × 0.333 = <strong>80 ft³</strong>
                </li>
                <li>
                  With 10% waste = <strong>88 ft³</strong>
                </li>
                <li>
                  In cubic yards = 88 ÷ 27 = <strong>3.26 yd³</strong>{" "}
                  (ready-mix order) → at $150/yd³ ≈ <strong>$489</strong>{" "}
                  (excluding delivery/short-load fees)
                </li>
                <li>
                  80 lb bags = 88 ÷ 0.60 = 146.7 → <strong>147 bags</strong> →
                  at $5.50/bag ≈ <strong>$808.50</strong>
                </li>
                <li>
                  Dry volume = 88 × 1.54 = <strong>135.5 ft³</strong>
                </li>
                <li>
                  Cement at 1:2:3 (1/6) = 135.5 ÷ 6 ={" "}
                  <strong>22.6 ft³ ≈ 23 bags of 94 lb</strong>
                </li>
                <li>
                  Sand = 135.5 × 2/6 = <strong>45.2 ft³</strong> (≈ 4,520 lb)
                </li>
                <li>
                  Aggregate = 135.5 × 3/6 = <strong>67.8 ft³</strong> (≈
                  6,780 lb)
                </li>
                <li>
                  Total concrete weight = 88 × 150 ={" "}
                  <strong>13,200 lb</strong>
                </li>
              </ul>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Illustrative only. Real driveways need a compacted gravel
                sub-base (4–6 in), expansion joints, and usually welded wire
                mesh or rebar — none of which are in the material estimate
                above. Use 5 in thickness for standard residential use, and run
                full labor, sub-base, and delivery numbers in our{" "}
                <Link
                  href="/concrete/concrete-cost-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  driveway concrete cost calculator
                </Link>
                .
              </p>
            </section>

            {/* Tips */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Tips for ordering and budgeting concrete for a driveway
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Use ready-mix above 1 cubic yard</strong> — mixing
                  150+ bags by hand is impractical and often costs more per
                  cubic yard than ready-mix.
                </li>
                <li>
                  <strong>Order 5–10% extra</strong> — subgrade unevenness and
                  form flex eat into the volume; a short order is a costly
                  problem.
                </li>
                <li>
                  <strong>Round up to the nearest quarter yard</strong> — most
                  suppliers sell in 0.25 yd³ increments and may charge short-load
                  fees on small orders.
                </li>
                <li>
                  <strong>Prepare the sub-base</strong> — 4–6 in of compacted
                  gravel prevents settlement and cracking.
                </li>
                <li>
                  <strong>Add reinforcement</strong> — welded wire mesh or
                  rebar slows crack widening and improves durability.
                </li>
                <li>
                  <strong>Include expansion joints</strong> — every 20–30 ft
                  and at all direction changes; prevents random cracking.
                </li>
                <li>
                  <strong>Slope for drainage</strong> — 1–2% away from
                  buildings so water runs off the slab.
                </li>
                <li>
                  <strong>Don&apos;t pour in freezing weather</strong> —
                  concrete needs 40 °F+ for 7 days to cure properly.
                </li>
              </ul>
            </section>

            {/* FAQ — ALL OPEN FOR AEO / GEO */}
                        <section
              id="driveway-thickness-psi-and-rebar-2026"
              data-seo-upgrade-batch5="concrete-driveway"
              className="mb-10 scroll-mt-6"
            >
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Driveway Thickness, PSI by Vehicle Load &amp; Reinforcement Cost (2026)
              </h2>
              <p className="mb-4 text-sm leading-7 text-slate-700">
                A 4-inch driveway meets residential minimum codes, but adding just 1 extra inch of depth raises structural strength significantly against heavy pickups and delivery trucks. In freeze-thaw climates, specify <strong>3,500â€“4,000 PSI air-entrained concrete</strong> to protect against surface spalling.
              </p>

              <div className="mb-5 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Thickness</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Recommended PSI</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Vehicle Load</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Control Joint Spacing</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700">
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">4 inches</th>
                      <td className="border-b p-3 font-mono">3,500 PSI</td>
                      <td className="border-b p-3">Passenger cars &amp; light SUVs</td>
                      <td className="border-b p-3 font-mono">Every 10 â€“ 12 ft</td>
                    </tr>
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">5 inches</th>
                      <td className="border-b p-3 font-mono">4,000 PSI</td>
                      <td className="border-b p-3">Full-size trucks &amp; heavy SUVs (+25% mix)</td>
                      <td className="border-b p-3 font-mono">Every 12 â€“ 15 ft</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 font-semibold">6 inches</th>
                      <td className="p-3 font-mono">4,500 PSI</td>
                      <td className="p-3">RVs, moving vans &amp; equipment (+50% mix)</td>
                      <td className="p-3 font-mono">Every 15 ft max</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                <p className="mb-1.5 font-semibold text-slate-900">
                  Reinforcement &amp; finish upgrades (2026 planning benchmarks)
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>
                    <strong>Reinforcement:</strong> 6Ã—6 welded wire mesh (<strong>$0.15â€“$0.30/sq ft</strong>), #3/#4 rebar grid at 18&quot; o.c. (<strong>$0.50â€“$1.00/sq ft</strong>), fiber additive (<strong>$0.10â€“$0.20/sq ft</strong>).
                  </li>
                  <li>
                    <strong>Installed driveway cost:</strong> Plain broom finish runs <strong>$8â€“$15/sq ft</strong>; stamped, colored, or exposed aggregate adds <strong>$6â€“$15/sq ft</strong> on top.
                  </li>
                  <li>
                    <strong>Pour in one session:</strong> Avoid cold joints between separate deliveries whenever possible, and see our{" "}
                    <Link href="/guides/20x20-concrete-slab-cost" className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800">
                      20Ã—20 slab &amp; driveway cost guide
                    </Link>
                    .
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
                  Concrete Driveway Calculator FAQs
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
                Explore these related tools for volume, bags, ready‑mix
                ordering, sand, aggregate, reinforcement, and project costs, or
                view{" "}
                <Link
                  href="/concrete"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  all concrete calculators
                </Link>{" "}
                across the trade.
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