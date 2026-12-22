// app/concrete/concrete-bag-calculator/page.tsx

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

import ConcreteBagCalculatorClient from "./concrete-bag-calculator-client";
import { ConcreteBagCalculatorVisual } from "./concrete-bag-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/concrete/concrete-bag-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Concrete Bag Calculator: How Many Bags of Concrete Do I Need?";
const DESCRIPTION =
  "Free concrete bag calculator for slabs, footings, and posts. Calculate exact 40, 50, 60, or 80 lb (and 20–50 kg) bags needed with waste allowance.";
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
    question: "How many bags of concrete do I need?",
    answer:
      "Divide your total concrete volume (with waste) by the yield per bag, then round up. For a slab needing 36.7 ft³, an 80 lb bag yields 0.60 ft³, so you need 36.7 ÷ 0.60 = 61.2 → 62 bags. Order one extra for touch-ups.",
  },
  {
    question: "How many 80 lb bags of concrete are in a cubic yard?",
    answer:
      "45 bags. One cubic yard is 27 ft³, and each 80 lb bag yields 0.60 ft³, so 27 ÷ 0.60 = 45 bags. A 60 lb bag yields 0.45 ft³, so 27 ÷ 0.45 = 60 bags.",
  },
  {
    question: "How many bags of concrete do I need for a 10×10 slab?",
    answer:
      "A 10 ft × 10 ft slab at 4 in thick has 33.3 ft³ volume. With 10% waste, that is 36.7 ft³. That needs 62 bags of 80 lb, 82 bags of 60 lb, 98 bags of 50 lb, or 123 bags of 40 lb concrete.",
  },
  {
    question: "What size concrete bag is the best value?",
    answer:
      "80 lb bags cost less per pound and require fewer bags to lift. 40–60 lb bags are easier to carry but cost more per pound. For jobs under 1 cubic yard, buy whatever size you can lift comfortably — many DIYers choose 60–80 lb bags.",
  },
  {
    question: "How much does an 80 lb bag of concrete cover?",
    answer:
      "An 80 lb bag yields about 0.60 ft³ (0.017 m³). At 4 in thick, that covers about 1.8 ft². At 2 in thick, about 3.6 ft². At 6 in thick, about 1.2 ft².",
  },
  {
    question: "How many 50 lb bags equal an 80 lb bag?",
    answer:
      "About 1.6 bags of 50 lb. A 50 lb bag yields 0.375 ft³ and an 80 lb bag yields 0.60 ft³, so 0.60 ÷ 0.375 = 1.6. In practice, buy 1.6 × the number of 80 lb bags when substituting 50 lb bags.",
  },
  {
    question: "When should I use bags instead of ready-mix concrete?",
    answer:
      "Use bags for projects under 1 cubic yard (0.76 m³) — small slabs, footings, fence posts, mailboxes, and repairs. For larger pours, ready-mix concrete delivered by truck is cheaper per yard and saves a lot of labor.",
  },
  {
    question: "Can I mix different bag sizes together?",
    answer:
      "Yes, but it's easier to stick with one size. If you must mix, calculate the required volume and pick the combination that covers it with minimal waste. Mix the same brand and formula for consistency, and calculate the water separately for each bag type.",
  },
  {
    question: "How much water do I add per bag of concrete?",
    answer:
      "Follow the bag instructions — typically about 1.5 quarts per 40 lb bag, 2 quarts per 50 lb bag, 2.25 quarts per 60 lb bag, and 3 quarts (2.8 L) per 80 lb bag. Add most of the water first, then adjust for the right consistency.",
  },
  {
    question: "Does this calculator support metric bag sizes?",
    answer:
      "Yes — switch to Metric to use 20, 25, 30, 40, or 50 kg bags with metric yields (e.g. 40 kg ≈ 0.0185 m³). You can also enter a custom bag weight and yield if your bags differ from the standard values.",
  },
];

