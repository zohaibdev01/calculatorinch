// app/concrete/concrete-patio-calculator/page.tsx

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

import ConcretePatioCalculatorClient from "./concrete-patio-calculator-client";
import { ConcretePatioVisual } from "./concrete-patio-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/concrete/concrete-patio-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE =
  "Concrete Patio Calculator: Volume, Bags & Cost Estimate (yd³, m³)";
const DESCRIPTION =
  "Free concrete patio calculator. Estimate cubic yards, cubic meters, 80/60/40 lb bags, mix materials, and ready-mix vs bagged concrete cost.";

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
    question: "How much concrete do I need for a patio?",
    answer:
      "Multiply length × width × thickness (in feet), then divide by 27 for cubic yards. For example, a 12 ft × 16 ft × 4 in patio = 64 ft³ = 2.37 yd³. Add 5–10% waste — about 2.6 yd³ to order. A larger 16 ft × 20 ft patio at 4 in needs about 4.0 yd³ (≈ 4.4 yd³ with waste). Ready-mix is strongly preferred for patios over about 100 ft².",
  },
  {
    question: "How much does a concrete patio cost?",
    answer:
      "Ready-mix concrete material typically runs around $120–$200 per cubic yard depending on region and mix strength, while bagged concrete mix is often $4–$7 per 80 lb bag. Installed residential concrete patios often cost roughly $6–$15 per square foot for a plain broom finish and $12–$25+ per square foot for decorative finishes once sub-base, reinforcement, labor, and finishing are included.",
  },
  {
    question: "How thick should a concrete patio be?",
    answer:
      "4 inches (10 cm) is the minimum for standard residential patios on a well-compacted base. 5 inches (12 cm) is recommended for hot tubs, heavy outdoor furniture, fire pits, or clay-heavy soil. 6 inches (15 cm) is used for drive-over patios or where heavy vehicles might park. Local code may require a minimum — always check with your building department.",
  },
  {
    question: "What size should a patio be?",
    answer:
      "Common residential patio sizes are 10 ft × 10 ft (small), 12 ft × 12 ft (average), 16 ft × 20 ft (large), and 20 ft × 30 ft (very large). A good rule of thumb: allow 25–30 ft² per person for comfortable seating, plus extra for a grill, fire pit, or dining table. Patios often measure 12 ft × 16 ft (192 ft²) for a 4–6 person outdoor dining set.",
  },
  {
    question: "What is the best mix ratio for a patio?",
    answer:
      "1:2:3 (M15) is standard for residential patios and yields about 2,500 psi — suitable for normal use. For hot tubs, heavy furniture, or high-traffic patios, use 1:1.5:3 (M20) for ~3,500 psi. Bagged concrete mixes in stores are pre-blended to 3,000–4,000 psi and are fine for most patios. A stronger mix is more durable but costs more per yard.",
  },
  {
    question: "How many bags of concrete do I need for a patio?",
    answer:
      "Divide total volume in cubic feet by the bag yield: 80 lb = 0.60 ft³, 60 lb = 0.45 ft³, 40 lb = 0.30 ft³. A 12 ft × 16 ft × 4 in patio (64 ft³) needs about 107 bags of 80 lb, or 143 bags of 60 lb, or 214 bags of 40 lb. For anything larger than about 1 cubic yard (45 bags of 80 lb), ready-mix is much more practical.",
  },
  {
    question: "Should I use ready-mix or bagged concrete for a patio?",
    answer:
      "Ready-mix is strongly recommended for patios bigger than about 10 ft × 10 ft. A 12 ft × 16 ft patio is already ~64 ft³ = 107 bags of 80 lb — that's too much to mix by hand efficiently. Ready-mix arrives by truck and is typically faster and more cost-effective for larger pours. Bagged concrete is fine for small patios, borders, and repair patches under about 1 cubic yard.",
  },
  {
    question: "Do I need rebar in a concrete patio?",
    answer:
      "For most residential patios, welded wire mesh (6×6 W2.9×W2.9) is sufficient and cheaper than rebar. Use #3 or #4 rebar on a 12–18 in grid for hot tubs, heavy loads, or expansive soils. Place reinforcement in the middle of the slab thickness. Always cut control joints every 8–10 ft to prevent random cracking, and use expansion joints at the house wall and any columns.",
  },
  {
    question: "How long does it take for a concrete patio to cure?",
    answer:
      "Concrete reaches initial set in 24–48 hours — you can walk on it lightly after 24 hours. It is safe for normal foot traffic after 3–7 days. Full design strength (typically 28 days) is required before placing heavy items like hot tubs or vehicles. Keep the slab moist (covered with plastic or misted daily) for the first 7 days for best strength and durability.",
  },
  {
    question: "How do I slope a concrete patio for drainage?",
    answer:
      "Patios should slope 1–2% (1/8 to 1/4 inch per foot) away from the house so water runs off. For a 12 ft patio, that means a 1.5–3 in drop from house to outer edge. Ensure the slope directs water away from the foundation — never toward it. If the patio meets a wall or door, the slab should sit at least 4–6 in below the interior floor level to prevent water intrusion.",
  },
];

