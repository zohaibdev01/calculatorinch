// app/concrete/concrete-footing-calculator/page.tsx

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

import ConcreteFootingCalculatorClient from "./concrete-footing-calculator-client";
import { ConcreteFootingVisual } from "./concrete-footing-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/concrete/concrete-footing-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE =
  "Concrete Footing Calculator: Pad & Strip Footings (yd³, Bags & 2026 Cost)";
const DESCRIPTION =
  "Free concrete footing calculator for pad and strip footings. Estimate cubic yards, cubic meters, 80/60/40 lb bags, frost depth planning, and 2026 concrete costs.";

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
    question: "How do I calculate concrete for a footing?",
    answer:
      "Multiply length × width × depth for a single footing to get cubic feet, then multiply by the number of identical footings. Divide by 27 for cubic yards (imperial) or use cubic metres directly (metric). Always add 5–10% waste. For example, a 24 in × 24 in × 12 in pad = 2 ft × 2 ft × 1 ft = 4 ft³ = 0.148 yd³ ≈ 7 bags of 80 lb concrete mix.",
  },
  {
    question: "What size footing do I need for a deck or foundation?",
    answer:
      "For light deck post pads, 12 in × 12 in × 12 in is common; for heavier deck or column loads, 16 in × 16 in × 12 in or 24 in × 24 in × 12 in is frequently used. Strip footings under walls commonly start around 12 in to 20 in wide. Always confirm footing size, footer depth, and foundation requirements with local building codes or a structural engineer.",
  },
  {
    question: "What mix ratio is best for footings?",
    answer:
      "1:2:3 (M15) is standard for residential footings and gives ~2,500 psi. For heavier structural loads, use 1:1.5:3 (M20) for ~3,500 psi. For light, non-structural footings, 1:3:6 (M7.5) may suffice. Bagged concrete mixes (80 lb) are pre-blended and typically yield 3,000–4,000 psi when mixed correctly.",
  },
  {
    question: "How deep should footings be?",
    answer:
      "Footing depth depends on structural load and local frost depth. Minimum 12 inches below grade is common in many US jurisdictions, while cold climates require extending the footing below the frost line (often 36–48 in in northern states and up to 60 in in colder regions). Check local building code tables so your footing does not heave or settle.",
  },
  {
    question: "How many bags of concrete do I need for a footing?",
    answer:
      "Divide the total wet volume in cubic feet by the bag yield: 80 lb bag = 0.60 ft³, 60 lb bag = 0.45 ft³, 40 lb bag = 0.30 ft³. Then round up. For a 24 in × 24 in × 12 in pad (4 ft³), that is 7 bags of 80 lb, 9 bags of 60 lb, or 14 bags of 40 lb. In metric, a 25 kg bag yields about 0.0125 m³.",
  },
  {
    question: "Should I use ready-mix or bagged concrete for footings?",
    answer:
      "Bagged concrete is practical for small jobs up to about 1 cubic yard (45 bags of 80 lb). For larger footings — or when you have many footings — ready-mix delivery is faster and often cheaper per yard. A typical 10 yd³ ready-mix truck is the standard order size for larger foundations.",
  },
  {
    question: "Do I need rebar in my footings?",
    answer:
      "Most building codes require minimum reinforcement in footings, especially for strip footings under structural walls. A common minimum is #4 (½ in) rebar at 12–16 in on center, placed 3 in above the bottom of the footing. Pad footings for decks may use a single #4 bar or welded wire mesh. Check local code — many jurisdictions have prescriptive requirements.",
  },
  {
    question: "What is the difference between a strip footing and a pad footing?",
    answer:
      "A strip footing (or continuous wall footer) runs under a wall to spread the wall load over a wider area. A pad (isolated) footing is a discrete concrete block under a single column or post. Strip footings are measured by linear length; pad footings by count. Both calculate volume using length × width × depth × count.",
  },
  {
    question: "How much does a concrete footing cost in 2026 (materials & installed)?",
    answer:
      "In 2026, ready-mix concrete costs roughly $120–$200 per cubic yard delivered, while bagged concrete runs $5–$7 per 80-lb bag (45 bags per yard). Including excavation, formwork, rebar, and labor, installed residential strip footings typically cost $10–$25 per linear foot, and individual deck pier footings run $150–$400 each.",
  },
  {
    question: "How do I account for frost depth in my footing?",
    answer:
      "The footing bottom must sit below the local frost line so the soil beneath it does not freeze and heave. Frost depths range from about 10 inches in the deep South to 60+ inches in northern Canada. Your local building department publishes the required minimum. For a deck, the post footing is usually a deep pier (not a shallow pad) — often a sonotube filled with concrete extending below frost line.",
  },
];

