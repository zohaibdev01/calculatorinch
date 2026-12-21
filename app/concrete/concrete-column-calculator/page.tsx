// app/concrete/concrete-column-calculator/page.tsx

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

import ConcreteColumnCalculatorClient from "./concrete-column-calculator-client";
import { ConcreteColumnCalculatorVisual } from "./concrete-column-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/concrete/concrete-column-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE =
  "Concrete Column Calculator: Volume, Bags, Cost & Formwork";
const DESCRIPTION =
  "Free concrete column calculator for square, rectangular, and Sonotube columns. Estimate cubic yards, bags, cement, cost, formwork, and rebar.";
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
    question: "How much concrete do I need for a column?",
    answer:
      "Multiply the cross-section area by the height. For a 12 in × 12 in square column that's 8 ft tall: convert 12 in to 1 ft, area = 1 ft², volume = 8 ft³ ≈ 0.30 yd³. Add 10% waste → 0.33 yd³ (or 15 bags of 80 lb concrete). For a round column or Sonotube: area = π × (radius)², radius in feet. Volume = area × height.",
  },
  {
    question: "How thick should a concrete column be?",
    answer:
      "Garden posts and mailbox columns: 6 in (15 cm). Deck piers: 10–12 in (25–30 cm). Structural columns: 10–16 in (25–40 cm) — never less than 8 in (20 cm) for structural work. Basement support columns: 8–12 in (20–30 cm). Round decorative columns: 10–12 in diameter. Anything load‑bearing must follow the engineer's design.",
  },
  {
    question: "How do I calculate formwork for a column?",
    answer:
      "Formwork area = perimeter × height. Square: 4 × side × height. Rectangular: 2 × (length + width) × height. Round: π × diameter × height. Multiply by the number of columns. Add 10% for waste. The calculator returns this automatically alongside the concrete volume.",
  },
  {
    question: "How tall can I pour a concrete column at once?",
    answer:
      "Pour columns in lifts of about 4 ft (1.2 m). Taller lifts cause formwork bulging and prevent proper vibration. The calculator shows how many lifts you need — an 8 ft column is 2 lifts, a 12 ft column is 3 lifts. Consolidate each lift before placing the next.",
  },
  {
    question: "How much rebar does a column need?",
    answer:
      "Typical guidance: 4 bars for columns ≤12 in (30 cm) across, 6 bars for 12–18 in, 8 bars for larger. Bar sizes range from #4 (12 mm) for small posts to #6 (20 mm) for structural columns. Ties are #3 or #4 at 12 in (300 mm) on center. Rebar design is engineering-specific — this calculator suggests typical counts only.",
  },
  {
    question: "What concrete mix is used for columns?",
    answer:
      "Structural columns: 1:1.5:3 (M20) minimum; tall or heavily loaded columns: 1:1:2 (M25). Decorative round columns: 1:1.5:3 for finish quality. Garden posts and mailbox columns: 1:2:3 (M15) is fine. Use a plasticizer for narrow forms — do not exceed w/c 0.5.",
  },
  {
    question: "What's the difference between a pier and a column?",
    answer:
      "Pier is a short compression member (usually in the ground), often square or poured in a Sonotube, supporting a beam or deck. Column is a taller vertical member in a frame structure. In practice, both are sized the same way — cross-section × height — so this calculator handles both.",
  },
  {
    question: "How much does a concrete column weigh?",
    answer:
      "Normal-weight concrete is ~150 lb/ft³ or 2,400 kg/m³. A 12 in × 12 in × 8 ft column is 8 ft³ = 1,200 lb. A 16 in × 16 in × 12 ft column is 21.3 ft³ = 3,200 lb. The calculator shows total material weight for your column set.",
  },
  {
    question: "Can columns be poured with a pump?",
    answer:
      "Yes — a pump is often needed for tall columns or upper floors. Pump lines add 5–10% waste; the calculator's waste field should be increased to 15% when a pump is used. Order concrete with higher slump (5–6 in) for pumpability, or add a plasticizer rather than water.",
  },
  {
    question: "Can I use this calculator with metric measurements?",
    answer:
      "Yes. Switch to Metric to enter cross-section dimensions in centimetres and height in metres. The calculator reports volume in m³, 25 kg premixed bags, 50 kg cement bags, sand and aggregate in m³ and kg, water in litres, formwork in m², and rebar guidance in metric bar sizes and tie spacing.",
  },
];

