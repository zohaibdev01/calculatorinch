// app/flooring/floor-underlayment-calculator/page.tsx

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

import FloorUnderlaymentCalculatorClient from "./floor-underlayment-calculator-client";
import { FloorUnderlaymentCalculatorVisual } from "./floor-underlayment-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/flooring/floor-underlayment-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Floor Underlayment Calculator: How Much Do I Need?";
const DESCRIPTION =
  "Estimate rolls or sheets of foam, cork, felt, rubber, plywood, or cement board underlayment from room dimensions, coverage, and waste %.";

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
    question: "How do I calculate how much underlayment I need?",
    answer:
      "Measure the length and width of the room and multiply to get square footage. Subtract any areas you won't cover (like a fixed island). Add 10% for waste, then divide by the square footage covered per roll or sheet. Round up to the next whole roll or sheet. Common roll coverage is 100–360 sq ft; plywood sheets cover 32 sq ft (4 ft × 8 ft).",
  },
  {
    question: "Do I really need floor underlayment?",
    answer:
      "It depends on the flooring. Floating laminate, floating LVP/LVT (without attached pad), and floating engineered hardwood usually need underlayment for cushioning, sound dampening, and moisture protection. Glue-down vinyl, nail-down hardwood, and carpet (which uses a separate pad instead) do not need underlayment.",
  },
  {
    question: "What's the difference between underlayment and a vapor barrier?",
    answer:
      "Underlayment provides cushioning and sound insulation between the subfloor and the finished floor. A vapor barrier blocks moisture from below — needed over concrete slabs. Many foam underlayments include an attached plastic film that acts as both. If your underlayment doesn't include a vapor barrier, you may need a separate 6-mil plastic sheet over concrete.",
  },
  {
    question: "How much overlap should I leave at underlayment seams?",
    answer:
      "Foam and felt underlayments typically require 4–6 inches of overlap at seams to prevent the finished floor from clicking or separating. Cork and rubber underlayments usually butt together without overlap. Plywood underlayment panels should leave 1/8-inch gaps between sheets for expansion and are screwed or stapled to the subfloor.",
  },
  {
    question: "Can I use the same underlayment for laminate and vinyl?",
    answer:
      "Not always. Foam underlayment is usually compatible with both laminate and vinyl plank. Cork and felt work better with laminate. Rubber is best for vinyl (and often required in multi-family buildings for sound ratings). Cement board is for tile only. Always check the flooring manufacturer's warranty — using the wrong underlayment can void it.",
  },
  {
    question: "How many square feet does a roll of underlayment cover?",
    answer:
      "Common coverage: 100 sq ft foam (3.5 ft × 28.6 ft), 200 sq ft foam (3.5 ft × 57 ft), 100 sq ft cork, 360 sq ft felt (6 ft × 60 ft), and 100 sq ft rubber. Plywood sheets are 4 ft × 8 ft = 32 sq ft each. Cement board sheets are usually 3 ft × 5 ft = 15 sq ft or 3 ft × 4 ft = 12 sq ft.",
  },
  {
    question: "Can underlayment level out an uneven subfloor?",
    answer:
      "Foam, cork, felt, and rubber underlayments provide cushioning — not leveling. For uneven subfloors, use plywood underlayment (1/4 to 3/4 inch thick) screwed over the existing subfloor, or use a self-leveling compound. Floating floors can tolerate very slight unevenness, but any bump greater than 1/8 inch over 10 feet should be corrected first.",
  },
  {
    question: "Can I use this calculator in metric units?",
    answer:
      "Yes. Switch to Metric to enter room dimensions in metres and choose underlayment coverage in square metres. Coverage and roll widths are converted from imperial automatically for preset products.",
  },
];

