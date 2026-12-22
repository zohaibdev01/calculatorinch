// app/paint/paint-coverage-calculator/page.tsx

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

import PaintCoverageCalculatorClient from "./paint-coverage-calculator-client";
import { PaintCoverageCalculatorVisual } from "./paint-coverage-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/paint/paint-coverage-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE =
  "Paint Coverage Calculator: Sq Ft per Gallon, Quart, Pint & Liter";
const DESCRIPTION =
  "Free paint coverage calculator: find how many gallons, quarts, or liters you need for any area—or see how many sq ft 1 pint, 1 quart, 1 gallon, 5L, 18L, or 5 gallons cover.";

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
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
};

const faqs = [
  {
    question: "How many square feet does a gallon of paint cover?",
    answer:
      "A gallon of interior latex paint typically covers 350–400 square feet per coat on a smooth, primed surface. Premium paints can reach 400 sq ft/gal. Textured, porous, or unpainted surfaces reduce coverage to 200–300 sq ft/gal. Always check the product label for the manufacturer's stated rate.",
  },
  {
    question: "How do I calculate paint coverage?",
    answer:
      "Divide the total paint area (surface area × number of coats) by the paint's coverage rate. For example, covering 1,000 sq ft with 2 coats at 350 sq ft/gal requires 5.71 gallons — round up to 6 gallons. Or in reverse, if you have 2 gallons at 350 sq ft/gal, you can cover 700 sq ft with 1 coat, or 350 sq ft with 2 coats.",
  },
  {
    question: "How much area does a quart or pint of paint cover?",
    answer:
      "A quart of paint (0.25 gallon or 32 fl oz) covers about 87.5 to 100 square feet per coat on smooth, primed drywall—or roughly 44 to 50 sq ft for two coats. A pint of paint (16 fl oz) covers half as much: about 44 to 50 sq ft for 1 coat, or 22 to 25 sq ft for 2 coats.",
  },
  {
    question: "How much area does 1 liter, 5 liters, or 18 liters of paint cover?",
    answer:
      "At the standard rate of 8.6 sq m/L (350 sq ft/gal), 1 liter of paint covers ~8.6 sq m (~92 sq ft) for 1 coat, a 5-liter can covers ~43 sq m (~463 sq ft) for 1 coat, and an 18-liter bucket covers ~155 sq m (~1,665 sq ft) for 1 coat (or ~77 sq m / ~832 sq ft for 2 coats).",
  },
  {
    question:
      "How many oz of paint per square inch or square foot do you need?",
    answer:
      "At a standard rate of 350 sq ft per gallon (128 fl oz), you need about 0.37 fl oz of paint per square foot—which equals roughly 0.0025 fl oz per square inch (1 fl oz covers about 2.73 sq ft or 394 sq in per coat). For small crafts or touch-ups, multiply your area in sq ft by 0.37 to get fluid ounces.",
  },
  {
    question: "How much area does a 5-gallon bucket cover?",
    answer:
      "A 5-gallon bucket covers about 1,750 sq ft per coat at 350 sq ft/gal (or 2,000 sq ft at 400 sq ft/gal). For two coats, that's about 875–1,000 sq ft. Large buckets are economical for whole-house or exterior projects where you use a lot of the same color.",
  },
  {
    question: "Does 1 gallon of paint cover 400 square feet?",
    answer:
      "Often yes, but it depends on the paint and surface. Premium interior latex can cover 400 sq ft/gal on smooth, primed drywall. Flat paints tend to cover slightly better than gloss. Rough, textured, or unpainted surfaces cut coverage significantly — sometimes by half.",
  },
  {
    question: "How many coats does one gallon of paint give?",
    answer:
      "One gallon paints about 350 sq ft with one coat. For two coats on the same surface, that same gallon covers about 175 sq ft. Two coats is standard for most interior painting, so plan to buy roughly twice the one-coat volume.",
  },
  {
    question: "Does paint color affect coverage?",
    answer:
      "Yes. Darker colors typically require more coats to achieve full coverage, especially when painted over lighter colors. Reds, yellows, and deep blues often need 3 coats over a light base. If you're making a dramatic color change, buy 30–50% more paint than the standard estimate.",
  },
  {
    question: "Does paint sheen affect coverage?",
    answer:
      "Mildly yes. Flat and matte paints reflect less light and hide surface imperfections, which can make them look like they cover better. Glossy paints show imperfections more clearly. Coverage is usually similar across sheens — the label rate is the reliable number to use.",
  },
  {
    question: "How is this different from the Paint Calculator?",
    answer:
      "The Paint Calculator estimates paint for a room — you enter room dimensions and it calculates the paint you need. This Paint Coverage Calculator works from either direction: it converts area to paint, or paint to area. It's useful when you already know your paint area, or when you have leftover paint and want to know how much wall it will cover.",
  },
  {
    question: "Can I use metric measurements?",
    answer:
      "Yes. Select Metric to enter area in square meters and paint volume in liters. Default coverage rate becomes 8.6 sq m/L, equivalent to the standard 350 sq ft/gallon. The result reports area covered in sq m per liter for various coat counts.",
  },
];

