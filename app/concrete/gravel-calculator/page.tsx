// app/concrete/gravel-calculator/page.tsx
import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import GravelCalculatorClient from "./gravel-calculator-client";
import { GravelVisual } from "./gravel-calculator-visuals";

import {
  BookOpen,
  ChevronRight,
  HelpCircle,
  Home,
  Calculator,
  CheckCircle2,
  ArrowRight,
  Ruler,
} from "lucide-react";

function resolveSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  if (configured) {
    try {
      const parsed = new URL(configured);
      if (parsed.protocol === "https:" || parsed.protocol === "http:")
        return parsed.origin;
    } catch {}
  }
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) return `https://${vercelProd.replace(/^https?:\/\//, "")}`;
  return "https://calculatorinch.com";
}

const SITE_URL = resolveSiteUrl();
const CURRENT_PATH = "/concrete/gravel-calculator";
const PAGE_URL = `${SITE_URL}${CURRENT_PATH}`;

const PAGE_TITLE =
  "Gravel Calculator | Estimate Gravel Volume, Tons & Bags";
const PAGE_DESCRIPTION =
  "Calculate gravel volume in cubic yards, cubic feet, or cubic meters, plus weight in tons or tonnes and estimated bags for driveways, walkways, and landscaping.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "website",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: "Calculator Inch",
  },
  twitter: {
    card: "summary",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

const linkClass =
  "font-semibold text-red-600 underline decoration-red-300 underline-offset-2 hover:text-red-800";
const cardLinkClass =
  "group flex items-center justify-between rounded-lg border border-slate-200 bg-white p-3 font-semibold text-sm text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-red-300 hover:text-red-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500";

const RELATED_CALCULATORS = [
  { name: "Concrete Calculator", href: "/concrete/concrete-calculator" },
  { name: "Cement Calculator", href: "/concrete/cement-calculator" },
  { name: "Concrete Bag Calculator", href: "/concrete/concrete-bag-calculator" },
  { name: "Concrete Yard Calculator", href: "/concrete/concrete-yard-calculator" },
  { name: "Concrete Slab Calculator", href: "/concrete/concrete-slab-calculator" },
  { name: "Concrete Volume Calculator", href: "/concrete/concrete-volume-calculator" },
  { name: "Concrete Footing Calculator", href: "/concrete/concrete-footing-calculator" },
  { name: "Concrete Driveway Calculator", href: "/concrete/concrete-driveway-calculator" },
  { name: "Concrete Patio Calculator", href: "/concrete/concrete-patio-calculator" },
  { name: "Concrete Wall Calculator", href: "/concrete/concrete-wall-calculator" },
  { name: "Concrete Column Calculator", href: "/concrete/concrete-column-calculator" },
  { name: "Concrete Stairs Calculator", href: "/concrete/concrete-stairs-calculator" },
  { name: "Concrete Curb Calculator", href: "/concrete/concrete-curb-calculator" },
  { name: "Concrete Block Fill Calculator", href: "/concrete/concrete-block-fill-calculator" },
  { name: "Sand Calculator", href: "/concrete/sand-calculator" },
  { name: "Concrete Cost Calculator", href: "/concrete/concrete-cost-calculator" },
  { name: "Concrete Mix Calculator", href: "/concrete/concrete-mix-calculator" },
  { name: "Flow Fill Calculator", href: "/concrete/flow-fill-calculator" },
];

const FAQS = [
  {
    question: "How much gravel do I need for my project?",
    answer:
      "Multiply surface area (Length × Width in feet, or π × Radius² for a circular area) by depth in feet (inches ÷ 12) to find cubic feet. Divide by 27 for cubic yards, add a waste/compaction factor (typically 10%), and multiply by bulk density (~1.40 tons/yd³) to estimate weight.",
  },
  {
    question: "How do I calculate gravel volume in cubic yards and cubic meters?",
    answer:
      "For imperial units: (Area in sq ft × Depth in in ÷ 12) ÷ 27 = cubic yards. For metric units: Area in sq m × (Depth in cm ÷ 100) = cubic meters.",
  },
  {
    question: "How deep should gravel be for driveways, paths, and landscaping?",
    answer:
      "Garden and landscape topping typically uses 2 to 3 inches (5–7.5 cm), walkways use 3 to 4 inches (7.5–10 cm), and driveways or structural bases commonly require 4 to 6+ inches (10–15+ cm).",
  },
  {
    question: "How much does a cubic yard of gravel weigh?",
    answer:
      "Most standard crushed stone and gravel weighs roughly 1.35 to 1.50 short tons per cubic yard (2,700 to 3,000 lb), with 1.40 short tons/yd³ (1.68 tonnes/m³) used as a typical starting estimate.",
  },
  {
    question: "Why should I add a waste or compaction allowance?",
    answer:
      "Loose gravel settles when compacted, fills minor subgrade dips, and experiences edge spillage. A 10% allowance helps prevent running short mid-project.",
  },
  {
    question: "Should I buy bagged gravel or order bulk delivery?",
    answer:
      "Bagged gravel is convenient for small areas or tight-access spots under roughly 0.5 to 1 cubic yard. Bulk truckload delivery by the cubic yard or ton is generally much more economical for larger projects.",
  },
  {
    question: "How do I calculate circular gravel areas such as fire pits or round beds?",
    answer:
      "Select Circular in the calculator, enter the diameter in feet or meters, and enter the depth and waste factor. The calculator computes radius = diameter ÷ 2 and area = π × radius².",
  },
  {
    question: "Does moisture or stone type change gravel weight?",
    answer:
      "Yes. Wet gravel, dense crushed limestone, or fine crushed stone with screenings can weigh more than dry pea gravel or lightweight porous rock. Adjust the bulk density field if you have supplier specifications.",
  },
  {
    question: "Can I switch between imperial and metric units?",
    answer:
      "Yes. Use the measurement toggle to work in feet and inches (cubic yards, cubic feet, short tons) or meters and centimeters (cubic meters, metric tonnes).",
  },
  {
    question: "What preparation helps keep gravel beds stable?",
    answer:
      "Clear topsoil and organic debris, grade for drainage, lay geotextile landscape fabric to separate soil from stone, install edge restraints where needed, and compact in lifts.",
  },
];

function buildJsonLd() {
  const webpageId = `${PAGE_URL}#webpage`;
  const calculatorId = `${PAGE_URL}#calculator`;
  const breadcrumbId = `${PAGE_URL}#breadcrumb`;
  const faqId = `${PAGE_URL}#faq`;
  const websiteId = `${SITE_URL}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": webpageId,
        url: PAGE_URL,
        name: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        inLanguage: "en",
        dateModified: "2026-12-15",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": calculatorId },
        breadcrumb: { "@id": breadcrumbId },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${SITE_URL}/`,
        name: "Calculator Inch",
      },
      {
        "@type": "SoftwareApplication",
        "@id": calculatorId,
        name: "Gravel Calculator",
        url: PAGE_URL,
        description: PAGE_DESCRIPTION,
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
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Concrete",
            item: `${SITE_URL}/concrete`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Gravel Calculator",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        mainEntity: FAQS.map((item) => ({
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

async function CalculatorWithParams({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedParams = await searchParams;
  const params = resolvedParams || {};
  const trim = (v: unknown, max = 20) =>
    typeof v === "string" ? v.slice(0, max) : "";

  return (
    <GravelCalculatorClient
      initialShape={trim(params.shape)}
      initialDim1={trim(params.l)}
      initialDim2={trim(params.w)}
      initialDim3={trim(params.d)}
      initialDensity={trim(params.rho)}
      initialWaste={trim(params.waste)}
      initialUnit={trim(params.u)}
    />
  );
}

export default function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const jsonLd = buildJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
            <li>
              <Link
                href="/"
                className="inline-flex items-center gap-1 hover:text-red-600"
              >
                <Home className="h-4 w-4" /> Home
              </Link>
            </li>
            <li>
              <ChevronRight className="h-4 w-4" />
            </li>
            <li>
              <Link href="/concrete" className="hover:text-red-600">
                Concrete
              </Link>
            </li>
            <li>
              <ChevronRight className="h-4 w-4" />
            </li>
            <li aria-current="page" className="font-medium text-slate-900">
              Gravel Calculator
            </li>
          </ol>
        </nav>

        <header className="mb-6 max-w-3xl">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-red-600">
            Free Construction Calculator
          </p>
          <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Gravel Calculator
          </h1>
          <p className="text-base leading-relaxed text-slate-700">
            Estimate gravel volume in cubic yards, cubic feet, or cubic meters, plus weight
            in tons or tonnes and approximate bag counts. Supports rectangular and circular
            areas with customizable bulk density and waste allowances.
          </p>
        </header>

        <section id="calculator" className="mb-12 scroll-mt-6">
          <Suspense
            fallback={
              <div className="grid animate-pulse gap-5 lg:grid-cols-12">
                <div className="h-[600px] rounded-2xl border bg-white p-4 lg:col-span-5" />
                <div className="h-[600px] rounded-2xl border bg-slate-50/80 p-4 lg:col-span-7" />
              </div>
            }
          >
            <CalculatorWithParams searchParams={searchParams} />
          </Suspense>
        </section>

          <div className="mb-8">
            <GravelVisual />
          </div>

        <section
          aria-labelledby="quick-answer-heading"
          className="mb-8 rounded-xl border border-red-200 bg-red-50/60 p-4 shadow-sm sm:p-5"
        >
          <h2
            id="quick-answer-heading"
            className="mb-2 flex items-center gap-2 text-base font-bold text-slate-950"
          >
            <CheckCircle2 className="h-4 w-4 text-red-600" /> How much gravel do I need?
          </h2>
          <p className="text-base font-medium leading-relaxed text-slate-800">
            Multiply area by depth (in feet) to get cubic feet, divide by 27 for cubic yards,
            add around 10% for compaction and waste, and multiply by bulk density (~1.40 tons/yd³)
            to estimate weight.
          </p>
        </section>

        <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <section id="how-to-calculate" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Calculator className="h-5 w-5 text-red-600" /> How to calculate gravel volume &amp; weight
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-slate-700">
              Gravel orders are priced by volume (cubic yards or cubic meters) or by weight
              (short tons or metric tonnes). Calculate area and depth consistently before applying
              compaction/waste and bulk density.
            </p>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-700">
                Basic formula
              </p>
              <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-800 sm:text-sm">
{`Rectangular Area (ft²) = Length (ft) × Width (ft)
Circular Area (ft²) = π × (Diameter ÷ 2)²
Base volume (ft³) = Area (ft²) × (Depth in ÷ 12)
Base cubic yards = Base volume (ft³) ÷ 27
Volume with waste = Base volume × (1 + Waste %)
Estimated weight (tons) = Total cubic yards × Bulk density (tons/yd³)`}
              </pre>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              <strong>Depth conversion:</strong> inches ÷ 12 = feet. <strong>Metric:</strong> area (m²) × depth (cm ÷ 100) gives cubic meters directly.
            </p>
          </section>

          <section id="dimensions-guide" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Ruler className="h-5 w-5 text-red-600" /> Common Gravel Depths by Project
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-slate-700">
              Recommended gravel depth depends on load traffic, drainage needs, and whether the
              layer is a decorative top dressing or a structural sub-base.
            </p>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-800">
                  <tr>
                    <th scope="col" className="border-b p-2.5">Project Type</th>
                    <th scope="col" className="border-b p-2.5">Typical Depth (Imperial)</th>
                    <th scope="col" className="border-b p-2.5">Typical Depth (Metric)</th>
                    <th scope="col" className="border-b p-2.5">Notes</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      Garden / Landscape Topping
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      2 – 3 inches
                    </td>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      5 – 7.5 cm
                    </td>
                    <td className="border-b p-2.5">
                      Decorative beds, weed suppression, light foot traffic
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      Walkways &amp; Footpaths
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      3 – 4 inches
                    </td>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      7.5 – 10 cm
                    </td>
                    <td className="border-b p-2.5">
                      Use angular stone or fines for firmer footing
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      Driveways &amp; Sub-Base
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      4 – 6+ inches
                    </td>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      10 – 15+ cm
                    </td>
                    <td className="border-b p-2.5">
                      Compact in lifts over stable subgrade or geotextile fabric
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      French Drains &amp; Trenches
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      6 – 12+ inches
                    </td>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      15 – 30+ cm
                    </td>
                    <td className="border-b p-2.5">
                      Washed open-graded stone promotes water flow
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section id="spreading-compaction" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 text-xl font-bold text-slate-950">
              Spreading, grading, and compaction tips
            </h2>
            <p className="mb-3 text-sm leading-relaxed text-slate-700">
              Proper site preparation and compaction help gravel hold grade and prevent ruts or washouts:
            </p>
            <ul className="mb-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
              <li>
                <strong>Subgrade preparation:</strong> remove soft organic soil, grade for drainage, and install geotextile fabric where needed.
              </li>
              <li>
                <strong>Layer lifts:</strong> spread deeper driveways or bases in 2 to 3 inch lifts and compact each lift rather than compacting a thick loose layer all at once.
              </li>
              <li>
                <strong>Moisture &amp; roller/plate compaction:</strong> light moisture can aid compaction of graded aggregate bases; avoid saturating clay subgrades.
              </li>
              <li>
                <strong>Edge restraint:</strong> edging or curbing keeps gravel contained along lawns and adjacent paving.
              </li>
            </ul>
            <p className="text-sm leading-relaxed text-slate-700">
              Use the total volume and weight output above to order bulk loads or bag quantities with margin for settlement.
            </p>
          </section>

          <section id="worked-example" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Calculator className="h-5 w-5 text-red-600" /> Worked Example:
              20 ft × 10 ft Area at 3 in Depth
            </h2>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <p className="mb-3 text-sm text-slate-700">
                Suppose you are covering a{" "}
                <strong>20 ft × 10 ft rectangular space to a 3-inch depth</strong> with{" "}
                <strong>10% waste</strong> and a bulk density of <strong>1.40 tons/yd³</strong>:
              </p>
              <ul className="space-y-1.5 font-mono text-xs text-slate-800 sm:text-sm">
                <li>• Length = <strong>20.0 ft</strong>, Width = <strong>10.0 ft</strong></li>
                <li>• Surface area = 20.0 × 10.0 = <strong>200.0 ft²</strong></li>
                <li>• Depth = 3 ÷ 12 = <strong>0.250 ft</strong></li>
                <li>• Base volume = 200.0 × 0.250 = <strong>50.00 ft³</strong></li>
                <li>• Base cubic yards = 50.00 ÷ 27 = <strong>1.852 yd³</strong></li>
                <li>• Waste allowance (10%) = 1.852 × 0.10 = <strong>0.185 yd³</strong></li>
                <li>• Total volume with waste = 1.852 + 0.185 = <strong>2.037 yd³</strong> (<strong>55.00 ft³</strong> / <strong>1.557 m³</strong>)</li>
                <li>• Estimated weight = 2.037 yd³ × 1.40 tons/yd³ = <strong>2.85 short tons</strong> (<strong>5,704 lb</strong> / <strong>2.59 tonnes</strong>)</li>
                <li>• Approximate 50 lb bags (~0.375 ft³ each) = 55.00 ÷ 0.375 = <strong>147 bags</strong></li>
              </ul>
              <p className="mt-3 text-xs text-slate-600">
                Illustrative only. Verify stone density and moisture with your quarry or supplier before ordering.
              </p>
            </div>
          </section>

          <section id="cost" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 text-xl font-bold text-slate-950">
              What affects gravel project cost?
            </h2>
            <p className="mb-3 text-sm leading-relaxed text-slate-700">
              Gravel costs vary by stone type (crushed granite, pea gravel, river rock),
              whether you buy bagged or bulk, delivery distance, minimum truckload fees,
              geotextile fabric, and site grading or compaction labor.
            </p>
            <p className="text-sm leading-relaxed text-slate-700">
              If your project also involves concrete or sand, explore our{" "}
              <Link href="/concrete/sand-calculator" className={linkClass}>
                Sand Calculator
              </Link>
              ,{" "}
              <Link href="/concrete/concrete-mix-calculator" className={linkClass}>
                Concrete Mix Calculator
              </Link>
              , or{" "}
              <Link href="/concrete/concrete-cost-calculator" className={linkClass}>
                Concrete Cost Calculator
              </Link>{" "}
              to plan quantities and budget estimates.
            </p>
          </section>

          <section id="faq" className="mb-10 scroll-mt-6">
            <div className="mb-4 flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-red-600" />
              <h2 className="text-xl font-bold text-slate-950">
                Gravel Calculator FAQs
              </h2>
            </div>
            <div className="space-y-3">
              {FAQS.map((faq, index) => (
                <details
                  key={faq.question}
                  open
                  className="group rounded-xl border border-slate-200 bg-white p-3 open:border-red-200 open:bg-red-50/30 sm:p-4"
                >
                  <summary className="cursor-pointer list-none pr-6 text-sm font-bold text-slate-900 marker:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500">
                    <span className="mr-2 text-red-600">Q{index + 1}.</span>{" "}
                    {faq.question}
                  </summary>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>

          <section id="related-calculators" className="scroll-mt-6">
            <h2 className="mb-2 flex items-center gap-2 text-xl font-bold text-slate-950">
              <BookOpen className="h-5 w-5 text-red-600" /> Related Concrete &amp;
              Material Calculators
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-slate-700">
              Need estimates for slabs, footings, driveways, or raw aggregates? Check out our{" "}
              <Link
                href="/concrete/concrete-driveway-calculator"
                className={linkClass}
              >
                Concrete Driveway Calculator
              </Link>{" "}
              or{" "}
              <Link
                href="/concrete/sand-calculator"
                className={linkClass}
              >
                Sand Calculator
              </Link>
              , or browse{" "}
              <Link href="/concrete" className={linkClass}>
                all concrete calculators
              </Link>
              .
            </p>
            <ul className="grid gap-2.5 text-sm sm:grid-cols-2 lg:grid-cols-3">
              {RELATED_CALCULATORS.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className={cardLinkClass}>
                    <span>{link.name}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-red-600" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </>
  );
}