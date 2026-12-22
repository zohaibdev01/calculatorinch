// app/concrete/concrete-cost-calculator/page.tsx
import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata, resolveSiteUrl } from "@/lib/seo";
import ConcreteCostCalculatorClient from "./concrete-cost-calculator-client";
import { ConcreteCostVisual } from "./concrete-cost-calculator-visuals";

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

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const SITE_URL = resolveSiteUrl();
const CURRENT_PATH = "/concrete/concrete-cost-calculator";
const PAGE_URL = `${SITE_URL}${CURRENT_PATH}`;
const MODIFIED_DATE = "2026-12-22";

const PAGE_TITLE =
  "Concrete Slab Cost Calculator: Material, Labor & Delivery (2026)";
const PAGE_DESCRIPTION =
  "Price a concrete slab by size and thickness. Ready-mix by PSI, 80-lb bags, labor, delivery and short-load fees, with worked examples.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: CURRENT_PATH,
  keywords: [
    "concrete slab cost calculator",
    "concrete cost calculator",
    "concrete cost estimator",
    "concrete pad cost calculator",
    "ready mix concrete cost by psi",
    "concrete slab cost per sq ft",
    "80 lb concrete bags vs ready mix truck",
    "concrete delivery short load fee",
  ],
});

const linkClass =
  "font-semibold text-red-600 underline decoration-red-300 underline-offset-2 hover:text-red-800";
const cardLinkClass =
  "group flex items-center justify-between rounded-lg border border-slate-200 bg-white p-3 font-semibold text-sm text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-red-300 hover:text-red-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500";

const RELATED_CALCULATORS = [
  { name: "Concrete Calculator", href: "/concrete/concrete-calculator" },
  { name: "Concrete Slab Calculator", href: "/concrete/concrete-slab-calculator" },
  { name: "Concrete Yard Calculator", href: "/concrete/concrete-yard-calculator" },
  { name: "Concrete Bag Calculator", href: "/concrete/concrete-bag-calculator" },
  { name: "Concrete Footing Calculator", href: "/concrete/concrete-footing-calculator" },
  { name: "Concrete Driveway Calculator", href: "/concrete/concrete-driveway-calculator" },
  { name: "Concrete Patio Calculator", href: "/concrete/concrete-patio-calculator" },
  { name: "Cement Calculator", href: "/concrete/cement-calculator" },
  { name: "Concrete Volume Calculator", href: "/concrete/concrete-volume-calculator" },
  { name: "Concrete Wall Calculator", href: "/concrete/concrete-wall-calculator" },
  { name: "Concrete Column Calculator", href: "/concrete/concrete-column-calculator" },
  { name: "Flow Fill Calculator", href: "/concrete/flow-fill-calculator" },
  { name: "Concrete Stairs Calculator", href: "/concrete/concrete-stairs-calculator" },
  { name: "Concrete Curb Calculator", href: "/concrete/concrete-curb-calculator" },
  { name: "Concrete Block Fill Calculator", href: "/concrete/concrete-block-fill-calculator" },
  { name: "Gravel Calculator", href: "/concrete/gravel-calculator" },
  { name: "Sand Calculator", href: "/concrete/sand-calculator" },
];

