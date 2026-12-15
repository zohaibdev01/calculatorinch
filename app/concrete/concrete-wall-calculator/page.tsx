// app/concrete/concrete-wall-calculator/page.tsx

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
  ShieldCheck,
} from "lucide-react";

import ConcreteWallCalculatorClient from "./concrete-wall-calculator-client";
import { ConcreteWallCalculatorVisual } from "./concrete-wall-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/concrete/concrete-wall-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE =
  "Concrete Wall Calculator: Volume, Cement, Cost & Formwork";
const DESCRIPTION =
  "Free concrete wall calculator for retaining, basement, and garden walls. Estimate cubic yards, cement bags, material cost, formwork area, and lifts.";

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
    question: "How much concrete do I need for a wall?",
    answer:
      "Multiply wall length × height × thickness (all in the same unit). For a 20 ft long × 8 ft high × 8 in thick retaining wall: 20 × 8 × (8/12) = 106.7 ft³ ≈ 3.95 yd³. Add 10% waste → 4.35 yd³. Use the calculator to get bags of cement, sand, aggregate, cost estimate, and formwork area instantly.",
  },
  {
    question: "How thick should a concrete wall be?",
    answer:
      "Garden/boundary walls: 6 in (15 cm). Privacy walls: 6 in (15 cm). Retaining walls under 4 ft: 8 in (20 cm); 4–6 ft: 10–12 in (25–30 cm). Basement/foundation walls: 8–10 in (20–25 cm) for residential, thicker for taller. Structural walls must follow the engineer's design.",
  },
  {
    question: "How do I calculate formwork for a wall?",
    answer:
      "Formwork area = 2 × Length × Height per wall for free-standing walls (both faces). For retaining walls formed on one side only, use 1 × Length × Height. Add 10% for offcuts. The calculator reports both options automatically based on your wall type.",
  },
  {
    question: "How tall can I pour a concrete wall at once?",
    answer:
      "Pour concrete walls in lifts of about 4 ft (1.2 m). Taller lifts put too much hydrostatic pressure on formwork and prevent proper consolidation. The calculator tells you how many lifts are needed for your wall height — 8 ft wall = 2 lifts, 14 ft wall = 4 lifts.",
  },
  {
    question: "What concrete mix is used for walls?",
    answer:
      "Structural basement and retaining walls: 1:1.5:3 (M20) minimum, 1:1:2 (M25) for tall retaining walls. Garden and privacy walls: 1:2:3 (M15) is fine. Use a plasticizer for easier placement in narrow forms — never add water above w/c 0.5.",
  },
  {
    question: "How much rebar do I need for a concrete wall?",
    answer:
      "Wall rebar is typically #4 (½ in) or #5 (⅝ in) at 12–18 in on center, both faces, both directions, for structural walls. Retaining walls need more on the earth-facing side. Rebar design is engineering-specific — this calculator does not size rebar, only concrete, cost, and formwork.",
  },
  {
    question: "How many bags of cement per cubic yard of wall concrete?",
    answer:
      "Depends on the mix. For 1:2:3 (M15): ≈ 6.9 bags of 94 lb per cubic yard. For 1:1.5:3 (M20): ≈ 7.6 bags. For 1:1:2 (M25): ≈ 10.4 bags. The calculator shows the exact count based on your mix and wall volume.",
  },
  {
    question: "Do I need to key the next lift into the previous one?",
    answer:
      "Yes. Before placing a new lift, roughen the top of the previous lift, clean it of laitance, and wet it. In tall walls, embed a waterstop if the wall must be waterproof (basement walls, retaining walls against soil). Do not let the previous lift fully harden before keying.",
  },
  {
    question: "How do I waterproof a concrete wall?",
    answer:
      "For basement walls, apply a waterproof membrane on the exterior face, use a waterstop at construction joints, and consider integral waterproofing admixtures. Retaining walls should have a drained gravel backfill and a perforated drain tile at the base. Interior coatings are not a substitute for exterior waterproofing.",
  },
  {
    question: "Can I use this calculator in metric?",
    answer:
      "Yes. Switch to Metric to enter length and height in metres and thickness in centimetres. The calculator reports concrete volume in cubic metres, cement in 50 kg bags, sand and aggregate in m³ and kg, water in litres, and formwork area in m².",
  },
];

