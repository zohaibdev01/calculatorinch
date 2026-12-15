// app/flooring/flooring-cost-calculator/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronRight,
  DollarSign,
  HelpCircle,
  Home,
  Ruler,
} from "lucide-react";

import FlooringCostCalculatorClient from "./flooring-cost-calculator-client";
import { FlooringCostCalculatorVisual } from "./flooring-cost-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/flooring/flooring-cost-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Flooring Cost Calculator: Material, Labor & Total Cost";
const DESCRIPTION =
  "Estimate total flooring cost including material with waste, labor, underlayment, supplies, removal, sales tax, and contingency per sq ft.";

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
    question: "How much does flooring installation cost?",
    answer:
      "Typical installed flooring costs generally range from roughly $2 to $25 per sq ft depending on material and labor — with carpet and laminate often around $2–$8/sq ft, vinyl plank (LVP/LVT) around $3–$10/sq ft, engineered hardwood around $5–$12/sq ft, ceramic or porcelain tile around $5–$15/sq ft, solid hardwood around $8–$15/sq ft, and natural stone tile around $10–$25/sq ft. Subfloor prep, stairs, furniture moving, and old floor removal may add extra.",
  },
  {
    question: "How do I calculate the total cost of flooring?",
    answer:
      "Calculate net floor area (Length × Width minus deductions), multiply area with waste (10–15%+) by material price per sq ft, and add labor (charged per sq ft or hourly). Add underlayment, adhesive or trim supplies, and old flooring removal if needed, apply sales tax to goods, and add a 5–10% contingency buffer.",
  },
  {
    question: "How do you calculate price per square foot for flooring?",
    answer:
      "Divide the total cost (either material alone, labor alone, or the all-in project total) by the floor area in square feet. For example, a $975 total project for a 120 sq ft room equals $8.13 per sq ft all-in.",
  },
  {
    question: "How much does flooring cost for 1,000 square feet?",
    answer:
      "For 1,000 sq ft (plus typical waste), total installed costs commonly range from roughly $2,500–$8,000+ for budget or mid-range laminate, vinyl plank, or carpet, and higher for engineered wood, tile, or solid hardwood depending on material grade, subfloor condition, and local labor rates.",
  },
  {
    question: "Is it cheaper to install flooring yourself?",
    answer:
      "Yes — DIY installation eliminates the labor line, which often represents 30–50% of an installed flooring project. Floating laminate and luxury vinyl plank (LVP) are generally more DIY-friendly than tile, solid hardwood, stairs, or complex herringbone layouts.",
  },
  {
    question: "What affects flooring installation and replacement cost?",
    answer:
      "Key cost drivers include flooring material and grade, room size and shape (more corners and cuts increase labor), subfloor leveling or repairs, old flooring removal, stair treads and risers, transition strips, and local labor rates.",
  },
  {
    question: "Do I pay sales tax on flooring labor?",
    answer:
      "In many jurisdictions, sales tax applies to materials and goods (flooring, underlayment, supplies) while installation labor may be exempt or taxed differently depending on local rules. This calculator applies tax to goods and keeps services separate.",
  },
  {
    question: "How much does it cost to remove old flooring?",
    answer:
      "Old flooring removal often runs around $1 to $4 per sq ft depending on flooring type and debris disposal — carpet is typically on the lower end, hardwood in the middle, and glued tile or stone higher due to removal effort and dust.",
  },
  {
    question: "Should I add a contingency to my flooring budget?",
    answer:
      "Yes. A 5–10% contingency buffer helps cover unexpected subfloor repairs, extra transitions, stair trim, or minor scope changes, especially in older homes.",
  },
  {
    question: "Should I buy extra flooring to account for waste?",
    answer:
      "Yes. Adding about 10% waste for straight lays and 15–20% for diagonal, herringbone, or patterned layouts accounts for cut-offs, mistakes, and future spot repairs from the same batch.",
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
    name: "Floor Underlayment Calculator",
    href: "/flooring/floor-underlayment-calculator",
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
        dateModified: "2026-12-15",
        isPartOf: { "@id": websiteId },
        about: {
          "@type": "Thing",
          name: "Flooring project material, labor, and total cost estimation",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Flooring Cost Calculator",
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
            name: "Flooring Cost Calculator",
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
    <FlooringCostCalculatorClient
      initialLength={readParam(params.l)}
      initialWidth={readParam(params.w)}
      initialDeductArea={readParam(params.da)}
      initialWaste={readParam(params.waste)}
      initialMaterialCost={readParam(params.mc)}
      initialUnderlaymentCost={readParam(params.uc)}
      initialSuppliesCost={readParam(params.sc)}
      initialLaborMode={readParam(params.lm)}
      initialLaborRate={readParam(params.lr)}
      initialLaborHours={readParam(params.lh)}
      initialLaborHourlyRate={readParam(params.lhr)}
      initialRemovalCost={readParam(params.rc)}
      initialTaxRate={readParam(params.tax)}
      initialContingency={readParam(params.cont)}
      initialUnit={readParam(params.u)}
      visual={<FlooringCostCalculatorVisual />}
    />
  );
}