// Internal linking — concrete calculators only.
// Concrete Column Calculator itself is intentionally EXCLUDED.
const relatedCalculators = [
  ["Concrete Calculator", "/concrete/concrete-calculator"],
  ["Concrete Bag Calculator", "/concrete/concrete-bag-calculator"],
  ["Fence Post Concrete Calculator", "/concrete/fence-post-concrete-calculator"],
  ["Concrete Yard Calculator", "/concrete/concrete-yard-calculator"],
  ["Concrete Slab Calculator", "/concrete/concrete-slab-calculator"],
  ["Concrete Footing Calculator", "/concrete/concrete-footing-calculator"],
  ["Concrete Wall Calculator", "/concrete/concrete-wall-calculator"],
  ["Concrete Stairs Calculator", "/concrete/concrete-stairs-calculator"],
  ["Concrete Curb Calculator", "/concrete/concrete-curb-calculator"],
  ["Flow Fill Calculator", "/concrete/flow-fill-calculator"],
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
];

function jsonLd() {
  const websiteId = `${SITE_URL}/#website`;
  const pageId = `${PAGE_URL}#webpage`;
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
        dateModified: "2026-12-15",
        isPartOf: { "@id": websiteId },
        about: {
          "@type": "Thing",
          name: "Concrete column volume, bags, cost, formwork, and reinforcement estimation",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": faqId },
        inLanguage: "en",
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
            name: "Concrete Column Calculator",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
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
    <ConcreteColumnCalculatorClient
      initialShape={readParam(params.sh)}
      initialSide={readParam(params.s)}
      initialA={readParam(params.a)}
      initialB={readParam(params.b)}
      initialDia={readParam(params.dia)}
      initialHeight={readParam(params.h)}
      initialCount={readParam(params.n)}
      initialMix={readParam(params.m)}
      initialWaste={readParam(params.waste)}
      initialUnit={readParam(params.u)}
      initialReadyMixCost={readParam(params.rmCost)}
      initialBagCost={readParam(params.bagCost)}
    />
  );
}

