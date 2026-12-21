// app/tile/tile-adhesive-calculator/page.tsx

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
  Layers,
  Ruler,
} from "lucide-react";

import TileAdhesiveCalculatorClient from "./tile-adhesive-calculator-client";
import { TileAdhesiveCalculatorVisual } from "./tile-adhesive-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/tile/tile-adhesive-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE =
  "Tile Adhesive & Thinset Calculator: 50 lb & 20 kg Bag Coverage";
const DESCRIPTION =
  "Free tile adhesive, thinset, and tile glue calculator. Estimate 50 lb or 20 kg bags needed by room area, trowel notch size, and waste allowance.";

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
    question: "How do I calculate how much tile adhesive (thinset) I need?",
    answer:
      "Multiply area length by width to get total area, multiply by (1 + waste % ÷ 100), divide by the coverage rate of your trowel notch size, and round up to whole bags.",
  },
  {
    question: "How much tile adhesive do I need per square foot or square metre?",
    answer:
      "Coverage depends on trowel notch size, substrate flatness, and mortar type. Typical 50 lb (22.7 kg) thinset bags cover roughly 95 sq ft (~8.8 sq m) with a 1/4\" × 1/4\" notch, ~65 sq ft (~6.0 sq m) with a 1/4\" × 3/8\" notch, ~45 sq ft (~4.2 sq m) with a 1/2\" × 1/2\" notch, and ~30 sq ft (~2.8 sq m) with a 3/4\" × 9/16\" U-notch.",
  },
  {
    question: "How much area does a 20 kg bag of tile adhesive cover?",
    answer:
      "A 20 kg (44 lb) bag of tile adhesive typically covers ~7.8 sq m (84 sq ft) with a 6 mm (1/4\") notch, ~5.3 sq m (57 sq ft) with a 10 mm (3/8\") notch, and ~3.7 sq m (40 sq ft) with a 12 mm (1/2\") notch, assuming a flat substrate and single-side troweling.",
  },
  {
    question: "How many bags of thinset do I need for 100 sq ft?",
    answer:
      "For 100 sq ft with 10% waste (110 sq ft total), you need 2 bags of 50 lb thinset using a 1/4\" × 1/4\" or 1/4\" × 3/8\" trowel, or 3 bags if using a 1/2\" × 1/2\" trowel for large-format tiles.",
  },
  {
    question: "What size trowel should I use for my tile?",
    answer:
      "Smaller tiles (such as mosaics or up to 6×6 inches) commonly use a 1/4\" × 1/4\" square notch, medium tiles (such as 8×8 to 12×12 inches) often use a 1/4\" × 3/8\" square notch, and larger or heavy tiles (16×16 inches and up) or uneven substrates typically need a 1/2\" × 1/2\" or larger notch.",
  },
  {
    question: "Can I use this as a tile glue or mastic calculator?",
    answer:
      "Yes. Multiply your wall or backsplash area by (1 + waste %) and divide by the coverage printed on your tile glue or mastic bucket (typically 40–60 sq ft per gallon with a 3/16\" V-notch or 1/4\" square notch).",
  },
  {
    question: "Should I back-butter large tiles?",
    answer:
      "Yes. Back-buttering (applying a flat skim coat of mortar to the back of large tiles) helps achieve full mortar contact and reduce voids, especially on large-format tiles or uneven surfaces. Because back-buttering uses extra mortar, plan on slightly more adhesive than a single-side trowel estimate.",
  },
  {
    question: "How much waste allowance should I add for tile adhesive?",
    answer:
      "A 10% waste allowance is common for mixing loss, bucket residue, and spillage, while 15% or more is safer on uneven floors, large-format tiles, or complex layouts.",
  },
  {
    question: "Is tile adhesive the same as mortar, and what is the difference between thinset and mastic?",
    answer:
      "Thinset is a cement-based mortar that cures hard and is suitable for floors, walls, and wet areas like showers. Organic mastic stays slightly flexible and is generally limited to dry interior walls and backsplashes rather than floors or wet zones.",
  },
  {
    question: "How long does mixed tile adhesive last?",
    answer:
      "Pot life varies by formulation and ambient temperature, often around 2 to 4 hours after mixing. Discard mortar that begins stiffening rather than re-tempering with extra water.",
  },
  {
    question: "Can I use this tile adhesive calculator in metric units?",
    answer:
      "Yes. Switch to Metric (m) to enter room or wall dimensions in metres, bag size in kilograms (such as 20 kg or 22.7 kg), and view coverage and bag totals in metric units.",
  },
];