// Internal linking — paint calculators only (excluding Paint Coverage Calculator itself)
const relatedCalculators = [
  ["Paint Calculator", "/paint/paint-calculator"],
  ["Wall Paint Calculator", "/paint/wall-paint-calculator"],
  ["Room Paint Calculator", "/paint/room-paint-calculator"],
  ["Ceiling Paint Calculator", "/paint/ceiling-paint-calculator"],
  ["Exterior Paint Calculator", "/paint/exterior-paint-calculator"],
  ["Primer Calculator", "/paint/primer-calculator"],
  ["House Painting Cost Calculator", "/paint/house-painting-cost-calculator"],
  ["Paint Cost Calculator", "/paint/paint-cost-calculator"],
];

function jsonLd() {
  const websiteId = `${SITE_URL}/#website`;
  const pageId = `${PAGE_URL}#webpage`;
  const breadcrumbId = `${PAGE_URL}#breadcrumb`;
  const appId = `${PAGE_URL}#software`;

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
          name: "Paint coverage conversions between square footage and gallons, quarts, pints, or liters",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Paint Coverage Calculator",
        applicationCategory: "UtilityApplication",
        applicationSubCategory: "Construction Calculator",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript",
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
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Paint",
            item: `${SITE_URL}/paint`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Paint Coverage Calculator",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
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
    <PaintCoverageCalculatorClient
      initialMode={readParam(params.mode)}
      initialArea={readParam(params.a)}
      initialCoats={readParam(params.coats)}
      initialPaintVolume={readParam(params.v)}
      initialCoverage={readParam(params.cov)}
      initialWaste={readParam(params.waste)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function PaintCoverageCalculatorPage({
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
                <Link href="/paint" className="hover:text-red-700">
                  Paint
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="font-semibold text-slate-700">
                Paint Coverage Calculator
              </li>
            </ol>
          </nav>

          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free paint square footage &amp; coverage calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Paint Coverage Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Convert between paint square footage and paint volume in either
              direction. Find how many gallons, quarts, or liters you need for
              any area, or how far 1 pint, 1 quart, 1 gallon, 5 liters, or 5
              gallons of paint will cover.
            </p>
          </header>

          <section
            id="calculator"
            aria-label="Paint coverage calculator"
            className="mb-10 scroll-mt-6"
          >
            <Suspense
              fallback={
                <div
                  className="grid gap-5 lg:grid-cols-12"
                  aria-label="Loading calculator"
                >
                  <div className="h-[580px] animate-pulse rounded-2xl bg-white lg:col-span-5" />
                  <div className="h-[580px] animate-pulse rounded-2xl bg-slate-100 lg:col-span-7" />
                </div>
              }
            >
              <CalculatorSection searchParams={searchParams} />
            </Suspense>
          </section>

          <div className="mb-8">
            <PaintCoverageCalculatorVisual />
          </div>

          <section
            aria-labelledby="quick-answer-heading"
            className="mb-8 rounded-xl border border-red-200 bg-red-50/70 p-4 sm:p-5"
          >
            <h2
              id="quick-answer-heading"
              className="mb-2 flex items-center gap-2 font-bold text-slate-950"
            >
              <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-red-700" />
              How far does a gallon, quart, or liter of paint go?
            </h2>
            <p className="leading-7 text-slate-800">
              At 350 sq ft/gal (8.6 sq m/L), <strong>1 gallon</strong> covers
              ~350 sq ft for 1 coat (~175 sq ft for 2 coats),{" "}
              <strong>1 quart</strong> covers ~88 sq ft,{" "}
              <strong>1 pint</strong> covers ~44 sq ft, and{" "}
              <strong>1 liter</strong> covers ~8.6 sq m (~92 sq ft). Textured or
              porous surfaces reduce coverage to 200–250 sq ft/gal.
            </p>
          </section>

          <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <section id="how-to-calculate" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Calculator aria-hidden="true" className="h-5 w-5 text-red-700" />
                How paint coverage works
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Coverage is the bridge between area and volume. Depending on
                what you already know, you divide or multiply by the same rate.
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">
                  Two-direction formula
                </p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Area → Paint: Paint = (Area × Coats) ÷ Coverage
                  <br />
                  Paint → Area: Area = Paint × Coverage ÷ Coats
                  <br />
                  Coverage rate is the same number in both formulas.
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                Use Area → Paint when you know what you&apos;re painting, or
                measure full room dimensions with our{" "}
                <Link
                  href="/paint/paint-calculator"
                  className="font-semibold text-red-700 underline underline-offset-2 hover:text-red-800"
                >
                  paint calculator
                </Link>{" "}
                and{" "}
                <Link
                  href="/paint/wall-paint-calculator"
                  className="font-semibold text-red-700 underline underline-offset-2 hover:text-red-800"
                >
                  wall paint calculator
                </Link>
                . Use Paint → Area when you have paint on hand and want to know
                how far it will go — useful for leftover paint, extra gallons
                from a previous job, or matching a specific quantity you already
                own. If you are painting bare drywall or wood, check our{" "}
                <Link
                  href="/paint/primer-calculator"
                  className="font-semibold text-red-700 underline underline-offset-2 hover:text-red-800"
                >
                  primer calculator
                </Link>{" "}
                first, then price your gallon totals with the{" "}
                <Link
                  href="/paint/paint-cost-calculator"
                  className="font-semibold text-red-700 underline underline-offset-2 hover:text-red-800"
                >
                  paint cost calculator
                </Link>
                .
              </p>
            </section>

            <section id="container-coverage-chart" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Quick coverage chart by container size (350 sq ft/gal · 8.6 sq
                m/L)
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Container Size
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        1 Coat Coverage
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        2 Coats Coverage
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Typical Use
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        1 Pint (16 fl oz / 0.125 gal)
                      </th>
                      <td className="p-3 font-mono text-slate-700">~44 sq ft</td>
                      <td className="p-3 font-mono text-slate-700">~22 sq ft</td>
                      <td className="p-3 text-slate-600">
                        Touch-ups, furniture, small trim
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        1 Quart (32 fl oz / 0.25 gal)
                      </th>
                      <td className="p-3 font-mono text-slate-700">~88 sq ft</td>
                      <td className="p-3 font-mono text-slate-700">~44 sq ft</td>
                      <td className="p-3 text-slate-600">
                        Doors, trim, half bath accent wall
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        1 Liter (1,000 mL)
                      </th>
                      <td className="p-3 font-mono text-slate-700">
                        ~8.6 sq m (~92 sq ft)
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        ~4.3 sq m (~46 sq ft)
                      </td>
                      <td className="p-3 text-slate-600">
                        Small feature wall or trim
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        1 Gallon (3.785 L / 128 fl oz)
                      </th>
                      <td className="p-3 font-mono text-slate-700">
                        ~350 sq ft
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        ~175 sq ft
                      </td>
                      <td className="p-3 text-slate-600">
                        Accent wall or small bathroom
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        5 Liters (1.32 gal)
                      </th>
                      <td className="p-3 font-mono text-slate-700">
                        ~43 sq m (~463 sq ft)
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        ~21.5 sq m (~231 sq ft)
                      </td>
                      <td className="p-3 text-slate-600">
                        Standard bedroom walls
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        5-Gallon Bucket (18.9 L)
                      </th>
                      <td className="p-3 font-mono text-slate-700">
                        ~1,750 sq ft
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        ~875 sq ft
                      </td>
                      <td className="p-3 text-slate-600">
                        Multi-room interior or exterior siding
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        18-Liter Pail (4.76 gal)
                      </th>
                      <td className="p-3 font-mono text-slate-700">
                        ~155 sq m (~1,665 sq ft)
                      </td>
                      <td className="p-3 font-mono text-slate-700">
                        ~77 sq m (~832 sq ft)
                      </td>
                      <td className="p-3 text-slate-600">
                        Whole-house &amp; commercial repaints
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section id="coverage-rates" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Typical coverage rates by paint type
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Paint type
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Coverage (sq ft/gal)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Coverage (sq m/L)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Interior latex — flat / matte
                      </th>
                      <td className="p-3 font-mono text-slate-700">350–400</td>
                      <td className="p-3 font-mono text-slate-700">8.6–9.8</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Interior latex — eggshell / satin
                      </th>
                      <td className="p-3 font-mono text-slate-700">350–375</td>
                      <td className="p-3 font-mono text-slate-700">8.6–9.2</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Semi-gloss (trim &amp; doors)
                      </th>
                      <td className="p-3 font-mono text-slate-700">300–350</td>
                      <td className="p-3 font-mono text-slate-700">7.4–8.6</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Exterior acrylic — smooth siding
                      </th>
                      <td className="p-3 font-mono text-slate-700">300–350</td>
                      <td className="p-3 font-mono text-slate-700">7.4–8.6</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Exterior — stucco / masonry
                      </th>
                      <td className="p-3 font-mono text-slate-700">200–250</td>
                      <td className="p-3 font-mono text-slate-700">4.9–6.1</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Primer — sealed drywall
                      </th>
                      <td className="p-3 font-mono text-slate-700">400</td>
                      <td className="p-3 font-mono text-slate-700">9.8</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Manufacturers base their rates on smooth, primed surfaces.
                Rough or porous surfaces reduce coverage by 20–50%.
              </p>
            </section>

            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Two worked examples
              </h2>
              <div className="space-y-4">
                <div className="rounded-lg border border-red-200 bg-red-50/40 p-4">
                  <p className="text-xs font-bold uppercase text-red-800">
                    Area → Paint
                  </p>
                  <p className="mt-2 text-sm leading-7 text-slate-700">
                    You have 1,200 sq ft of wall to paint with 2 coats at 350
                    sq ft/gal. Total paint area = 2,400 sq ft. Paint volume =
                    2,400 ÷ 350 = 6.86 gallons. With 10% waste, 7.5 gallons —
                    order 8 gallons.
                  </p>
                </div>
                <div className="rounded-lg border border-sky-200 bg-sky-50/40 p-4">
                  <p className="text-xs font-bold uppercase text-sky-800">
                    Paint → Area
                  </p>
                  <p className="mt-2 text-sm leading-7 text-slate-700">
                    You have 2 gallons of leftover paint at 350 sq ft/gal. With
                    1 coat you can cover 700 sq ft. With 2 coats, 350 sq ft.
                    That&apos;s enough for a small bathroom or accent wall in a
                    larger room.
                  </p>
                </div>
              </div>
            </section>

            <section id="methodology" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Assumptions &amp; unit conversions
              </h2>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-700">
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>
                    <strong>Baseline rate:</strong> 350 sq ft/gallon (8.6 sq
                    m/L) on smooth, primed drywall.
                  </li>
                  <li>
                    <strong>Gallon, quart, pint &amp; liter math:</strong> 1 US
                    gallon = 4 quarts = 8 pints = 128 fl oz = 3.785 liters (~0.37
                    fl oz per sq ft, or ~0.0025 fl oz per sq in at 350 sq
                    ft/gal).
                  </li>
                  <li>
                    <strong>Waste allowance:</strong> Default 10% accounts for
                    roller/brush absorption and cut-in loss.
                  </li>
                </ul>
              </div>
            </section>

                        <section
              id="five-gallon-bucket-coverage"
              data-seo-upgrade-batch3="paint-coverage"
              className="mb-10 scroll-mt-6"
            >
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                How Much Does a 5-Gallon Bucket of Paint Cover?
              </h2>
              <p className="mb-4 text-sm leading-7 text-slate-700">
                On smooth, previously primed drywall, standard interior latex paint covers roughly <strong>350â€“400 sq ft per gallon</strong>. That means one <strong>5-gallon bucket covers 1,750â€“2,000 sq ft with 1 coat</strong>, or about <strong>875â€“1,000 sq ft with 2 full coats</strong>. Heavy textures, fresh drywall, and exterior stucco absorb noticeably more paint.
              </p>

              <div className="mb-5 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Surface Type</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Per Gallon (1 Coat)</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">5-Gallon Bucket (1 Coat)</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">5-Gallon Bucket (2 Coats)</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700">
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">Smooth Painted Drywall</th>
                      <td className="border-b p-3 font-mono">350 â€“ 400 sq ft</td>
                      <td className="border-b p-3 font-mono">1,750 â€“ 2,000 sq ft</td>
                      <td className="border-b p-3 font-mono">875 â€“ 1,000 sq ft</td>
                    </tr>
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">Orange Peel / Light Texture</th>
                      <td className="border-b p-3 font-mono">300 â€“ 350 sq ft</td>
                      <td className="border-b p-3 font-mono">1,500 â€“ 1,750 sq ft</td>
                      <td className="border-b p-3 font-mono">750 â€“ 875 sq ft</td>
                    </tr>
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">Exterior Wood / Fiber Cement</th>
                      <td className="border-b p-3 font-mono">275 â€“ 325 sq ft</td>
                      <td className="border-b p-3 font-mono">1,375 â€“ 1,625 sq ft</td>
                      <td className="border-b p-3 font-mono">685 â€“ 810 sq ft</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 font-semibold">Raw Stucco / Rough Brick / CMU</th>
                      <td className="p-3 font-mono">150 â€“ 250 sq ft</td>
                      <td className="p-3 font-mono">750 â€“ 1,250 sq ft</td>
                      <td className="p-3 font-mono">375 â€“ 625 sq ft</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                <p>
                  Buying for a full project? See our worked{" "}
                  <Link
                    href="/guides/how-many-gallons-of-paint-for-a-house"
                    className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                  >
                    whole-house paint gallon guide
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/guides/cost-to-paint-a-12x12-room"
                    className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                  >
                    12Ã—12 room painting cost breakdown
                  </Link>
                  .
                </p>
              </div>
            </section>

<section id="faq" className="mb-10 scroll-mt-6">
              <div className="mb-4 flex items-center gap-2">
                <HelpCircle aria-hidden="true" className="h-5 w-5 text-red-700" />
                <h2 className="text-xl font-bold text-slate-950">
                  Paint Coverage Calculator FAQs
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
                <BookOpen aria-hidden="true" className="h-5 w-5 text-red-700" />
                Related Paint Calculators
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Explore these related tools or browse{" "}
                <Link
                  href="/paint"
                  className="font-semibold text-red-700 underline underline-offset-2 hover:text-red-800"
                >
                  our paint calculators
                </Link>{" "}
                for other painting estimates.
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