// Internal linking — concrete calculators only.
// Concrete Patio Calculator itself is intentionally EXCLUDED.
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
  ["Concrete Driveway Calculator", "/concrete/concrete-driveway-calculator"],
  ["Cement Calculator", "/concrete/cement-calculator"],
  ["Sand Calculator", "/concrete/sand-calculator"],
  ["Gravel Calculator", "/concrete/gravel-calculator"],
  ["Rebar Calculator", "/concrete/rebar-calculator"],
  ["Concrete Weight Calculator", "/concrete/concrete-weight-calculator"],
  ["Concrete Reinforcement Calculator", "/concrete/concrete-reinforcement-calculator"],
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
          name: "Concrete patio volume, material, and cost estimation",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Concrete Patio Calculator",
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
            name: "Concrete Patio Calculator",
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
    <ConcretePatioCalculatorClient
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

export default function ConcretePatioCalculatorPage({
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
                Concrete Patio Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Concrete Patio Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Calculate concrete volume, bagged mix counts, site-mix materials,
              and estimated ready-mix vs bagged concrete cost for a patio,
              porch, or outdoor slab. Enter length, width, and thickness — or a
              direct volume — and customize unit prices anytime.
            </p>
          </header>

          {/* Calculator */}
          <section
            id="calculator"
            aria-label="Concrete patio calculator"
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
            <ConcretePatioVisual />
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
              How much concrete do I need for a patio?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply <strong>length × width × thickness</strong> (in feet),
              then divide by <strong>27</strong> for cubic yards. For example, a
              12 ft × 16 ft × 4 in patio = 64 ft³ = <strong>2.37 yd³</strong>.
              Add 5–10% waste — about <strong>2.61 yd³</strong> to order. A
              larger 16 ft × 20 ft patio at 4 in needs about 3.95 yd³ (≈ 4.35
              yd³ with 10% waste). Multiply your order volume by your price per
              yd³ (or bag count by your price per bag) to estimate material
              cost.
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
                How to calculate concrete volume and cost for a patio
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Patio volume is simple geometry — length × width × thickness —
                multiplied by the number of identical sections and adjusted for
                waste. For irregular or multi-shape layouts, our{" "}
                <Link
                  href="/concrete/concrete-volume-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  concrete volume calculator
                </Link>{" "}
                handles cylinders, wedges, and stairs alongside rectangles,
                while our{" "}
                <Link
                  href="/concrete/concrete-slab-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  concrete slab calculator
                </Link>{" "}
                covers general flatwork basics. From there, you can find
                ready-mix yards or cubic metres, bagged concrete counts,
                site-mix materials, and estimated material cost.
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
                lb = 0.30 ft³. A 25 kg bag of concrete mix yields about 0.0125
                m³.
              </p>
            </section>

            {/* Typical dimensions table */}
            <section id="patio-sizes" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Typical patio sizes by use
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Use
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Typical size
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Recommended thickness
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Concrete
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="p-3 text-slate-700">
                        Small bistro / 2 chairs
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        8 ft × 10 ft
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        4 in
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        0.99 yd³
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">
                        Standard 4–6 person patio
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        12 ft × 12 ft
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        4 in
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        1.78 yd³
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">
                        Large dining patio
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        12 ft × 16 ft
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        4 in
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        2.37 yd³
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">
                        Entertaining patio
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        16 ft × 20 ft
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        4 in
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        3.95 yd³
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">
                        Hot tub / heavy use
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        12 ft × 12 ft
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        6 in
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        2.67 yd³
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">
                        Drive-over patio
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        16 ft × 20 ft
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        6 in
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        5.93 yd³
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Volumes shown are without waste. Add 5–10% when ordering.
                Local code may require larger minimum thicknesses depending on
                soil and load.
              </p>
            </section>

            {/* Worked example */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: 12 ft × 16 ft patio at 4 in
              </h2>
              <p className="leading-7 text-slate-700">
                A 12 ft × 16 ft patio at 4 in thick, 1:2:3 mix, 10% waste
                (with illustrative $150/yd³ ready-mix and $5.50 per 80 lb bag):
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 leading-7 text-slate-700">
                <li>
                  Thickness = 4 ÷ 12 = <strong>0.333 ft</strong>
                </li>
                <li>
                  Wet volume = 12 × 16 × 0.333 = <strong>64 ft³</strong>
                </li>
                <li>
                  With 10% waste = <strong>70.4 ft³</strong>
                </li>
                <li>
                  In cubic yards = 70.4 ÷ 27 = <strong>2.61 yd³</strong>{" "}
                  (ready-mix order) → at $150/yd³ ≈ <strong>$391.50</strong>{" "}
                  (excluding delivery/short-load fees)
                </li>
                <li>
                  80 lb bags = 70.4 ÷ 0.60 = 117.3 →{" "}
                  <strong>118 bags</strong> → at $5.50/bag ≈{" "}
                  <strong>$649.00</strong>
                </li>
                <li>
                  Dry volume = 70.4 × 1.54 = <strong>108.4 ft³</strong>
                </li>
                <li>
                  Cement at 1:2:3 (1/6) = 108.4 ÷ 6 ={" "}
                  <strong>18.1 ft³ ≈ 19 bags of 94 lb</strong>
                </li>
                <li>
                  Sand = 108.4 × 2/6 = <strong>36.1 ft³</strong> (≈ 3,610 lb)
                </li>
                <li>
                  Aggregate = 108.4 × 3/6 = <strong>54.2 ft³</strong> (≈
                  5,420 lb)
                </li>
                <li>
                  Total concrete weight = 70.4 × 150 ={" "}
                  <strong>10,560 lb</strong>
                </li>
              </ul>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Illustrative only. Real patios need a compacted gravel sub-base
                (4–6 in), control joints every 8–10 ft, expansion joints at
                the house, and usually wire mesh — none of which are in the
                material estimate above. Use 5–6 in thickness for hot tubs,
                fire pits, or heavy furniture, and check our{" "}
                <Link
                  href="/concrete/concrete-cost-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  patio concrete cost calculator
                </Link>{" "}
                to factor in delivery, pump, and finishing rates.
              </p>
            </section>

            {/* Tips */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Tips for ordering and budgeting concrete for a patio
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Use ready-mix above 1 cubic yard</strong> — mixing
                  100+ bags by hand is exhausting and error-prone. Ready-mix is
                  delivered and poured faster.
                </li>
                <li>
                  <strong>Order 5–10% extra</strong> — subgrade unevenness and
                  form flex eat into the volume; a short order is a costly
                  problem.
                </li>
                <li>
                  <strong>Round up to the nearest quarter yard</strong> — most
                  suppliers sell in 0.25 yd³ increments.
                </li>
                <li>
                  <strong>Prepare a solid sub-base</strong> — 4–6 in of
                  compacted gravel keeps the slab from settling or cracking.
                </li>
                <li>
                  <strong>Cut control joints</strong> — every 8–10 ft in both
                  directions, within 24 hours of pouring, to prevent random
                  cracking.
                </li>
                <li>
                  <strong>Add expansion joints at the house</strong> — a
                  half-inch fiberboard strip between patio and foundation
                  allows movement.
                </li>
                <li>
                  <strong>Slope 1–2% away from the house</strong> — water must
                  drain away from the foundation, never toward it.
                </li>
                <li>
                  <strong>Cure for 7 days</strong> — keep the slab moist under
                  plastic or misted daily for best strength.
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
                  Concrete Patio Calculator FAQs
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
                browse{" "}
                <Link
                  href="/concrete"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  the concrete calculator hub
                </Link>{" "}
                for every pour type.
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