// Internal linking — concrete calculators only.
// IMPORTANT: This list intentionally EXCLUDES Concrete Bag Calculator itself.
const relatedCalculators = [
  ["Concrete Calculator", "/concrete/concrete-calculator"],
  ["Fence Post Concrete Calculator", "/concrete/fence-post-concrete-calculator"],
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
  ["Flow Fill Calculator", "/concrete/flow-fill-calculator"],
  ["Concrete Volume Calculator", "/concrete/concrete-volume-calculator"],
  ["Concrete Yard Calculator", "/concrete/concrete-yard-calculator"],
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
        dateModified: "2026-12-22",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": calculatorId },
        about: {
          "@type": "Thing",
          name: "Concrete bag count estimation for slabs, footings, and posts",
        },
        breadcrumb: { "@id": breadcrumbId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": calculatorId,
        name: "Concrete Bag Calculator",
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
            name: "Concrete Bag Calculator",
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
    <ConcreteBagCalculatorClient
      initialMode={readParam(params.mode)}
      initialLength={readParam(params.l)}
      initialWidth={readParam(params.w)}
      initialThickness={readParam(params.t)}
      initialVolume={readParam(params.v)}
      initialPourCount={readParam(params.n)}
      initialBagSize={readParam(params.bs)}
      initialCustomWeight={readParam(params.cw)}
      initialCustomYield={readParam(params.cy)}
      initialWaste={readParam(params.waste)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function ConcreteBagCalculatorPage({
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
                Concrete Bag Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Concrete Bag Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Work out exactly how many bags of concrete you need for a slab,
              footing, or post. Enter dimensions or volume, pick a bag size,
              and get bags, total weight, and leftover volume instantly.
            </p>
          </header>

          {/* Calculator */}
          <section
            id="calculator"
            aria-label="Concrete bag quantity calculator"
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
            <ConcreteBagCalculatorVisual />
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
              How many bags of concrete do I need?
            </h2>
            <p className="leading-7 text-slate-800">
              Divide your total volume (with waste) by the yield per bag and
              round up. For a 10 ft × 10 ft × 4 in slab the volume is 33.3 ft³;
              with 10% waste that becomes 36.7 ft³. An 80 lb bag yields
              0.60 ft³ — so 36.7 ÷ 0.60 ≈ 62 bags. One cubic yard (27 ft³)
              needs 45 bags of 80 lb concrete.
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
                How to calculate bags of concrete
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                The bag count is simple: total concrete volume divided by the
                volume each bag yields.
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Basic formula</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Volume per pour = Length × Width × Thickness
                  <br />
                  Total volume = Volume per pour × Number of pours
                  <br />
                  Volume with waste = Total volume × (1 + Waste %)
                  <br />
                  Bags needed = ⌈ Volume with waste ÷ Bag yield ⌉
                  <br />
                  Total bag weight = Bags needed × Bag weight
                  <br />
                  Leftover volume = Bags needed × Bag yield − Volume with waste
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                Use the &ldquo;Number of identical pours&rdquo; field for
                multiple{" "}
                <Link
                  href="/concrete/concrete-footing-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  footings
                </Link>
                , fence posts, or small{" "}
                <Link
                  href="/concrete/concrete-slab-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  concrete slabs
                </Link>
                . Round up aggressively — running short mid‑pour creates cold
                joints that weaken the slab.
              </p>
            </section>

            {/* Bag sizes table */}
            <section id="bag-sizes" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Common concrete bag sizes and yields
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th className="p-3 font-bold text-slate-800">Bag size</th>
                      <th className="p-3 font-bold text-slate-800">
                        Yield (ft³)
                      </th>
                      <th className="p-3 font-bold text-slate-800">
                        Yield (m³)
                      </th>
                      <th className="p-3 font-bold text-slate-800">
                        Bags / yd³
                      </th>
                      <th className="p-3 font-bold text-slate-800">
                        Bags / m³
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="p-3 text-slate-700">40 lb (18 kg)</td>
                      <td className="p-3 font-mono text-slate-700">0.30</td>
                      <td className="p-3 font-mono text-slate-700">0.0085</td>
                      <td className="p-3 font-mono text-slate-700">≈ 90</td>
                      <td className="p-3 font-mono text-slate-700">≈ 118</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">50 lb (23 kg)</td>
                      <td className="p-3 font-mono text-slate-700">0.375</td>
                      <td className="p-3 font-mono text-slate-700">0.0106</td>
                      <td className="p-3 font-mono text-slate-700">≈ 72</td>
                      <td className="p-3 font-mono text-slate-700">≈ 94</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">60 lb (27 kg)</td>
                      <td className="p-3 font-mono text-slate-700">0.45</td>
                      <td className="p-3 font-mono text-slate-700">0.0127</td>
                      <td className="p-3 font-mono text-slate-700">≈ 60</td>
                      <td className="p-3 font-mono text-slate-700">≈ 79</td>
                    </tr>
                    <tr className="bg-red-50/40">
                      <td className="p-3 font-bold text-slate-800">
                        80 lb (36 kg)
                      </td>
                      <td className="p-3 font-mono font-bold text-slate-800">
                        0.60
                      </td>
                      <td className="p-3 font-mono font-bold text-slate-800">
                        0.0170
                      </td>
                      <td className="p-3 font-mono font-bold text-slate-800">
                        ≈ 45
                      </td>
                      <td className="p-3 font-mono font-bold text-slate-800">
                        ≈ 59
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">90 lb (41 kg)</td>
                      <td className="p-3 font-mono text-slate-700">0.675</td>
                      <td className="p-3 font-mono text-slate-700">0.0191</td>
                      <td className="p-3 font-mono text-slate-700">≈ 40</td>
                      <td className="p-3 font-mono text-slate-700">≈ 52</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">20 kg</td>
                      <td className="p-3 font-mono text-slate-700">0.32</td>
                      <td className="p-3 font-mono text-slate-700">0.0090</td>
                      <td className="p-3 font-mono text-slate-700">≈ 85</td>
                      <td className="p-3 font-mono text-slate-700">≈ 111</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">25 kg</td>
                      <td className="p-3 font-mono text-slate-700">0.41</td>
                      <td className="p-3 font-mono text-slate-700">0.0115</td>
                      <td className="p-3 font-mono text-slate-700">≈ 66</td>
                      <td className="p-3 font-mono text-slate-700">≈ 87</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">30 kg</td>
                      <td className="p-3 font-mono text-slate-700">0.49</td>
                      <td className="p-3 font-mono text-slate-700">0.0140</td>
                      <td className="p-3 font-mono text-slate-700">≈ 55</td>
                      <td className="p-3 font-mono text-slate-700">≈ 71</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">40 kg</td>
                      <td className="p-3 font-mono text-slate-700">0.65</td>
                      <td className="p-3 font-mono text-slate-700">0.0185</td>
                      <td className="p-3 font-mono text-slate-700">≈ 41</td>
                      <td className="p-3 font-mono text-slate-700">≈ 54</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">50 kg</td>
                      <td className="p-3 font-mono text-slate-700">0.81</td>
                      <td className="p-3 font-mono text-slate-700">0.0230</td>
                      <td className="p-3 font-mono text-slate-700">≈ 33</td>
                      <td className="p-3 font-mono text-slate-700">≈ 43</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Yields are approximate and vary by brand. Always check the bag
                label — that yield is the one to plug in. Use the &ldquo;Custom
                bag&rdquo; option in the calculator if your product differs.
              </p>
            </section>

            {/* Worked example */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: 10 ft × 10 ft patio slab
              </h2>
              <p className="leading-7 text-slate-700">
                A 10 ft × 10 ft slab, 4 in thick, 10% waste allowance:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 leading-7 text-slate-700">
                <li>
                  Volume = 10 × 10 × (4 ÷ 12) = <strong>33.3 ft³</strong>
                </li>
                <li>
                  With 10% waste = <strong>36.7 ft³</strong> (1.36 yd³)
                </li>
                <li>
                  Using 80 lb bags (0.60 ft³/bag) = 36.7 ÷ 0.60 = 61.1 →
                  <strong> 62 bags</strong>
                </li>
                <li>
                  Using 60 lb bags (0.45 ft³/bag) = 36.7 ÷ 0.45 = 81.6 →
                  <strong> 82 bags</strong>
                </li>
                <li>
                  Using 40 lb bags (0.30 ft³/bag) = 36.7 ÷ 0.30 = 122.3 →
                  <strong> 123 bags</strong>
                </li>
                <li>
                  Total bag weight (62 × 80 lb) ≈ <strong>4,960 lb</strong> (~2.5
                  tons)
                </li>
              </ul>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Illustrative only. Confirm yield with your bag label before
                ordering — 62 × 80 lb bags is a lot of lifting, so check{" "}
                <Link
                  href="/concrete/concrete-yard-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  cubic yards
                </Link>{" "}
                and compare ready‑mix delivery vs. bag pricing in our{" "}
                <Link
                  href="/concrete/concrete-cost-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  Concrete Cost Calculator
                </Link>
                .
              </p>
            </section>

            {/* Bags vs ready-mix */}
            <section id="bags-vs-ready-mix" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Bags vs ready‑mix — which should I use?
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th className="p-3 font-bold text-slate-800">
                        Project size
                      </th>
                      <th className="p-3 font-bold text-slate-800">
                        Recommendation
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="p-3 text-slate-700">
                        Under 0.5 yd³ (0.38 m³)
                      </td>
                      <td className="p-3 text-slate-700">
                        Bags — easy to mix, no delivery fee
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">
                        0.5 – 1 yd³ (0.38 – 0.76 m³)
                      </td>
                      <td className="p-3 text-slate-700">
                        Bags — 25 to 45 bags of 80 lb, still practical
                      </td>
                    </tr>
                    <tr className="bg-amber-50/40">
                      <td className="p-3 font-semibold text-slate-800">
                        1 – 3 yd³ (0.76 – 2.3 m³)
                      </td>
                      <td className="p-3 font-semibold text-slate-800">
                        Borderline — ready‑mix often cheaper and faster
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 text-slate-700">
                        Over 3 yd³ (2.3 m³)
                      </td>
                      <td className="p-3 text-slate-700">
                        Ready‑mix — bags become impractical
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Ready‑mix also guarantees a consistent mix and saves hours of
                mixing. Bags give you flexibility — you can stop, restart, and
                pour in stages.
              </p>
            </section>

            {/* Tips */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Tips to get the bag count right
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Setting fence posts?</strong> Use our{" "}
                  <Link
                    href="/concrete/fence-post-concrete-calculator"
                    className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                  >
                    Fence Post Concrete Calculator
                  </Link>{" "}
                  — it automatically subtracts post displacement and gravel base
                  depth, then rounds up per hole.
                </li>
                <li>
                  <strong>Measure carefully</strong> — length × width × thickness
                  drives the whole estimate.
                </li>
                <li>
                  <strong>Convert thickness</strong> — 4 in = 0.333 ft, 10 cm =
                  0.1 m.
                </li>
                <li>
                  <strong>Add 10% waste</strong> for formed slabs, 15% for
                  uneven subgrade.
                </li>
                <li>
                  <strong>Buy one extra bag</strong> — leftover bags are useful
                  for touch-ups.
                </li>
                <li>
                  <strong>Stick to one bag size</strong> — mixing sizes
                  complicates water ratios.
                </li>
                <li>
                  <strong>Check the label yield</strong> — brands differ from 0.55
                  to 0.65 ft³ per 80 lb bag.
                </li>
                <li>
                  <strong>Plan your pour</strong> — order everything before you
                  start mixing.
                </li>
                <li>
                  <strong>Lift safely</strong> — 80 lb bags are heavy; get help or
                  use a wheelbarrow.
                </li>
              </ul>
            </section>

            {/* FAQ */}
                        <section
              id="bag-yield-reference"
              data-seo-upgrade-batch4="concrete-bag"
              className="mb-10 scroll-mt-6"
            >
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Concrete Bag Yield Chart &amp; Bags Needed per Cubic Yard
              </h2>
              <p className="mb-4 text-sm leading-7 text-slate-700">
                Most residential pours cross the break-even point between bagged concrete and a ready-mix truck right around <strong>1.0 to 1.5 cubic yards</strong> (45 to 68 bags of 80 lb mix). Always add <strong>10% extra bags</strong> for uneven excavation and spillage.
              </p>

              <div className="mb-5 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Bag Weight</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Yield per Bag</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Bags per 1 Cubic Yard</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Bags for 10Ã—10 Slab (4&quot;)</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700">
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">40 lb bag</th>
                      <td className="border-b p-3 font-mono">0.30 cu ft</td>
                      <td className="border-b p-3 font-mono">90 bags</td>
                      <td className="border-b p-3 font-mono">~112 bags (+10% ~123)</td>
                    </tr>
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">50 lb bag</th>
                      <td className="border-b p-3 font-mono">0.375 cu ft</td>
                      <td className="border-b p-3 font-mono">72 bags</td>
                      <td className="border-b p-3 font-mono">~89 bags (+10% ~98)</td>
                    </tr>
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">60 lb bag</th>
                      <td className="border-b p-3 font-mono">0.45 cu ft</td>
                      <td className="border-b p-3 font-mono">60 bags</td>
                      <td className="border-b p-3 font-mono">~75 bags (+10% ~82)</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 font-semibold">80 lb bag</th>
                      <td className="p-3 font-mono">0.60 cu ft</td>
                      <td className="p-3 font-mono">45 bags</td>
                      <td className="p-3 font-mono">~56 bags (+10% ~62)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                <p>
                  Compare bag vs. truck delivery costs in our{" "}
                  <Link
                    href="/guides/how-much-concrete-for-a-10x10-slab"
                    className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                  >
                    10Ã—10 concrete slab guide
                  </Link>{" "}
                  or check{" "}
                  <Link
                    href="/guides/how-much-concrete-to-fill-cmu-block"
                    className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                  >
                    CMU block fill bag counts
                  </Link>
                  .
                </p>
              </div>
            </section>

<section id="faq" className="mb-10 scroll-mt-6">
              <div className="mb-4 flex items-center gap-2">
                <HelpCircle
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                <h2 className="text-xl font-bold text-slate-950">
                  Concrete Bag Calculator FAQs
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
                Explore{" "}
                <Link
                  href="/concrete"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  all concrete calculators
                </Link>{" "}
                for concrete volume, materials, reinforcement, and project
                costs.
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