export default function ConcreteColumnCalculatorPage({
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
              <li
                aria-current="page"
                className="font-semibold text-slate-700"
              >
                Concrete Column Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Concrete Column Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate concrete volume, premixed bags (80 lb, 60 lb, 40 lb, 25
              kg), cement, sand, aggregate, material cost, and formwork for
              square, rectangular, or round columns (including Sonotube piers).
              Includes pour lift counts and nominal rebar guidance.
            </p>
          </header>

          {/* Calculator */}
          <section
            id="calculator"
            aria-label="Concrete column quantity calculator"
            className="mb-10 scroll-mt-6"
          >
            <Suspense
              fallback={
                <div
                  className="grid gap-5 lg:grid-cols-12"
                  aria-label="Loading calculator"
                >
                  <div className="h-[780px] animate-pulse rounded-2xl bg-white lg:col-span-5" />
                  <div className="h-[780px] animate-pulse rounded-2xl bg-slate-100 lg:col-span-7" />
                </div>
              }
            >
              <CalculatorSection searchParams={searchParams} />
            </Suspense>
          </section>

          <div className="mb-8">
            <ConcreteColumnCalculatorVisual />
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
              How much concrete do I need for a column?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply cross-section area by height. A 12 in × 12 in column
              that&apos;s 8 ft tall needs 8 ft³ ≈ 0.30 yd³ (0.33 yd³ with 10%
              waste, or 15 bags of 80 lb concrete). Round columns and Sonotubes
              use π × radius² × height. Tall columns should be poured in ≈ 4 ft
              lifts, and reinforcement is typically 4–8 main bars with ties at
              12 in centers.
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
                How to calculate concrete for a column
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Columns are similar to{" "}
                <Link
                  href="/concrete/concrete-wall-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  concrete walls
                </Link>{" "}
                — vertical pour, tall geometry — but the cross-section is
                compact and the formwork wraps all sides.
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Basic formula</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Square: Volume = Side² × Height
                  <br />
                  Rectangular: Volume = Length × Width × Height
                  <br />
                  Round: Volume = π × (Diameter ÷ 2)² × Height
                  <br />
                  Total volume = Volume per column × Column count
                  <br />
                  With waste = Total volume × (1 + Waste %)
                  <br />
                  Cubic yards = Volume with waste ÷ 27
                  <br />
                  Formwork area = Perimeter × Height × Count
                  <br />
                  Lifts = ⌈ Height ÷ 4 ft ⌉
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                <strong>Important:</strong> cross-section dimensions are entered
                in <em>inches</em> (imperial) or <em>centimetres</em> (metric) —
                matching how column sizes are normally written (12 in × 12 in,
                30 cm × 30 cm). Height is entered in feet or metres. For setting
                wood or metal fence posts in augered holes with a gravel
                drainage base, use our{" "}
                <Link
                  href="/concrete/fence-post-concrete-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  Fence Post Concrete Calculator
                </Link>{" "}
                to subtract buried post displacement automatically.
              </p>
            </section>

            {/* Column type guide */}
            <section id="column-types" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Column type guide — size &amp; reinforcement
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th className="p-3 font-bold text-slate-800">
                        Column type
                      </th>
                      <th className="p-3 font-bold text-slate-800">
                        Cross-section
                      </th>
                      <th className="p-3 font-bold text-slate-800">
                        Typical rebar
                      </th>
                      <th className="p-3 font-bold text-slate-800">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="p-3 font-semibold text-slate-800">
                        Post / mailbox
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        6 in (15 cm) square
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        4 × #3, ties #3 @ 12 in
                      </td>
                      <td className="p-3 text-slate-700">
                        Light load, no engineer
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-800">
                        Deck pier
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        10–12 in (25–30 cm) sq
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        4 × #4, ties #3 @ 12 in
                      </td>
                      <td className="p-3 text-slate-700">
                        Engineer for decks over 30 in high
                      </td>
                    </tr>
                    <tr className="bg-amber-50/40">
                      <td className="p-3 font-semibold text-slate-800">
                        Structural column
                      </td>
                      <td className="p-3 font-mono font-semibold text-slate-800">
                        10–16 in (25–40 cm)
                      </td>
                      <td className="p-3 font-mono font-semibold text-slate-800">
                        4–8 × #5–#6, ties @ 12 in
                      </td>
                      <td className="p-3 font-semibold text-slate-800">
                        Engineer required
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-800">
                        Round decorative
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        10–14 in (25–35 cm) dia
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        4–6 × #4, ties #3 @ 12 in
                      </td>
                      <td className="p-3 text-slate-700">
                        Porch, entry, non‑structural
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-800">
                        Round structural
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        16–24 in (40–60 cm) dia
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        6–8 × #5–#6, spiral or ties
                      </td>
                      <td className="p-3 text-slate-700">
                        Engineer required
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-800">
                        Rectangular
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        12 × 16 – 16 × 24 in
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        6–8 × #5–#6, ties @ 12 in
                      </td>
                      <td className="p-3 text-slate-700">
                        Engineer required
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Rebar values are typical guidance — actual reinforcement design
                must follow the structural engineer&apos;s specification. See
                the{" "}
                <Link
                  href="/concrete/rebar-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  Rebar Calculator
                </Link>{" "}
                for bar quantities.
              </p>
            </section>

            {/* Worked example */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: 12 in × 12 in × 8 ft column
              </h2>
              <p className="leading-7 text-slate-700">
                A single 12 in × 12 in square column, 8 ft tall, 1:2:3 mix, 10%
                waste:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 leading-7 text-slate-700">
                <li>
                  Side = 12 ÷ 12 = <strong>1.0 ft</strong>
                </li>
                <li>
                  Cross-section area = 1.0 × 1.0 = <strong>1.0 ft²</strong>
                </li>
                <li>
                  Volume = 1.0 × 8 = <strong>8.0 ft³</strong> ≈{" "}
                  <strong>0.30 yd³</strong>
                </li>
                <li>
                  With 10% waste = <strong>8.8 ft³</strong> ≈{" "}
                  <strong>0.33 yd³</strong> (<strong>15 bags</strong> of 80 lb
                  premixed concrete)
                </li>
                <li>
                  Dry volume = 8.8 × 1.54 = <strong>13.6 ft³</strong>
                </li>
                <li>
                  Cement at 1:2:3 = 13.6 × 1 ÷ 6 ={" "}
                  <strong>2.27 ft³ ≈ 3 bags</strong>
                </li>
                <li>
                  Sand = 13.6 × 2 ÷ 6 = <strong>4.53 ft³</strong> (≈ 453 lb)
                </li>
                <li>
                  Aggregate = 13.6 × 3 ÷ 6 = <strong>6.79 ft³</strong> (≈ 679
                  lb)
                </li>
                <li>
                  Formwork = 4 × 1.0 × 8 = <strong>32 ft²</strong>
                </li>
                <li>
                  Lifts = ⌈8 ÷ 4⌉ = <strong>2 lifts</strong>
                </li>
                <li>
                  Typical rebar: <strong>4 × #5, ties #3 @ 12 in o.c.</strong>
                </li>
              </ul>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Illustrative only. Structural columns must be engineered —
                rebar, cover, ties, and connections all affect the design.
                Compare 40 lb, 60 lb, and 80 lb bag counts in our{" "}
                <Link
                  href="/concrete/concrete-bag-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  Concrete Bag Calculator
                </Link>
                , or price ready-mix vs. bags using the{" "}
                <Link
                  href="/concrete/concrete-cost-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  Concrete Cost Calculator
                </Link>
                .
              </p>
            </section>

            {/* Tips */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Tips for building concrete columns
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Minimum section</strong> — 8 in (20 cm) for
                  structural columns; smaller sections are non‑structural only.
                </li>
                <li>
                  <strong>Formwork pressure</strong> — taller lifts put more
                  pressure on forms; pour in 4 ft lifts.
                </li>
                <li>
                  <strong>Vibration</strong> — use a pencil vibrator in lifts,
                  not a full‑size one in narrow forms.
                </li>
                <li>
                  <strong>Rebar cover</strong> — 1.5 in (40 mm) minimum for
                  outdoor columns, 2 in (50 mm) for earth‑contact.
                </li>
                <li>
                  <strong>Cold joints</strong> — roughen and clean between lifts
                  to keep the column monolithic.
                </li>
                <li>
                  <strong>Form release</strong> — apply agent to all form faces
                  for clean stripping.
                </li>
                <li>
                  <strong>Strip time</strong> — 24–48 h minimum, longer in cold
                  weather.
                </li>
                <li>
                  <strong>Cure</strong> — keep forms on for 3–7 days to retain
                  moisture, then cure exposed faces.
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
                  Concrete Column Calculator FAQs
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
                <BookOpen
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                Related Concrete Calculators
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Explore these related tools or browse the{" "}
                <Link
                  href="/concrete"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  full concrete calculator directory
                </Link>{" "}
                for slabs, walls, footings, materials, reinforcement, and
                project costs.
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