const relatedCalculators = [
  { name: "Tile Calculator", href: "/tile/tile-calculator" },
  { name: "Floor Tile Calculator", href: "/tile/floor-tile-calculator" },
  { name: "Wall Tile Calculator", href: "/tile/wall-tile-calculator" },
  { name: "Bathroom Tile Calculator", href: "/tile/bathroom-tile-calculator" },
  { name: "Shower Tile Calculator", href: "/tile/shower-tile-calculator" },
  { name: "Backsplash Tile Calculator", href: "/tile/backsplash-tile-calculator" },
  { name: "Tile Grout Calculator", href: "/tile/tile-grout-calculator" },
  { name: "Tile Spacing Calculator", href: "/tile/tile-spacing-calculator" },
  { name: "Tile Cost Calculator", href: "/tile/tile-cost-calculator" },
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
          name: "Tile adhesive, thinset mortar, and tile glue quantity and bag estimation",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Tile Adhesive & Thinset Calculator",
        applicationCategory: "UtilityApplication",
        applicationSubCategory: "Construction Calculator",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        browserRequirements: "Requires JavaScript",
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
            name: "Tile",
            item: `${SITE_URL}/tile`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Tile Adhesive Calculator",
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
    <TileAdhesiveCalculatorClient
      initialRoomLength={readParam(params.rl)}
      initialRoomWidth={readParam(params.rw)}
      initialTrowel={readParam(params.trowel)}
      initialWaste={readParam(params.waste)}
      initialBagSize={readParam(params.bag)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function TileAdhesiveCalculatorPage({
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
                <Link href="/tile" className="hover:text-red-700">
                  Tile
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li
                aria-current="page"
                className="font-semibold text-slate-700"
              >
                Tile Adhesive Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free thinset &amp; tile glue calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Tile Adhesive &amp; Thinset Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate how many 50 lb or 20 kg bags of tile adhesive, thinset
              mortar, or tile glue you need for your floor or wall project by
              trowel notch size and waste allowance.
            </p>
          </header>

          {/* 1. CALCULATOR */}
          <section
            id="calculator"
            aria-label="Tile adhesive quantity calculator"
            className="mb-10 scroll-mt-6"
          >
            <Suspense
              fallback={
                <div
                  className="grid gap-5 lg:grid-cols-12"
                  aria-label="Loading calculator"
                >
                  <div className="h-[540px] animate-pulse rounded-2xl bg-white lg:col-span-5" />
                  <div className="h-[540px] animate-pulse rounded-2xl bg-slate-100 lg:col-span-7" />
                </div>
              }
            >
              <CalculatorSection searchParams={searchParams} />
            </Suspense>
          </section>

          <div className="mb-8">
            <TileAdhesiveCalculatorVisual />
          </div>

          {/* 2. QUICK ANSWER */}
          <section
            aria-labelledby="quick-answer-heading"
            className="mb-8 rounded-xl border border-red-200 bg-red-50/70 p-4 shadow-sm sm:p-5"
          >
            <h2
              id="quick-answer-heading"
              className="mb-2 flex items-center gap-2 font-bold text-slate-950"
            >
              <CheckCircle2
                aria-hidden="true"
                className="h-5 w-5 text-red-700"
              />
              How much tile adhesive do I need?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply room or wall length by width, add{" "}
              <strong>10% waste</strong> (15% for uneven floors or large tiles),
              and divide by your trowel coverage rate: a standard{" "}
              <strong>50 lb (22.7 kg) bag</strong> covers ~95 sq ft (1/4&quot;
              notch), ~65 sq ft (3/8&quot; notch), or ~45 sq ft (1/2&quot;
              notch). A <strong>20 kg bag</strong> covers roughly 88% of those
              figures (~3.7–7.8 sq m).
            </p>
          </section>

          {/* 3. ARTICLE START */}
          <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <section id="how-to-calculate" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Calculator
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                How to calculate tile adhesive coverage
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Tile adhesive consumption depends primarily on total area, trowel
                notch geometry, substrate flatness, and waste allowance. Larger
                notches deposit deeper mortar ridges, reducing coverage per bag.
                If you still need to count tiles first, start with our{" "}
                <Link
                  href="/tile/tile-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  tile calculator
                </Link>{" "}
                or{" "}
                <Link
                  href="/tile/floor-tile-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  floor tile calculator
                </Link>
                .
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Basic formulas</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Total Area = Room Length × Room Width
                  <br />
                  Area with Waste = Total Area × (1 + Waste % ÷ 100)
                  <br />
                  Bags Needed = ceil(Area with Waste ÷ Trowel Coverage Rate)
                  <br />
                  Total Weight = Bags Needed × Bag Size
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                For example, a 10 ft × 12 ft room equals 120 sq ft. With a
                1/4&quot; × 3/8&quot; square-notch trowel covering roughly 65 sq
                ft per 50 lb bag, base usage is 120 ÷ 65 ≈ 1.85 bags. Adding 10%
                waste brings it to ~2.03 bags, which rounds up to 3 bags.
              </p>
            </section>

            {/* Trowel size table */}
            <section id="coverage" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Layers aria-hidden="true" className="h-5 w-5 text-red-700" />
                Trowel sizes and coverage rates (50 lb &amp; 20 kg bags)
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Trowel Size
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        50 lb (22.7 kg) Bag
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        20 kg (44 lb) Bag
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Typical Tile Size
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        1/4&quot; × 1/4&quot; Square (6 mm)
                      </th>
                      <td className="p-3 text-slate-600">
                        ~95 sq ft (~8.8 sq m)
                      </td>
                      <td className="p-3 text-slate-600">
                        ~84 sq ft (~7.8 sq m)
                      </td>
                      <td className="p-3 text-slate-600">
                        Mosaic to 6&quot; × 6&quot;
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        1/4&quot; × 3/8&quot; Square (10 mm)
                      </th>
                      <td className="p-3 text-slate-600">
                        ~65 sq ft (~6.0 sq m)
                      </td>
                      <td className="p-3 text-slate-600">
                        ~57 sq ft (~5.3 sq m)
                      </td>
                      <td className="p-3 text-slate-600">
                        8&quot; × 8&quot; to 12&quot; × 12&quot;
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        1/2&quot; × 1/2&quot; Square (12 mm)
                      </th>
                      <td className="p-3 text-slate-600">
                        ~45 sq ft (~4.2 sq m)
                      </td>
                      <td className="p-3 text-slate-600">
                        ~40 sq ft (~3.7 sq m)
                      </td>
                      <td className="p-3 text-slate-600">
                        16&quot; × 16&quot; and larger
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        3/4&quot; × 9/16&quot; U-Notch
                      </th>
                      <td className="p-3 text-slate-600">
                        ~30 sq ft (~2.8 sq m)
                      </td>
                      <td className="p-3 text-slate-600">
                        ~26 sq ft (~2.5 sq m)
                      </td>
                      <td className="p-3 text-slate-600">
                        Extra large format &amp; uneven floors
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Coverage rates vary by product formula, trowel angle, back-buttering,
                and substrate flatness. Always check the bag label for exact
                yield.
              </p>
            </section>

            {/* Worked example */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: 120 sq ft floor
              </h2>
              <p className="leading-7 text-slate-700">
                Suppose you are tiling a 10 ft × 12 ft floor with 12&quot; ×
                12&quot; tiles using a 1/4&quot; × 3/8&quot; trowel, 10% waste
                allowance, and 50 lb bags:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Total Area:</strong> 10 ft × 12 ft = 120 sq ft.
                </li>
                <li>
                  <strong>Trowel Coverage:</strong> ~65 sq ft per 50 lb bag.
                </li>
                <li>
                  <strong>Base Bags:</strong> 120 ÷ 65 ≈ 1.85 bags.
                </li>
                <li>
                  <strong>Add 10% Waste:</strong> 1.85 × 1.10 ≈ 2.03 bags.
                </li>
                <li>
                  <strong>Total to Buy:</strong> Round up to{" "}
                  <strong>3 bags</strong> (150 lbs total bag weight).
                </li>
              </ul>
            </section>

            {/* Planning tips */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Tips for buying and applying tile adhesive
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  Include at least a 10% waste allowance for mixing loss,
                  spillage, and bucket residue.
                </li>
                <li>
                  Mix only as much adhesive as you can spread and comb within
                  working time.
                </li>
                <li>
                  Select polymer-modified thinset when recommended for
                  porcelain, glass, or wet installations, or check membrane
                  compatibility rules.
                </li>
                <li>
                  Back-butter large-format tiles (such as over 15 inches) to
                  improve mortar contact.
                </li>
                <li>
                  Pair your thinset estimate with our{" "}
                  <Link
                    href="/tile/tile-grout-calculator"
                    className="font-semibold text-red-700 underline hover:text-red-800"
                  >
                    tile grout calculator
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/tile/tile-cost-calculator"
                    className="font-semibold text-red-700 underline hover:text-red-800"
                  >
                    tile cost calculator
                  </Link>{" "}
                  to order all setting materials and budget labor in one pass.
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
                  Tile Adhesive Calculator FAQs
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
                Related Tile Calculators
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Explore{" "}
                <Link
                  href="/tile"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  all tile calculators
                </Link>{" "}
                or jump straight to these related tools for other tiling and
                construction estimates.
              </p>
              <ul className="grid gap-2.5 text-sm sm:grid-cols-2 lg:grid-cols-3">
                {relatedCalculators.map((calc) => (
                  <li key={calc.href}>
                    <Link
                      href={calc.href}
                      className="group flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-3 font-semibold text-slate-700 transition hover:border-red-300 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                    >
                      <span>{calc.name}</span>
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