const FAQS = [
  {
    question: "How much does concrete cost per cubic yard in 2026?",
    answer:
      "In 2026, standard 3,000 PSI ready-mix concrete costs $135 to $155 per cubic yard for material alone, while stronger 3,500–4,000 PSI driveway mixes run $145 to $175/yd³ and 4,500+ PSI structural mixes run $165 to $195/yd³ (ConcreteVolume, 2026). Check your local plant's quote—the national planning range is $120 to $200/yd³ (CyanBuild, 2026).",
  },
  {
    question: "How much does a 20x20, 20x30, 30x40, or 40x60 concrete slab cost?",
    answer:
      "Using 2026 installed broom-finish benchmarks of $6–$8/sq ft for 4-inch slabs and $8–$10/sq ft for 6-inch slabs (HomeGuide, Feb 2026), a 20×20 ft slab (400 sq ft) runs roughly $2,400–$3,200 (4\") or $3,200–$4,000 (6\"); a 20×30 ft slab (600 sq ft) runs $3,600–$4,800 (4\") or $4,800–$6,000 (6\"); a 30×40 ft slab (1,200 sq ft) runs $7,200–$9,600 (4\") or $9,600–$12,000 (6\"); and a 40×60 ft slab (2,400 sq ft) runs $14,400–$19,200 (4\") or $19,200–$24,000 (6\").",
  },
  {
    question: "How much does a 12x20 concrete slab cost?",
    answer:
      "A 12×20 ft slab (240 sq ft) at 4 inches thick needs 3.25 cubic yards (with 10% waste, quarter-yard rounded) or 4.75 yd³ at 6 inches thick. Installed totals typically run $1,440–$1,920 at 4 inches ($6–$8/sq ft) or $1,920–$2,400 at 6 inches ($8–$10/sq ft).",
  },
  {
    question: "How many 80-lb bags of concrete equal 1 cubic yard, and when is a truck cheaper?",
    answer:
      "It takes 45 bags of 80-lb concrete to make 1 cubic yard (each 80-lb bag yields 0.60 cubic feet; EstimationPro, Mar 2026). At $5–$10 per bag, 1 yd³ costs $225–$450 in bags versus $205–$305 for a ready-mix truck ($155/yd³ plus $50–$150 delivery). Under ~1 yd³, bags win on convenience; past 2 yd³, a ready-mix truck wins clearly on both cost and labor.",
  },
  {
    question: "Why do ready-mix plants round concrete orders to the nearest quarter yard?",
    answer:
      "Ready-mix batch plants typically meter and sell concrete in 0.25 yd³ increments. For example, a 20×20 ft × 4 in slab calculates to 5.43 yd³ with 10% waste, which rounds up to 5.50 yd³ on your order ticket so you do not run short mid-pour.",
  },
  {
    question: "How much does fiber-reinforced concrete cost per cubic yard?",
    answer:
      "Microfiber or macro-fiber reinforcement typically adds $8 to $15 per cubic yard on top of standard ready-mix pricing ($135–$175/yd³), depending on fiber dosage and local plant rates.",
  },
  {
    question: "What is a short-load fee in ready-mix concrete delivery?",
    answer:
      "Most ready-mix plants require a minimum order (often 3 to 5 cubic yards) for standard delivery pricing. Smaller deliveries usually carry a flat delivery or short-load fee of $50 to $150+ to cover truck dispatch costs.",
  },
  {
    question: "How much does stamped concrete cost compared to a plain broom-finish slab?",
    answer:
      "Plain broom-finish labor and forming typically runs $3 to $5 per square foot, or $6 to $8/sq ft total installed at 4 inches. Stamped concrete averages $8 to $19 per square foot including the pour (HomeGuide, Feb 2026), or an additional $10–$14/sq ft over a plain slab ($18–$20/sq ft for elaborate patterns; This Old House, Mar 2026).",
  },
  {
    question: "What add-ons can increase a concrete slab budget?",
    answer:
      "Common priced extras include leveling/grading ($0.40–$2.00/sq ft), compacted gravel base ($1–$3/sq ft), sealing ($1–$3/sq ft), old slab removal ($600–$1,000 flat), wire mesh ($0.15–$0.35/sq ft installed), and rebar grid ($0.50–$3.00/sq ft installed).",
  },
  {
    question: "Can I enter a known volume directly instead of length and width?",
    answer:
      "Yes. Switch the Input Method toggle to Known Volume and enter your cubic yards or cubic meters directly, then select your PSI tier, bag price, and delivery fee.",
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
        dateModified: MODIFIED_DATE,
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
        name: "Concrete Slab Cost Calculator",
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
            name: "Concrete Slab Cost Calculator",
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

function getParam(
  params: Record<string, string | string[] | undefined>,
  key: string,
  max = 20,
): string {
  const val = params[key];
  if (typeof val === "string") return val.slice(0, max);
  if (Array.isArray(val) && typeof val[0] === "string") return val[0].slice(0, max);
  return "";
}

async function CalculatorWithParams({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const resolvedParams = (await searchParams) || {};

  return (
    <ConcreteCostCalculatorClient
      initialMode={getParam(resolvedParams, "mode")}
      initialDim1={getParam(resolvedParams, "l")}
      initialDim2={getParam(resolvedParams, "w")}
      initialDim3={getParam(resolvedParams, "d")}
      initialVol={getParam(resolvedParams, "vol")}
      initialPrice={getParam(resolvedParams, "price")}
      initialLabor={getParam(resolvedParams, "labor")}
      initialDelivery={getParam(resolvedParams, "del")}
      initialWaste={getParam(resolvedParams, "waste")}
      initialUnit={getParam(resolvedParams, "u")}
    />
  );
}

export default function Page({
  searchParams,
}: {
  searchParams: SearchParams;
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
              Concrete Slab Cost Calculator
            </li>
          </ol>
        </nav>

        <header className="mb-6 max-w-3xl">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-red-600">
            Free Construction Cost Estimator (2026)
          </p>

          <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Concrete Slab Cost Calculator
          </h1>
          <p className="text-base leading-relaxed text-slate-700">
            Estimate ready-mix concrete cost by slab size, thickness, and PSI strength,
            compare 80-lb bag counts against truck delivery, and price labor, short-load
            fees, and common 2026 site add-ons.
          </p>
        </header>

        <section id="calculator" className="mb-12 scroll-mt-6">
          <Suspense
            fallback={
              <div className="grid animate-pulse gap-5 lg:grid-cols-12">
                <div className="h-[640px] rounded-2xl border bg-white p-4 lg:col-span-5" />
                <div className="h-[640px] rounded-2xl border bg-slate-50/80 p-4 lg:col-span-7" />
              </div>
            }
          >
            <CalculatorWithParams searchParams={searchParams} />
          </Suspense>
        </section>

          <div className="mb-8">
            <ConcreteCostVisual />
          </div>

        <section
          aria-labelledby="quick-answer-heading"
          className="mb-8 rounded-xl border border-red-200 bg-red-50/60 p-4 shadow-sm sm:p-5"
        >
          <h2
            id="quick-answer-heading"
            className="mb-2 flex items-center gap-2 text-base font-bold text-slate-950"
          >
            <CheckCircle2 className="h-4 w-4 text-red-600" /> How much does a concrete slab cost in 2026?
          </h2>
          <p className="text-base font-medium leading-relaxed text-slate-800">
            Standard 3,000 PSI ready-mix concrete costs{" "}
            <strong>$135 to $155 per cubic yard</strong> for material alone (national
            planning range: <strong>$120–$200/yd³</strong>; CyanBuild, 2026). Fully
            installed plain broom-finish slabs typically average{" "}
            <strong>$6 to $8 per square foot at 4 inches thick</strong> and{" "}
            <strong>$8 to $10 per square foot at 6 inches thick</strong> (HomeGuide, Feb
            2026), before optional site grading, gravel sub-base, rebar, or stamping.
          </p>
        </section>

        <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <section id="slab-size-matrix" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Ruler className="h-5 w-5 text-red-600" /> 2026 Concrete Slab Cost by Size &amp; Thickness
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-slate-700">
              Volumes below include a <strong>10% waste allowance</strong> and are
              rounded up to the nearest <strong>0.25 yd³</strong> (quarter-yard plant
              billing increment). Installed totals are derived from HomeGuide&apos;s Feb
              2026 per-square-foot benchmarks (<strong>$6–$8/sq ft</strong> for 4&quot;
              slabs and <strong>$8–$10/sq ft</strong> for 6&quot; slabs).
            </p>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-800">
                  <tr>
                    <th scope="col" className="border-b p-2.5">Slab Size (Area)</th>
                    <th scope="col" className="border-b p-2.5">4&quot; Order Vol (+10%)</th>
                    <th scope="col" className="border-b p-2.5">4&quot; Installed (Derived)</th>
                    <th scope="col" className="border-b p-2.5">6&quot; Order Vol (+10%)</th>
                    <th scope="col" className="border-b p-2.5">6&quot; Installed (Derived)</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      10×10 ft (100 sq ft)
                    </th>
                    <td className="border-b p-2.5 font-mono">1.50 yd³</td>
                    <td className="border-b p-2.5 font-semibold text-slate-900">
                      $600 – $800
                    </td>
                    <td className="border-b p-2.5 font-mono">2.25 yd³</td>
                    <td className="border-b p-2.5 font-semibold text-slate-900">
                      $800 – $1,000
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      12×20 ft (240 sq ft)
                    </th>
                    <td className="border-b p-2.5 font-mono">3.25 yd³</td>
                    <td className="border-b p-2.5 font-semibold text-slate-900">
                      $1,440 – $1,920
                    </td>
                    <td className="border-b p-2.5 font-mono">4.75 yd³</td>
                    <td className="border-b p-2.5 font-semibold text-slate-900">
                      $1,920 – $2,400
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      20×20 ft (400 sq ft)
                    </th>
                    <td className="border-b p-2.5 font-mono">5.50 yd³</td>
                    <td className="border-b p-2.5 font-semibold text-slate-900">
                      $2,400 – $3,200
                    </td>
                    <td className="border-b p-2.5 font-mono">8.25 yd³</td>
                    <td className="border-b p-2.5 font-semibold text-slate-900">
                      $3,200 – $4,000
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      20×30 ft (600 sq ft)
                    </th>
                    <td className="border-b p-2.5 font-mono">8.25 yd³</td>
                    <td className="border-b p-2.5 font-semibold text-slate-900">
                      $3,600 – $4,800
                    </td>
                    <td className="border-b p-2.5 font-mono">12.25 yd³</td>
                    <td className="border-b p-2.5 font-semibold text-slate-900">
                      $4,800 – $6,000
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      30×40 ft (1,200 sq ft)
                    </th>
                    <td className="border-b p-2.5 font-mono">16.25 yd³</td>
                    <td className="border-b p-2.5 font-semibold text-slate-900">
                      $7,200 – $9,600
                    </td>
                    <td className="border-b p-2.5 font-mono">24.50 yd³</td>
                    <td className="border-b p-2.5 font-semibold text-slate-900">
                      $9,600 – $12,000
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="p-2.5 font-semibold">
                      40×60 ft (2,400 sq ft)
                    </th>
                    <td className="p-2.5 font-mono">32.75 yd³</td>
                    <td className="p-2.5 font-semibold text-slate-900">
                      $14,400 – $19,200
                    </td>
                    <td className="p-2.5 font-mono">49.00 yd³</td>
                    <td className="p-2.5 font-semibold text-slate-900">
                      $19,200 – $24,000
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2.5 text-xs text-slate-600">
              Need volume only without pricing? Try our{" "}
              <Link href="/concrete/concrete-slab-calculator" className={linkClass}>
                Concrete Slab Calculator
              </Link>{" "}
              or{" "}
              <Link href="/concrete/concrete-yard-calculator" className={linkClass}>
                Concrete Yard Calculator
              </Link>
              .
            </p>
          </section>

          <section id="psi-pricing" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 text-xl font-bold text-slate-950">
              Ready-Mix Concrete Cost by PSI Rating (2026)
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-slate-700">
              Higher compressive strength (PSI) increases cement content and price per
              cubic yard (ConcreteVolume, 2026). Check your plant&apos;s quote—the US
              national planning range across regions is <strong>$120–$200/yd³</strong>{" "}
              (CyanBuild, 2026).
            </p>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-800">
                  <tr>
                    <th scope="col" className="border-b p-2.5">Mix Strength</th>
                    <th scope="col" className="border-b p-2.5">2026 Material Price / yd³</th>
                    <th scope="col" className="border-b p-2.5">Best Applications</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">2,500 PSI</th>
                    <td className="border-b p-2.5 font-mono text-red-600">$125 – $145 / yd³</td>
                    <td className="border-b p-2.5">
                      Light residential footings, shed pads, non-structural pours
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">3,000 PSI</th>
                    <td className="border-b p-2.5 font-mono text-red-600">$135 – $155 / yd³</td>
                    <td className="border-b p-2.5">
                      Standard patios, sidewalks, and residential slabs
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">3,500 – 4,000 PSI</th>
                    <td className="border-b p-2.5 font-mono text-red-600">$145 – $175 / yd³</td>
                    <td className="border-b p-2.5">
                      Driveways, garage floors, RV pads, freeze-thaw climates
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="p-2.5 font-semibold">4,500+ PSI</th>
                    <td className="p-2.5 font-mono text-red-600">$165 – $195 / yd³</td>
                    <td className="p-2.5">
                      Structural slabs, heavy equipment bays, commercial work
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section id="bags-vs-truck" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 text-xl font-bold text-slate-950">
              80-lb Concrete Bags vs. Ready-Mix Truck Cost
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-slate-700">
              Each 80-lb bag yields <strong>0.60 cubic feet</strong>, which equals{" "}
              <strong>45 bags per cubic yard</strong> (EstimationPro, Mar 2026) at{" "}
              <strong>$5–$10 per bag</strong>. Ready-mix truck estimates below use{" "}
              <strong>$155/yd³</strong> plus a <strong>$50–$150</strong> delivery or
              short-load fee (ConcreteVolume, 2026).
            </p>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-800">
                  <tr>
                    <th scope="col" className="border-b p-2.5">Pour Volume</th>
                    <th scope="col" className="border-b p-2.5">80-lb Bags (45/yd³)</th>
                    <th scope="col" className="border-b p-2.5">DIY Bags ($5–$10/bag)</th>
                    <th scope="col" className="border-b p-2.5">Ready-Mix Truck (+Delivery)</th>
                    <th scope="col" className="border-b p-2.5">Better Option</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">0.5 yd³</th>
                    <td className="border-b p-2.5 font-mono">23 bags</td>
                    <td className="border-b p-2.5 font-mono">$113 – $225</td>
                    <td className="border-b p-2.5 font-mono">$128 – $228</td>
                    <td className="border-b p-2.5 font-semibold text-emerald-700">
                      Bags win on hassle
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">1.0 yd³</th>
                    <td className="border-b p-2.5 font-mono">45 bags</td>
                    <td className="border-b p-2.5 font-mono">$225 – $450</td>
                    <td className="border-b p-2.5 font-mono">$205 – $305</td>
                    <td className="border-b p-2.5 font-semibold text-slate-900">
                      Break-even / Truck saves labor
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">2.0 yd³</th>
                    <td className="border-b p-2.5 font-mono">90 bags</td>
                    <td className="border-b p-2.5 font-mono">$450 – $900</td>
                    <td className="border-b p-2.5 font-mono">$360 – $460</td>
                    <td className="border-b p-2.5 font-semibold text-red-700">
                      Truck wins clearly
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="p-2.5 font-semibold">4.0 yd³</th>
                    <td className="p-2.5 font-mono">180 bags</td>
                    <td className="p-2.5 font-mono">$900 – $1,800</td>
                    <td className="p-2.5 font-mono">$670 – $770</td>
                    <td className="p-2.5 font-semibold text-red-700">
                      Truck wins clearly
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2.5 text-xs text-slate-600">
              <strong>Rule of thumb:</strong> Under ~1 yd³, bagged concrete avoids
              minimum-load scheduling; past 2 yd³, ordering a truck saves both money and
              hours of mixing. Need exact bag counts for posts or small pads? Use our{" "}
              <Link href="/concrete/concrete-bag-calculator" className={linkClass}>
                Concrete Bag Calculator
              </Link>
              .
            </p>
          </section>

          <section id="addons-pricing" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 text-xl font-bold text-slate-950">
              Priced Add-Ons, Reinforcement &amp; Finish Costs (2026)
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-slate-700">
              Use these 2026 unit benchmarks to budget site prep, reinforcement, and
              decorative finishes alongside your concrete order:
            </p>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-800">
                  <tr>
                    <th scope="col" className="border-b p-2.5">Item / Service</th>
                    <th scope="col" className="border-b p-2.5">2026 Price Range</th>
                    <th scope="col" className="border-b p-2.5">Source &amp; Notes</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      Labor &amp; finishing (plain slab incl. forms)
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">$3 – $5 / sq ft</td>
                    <td className="border-b p-2.5">HomeGuide (Feb 3, 2026)</td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      Leveling &amp; site grading
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">$0.40 – $2.00 / sq ft</td>
                    <td className="border-b p-2.5">HomeGuide via VanReceipts (Sep 28, 2026)</td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      Compacted gravel sub-base
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">$1 – $3 / sq ft</td>
                    <td className="border-b p-2.5">HomeGuide via VanReceipts (Sep 28, 2026)</td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      Old slab removal
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">$600 – $1,000 flat</td>
                    <td className="border-b p-2.5">Fixr via VanReceipts (Sep 28, 2026)</td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      Wire mesh (installed)
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      $0.15 – $0.30 / sq ft | $0.35 / sq ft
                    </td>
                    <td className="border-b p-2.5">
                      Struvia (Sep 22, 2026) | This Old House (Mar 17, 2026); 5×10 sheet
                      material $8–$15 (JobSiteCalcs, 2026)
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      Rebar grid (installed)
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      $0.50 – $1.00 / sq ft | $2 – $3 / sq ft
                    </td>
                    <td className="border-b p-2.5">
                      Struvia (Sep 22, 2026) | This Old House (Mar 17, 2026); #3/#4 20 ft
                      stick $6–$12 (JobSiteCalcs, 2026)
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      Fiber-reinforced mix premium
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">+$8 – $15 / yd³</td>
                    <td className="border-b p-2.5">Typical ready-mix supplier adder</td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      Stamped concrete (including pour)
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">$8 – $19 / sq ft</td>
                    <td className="border-b p-2.5">
                      HomeGuide (Feb 3, 2026); add-on over plain slab +$10–$14/sq ft or
                      $18–$20/sq ft elaborate (This Old House, Mar 17, 2026)
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      Stained concrete (excluding slab)
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">$3 – $15 / sq ft</td>
                    <td className="border-b p-2.5">HomeGuide (Feb 3, 2026)</td>
                  </tr>
                  <tr>
                    <th scope="row" className="p-2.5 font-semibold">
                      Concrete sealing
                    </th>
                    <td className="p-2.5 font-mono text-red-600">$1 – $3 / sq ft</td>
                    <td className="p-2.5">HomeGuide via VanReceipts (Sep 28, 2026)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section id="how-to-calculate" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Calculator className="h-5 w-5 text-red-600" /> How to calculate concrete slab cost
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-slate-700">
              Calculate slab volume in cubic yards, add 10% waste, round up to the
              nearest quarter yard (0.25 yd³) for ready-mix ordering, then add labor,
              delivery, and any site add-ons.
            </p>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-700">
                Core formulas
              </p>
              <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-800 sm:text-sm">
{`Surface Area (ft²) = Length (ft) × Width (ft)
Base Volume (yd³) = [Area (ft²) × (Thickness in ÷ 12)] ÷ 27
Order Volume (yd³) = Base Volume (yd³) × (1 + Waste %)
Quarter-Yard Order = ceil(Order Volume × 4) ÷ 4
Material Cost = Order Volume (yd³) × Concrete Price ($/yd³)
Labor Cost = Surface Area (ft²) × Labor Rate ($/ft²)
Total Estimated Cost = Material + Labor + Delivery + Selected Add-Ons`}
              </pre>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              <strong>Metric formula:</strong> Order Volume (m³) = Area (m²) × (Thickness cm ÷ 100) × (1 + Waste %), multiplied by price per m³.
            </p>
          </section>

          <section id="worked-examples" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Calculator className="h-5 w-5 text-red-600" /> Worked Examples (2026 Pricing &amp; Quarter-Yard Rounding)
            </h2>

            <div className="space-y-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
                <h3 className="mb-2 text-base font-bold text-slate-900">
                  Example A: 20 ft × 20 ft Patio Slab (4 in Thick)
                </h3>
                <ul className="space-y-1.5 font-mono text-xs text-slate-800 sm:text-sm">
                  <li>• Area = 20 × 20 = <strong>400 sq ft</strong></li>
                  <li>• Base volume = (400 × 4 ÷ 12) ÷ 27 = <strong>4.94 yd³</strong></li>
                  <li>• With 10% waste = 4.94 × 1.10 = 5.43 yd³ → <strong>5.50 yd³</strong> (quarter-yard rounded)</li>
                  <li>• Ready-mix material (5.50 yd³ × $155/yd³) = <strong>$852.50</strong></li>
                  <li>• Plain broom-finish labor (400 sq ft × $3–$5/sq ft) = <strong>$1,200.00 – $2,000.00</strong></li>
                  <li>• Delivery fee = <strong>$125.00</strong></li>
                  <li>• Core subtotal = <strong>$2,177.50 – $2,977.50</strong> (<strong>$5.44 – $7.44/sq ft</strong>)</li>
                </ul>
                <p className="mt-2.5 text-xs text-slate-600">
                  Turnkey contractor quotes often fall in the $2,400–$4,800 range because
                  they bundle forms, gravel sub-base, rebar/mesh, and grading on top of
                  the core pour.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
                <h3 className="mb-2 text-base font-bold text-slate-900">
                  Example B: 12 ft × 24 ft Driveway Slab (6 in Thick)
                </h3>
                <ul className="space-y-1.5 font-mono text-xs text-slate-800 sm:text-sm">
                  <li>• Area = 12 × 24 = <strong>288 sq ft</strong></li>
                  <li>• Base volume = (288 × 6 ÷ 12) ÷ 27 = <strong>5.33 yd³</strong></li>
                  <li>• With 10% waste = 5.33 × 1.10 = 5.87 yd³ → <strong>6.00 yd³</strong> (quarter-yard rounded)</li>
                  <li>• Ready-mix material (6.00 yd³ × $155/yd³) = <strong>$930.00</strong></li>
                  <li>• Plain finishing labor (288 sq ft × $3–$5/sq ft) = <strong>$864.00 – $1,440.00</strong></li>
                  <li>• Delivery fee = <strong>$125.00</strong></li>
                  <li>• Core subtotal = <strong>$1,919.00 – $2,495.00</strong> (before sub-base &amp; rebar)</li>
                </ul>
              </div>
            </div>
          </section>

          <section id="cost" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 text-xl font-bold text-slate-950">
              Planning sub-base gravel, footings, and driveway pours
            </h2>
            <p className="text-sm leading-relaxed text-slate-700">
              Need to price crushed stone under your slab or estimate structural
              footings? Pair this estimator with our{" "}
              <Link href="/concrete/gravel-calculator" className={linkClass}>
                Gravel Calculator
              </Link>
              ,{" "}
              <Link href="/concrete/sand-calculator" className={linkClass}>
                Sand Calculator
              </Link>
              ,{" "}
              <Link href="/concrete/concrete-footing-calculator" className={linkClass}>
                Concrete Footing Calculator
              </Link>
              , or{" "}
              <Link href="/concrete/concrete-driveway-calculator" className={linkClass}>
                Concrete Driveway Calculator
              </Link>
              .
            </p>
          </section>

                      <section
              id="slab-cost-shortcuts-2026"
              data-seo-upgrade-batch3="concrete-cost"
              className="mb-10 scroll-mt-6"
            >
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                2026 Slab Cost Quick Matrix, Short-Load Fees &amp; Code Thickness
              </h2>
              <p className="mb-4 text-sm leading-7 text-slate-700">
                Most residential slab quotes shift sharply based on truck minimums and slab depth. Ready-mix suppliers commonly add a <strong>$40â€“$60 per missing cubic yard short-load fee</strong> on deliveries under <strong>10 cubic yards</strong>. Under <strong>IRC Section R506.1</strong>, residential slabs on ground require a minimum <strong>3.5-inch thickness</strong> (4 inches nominal is standard for patios and garages).
              </p>

              <div className="mb-5 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Slab Size</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">4&quot; Thick (ydÂ³)</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">6&quot; Thick (ydÂ³)</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Typical 4&quot; Turnkey Range</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700">
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">10 Ã— 10 ft (100 sq ft)</th>
                      <td className="border-b p-3 font-mono">1.23 ydÂ³</td>
                      <td className="border-b p-3 font-mono">1.85 ydÂ³</td>
                      <td className="border-b p-3 font-mono">$600 â€“ $1,200</td>
                    </tr>
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">12 Ã— 12 ft (144 sq ft)</th>
                      <td className="border-b p-3 font-mono">1.78 ydÂ³</td>
                      <td className="border-b p-3 font-mono">2.67 ydÂ³</td>
                      <td className="border-b p-3 font-mono">$860 â€“ $1,730</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 font-semibold">20 Ã— 20 ft (400 sq ft)</th>
                      <td className="p-3 font-mono">4.94 ydÂ³</td>
                      <td className="p-3 font-mono">7.41 ydÂ³</td>
                      <td className="p-3 font-mono">$2,400 â€“ $4,800</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <Link
                  href="/guides/how-much-concrete-for-a-10x10-slab"
                  className="group rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm transition hover:border-red-300 hover:bg-white"
                >
                  <p className="font-bold text-slate-900 group-hover:text-red-700">
                    10Ã—10 Slab Guide
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Bags vs. ready-mix break-even math and step-by-step volume.
                  </p>
                </Link>
                <Link
                  href="/guides/20x20-concrete-slab-cost"
                  className="group rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm transition hover:border-red-300 hover:bg-white"
                >
                  <p className="font-bold text-slate-900 group-hover:text-red-700">
                    20Ã—20 Slab Cost Guide
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Full garage slab pricing with rebar, gravel base, and finishing.
                  </p>
                </Link>
                <Link
                  href="/guides/concrete-slab-cost-guide"
                  className="group rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm transition hover:border-red-300 hover:bg-white"
                >
                  <p className="font-bold text-slate-900 group-hover:text-red-700">
                    Slab Cost Breakdown
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Labor vs. material per sq ft and contractor quote checklist.
                  </p>
                </Link>
              </div>
            </section>

<section id="faq" className="mb-10 scroll-mt-6">
            <div className="mb-4 flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-red-600" />
              <h2 className="text-xl font-bold text-slate-950">
                Concrete Slab Cost Calculator FAQs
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
              Explore project-specific volume and material calculators across our{" "}
              <Link href="/concrete" className={linkClass}>
                Concrete Calculators Hub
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