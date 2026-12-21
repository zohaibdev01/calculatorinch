// app/concrete/concrete-volume-calculator/page.tsx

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
  Shapes,
} from "lucide-react";

import ConcreteVolumeCalculatorClient from "./concrete-volume-calculator-client";
import { ConcreteVolumeCalculatorVisual } from "./concrete-volume-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/concrete/concrete-volume-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE =
  "Concrete Volume Calculator: Slab, Cylinder & Stairs (yd³, ft³, m³)";
const DESCRIPTION =
  "Free concrete volume calculator for slabs, cylinders, triangles, trapezoids, and stairs. Get exact ft³, yd³, m³, liters, and US gallons instantly.";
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
    question: "How do I calculate concrete volume?",
    answer:
      "Multiply the three dimensions of the pour in consistent units. For a rectangular slab or footing: Length × Width × Thickness. For a cylinder or round column: π × Radius² × Height. For a triangular prism: ½ × Base × Height × Length. Convert cubic feet to cubic yards by dividing by 27.",
  },
  {
    question: "What is the concrete volume formula for a cylinder?",
    answer:
      "Cylinder volume is V = π × r² × h, where r is radius (half the diameter) and h is height. For a 12 in (1 ft) diameter pier that is 8 ft tall, r = 0.5 ft, so V = π × 0.5² × 8 = 6.28 ft³ (0.23 yd³).",
  },
  {
    question: "How do I calculate concrete volume for a slab?",
    answer:
      "Use the rectangular volume formula: Length × Width × Thickness (all in feet), then divide by 27 for cubic yards. For a 10 ft × 10 ft slab at 4 inches (0.333 ft) thick: 10 × 10 × 0.333 = 33.33 ft³ ÷ 27 = 1.23 yd³ (1.36 yd³ with 10% waste).",
  },
  {
    question: "How do I calculate concrete volume for stairs?",
    answer:
      "For solid concrete stairs poured on grade, calculate the triangular wedge beneath the steps plus the rectangular throat/landing if applicable. Using the wedge formula V = ½ × Total Run × Total Rise × Width, a 5-step stair with 10 in treads, 7 in risers, and 4 ft width equals ½ × 4.17 × 2.92 × 4 = 24.3 ft³ (0.90 yd³).",
  },
  {
    question: "How many cubic feet are in a cubic yard of concrete?",
    answer:
      "There are exactly 27 cubic feet (3 ft × 3 ft × 3 ft) in 1 cubic yard. Divide total cubic feet by 27 to get cubic yards, or multiply cubic yards by 27 to get cubic feet.",
  },
  {
    question: "How do I convert cubic feet to cubic meters, liters, and gallons?",
    answer:
      "Multiply cubic feet by 0.0283168 for cubic meters (m³), by 28.3168 for liters (L), and by 7.48052 for US liquid gallons. One cubic yard (27 ft³) equals 0.7646 m³, 764.6 liters, or 202.0 US gallons.",
  },
  {
    question: "What is the volume of an 80 lb or 60 lb bag of concrete?",
    answer:
      "A standard 80 lb bag of pre-mixed concrete yields approximately 0.60 cubic feet (0.0222 yd³), a 60 lb bag yields about 0.45 cubic feet (0.0167 yd³), and a 40 lb bag yields about 0.30 cubic feet (0.0111 yd³).",
  },
  {
    question: "How do I calculate volume for a trapezoidal retaining wall or footing?",
    answer:
      "Use V = ½ × (Top Width + Bottom Width) × Height × Length. For example, a sloped wall 1 ft wide at the top, 2 ft wide at the bottom, 4 ft high, and 10 ft long has V = ½ × (1 + 2) × 4 × 10 = 60 ft³ (2.22 yd³).",
  },
  {
    question: "Should I add waste allowance to concrete volume?",
    answer:
      "Yes. Add 5% to 10% waste for clean formwork on level ground, and 10% to 15% for uneven trenches, irregular subgrade, spillage, or pump-line holdback.",
  },
  {
    question: "Where can I calculate bag counts, mix ratios, or concrete cost?",
    answer:
      "This tool focuses on multi-shape geometry and multi-unit volume (ft³, yd³, m³, L, gal). Use our Concrete Bag Calculator for exact bag counts, Concrete Mix Calculator for cement-sand-gravel ratios, or Concrete Cost Calculator for project budgets.",
  },
];