// Internal linking — concrete calculators only.
// Concrete Footing Calculator itself is intentionally EXCLUDED.
const relatedCalculators = [
  ["Concrete Calculator", "/concrete/concrete-calculator"],
  ["Concrete Bag Calculator", "/concrete/concrete-bag-calculator"],
  ["Concrete Yard Calculator", "/concrete/concrete-yard-calculator"],
  ["Concrete Slab Calculator", "/concrete/concrete-slab-calculator"],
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
  ["Concrete Driveway Calculator", "/concrete/concrete-driveway-calculator"],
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
        dateModified: "2026-12-15",
        isPartOf: { "@id": websiteId },
        about: {
          "@type": "Thing",
          name: "Concrete footing and foundation volume, bag count, and 2026 cost estimation",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Concrete Footing Calculator",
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
            name: "Concrete Footing Calculator",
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
    <ConcreteFootingCalculatorClient
      initialApplication={readParam(params.app)}
      initialLength={readParam(params.l)}
      initialWidth={readParam(params.w)}
      initialDepth={readParam(params.d)}
      initialCount={readParam(params.n)}
      initialVolume={readParam(params.v)}
      initialMix={readParam(params.m)}
      initialWaste={readParam(params.waste)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function ConcreteFootingCalculatorPage({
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
                Concrete Footing Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Concrete Footing Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Calculate concrete volume and materials for pad footings, strip
              footings, and isolated foundation footers. Enter dimensions or
              volume, pick a mix ratio, and get ready-mix volume in yd³ or m³,
              80/60/40 lb or 25 kg bags, cement bags, sand, and aggregate
              instantly.
            </p>
          </header>

          {/* Calculator */}
          <section
            id="calculator"
            aria-label="Concrete footing calculator"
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
            <ConcreteFootingVisual />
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
              How much concrete do I need for a footing?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply <strong>length × width × depth</strong> (in feet) by the
              number of footings, then divide by <strong>27</strong> for cubic
              yards. For example, four 24 in × 24 in × 12 in pad footings = 4 ×
              4 ft³ = 16 ft³ = <strong>0.59 yd³</strong> (about 28–30 bags of 80
              lb concrete, or ~$140–$210 in bagged mix). For a strip footing,
              enter total linear length in the length field and use count = 1.
              Always add <strong>5–10% waste</strong> before ordering.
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
                How to calculate concrete for footings and foundations
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Footing concrete volume starts with basic prism geometry —
                length × width × depth — multiplied by the number of identical
                footings. Applying a mix ratio and dry volume factor breaks that
                total into cement bags, sand, and aggregate. If your footing
                supports a poured foundation or retaining wall, estimate the
                vertical pour with our{" "}
                <Link
                  href="/concrete/concrete-wall-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  concrete wall calculator
                </Link>
                .
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">
                  Footing &amp; material formulas
                </p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Wet volume per footing = Length × Width × Depth (ft)
                  <br />
                  Total wet volume = Wet volume per footing × Number of footings
                  <br />
                  Volume with waste = Total wet volume × (1 + Waste % ÷ 100)
                  <br />
                  Concrete (yd³) = Volume with waste ÷ 27
                  <br />
                  Bags of 80 lb mix = Volume with waste ÷ 0.60
                  <br />
                  Dry volume = Volume with waste × 1.54
                  <br />
                  Cement volume = Dry volume × Cement part ÷ Total parts
                  <br />
                  Cement bags (imperial) = Cement volume (ft³)
                  <br />
                  Cement kg (metric) = Cement volume (m³) × 1,440
                  <br />
                  Cement bags (metric) = Cement kg ÷ 50
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                <strong>Imperial reference:</strong> 1 yd³ = 27 ft³.{" "}
                <strong>Metric reference:</strong> 1 m³ = 35.31 ft³. Standard
                bagged concrete yields: 80 lb = 0.60 ft³, 60 lb = 0.45 ft³, 40
                lb = 0.30 ft³, and 25 kg = 0.0125 m³. Compare bag yields across
                sizes in our{" "}
                <Link
                  href="/concrete/concrete-bag-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  concrete bag calculator
                </Link>
                .
              </p>
            </section>

            {/* Typical footing sizes & 2026 cost */}
            <section id="footing-sizes" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Typical footing sizes, 80-lb bags &amp; 2026 material cost
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Type
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Typical W × D
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Common use
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Net concrete
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        80-lb bags (+10%)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Est. material cost (2026)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="p-3 text-slate-700">Deck post pad</td>
                      <td className="p-3 font-mono text-slate-700">
                        12&quot; × 12&quot; × 12&quot;
                      </td>
                      <td className="p-3 text-slate-700">
                        Light deck posts
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        1.0 ft³
                      </td>
                      <td className="p-3 font-mono text-slate-700">2 bags</td>
                      <td className="p-3 font-mono text-slate-700">$10–$14</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">Deck pier pad</td>
                      <td className="p-3 font-mono text-slate-700">
                        16&quot; × 16&quot; × 12&quot;
                      </td>
                      <td className="p-3 text-slate-700">
                        Heavier deck loads
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        1.78 ft³
                      </td>
                      <td className="p-3 font-mono text-slate-700">4 bags</td>
                      <td className="p-3 font-mono text-slate-700">$20–$28</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">Shed corner pad</td>
                      <td className="p-3 font-mono text-slate-700">
                        18&quot; × 18&quot; × 12&quot;
                      </td>
                      <td className="p-3 text-slate-700">
                        Small sheds, garages
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        2.25 ft³
                      </td>
                      <td className="p-3 font-mono text-slate-700">5 bags</td>
                      <td className="p-3 font-mono text-slate-700">$25–$35</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">Garage pad</td>
                      <td className="p-3 font-mono text-slate-700">
                        24&quot; × 24&quot; × 12&quot;
                      </td>
                      <td className="p-3 text-slate-700">
                        Garage columns, heavy posts
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        4.0 ft³
                      </td>
                      <td className="p-3 font-mono text-slate-700">8 bags</td>
                      <td className="p-3 font-mono text-slate-700">$40–$56</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">Strip (light)</td>
                      <td className="p-3 font-mono text-slate-700">
                        12&quot; × 8&quot;
                      </td>
                      <td className="p-3 text-slate-700">
                        Garden walls, low fences
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        0.67 ft³/ft
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        ~1.3 bags/ft
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        $6–$9 / ft
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">
                        Strip (standard)
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        16&quot; × 8&quot;
                      </td>
                      <td className="p-3 text-slate-700">
                        Single-story walls
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        0.89 ft³/ft
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        ~1.7 bags/ft
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        $8–$12 / ft
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">
                        Strip (20 ft run)
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        20 ft × 16&quot; × 8&quot;
                      </td>
                      <td className="p-3 text-slate-700">
                        Typical 20 ft wall footer
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        17.8 ft³ (0.66 yd³)
                      </td>
                      <td className="p-3 font-mono text-slate-700">33 bags</td>
                      <td className="p-3 font-mono text-slate-700">
                        $165–$230
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">Strip (heavy)</td>
                      <td className="p-3 font-mono text-slate-700">
                        20&quot; × 10&quot;
                      </td>
                      <td className="p-3 text-slate-700">
                        Two-story, load-bearing
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        1.39 ft³/ft
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        ~2.6 bags/ft
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        $13–$18 / ft
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Material estimates reflect ~$5–$7 per 80-lb bag in 2026 (bulk
                ready-mix ~$120–$200/yd³). Need rebar or full installed pricing?
                Check our{" "}
                <Link
                  href="/concrete/rebar-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Rebar Calculator
                </Link>{" "}
                and{" "}
                <Link
                  href="/concrete/concrete-cost-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Concrete Cost Calculator
                </Link>
                .
              </p>
            </section>

            {/* Worked example */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: 4 pad footings 24 in × 24 in × 12 in
              </h2>
              <p className="leading-7 text-slate-700">
                Four identical pad footings, each 24 in × 24 in × 12 in, at a
                1:2:3 mix, 10% waste:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 leading-7 text-slate-700">
                <li>
                  Depth = 12 ÷ 12 = <strong>1 ft</strong>
                </li>
                <li>
                  Volume per footing = 2 × 2 × 1 = <strong>4 ft³</strong>
                </li>
                <li>
                  Total wet volume = 4 × 4 = <strong>16 ft³</strong>
                </li>
                <li>
                  With 10% waste = <strong>17.6 ft³</strong>
                </li>
                <li>
                  In cubic yards = 17.6 ÷ 27 = <strong>0.65 yd³</strong>{" "}
                  (ready-mix order)
                </li>
                <li>
                  80 lb bags = 17.6 ÷ 0.60 = 29.3 → <strong>30 bags</strong>
                </li>
                <li>
                  Dry volume = 17.6 × 1.54 = <strong>27.1 ft³</strong>
                </li>
                <li>
                  Cement at 1:2:3 (1/6) = 27.1 ÷ 6 ={" "}
                  <strong>4.52 ft³ ≈ 5 bags of 94 lb</strong>
                </li>
                <li>
                  Sand = 27.1 × 2/6 = <strong>9.03 ft³</strong> (≈ 903 lb)
                </li>
                <li>
                  Aggregate = 27.1 × 3/6 = <strong>13.55 ft³</strong> (≈
                  1,355 lb)
                </li>
                <li>
                  Total concrete weight = 17.6 × 150 ={" "}
                  <strong>2,640 lb</strong>
                </li>
              </ul>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Illustrative only. Real footings will need formwork and often
                rebar — neither is included in this material estimate. For
                footings wider than 24 in or under heavy loads, use a stronger
                mix and consult an engineer.
              </p>
            </section>

            {/* Tips */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Tips for ordering concrete for footings
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Order 5–10% extra</strong> — excavation is rarely
                  exact; uneven sides or loose soil eat into the volume.
                </li>
                <li>
                  <strong>Round up to the nearest quarter yard</strong> — most
                  ready-mix suppliers sell in 0.25 yd³ increments.
                </li>
                <li>
                  <strong>Account for the formwork</strong> — wooden forms
                  often flex under load, so dimensions may be slightly larger
                  than planned.
                </li>
                <li>
                  <strong>Sit below the frost line</strong> — footings that do
                  not extend below frost depth will heave and crack the
                  structure above.
                </li>
                <li>
                  <strong>Use rebar</strong> — most codes require at least a
                  single #4 bar or welded wire mesh in footings.
                </li>
                <li>
                  <strong>Vibrate or rod the concrete</strong> — entrapped air
                  weakens footings; rod every 12 in or use a small vibrator.
                </li>
                <li>
                  <strong>Cure for 7 days</strong> — keep footings moist
                  (covered with plastic or burlap) to reach design strength.
                </li>
                <li>
                  <strong>Check the weather</strong> — avoid pouring in
                  freezing temperatures unless you use accelerators and
                  insulating blankets.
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
                  Concrete Footing Calculator FAQs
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
                Explore{" "}
                <Link
                  href="/concrete"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  all concrete calculators
                </Link>{" "}
                for volume, bags, ready‑mix ordering, sand, aggregate,
                reinforcement, and project costs.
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