const relatedCalculators = [
  { name: "Flooring Calculator", href: "/flooring/flooring-calculator" },
  {
    name: "Laminate Flooring Calculator",
    href: "/flooring/laminate-flooring-calculator",
  },
  {
    name: "Vinyl Flooring Calculator",
    href: "/flooring/vinyl-flooring-calculator",
  },
  {
    name: "Hardwood Flooring Calculator",
    href: "/flooring/hardwood-flooring-calculator",
  },
  { name: "Carpet Calculator", href: "/flooring/carpet-calculator" },
  {
    name: "Floor Area Calculator",
    href: "/flooring/floor-area-calculator",
  },
  {
    name: "Flooring Cost Calculator",
    href: "/flooring/flooring-cost-calculator",
  },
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
          name: "Floor underlayment roll and sheet estimation",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Floor Underlayment Calculator",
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
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Flooring",
            item: `${SITE_URL}/flooring`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Floor Underlayment Calculator",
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
    <FloorUnderlaymentCalculatorClient
      initialLength={readParam(params.l)}
      initialWidth={readParam(params.w)}
      initialDeductArea={readParam(params.da)}
      initialUnderlayment={readParam(params.type)}
      initialCustomCoverage={readParam(params.cov)}
      initialWaste={readParam(params.waste)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function FloorUnderlaymentCalculatorPage({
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
                <Link href="/flooring" className="hover:text-red-700">
                  Flooring
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li
                aria-current="page"
                className="font-semibold text-slate-700"
              >
                Floor Underlayment Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Floor Underlayment Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate how many rolls or sheets of floor underlayment you need
              for laminate, vinyl, hardwood, or tile. Choose foam, cork, felt,
              rubber, plywood, or cement board — enter room dimensions and get
              an instant estimate.
            </p>
          </header>

          {/* 1. CALCULATOR */}
          <section
            id="calculator"
            aria-label="Floor underlayment quantity calculator"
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
            <FloorUnderlaymentCalculatorVisual />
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
              How much floor underlayment do I need?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply room length by width to get square footage. Subtract any
              areas you won&apos;t cover, add 10% for waste, then divide by the
              coverage per roll or sheet (usually printed on the label). Round
              up to the next whole roll. Foam rolls typically cover 100–200 sq
              ft; felt rolls cover up to 360 sq ft; plywood sheets cover 32 sq
              ft each.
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
                How to calculate floor underlayment
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Underlayment quantity is calculated like any other floor
                covering — by area. The only twist is that underlayment is sold
                in fixed rolls or sheets, so you divide by the coverage per unit
                and round up. For roll underlayment, you also need to think
                about strip layout and seam overlap (typically 4–6 inches).
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">
                  Basic formulas
                </p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Net Area = (Room Length × Width) − Deductions
                  <br />
                  Area with Waste = Net Area × (1 + Waste % ÷ 100)
                  <br />
                  Rolls/Sheets = ceil(Area with Waste ÷ Coverage per Unit)
                  <br />
                  Strips Side-by-Side = ceil(Room Width ÷ Roll Width)
                  <br />
                  Linear Ft of Roll = Strips × Room Length × (1 + Waste %)
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                For example, a 12 ft × 10 ft room has 120 sq ft. With 100 sq ft
                foam rolls and 10% waste, you need 132 sq ft ÷ 100 = 1.32 →{" "}
                <strong>2 rolls</strong>. If the room were 15 ft wide, you&apos;d
                need two strips side by side (3.5 ft roll × 2 = 7 ft — not
                enough; you&apos;d need ceil(15/3.5) = 5 strips) with more
                waste.
              </p>
            </section>

            {/* Underlayment types table */}
            <section id="underlayment-types" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Types of floor underlayment
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Type
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Thickness
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Typical Coverage
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Best For
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Foam
                      </th>
                      <td className="p-3 text-slate-600">2–3 mm</td>
                      <td className="p-3 text-slate-600">100–200 sq ft/roll</td>
                      <td className="p-3 text-slate-600">
                        Laminate, LVP — most common
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Cork
                      </th>
                      <td className="p-3 text-slate-600">6 mm</td>
                      <td className="p-3 text-slate-600">100 sq ft/roll</td>
                      <td className="p-3 text-slate-600">
                        Laminate, quiet rooms
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Felt / Recycled Fiber
                      </th>
                      <td className="p-3 text-slate-600">3–5 mm</td>
                      <td className="p-3 text-slate-600">360 sq ft/roll</td>
                      <td className="p-3 text-slate-600">
                        Laminate, budget-friendly
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Rubber
                      </th>
                      <td className="p-3 text-slate-600">3–10 mm</td>
                      <td className="p-3 text-slate-600">100 sq ft/roll</td>
                      <td className="p-3 text-slate-600">
                        Vinyl, acoustic rating
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Plywood
                      </th>
                      <td className="p-3 text-slate-600">1/4–3/4 inch</td>
                      <td className="p-3 text-slate-600">32 sq ft/sheet</td>
                      <td className="p-3 text-slate-600">
                        Leveling, subfloor repair
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Cement Board
                      </th>
                      <td className="p-3 text-slate-600">1/4–1/2 inch</td>
                      <td className="p-3 text-slate-600">15 sq ft/sheet</td>
                      <td className="p-3 text-slate-600">
                        Tile floors
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* When you need it */}
            <section id="when-needed" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Do you need underlayment?
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-green-200 bg-green-50/60 p-4">
                  <p className="mb-2 text-sm font-bold text-green-900">
                    ✓ Use underlayment for
                  </p>
                  <ul className="space-y-1 text-sm leading-6 text-green-900/80">
                    <li>Floating laminate flooring</li>
                    <li>Floating LVP/LVT (no attached pad)</li>
                    <li>Floating engineered hardwood</li>
                    <li>Tile floors (cement board)</li>
                    <li>Uneven subfloors (plywood leveling)</li>
                    <li>Multi-family (sound rating)</li>
                  </ul>
                </div>
                <div className="rounded-xl border border-red-200 bg-red-50/60 p-4">
                  <p className="mb-2 text-sm font-bold text-red-900">
                    ✗ Skip underlayment for
                  </p>
                  <ul className="space-y-1 text-sm leading-6 text-red-900/80">
                    <li>Glue-down vinyl or VCT</li>
                    <li>Nail-down hardwood</li>
                    <li>Carpet (uses pad instead)</li>
                    <li>Floating floors with attached pad</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Worked example */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: 12 ft × 10 ft foam underlayment
              </h2>
              <p className="leading-7 text-slate-700">
                Let&apos;s say you have a 12 ft × 10 ft room and you&apos;re
                using 100 sq ft foam underlayment rolls with 10% waste.
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Total Area:</strong> 12 ft × 10 ft = 120 sq ft.
                </li>
                <li>
                  <strong>Area with Waste:</strong> 120 × 1.10 = 132 sq ft.
                </li>
                <li>
                  <strong>Rolls Needed:</strong> ceil(132 ÷ 100) ={" "}
                  <strong>2 rolls</strong>.
                </li>
                <li>
                  <strong>Strips:</strong> ceil(10 ft room width ÷ 3.5 ft roll
                  width) = <strong>3 strips</strong>.
                </li>
                <li>
                  <strong>Linear Feet:</strong> 3 × 12 ft × 1.10 ={" "}
                  <strong>39.6 linear feet</strong> of roll.
                </li>
                <li>
                  <strong>Verify:</strong> 3 strips × 12 ft length = 36 linear
                  ft, and each 100 sq ft roll = 28.6 ft length. 36/28.6 =
                  1.26 → 2 rolls. ✓ Matches.
                </li>
              </ul>
            </section>

            {/* Planning tips */}
                        <section
              id="underlayment-comparison-table"
              data-seo-upgrade-batch4="underlayment"
              className="mb-10 scroll-mt-6"
            >
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Underlayment Types Compared: Foam, Vapor Barrier, Cork &amp; Felt
              </h2>
              <p className="mb-4 text-sm leading-7 text-slate-700">
                Matching the underlayment to your subfloor prevents voided flooring warranties. Concrete slabs need a <strong>6-mil moisture barrier</strong> even when planks have an attached pad (unless the manufacturer explicitly waives it).
              </p>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Underlayment Type</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Typical Thickness</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Subfloor &amp; Best Use</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700">
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">Standard PE Foam</th>
                      <td className="border-b p-3 font-mono">2 â€“ 3 mm</td>
                      <td className="border-b p-3">Plywood subfloors; budget cushion for laminate</td>
                    </tr>
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">6-Mil Poly Vapor Barrier</th>
                      <td className="border-b p-3 font-mono">0.15 mm (6 mil)</td>
                      <td className="border-b p-3">Concrete slabs &amp; basements; blocks rising moisture</td>
                    </tr>
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">Acoustic Cork</th>
                      <td className="border-b p-3 font-mono">3 â€“ 6 mm</td>
                      <td className="border-b p-3">Condos &amp; second floors needing strong IIC/STC sound ratings</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 font-semibold">Dense Felt / Rubber</th>
                      <td className="p-3 font-mono">2 â€“ 3 mm</td>
                      <td className="p-3">Engineered hardwood &amp; rigid-core LVP for solid underfoot feel</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

<section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Tips for buying floor underlayment
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  Always buy 10% extra for simple rectangular rooms, 15% for
                  angled rooms or rooms wider than the roll.
                </li>
                <li>
                  Check the flooring manufacturer&apos;s warranty — using
                  the wrong underlayment can void it.
                </li>
                <li>
                  For rooms wider than the roll, you&apos;ll need 2+ strips
                  side-by-side; keep the overlap consistent (4–6 in).
                </li>
                <li>
                  Over concrete, choose underlayment with an attached vapor
                  barrier or add a 6-mil plastic sheet.
                </li>
                <li>
                  Acclimate the underlayment in the room for 24–48 hours before
                  installation (especially foam and cork).
                </li>
                <li>
                  For multi-family (apartments), use an underlayment with an
                  IIC (Impact Insulation Class) rating of 60 or higher.
                </li>
                <li>
                  Plywood underlayment for leveling should be 1/4 to 3/4 inch
                  thick, screwed every 6 inches.
                </li>
                <li>
                  Don&apos;t overlap underlayment strips too much — excess
                  overlap can make the finished floor feel uneven.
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
                  Floor Underlayment Calculator FAQs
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
                Related Flooring Calculators
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Pair your underlayment roll count with plank boxes from our 
                <Link href="/flooring/laminate-flooring-calculator" className="font-semibold text-red-700 underline hover:text-red-800">Laminate Flooring Calculator</Link>
                , 
                <Link href="/flooring/vinyl-flooring-calculator" className="font-semibold text-red-700 underline hover:text-red-800">Vinyl Flooring Calculator</Link>
                , 
                <Link href="/flooring/hardwood-flooring-calculator" className="font-semibold text-red-700 underline hover:text-red-800">Hardwood Flooring Calculator</Link>
                , or 
                <Link href="/flooring/flooring-cost-calculator" className="font-semibold text-red-700 underline hover:text-red-800">Flooring Cost Calculator</Link>
                , or explore 
                <Link href="/flooring" className="font-semibold text-red-700 underline hover:text-red-800">our flooring calculators</Link>
                .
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