// Internal linking — concrete calculators only.
// Concrete Volume Calculator itself is intentionally EXCLUDED.
const relatedCalculators = [
  ["Concrete Calculator", "/concrete/concrete-calculator"],
  ["Concrete Bag Calculator", "/concrete/concrete-bag-calculator"],
  ["Concrete Yard Calculator", "/concrete/concrete-yard-calculator"],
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
          name: "Multi-shape concrete volume calculation with multi-unit output",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Concrete Volume Calculator",
        applicationCategory: "UtilitiesApplication",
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
            name: "Concrete Volume Calculator",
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
    <ConcreteVolumeCalculatorClient
      initialShape={readParam(params.shape)}
      initialL={readParam(params.l)}
      initialW={readParam(params.w)}
      initialT={readParam(params.t)}
      initialDia={readParam(params.dia)}
      initialH={readParam(params.h)}
      initialB={readParam(params.b)}
      initialLn={readParam(params.ln)}
      initialTw={readParam(params.tw)}
      initialBw={readParam(params.bw)}
      initialSt={readParam(params.st)}
      initialTd={readParam(params.td)}
      initialRh={readParam(params.rh)}
      initialSw={readParam(params.sw)}
      initialV={readParam(params.v)}
      initialCount={readParam(params.n)}
      initialWaste={readParam(params.waste)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function ConcreteVolumeCalculatorPage({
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
                Concrete Volume Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Concrete Volume Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Select a concrete pour shape — rectangular slab, round cylinder,
              triangular wedge, trapezoidal wall, solid stairs, or direct
              volume — to compute cubic feet, cubic yards, cubic meters, liters,
              and US gallons simultaneously.
            </p>
          </header>

          {/* Calculator */}
          <section
            id="calculator"
            aria-label="Concrete volume calculator"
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
            <ConcreteVolumeCalculatorVisual />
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
              <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-red-700" />
              How is concrete volume calculated?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply the three dimensions of your form in consistent units:
              Rectangular slab = <strong>L × W × T</strong>; Cylinder/column ={" "}
              <strong>π × r² × h</strong>; Triangular prism ={" "}
              <strong>½ × b × h × L</strong>; Trapezoid ={" "}
              <strong>½ × (a + b) × h × L</strong>. Convert cubic feet to cubic
              yards by dividing by <strong>27</strong>, and add{" "}
              <strong>10% waste</strong> before ordering.
            </p>
          </section>

          <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            {/* How to calculate */}
            <section id="how-to-calculate" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Calculator aria-hidden="true" className="h-5 w-5 text-red-700" />
                How to calculate concrete volume by shape
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Every concrete volume estimate starts with the geometry of the
                formwork or excavation, followed by unit conversion and waste
                allowance. If you also need bag counts and mix proportions for a
                standard pour, start with our flagship{" "}
                <Link
                  href="/concrete/concrete-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  concrete calculator
                </Link>
                .
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">
                  Geometric volume formulas
                </p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Rectangular prism (slab/footing): V = Length × Width × Thickness
                  <br />
                  Cylinder (pier/column): V = π × Radius² × Height
                  <br />
                  Triangular prism (ramp/wedge): V = ½ × Base × Height × Length
                  <br />
                  Trapezoidal prism (retaining wall): V = ½ × (Top + Bottom) × Height × Length
                  <br />
                  Solid stairs (wedge): V = ½ × Total Run × Total Rise × Width
                  <br />
                  Total with waste: V_total = V × Quantity × (1 + Waste % ÷ 100)
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                <strong>Consistent units rule:</strong> Always convert inches
                to feet (÷ 12) or centimeters to meters (÷ 100) before
                multiplying dimensions together.
              </p>
            </section>

            {/* Shape reference */}
            <section id="shape-reference" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Shapes aria-hidden="true" className="h-5 w-5 text-red-700" />
                Which concrete pour shape should I choose?
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th className="p-3 font-bold text-slate-800">Shape</th>
                      <th className="p-3 font-bold text-slate-800">Formula</th>
                      <th className="p-3 font-bold text-slate-800">Common uses</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="p-3 font-semibold text-slate-800">Rectangular</td>
                      <td className="p-3 font-mono text-slate-700">L × W × T</td>
                      <td className="p-3 text-slate-700">Slabs, footings, walls, driveways</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-800">Cylinder</td>
                      <td className="p-3 font-mono text-slate-700">π × r² × h</td>
                      <td className="p-3 text-slate-700">Columns, piers, caissons, fence posts</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-800">Triangular prism</td>
                      <td className="p-3 font-mono text-slate-700">½ × b × h × L</td>
                      <td className="p-3 text-slate-700">Gable walls, wedge footings, ramps</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-800">Trapezoidal prism</td>
                      <td className="p-3 font-mono text-slate-700">½ × (a + b) × h × L</td>
                      <td className="p-3 text-slate-700">Retaining walls, sloped footings</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-800">Solid stairs</td>
                      <td className="p-3 font-mono text-slate-700">½ × run × rise × w</td>
                      <td className="p-3 text-slate-700">Exterior staircases, solid steps</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-800">Direct volume</td>
                      <td className="p-3 font-mono text-slate-700">V × count</td>
                      <td className="p-3 text-slate-700">Converting known ft³, yd³, or m³ values</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                For L-shaped or irregular slabs, divide the layout into two or
                more rectangles, compute each volume, and sum the results — or
                switch to our dedicated{" "}
                <Link
                  href="/concrete/concrete-slab-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  concrete slab calculator
                </Link>{" "}
                for flatwork with bag and mix estimates.
              </p>
            </section>

            {/* Unit conversions */}
            <section id="unit-conversions" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Concrete volume unit conversions
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th className="p-3 font-bold text-slate-800">From</th>
                      <th className="p-3 font-bold text-slate-800">To ft³</th>
                      <th className="p-3 font-bold text-slate-800">To yd³</th>
                      <th className="p-3 font-bold text-slate-800">To m³</th>
                      <th className="p-3 font-bold text-slate-800">To liters</th>
                      <th className="p-3 font-bold text-slate-800">To US gal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="p-3 font-semibold text-slate-800">1 ft³</td>
                      <td className="p-3 font-mono text-slate-700">1</td>
                      <td className="p-3 font-mono text-slate-700">0.03704</td>
                      <td className="p-3 font-mono text-slate-700">0.02832</td>
                      <td className="p-3 font-mono text-slate-700">28.32</td>
                      <td className="p-3 font-mono text-slate-700">7.481</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-800">1 yd³</td>
                      <td className="p-3 font-mono text-slate-700">27</td>
                      <td className="p-3 font-mono text-slate-700">1</td>
                      <td className="p-3 font-mono text-slate-700">0.76455</td>
                      <td className="p-3 font-mono text-slate-700">764.6</td>
                      <td className="p-3 font-mono text-slate-700">202.0</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-800">1 m³</td>
                      <td className="p-3 font-mono text-slate-700">35.315</td>
                      <td className="p-3 font-mono text-slate-700">1.3080</td>
                      <td className="p-3 font-mono text-slate-700">1</td>
                      <td className="p-3 font-mono text-slate-700">1000</td>
                      <td className="p-3 font-mono text-slate-700">264.2</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-800">1 liter</td>
                      <td className="p-3 font-mono text-slate-700">0.03531</td>
                      <td className="p-3 font-mono text-slate-700">0.00131</td>
                      <td className="p-3 font-mono text-slate-700">0.001</td>
                      <td className="p-3 font-mono text-slate-700">1</td>
                      <td className="p-3 font-mono text-slate-700">0.2642</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Gallons shown are US liquid gallons (1 ft³ = 7.48052 gal). For
                UK imperial gallons, divide liters by 4.546. When ordering
                ready-mix trucks in cubic yards, our{" "}
                <Link
                  href="/concrete/concrete-yard-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  concrete yard calculator
                </Link>{" "}
                rounds your volume to quarter-yard increments, and our{" "}
                <Link
                  href="/concrete/concrete-cost-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  concrete cost calculator
                </Link>{" "}
                turns total volume into a ready-mix vs. bagged budget.
              </p>
            </section>

            {/* Worked example */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: 12 in × 8 ft round concrete pier
              </h2>
              <p className="leading-7 text-slate-700">
                A 12 in diameter cylindrical pier, 8 ft tall, with a 10% waste
                allowance:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 leading-7 text-slate-700">
                <li>
                  Radius = 12 in ÷ 2 = 6 in = <strong>0.5 ft</strong>
                </li>
                <li>
                  Net volume = π × 0.5² × 8 = <strong>6.28 ft³</strong>
                </li>
                <li>
                  With 10% waste = 6.28 × 1.10 = <strong>6.91 ft³</strong>
                </li>
                <li>
                  Cubic yards = 6.91 ÷ 27 = <strong>0.26 yd³</strong>
                </li>
                <li>
                  Cubic meters = 6.91 × 0.02832 = <strong>0.20 m³</strong>
                </li>
                <li>
                  Liters = 0.1957 × 1,000 = <strong>195.7 L</strong>
                </li>
                <li>
                  US gallons = 6.91 × 7.4805 = <strong>51.7 gal</strong>
                </li>
              </ul>
            </section>

            {/* Tips */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Tips for accurate concrete volume estimates
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Keep units consistent:</strong> Convert inches to
                  feet or centimeters to meters before multiplying.
                </li>
                <li>
                  <strong>Account for uneven excavations:</strong> Earth-formed
                  footings and trenches often require 10–15% extra concrete due
                  to over-digging.
                </li>
                <li>
                  <strong>Split complex layouts:</strong> Break L-shaped slabs
                  or stepped footings into basic rectangles and add the volumes.
                </li>
                <li>
                  <strong>Round up ready-mix orders:</strong> Suppliers typically
                  deliver in quarter-yard or half-cubic-meter increments—running
                  short mid-pour causes cold joints.
                </li>
              </ul>
            </section>

            {/* FAQ — ALL OPEN FOR AEO / GEO */}
            <section id="faq" className="mb-10 scroll-mt-6">
              <div className="mb-4 flex items-center gap-2">
                <HelpCircle aria-hidden="true" className="h-5 w-5 text-red-700" />
                <h2 className="text-xl font-bold text-slate-950">
                  Concrete Volume Calculator FAQs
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
                <BookOpen aria-hidden="true" className="h-5 w-5 text-red-700" />
                Related Concrete Calculators
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Explore these related tools for materials, bags, ordering,
                reinforcement, and project costs, or browse{" "}
                <Link
                  href="/concrete"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                >
                  more concrete calculators
                </Link>{" "}
                in our concrete hub.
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