export default function FlooringCostCalculatorPage({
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
                Flooring Cost Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Flooring Cost Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate the total cost of a flooring installation or replacement
              project — material with waste, labor, underlayment, supplies, old
              flooring removal, tax, and contingency. See your all-in total and
              cost per sq ft or sq m right away.
            </p>
          </header>

          {/* 1. CALCULATOR */}
          <section
            id="calculator"
            aria-label="Flooring cost calculator"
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
              How much does flooring cost?
            </h2>
            <p className="leading-7 text-slate-800">
              Installed flooring commonly runs about $2–$25 per sq ft depending
              on material and labor — with carpet and laminate often around
              $2–$8/sq ft, vinyl plank around $3–$10/sq ft, engineered hardwood
              around $5–$12/sq ft, tile around $5–$15/sq ft, and solid hardwood
              or stone higher. Multiply net area with waste by material price,
              add labor on net area, apply tax to goods, and add a 5–10%
              contingency buffer.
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
                How to calculate flooring cost
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                A complete flooring estimate combines material, labor,
                underlayment, supplies, removal, tax, and contingency. Material
                is calculated on <strong>area including waste</strong> (for
                cuts and whole boxes/rolls), while labor is typically calculated
                on <strong>net floor area</strong>.
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">
                  Total cost formula
                </p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Net Area = (Room Length × Width) − Deductions
                  <br />
                  Material Cost = Net Area × (1 + Waste %) × Price/sq ft
                  <br />
                  Labor Cost = Net Area × Rate/sq ft &nbsp;OR&nbsp; Hours ×
                  Hourly Rate
                  <br />
                  Goods Subtotal = Material + Underlayment + Supplies
                  <br />
                  Tax = Goods Subtotal × Tax %
                  <br />
                  Subtotal = Goods + Labor + Removal + Tax
                  <br />
                  Contingency = Subtotal × Contingency %
                  <br />
                  <strong>Total = Subtotal + Contingency</strong>
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                For example, a 12 ft × 10 ft room (120 sq ft net) with $4/sq ft
                flooring, 10% waste (132 sq ft material), $2.50/sq ft labor
                ($300), $0.50/sq ft underlayment ($60), 7% tax on goods ($41.16),
                and 5% contingency ($46.46) comes to <strong>$975.62</strong>{" "}
                ($8.13 per sq ft).
              </p>
            </section>

            {/* Cost per sq ft table */}
            <section id="cost-table" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <DollarSign
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                Typical material &amp; installed cost per sq ft
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Material
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Material $
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Installed $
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
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Carpet
                      </th>
                      <td className="p-3 text-slate-600">$1–4</td>
                      <td className="p-3 text-slate-600">$2–8</td>
                      <td className="p-3 text-slate-600">
                        Bedrooms, basements, stairs
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Laminate
                      </th>
                      <td className="p-3 text-slate-600">$1–4</td>
                      <td className="p-3 text-slate-600">$2–8</td>
                      <td className="p-3 text-slate-600">
                        Budget-friendly floating floor
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Vinyl (LVP / LVT)
                      </th>
                      <td className="p-3 text-slate-600">$1–6</td>
                      <td className="p-3 text-slate-600">$3–10</td>
                      <td className="p-3 text-slate-600">
                        Waterproof, high-traffic living areas
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Engineered Hardwood
                      </th>
                      <td className="p-3 text-slate-600">$3–10</td>
                      <td className="p-3 text-slate-600">$5–12</td>
                      <td className="p-3 text-slate-600">
                        Real wood veneer, versatile subfloors
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Ceramic / Porcelain Tile
                      </th>
                      <td className="p-3 text-slate-600">$2–8</td>
                      <td className="p-3 text-slate-600">$5–15</td>
                      <td className="p-3 text-slate-600">
                        Kitchens, bathrooms, entryways
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Solid Hardwood
                      </th>
                      <td className="p-3 text-slate-600">$4–12</td>
                      <td className="p-3 text-slate-600">$8–15</td>
                      <td className="p-3 text-slate-600">
                        Long-term living spaces, refinishable
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-semibold text-slate-700"
                      >
                        Natural Stone Tile
                      </th>
                      <td className="p-3 text-slate-600">$5–20</td>
                      <td className="p-3 text-slate-600">$10–25</td>
                      <td className="p-3 text-slate-600">
                        Baths, foyers, accent floors
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-slate-500">
                Broad benchmark ranges. Actual pricing varies by brand, plank or
                tile size, subfloor condition, stairs, and local installer rates.
              </p>
            </section>

            {/* Worked example */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: 120 sq ft laminate install
              </h2>
              <p className="leading-7 text-slate-700">
                Suppose you are pricing a 12 ft × 10 ft room with $4/sq ft
                laminate, 10% waste, $2.50/sq ft labor, $0.50/sq ft underlayment,
                7% tax on goods, and 5% contingency:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Net Area:</strong> 12 × 10 = 120 sq ft.
                </li>
                <li>
                  <strong>Material Area (with waste):</strong> 120 × 1.10 = 132
                  sq ft.
                </li>
                <li>
                  <strong>Material Cost:</strong> 132 × $4 = $528.
                </li>
                <li>
                  <strong>Underlayment:</strong> 120 × $0.50 = $60.
                </li>
                <li>
                  <strong>Labor:</strong> 120 × $2.50 = $300.
                </li>
                <li>
                  <strong>Goods Subtotal:</strong> $528 + $60 = $588.
                </li>
                <li>
                  <strong>Sales Tax (7%):</strong> $588 × 0.07 = $41.16.
                </li>
                <li>
                  <strong>Subtotal:</strong> $588 + $300 + $41.16 = $929.16.
                </li>
                <li>
                  <strong>Contingency (5%):</strong> $929.16 × 0.05 = $46.46.
                </li>
                <li>
                  <strong>Total:</strong> $929.16 + $46.46 ={" "}
                  <strong>$975.62</strong> — about $8.13 per sq ft.
                </li>
              </ul>
            </section>

            {/* Planning tips */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Tips for budgeting a flooring project
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  Compare 2–3 itemized local quotes that separate material,
                  underlayment, removal, trim, and installation labor.
                </li>
                <li>
                  Include 10% waste for straight layouts and 15–20% for
                  diagonal, herringbone, or complex room layouts.
                </li>
                <li>
                  Keep a 5–10% contingency buffer for subfloor leveling,
                  transitions, or unexpected repairs.
                </li>
                <li>
                  Factor in old flooring tear-out, debris hauling, and
                  furniture moving if not handled yourself.
                </li>
                <li>
                  Include baseboards, quarter-round, and door transition strips
                  in your supplies estimate.
                </li>
                <li>
                  Order all flooring from the same production/dye lot at once
                  for consistent color and pattern matching.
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
                  Flooring Cost Calculator FAQs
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
                Calculate exact box and square-footage needs first with our 
                <Link href="/flooring/flooring-calculator" className="font-semibold text-red-700 underline hover:text-red-800">Flooring Calculator</Link>
                , 
                <Link href="/flooring/floor-area-calculator" className="font-semibold text-red-700 underline hover:text-red-800">Floor Area Calculator</Link>
                , 
                <Link href="/flooring/hardwood-flooring-calculator" className="font-semibold text-red-700 underline hover:text-red-800">Hardwood Flooring Calculator</Link>
                , and 
                <Link href="/flooring/laminate-flooring-calculator" className="font-semibold text-red-700 underline hover:text-red-800">Laminate Flooring Calculator</Link>
                , or browse our 
                <Link href="/flooring" className="font-semibold text-red-700 underline hover:text-red-800">full flooring calculator directory</Link>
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