// Internal linking — concrete calculators only.
// Concrete Wall Calculator itself is intentionally EXCLUDED.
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
  ["Concrete Driveway Calculator", "/concrete/concrete-driveway-calculator"],
  ["Concrete Patio Calculator", "/concrete/concrete-patio-calculator"],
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
          name: "Concrete wall volume, cost, cement, and formwork estimation",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Concrete Wall Calculator",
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
            name: "Concrete Wall Calculator",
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
  const resolvedFaces: 1 | 2 =
    readParam(params.wt) === "retaining" ? 1 : 2;

  return (
    <ConcreteWallCalculatorClient
      initialWallType={readParam(params.wt)}
      initialLength={readParam(params.l)}
      initialHeight={readParam(params.h)}
      initialThickness={readParam(params.t)}
      initialWallCount={readParam(params.n)}
      initialMixRatio={readParam(params.m)}
      initialWaste={readParam(params.waste)}
      initialUnit={readParam(params.u)}
      initialReadyMixCost={readParam(params.rmCost)}
      initialBagCost={readParam(params.bagCost)}
      visual={<ConcreteWallCalculatorVisual faces={resolvedFaces} />}
    />
  );
}

export default function ConcreteWallCalculatorPage({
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
                Concrete Wall Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Concrete Wall Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate poured concrete, cement bags, material cost, sand,
              aggregate, and formwork for retaining, basement, garden, or
              privacy walls. Tells you how many lifts you need for tall pours
              and recommends thickness based on wall type. (For masonry block
              walls, use a concrete block calculator.)
            </p>
          </header>

          {/* Calculator */}
          <section
            id="calculator"
            aria-label="Concrete wall quantity calculator"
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
              How much concrete do I need for a wall?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply length × height × thickness, all in the same unit. A 20
              ft × 8 ft × 8 in retaining wall needs 20 × 8 × 0.667 = 106.7 ft³ ≈
              3.95 yd³. Add 10% waste → 4.35 yd³. Tall walls should be poured in
              ≈ 4 ft lifts — an 8 ft wall needs 2 lifts, a 14 ft wall needs 4
              lifts.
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
                How to calculate concrete for a wall
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Wall concrete is a vertical pour — thickness becomes the smallest
                dimension and the wall height dominates the volume. Formwork,{" "}
                <Link
                  href="/concrete/concrete-footing-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  strip footings
                </Link>
                , and lift count matter just as much as the concrete itself. (If
                you are grouting hollow CMU cores instead of pouring solid
                forms, use the{" "}
                <Link
                  href="/concrete/concrete-block-fill-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  concrete block fill calculator
                </Link>
                .)
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Basic formula</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Wall volume (ft³) = Length × Height × Thickness (ft)
                  <br />
                  Total volume = Wall volume × Number of identical walls
                  <br />
                  Volume with waste = Total volume × (1 + Waste %)
                  <br />
                  Cubic yards = Volume with waste ÷ 27
                  <br />
                  Formwork area (double‑face) = 2 × Length × Height × Walls
                  <br />
                  Formwork area (single‑face) = 1 × Length × Height × Walls
                  <br />
                  Lifts needed = ⌈ Height ÷ 4 ft ⌉
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                <strong>Thickness conversion:</strong> inches ÷ 12 = feet. 8 in =
                0.667 ft. <strong>Metric:</strong> length × height × thickness in
                metres gives cubic metres directly. Lifts are counted in ≈ 1.2 m
                increments for tall walls.
              </p>
            </section>

            {/* Wall type guide */}
            <section id="wall-types" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Wall type guide — thickness &amp; mix
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Wall type
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Typical thickness
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Recommended mix
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Notes
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="p-3 font-semibold text-slate-800">
                        Garden / boundary wall
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        6 in / 15 cm
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        1 : 2 : 3
                      </td>
                      <td className="p-3 text-slate-700">
                        Low, non‑structural
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-800">
                        Privacy wall
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        6 in / 15 cm
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        1 : 2 : 3
                      </td>
                      <td className="p-3 text-slate-700">
                        Needs rebar &amp; footing
                      </td>
                    </tr>
                    <tr className="bg-amber-50/40">
                      <td className="p-3 font-semibold text-slate-800">
                        Retaining wall (&lt; 4 ft)
                      </td>
                      <td className="p-3 font-mono font-semibold text-slate-800">
                        8 in / 20 cm
                      </td>
                      <td className="p-3 font-mono font-semibold text-slate-800">
                        1 : 1.5 : 3
                      </td>
                      <td className="p-3 font-semibold text-slate-800">
                        Drainage + rebar required
                      </td>
                    </tr>
                    <tr className="bg-amber-50/40">
                      <td className="p-3 font-semibold text-slate-800">
                        Retaining wall (4–6 ft)
                      </td>
                      <td className="p-3 font-mono font-semibold text-slate-800">
                        10–12 in / 25–30 cm
                      </td>
                      <td className="p-3 font-mono font-semibold text-slate-800">
                        1 : 1 : 2
                      </td>
                      <td className="p-3 font-semibold text-slate-800">
                        Engineer design
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-800">
                        Basement / foundation wall
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        8–10 in / 20–25 cm
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        1 : 1.5 : 3
                      </td>
                      <td className="p-3 text-slate-700">
                        Waterproof + waterstop
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-800">
                        Curved / decorative wall
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        6–8 in / 15–20 cm
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        1 : 2 : 3
                      </td>
                      <td className="p-3 text-slate-700">
                        Flexible formwork
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Structural walls must follow the engineer&apos;s specification.
                Local building codes may require greater thickness for retaining
                walls or walls over a set height.
              </p>
            </section>

            {/* Lift pouring */}
            <section id="lift-pouring" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <ShieldCheck
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                Pouring tall walls in lifts
              </h2>
              <p className="leading-7 text-slate-700">
                Walls taller than about 4 ft (1.2 m) must be poured in lifts.
                Each lift is consolidated before the next is placed. Why?
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Formwork pressure</strong> — a single tall pour can blow
                  the forms apart.
                </li>
                <li>
                  <strong>Consolidation</strong> — vibrating a 12 ft lift is
                  impractical; voids form.
                </li>
                <li>
                  <strong>Cold joints</strong> — the surface between lifts must
                  be keyed, but done properly this is intentional and stronger
                  than an untended cold joint.
                </li>
                <li>
                  <strong>Workability</strong> — each lift gets its own placement
                  window.
                </li>
              </ul>
              <p className="mt-3 leading-7 text-slate-700">
                The calculator reports the number of lifts so you can plan
                concrete deliveries and mixing effort across the pour day.
              </p>
            </section>

            {/* Worked example */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: 20 ft × 8 ft retaining wall
              </h2>
              <p className="leading-7 text-slate-700">
                A 20 ft long × 8 ft high × 8 in thick retaining wall, 1:1.5:3
                mix, 10% waste:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 leading-7 text-slate-700">
                <li>
                  Thickness = 8 ÷ 12 = <strong>0.667 ft</strong>
                </li>
                <li>
                  Volume = 20 × 8 × 0.667 = <strong>106.7 ft³</strong>
                </li>
                <li>
                  Cubic yards = 106.7 ÷ 27 = <strong>3.95 yd³</strong>
                </li>
                <li>
                  With 10% waste = <strong>4.35 yd³</strong>
                </li>
                <li>
                  Ready-mix trucks = <strong>1 truck</strong> (part load)
                </li>
                <li>
                  Formwork (single‑face for retaining wall) ={" "}
                  <strong>160 ft²</strong>
                </li>
                <li>
                  Lifts = ⌈8 ÷ 4⌉ = <strong>2 lifts</strong>
                </li>
                <li>
                  Dry volume = 4.35 × 27 × 1.54 = <strong>180.9 ft³</strong>
                </li>
                <li>
                  Cement at 1:1.5:3 = 180.9 × 1 ÷ 5.5 ={" "}
                  <strong>32.9 ft³ ≈ 33 bags</strong> of 94 lb
                </li>
                <li>
                  Sand = 180.9 × 1.5 ÷ 5.5 = <strong>49.3 ft³</strong>
                </li>
                <li>
                  Aggregate = 180.9 × 3 ÷ 5.5 = <strong>98.7 ft³</strong>
                </li>
              </ul>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Illustrative only. Retaining walls must be engineered — the
                structural design (rebar, thickness, footing, drainage) is more
                important than the concrete volume itself. Compare site-mixed
                cement bags in our{" "}
                <Link
                  href="/concrete/cement-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  cement calculator
                </Link>
                , or price ready-mix delivery and labor with the{" "}
                <Link
                  href="/concrete/concrete-cost-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  concrete cost calculator
                </Link>
                .
              </p>
            </section>

            {/* Formwork guidance */}
            <section id="formwork" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Formwork area &amp; considerations
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Double‑face forms</strong> — free‑standing walls
                  (garden, privacy) need forms on both sides: 2 × L × H.
                </li>
                <li>
                  <strong>Single‑face forms</strong> — retaining walls are formed
                  on the exposed face only: 1 × L × H. The soil side is against
                  the excavation.
                </li>
                <li>
                  <strong>Add 10%</strong> for form offcuts, corners, and tie
                  holes.
                </li>
                <li>
                  <strong>Form ties</strong> — every 18–24 in both directions
                  for wall forms; keep them clear of rebar.
                </li>
                <li>
                  <strong>Release agent</strong> — apply to form faces for clean
                  stripping.
                </li>
                <li>
                  <strong>Stripping time</strong> — 24–48 hours for wall forms,
                  longer in cold weather.
                </li>
                <li>
                  <strong>Bracing</strong> — every 4 ft of wall length, plus both
                  ends.
                </li>
                <li>
                  <strong>Waterstop</strong> — required at construction joints in
                  basement and retaining walls.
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
                  Concrete Wall Calculator FAQs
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
                Explore these related tools or browse the{" "}
                <Link
                  href="/concrete"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Concrete Calculators Hub
                </Link>{" "}
                for slabs, footings, columns, materials, reinforcement, and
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
      </div>
    </>
  );
}