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
const MODIFIED_DATE = new Date().toISOString().slice(0, 10);

const PAGE_TITLE =
  "Concrete Cost Calculator | Slab, Pad & Ready-Mix Estimator";
const PAGE_DESCRIPTION =
  "Free concrete slab cost calculator and concrete cost estimator. Price 4\" or 6\" pads, fiber-reinforced concrete per cubic yard, labor, and delivery fees.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: CURRENT_PATH,
  keywords: [
    "concrete cost calculator",
    "concrete slab cost calculator",
    "concrete cost estimator",
    "concrete pad cost calculator",
    "ready mix concrete cost",
    "fiber reinforced concrete cost per cubic yard",
    "concrete slab cost per sq ft",
    "concrete yard cost calculator",
  ],
});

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
  { name: "Flow Fill Calculator", href: "/concrete/flow-fill-calculator" },
  { name: "Concrete Stairs Calculator", href: "/concrete/concrete-stairs-calculator" },
  { name: "Concrete Curb Calculator", href: "/concrete/concrete-curb-calculator" },
  { name: "Concrete Block Fill Calculator", href: "/concrete/concrete-block-fill-calculator" },
  { name: "Gravel Calculator", href: "/concrete/gravel-calculator" },
  { name: "Sand Calculator", href: "/concrete/sand-calculator" },
];

const FAQS = [
  {
    question: "How much does concrete cost per cubic yard or cubic meter?",
    answer:
      "Standard ready-mix concrete typically costs around $135 to $185 per cubic yard (or roughly $175 to $240 per cubic meter), depending on PSI strength, local aggregate prices, delivery distance, and order size. For example, 40 yards of concrete costs roughly $5,400 to $7,400 for material alone, while 15 cubic meters runs about $2,625 to $3,600.",
  },
  {
    question: "How much does a 12x20 concrete slab cost?",
    answer:
      "A 12×20 ft concrete slab (240 sq ft) at 4 inches thick needs 2.96 cubic yards (3.26 yd³ with 10% waste). Ready-mix concrete material alone costs around $450 to $600 (plus any short-load fee), while full professional installation (prep, forms, rebar/mesh, pour, and finish) typically totals $1,440 to $2,400+ ($6 to $10/sq ft).",
  },
  {
    question: "How much does fiber-reinforced concrete cost per cubic yard?",
    answer:
      "Microfiber or macro-fiber reinforcement typically adds $8 to $15 per cubic yard on top of standard ready-mix concrete ($135–$185/yd³), bringing total material cost to roughly $145 to $200 per cubic yard.",
  },
  {
    question: "How do I estimate the total cost of a concrete slab?",
    answer:
      "Multiply Length × Width × Thickness (in feet) and divide by 27 to find cubic yards. Add 5% to 10% for waste, multiply by the concrete price per cubic yard, and add per-square-foot labor/finishing plus any delivery or short-load fees.",
  },
  {
    question: "How much does a concrete slab cost per square foot?",
    answer:
      "Installed concrete slabs typically range from $6 to $14+ per square foot depending on slab thickness (4 in vs. 6 in), site grading, rebar or wire mesh reinforcement, and decorative finishes like stamping or coloring.",
  },
  {
    question: "How much does concrete grinding or polishing cost?",
    answer:
      "Concrete floor grinding typically costs $3 to $8 per square foot depending on slab condition, glue or epoxy coating removal, and whether you stop at a basic grind-and-seal or full mechanical polish.",
  },
  {
    question: "What is a short-load fee in ready-mix concrete delivery?",
    answer:
      "Most ready-mix plants require a minimum order (often 3 to 5 cubic yards) for standard delivery pricing. Smaller deliveries usually incur a flat short-load fee of $75 to $200+ to cover truck dispatch costs.",
  },
  {
    question: "Is it cheaper to buy bagged concrete or order a ready-mix truck?",
    answer:
      "Bagged concrete is usually cheaper and more practical for small projects under 1 cubic yard (such as fence posts or small pads) because it avoids short-load delivery fees. For 1.5 to 2+ cubic yards, ready-mix delivery saves substantial labor and often costs less overall.",
  },
  {
    question: "Why should I include a 10% waste allowance in my cost estimate?",
    answer:
      "Subgrade depth variations, slight form bowing, spillage, and leftover concrete in the mixer chute mean actual poured volume almost always exceeds theoretical dimensions. Adding 10% helps prevent costly mid-pour shortages.",
  },
  {
    question: "What extra costs can increase a concrete project budget?",
    answer:
      "Common add-ons include gravel sub-base material, formwork lumber, rebar or welded wire mesh, concrete pump rental for hard-to-reach backyards, control joint saw-cutting, sealer, and high-early-strength or cold-weather admixtures.",
  },
  {
    question: "Can I enter a known volume directly instead of length and width?",
    answer:
      "Yes. Switch the Input Method toggle to Known Volume and enter your total cubic yards or cubic meters directly, then add your unit price, labor rate, and delivery fee.",
  },
  {
    question: "How many 80lb bags of concrete do I need for a slab?",
    answer:
      "Each 80 lb bag of concrete yields 0.60 cubic feet (about 45 bags per cubic yard). For example, a 10×10 ft slab at 4 inches thick requires 33.3 cubic feet (1.23 cubic yards), or about 56 bags of 80 lb concrete plus 5%–10% extra for waste.",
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
        name: "Concrete Cost Calculator",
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
            name: "Concrete Cost Calculator",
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
      visual={<ConcreteCostVisual />}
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
              Concrete Cost Calculator
            </li>
          </ol>
        </nav>

        <header className="mb-6 max-w-3xl">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-red-600">
            Free Construction Calculator
          </p>

          <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Concrete Cost Calculator
          </h1>
          <p className="text-base leading-relaxed text-slate-700">
            Use this concrete slab cost calculator and ready-mix estimator to
            price concrete pads, slabs, driveways, labor rates, delivery fees,
            and cost per square foot or cubic yard.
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

        <section
          aria-labelledby="quick-answer-heading"
          className="mb-8 rounded-xl border border-red-200 bg-red-50/60 p-4 shadow-sm sm:p-5"
        >
          <h2
            id="quick-answer-heading"
            className="mb-2 flex items-center gap-2 text-base font-bold text-slate-950"
          >
            <CheckCircle2 className="h-4 w-4 text-red-600" /> How much does concrete cost?
          </h2>
          <p className="text-base font-medium leading-relaxed text-slate-800">
            Ready-mix concrete typically costs around <strong>$155 per cubic yard</strong>{" "}
            ($145–$200/yd³ with fiber reinforcement; ~$200/m³) for material alone,
            or <strong>$6 to $14+ per square foot</strong> fully installed with site prep,
            forming, reinforcement, and finishing labor.
          </p>
        </section>

        <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <section id="how-to-calculate" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Calculator className="h-5 w-5 text-red-600" /> How to calculate concrete project cost
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-slate-700">
              Total concrete pricing combines ready-mix material volume (plus waste allowance),
              delivery or pump charges, and per-area labor for forming, placing, and finishing.
            </p>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-700">
                Basic formula
              </p>
              <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-800 sm:text-sm">
{`Surface Area (ft²) = Length (ft) × Width (ft)
Base Volume (yd³) = [Area (ft²) × (Thickness in ÷ 12)] ÷ 27
Order Volume (yd³) = Base Volume (yd³) × (1 + Waste %)
Material Cost = Order Volume (yd³) × Concrete Price ($/yd³)
Labor Cost = Surface Area (ft²) × Labor Rate ($/ft²)
Total Estimated Cost = Material Cost + Labor Cost + Delivery Fees`}
              </pre>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              <strong>Metric formula:</strong> Order Volume (m³) = Area (m²) × (Thickness cm ÷ 100) × (1 + Waste %), multiplied by price per m³.
            </p>
          </section>

          <section id="dimensions-guide" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Ruler className="h-5 w-5 text-red-600" /> Typical Concrete Slab &amp; Pad Cost Benchmarks (2026)
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-slate-700">
              Installed costs vary by thickness, PSI mix rating, site accessibility, and decorative finish options.
            </p>
            <div className="mb-5 overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-800">
                  <tr>
                    <th scope="col" className="border-b p-2.5">Project Type</th>
                    <th scope="col" className="border-b p-2.5">Typical Thickness</th>
                    <th scope="col" className="border-b p-2.5">Installed Cost / ft²</th>
                    <th scope="col" className="border-b p-2.5">Notes</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      Sidewalk / Patio Slab (Broom Finish)
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      4 inches (10 cm)
                    </td>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      $6 – $10 / ft²
                    </td>
                    <td className="border-b p-2.5">
                      Standard 3,000–3,500 PSI mix over compacted gravel base
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      Residential Driveway
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      5 – 6 inches (12.5 – 15 cm)
                    </td>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      $8 – $14 / ft²
                    </td>
                    <td className="border-b p-2.5">
                      4,000+ PSI mix with rebar or wire mesh reinforcement
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      Garage / Workshop Slab
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      5 – 6+ inches (12.5 – 15+ cm)
                    </td>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      $9 – $15 / ft²
                    </td>
                    <td className="border-b p-2.5">
                      Includes vapor barrier, thickened edges, and steel trowel finish
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      Stamped or Colored Decorative Slab
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      4 – 5 inches (10 – 12.5 cm)
                    </td>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      $12 – $22+ / ft²
                    </td>
                    <td className="border-b p-2.5">
                      Integral color, release agent, stamping mats, and acrylic sealer
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-800">
                  <tr>
                    <th scope="col" className="border-b p-2.5">Slab Size / Volume</th>
                    <th scope="col" className="border-b p-2.5">Order Vol (+10% Waste)</th>
                    <th scope="col" className="border-b p-2.5">Ready-Mix Material Only</th>
                    <th scope="col" className="border-b p-2.5">Est. Installed Total</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      10×10 ft Pad (4&quot; thick)
                    </th>
                    <td className="border-b p-2.5 font-mono">1.36 yd³</td>
                    <td className="border-b p-2.5 font-mono">$210 + short-load</td>
                    <td className="border-b p-2.5 font-semibold text-slate-900">
                      $600 – $1,000
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      12×20 ft Slab (4&quot; thick)
                    </th>
                    <td className="border-b p-2.5 font-mono">3.26 yd³</td>
                    <td className="border-b p-2.5 font-mono">$505</td>
                    <td className="border-b p-2.5 font-semibold text-slate-900">
                      $1,440 – $2,400
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      20×20 ft Patio / Garage (4&quot; thick)
                    </th>
                    <td className="border-b p-2.5 font-mono">5.43 yd³</td>
                    <td className="border-b p-2.5 font-mono">$842</td>
                    <td className="border-b p-2.5 font-semibold text-slate-900">
                      $2,400 – $4,000
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      40 Cubic Yards (Bulk Pour)
                    </th>
                    <td className="border-b p-2.5 font-mono">40 yd³</td>
                    <td className="border-b p-2.5 font-mono">$5,400 – $7,400</td>
                    <td className="border-b p-2.5 font-semibold text-slate-900">
                      $19,000 – $32,000
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="p-2.5 font-semibold">
                      15 Cubic Meters (Metric Pour)
                    </th>
                    <td className="p-2.5 font-mono">15 m³</td>
                    <td className="p-2.5 font-mono">$2,625 – $3,600</td>
                    <td className="p-2.5 font-semibold text-slate-900">
                      $9,000 – $15,000
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section id="budgeting-tips" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 text-xl font-bold text-slate-950">
              Budgeting and ready-mix ordering tips
            </h2>
            <p className="mb-3 text-sm leading-relaxed text-slate-700">
              Keep your concrete pour on budget and avoid unexpected charges at delivery:
            </p>
            <ul className="mb-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
              <li>
                <strong>Check minimum load thresholds:</strong> orders under 3 to 5 cubic yards frequently carry short-load fees; combining a patio and walkway pour into one truckload often saves money.
              </li>
              <li>
                <strong>Account for sub-base &amp; reinforcement:</strong> budget separately for crushed gravel base, forms, rebar/mesh, and control joint cutting.
              </li>
              <li>
                <strong>Verify truck access:</strong> if the ready-mix chute cannot reach the forms, factor in wheelbarrow labor or a concrete line/boom pump.
              </li>
              <li>
                <strong>Round up order volume:</strong> ready-mix plants typically sell in 0.25 or 0.5 cubic yard increments—running half a yard short costs far more than ordering a small buffer.
              </li>
            </ul>
          </section>

          <section id="worked-example" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Calculator className="h-5 w-5 text-red-600" /> Worked Example:
              20 ft × 10 ft Slab (4 in Thick) at $155/yd³
            </h2>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <p className="mb-3 text-sm text-slate-700">
                Suppose you are pouring a{" "}
                <strong>20 ft × 10 ft concrete slab at 4 inches thick</strong> with{" "}
                <strong>10% waste</strong>, concrete at <strong>$155/yd³</strong>, labor at{" "}
                <strong>$4.50/ft²</strong>, and a <strong>$125 delivery fee</strong>:
              </p>
              <ul className="space-y-1.5 font-mono text-xs text-slate-800 sm:text-sm">
                <li>• Surface area = 20.0 ft × 10.0 ft = <strong>200.0 ft²</strong></li>
                <li>• Thickness = 4 ÷ 12 = <strong>0.3333 ft</strong></li>
                <li>• Base volume = 200.0 × 0.3333 = <strong>66.67 ft³</strong> (<strong>2.469 yd³</strong>)</li>
                <li>• Waste allowance (10%) = 2.469 × 0.10 = <strong>0.247 yd³</strong></li>
                <li>• Order volume = 2.469 + 0.247 = <strong>2.716 yd³</strong> (<strong>73.33 ft³</strong> / <strong>2.077 m³</strong>)</li>
                <li>• Concrete material cost = 2.716 yd³ × $155.00 = <strong>$420.99</strong></li>
                <li>• Labor &amp; finishing cost = 200.0 ft² × $4.50 = <strong>$900.00</strong></li>
                <li>• Delivery / short-load fee = <strong>$125.00</strong></li>
                <li>• Total estimated project cost = $420.99 + $900.00 + $125.00 = <strong>$1,445.99</strong> (<strong>$7.23/ft²</strong>)</li>
              </ul>
              <p className="mt-3 text-xs text-slate-600">
                Illustrative only. Confirm local ready-mix rates, PSI mix pricing, and contractor bids before ordering.
              </p>
            </div>
          </section>

          <section id="cost" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 text-xl font-bold text-slate-950">
              Planning sub-base gravel, sand, and bag counts
            </h2>
            <p className="text-sm leading-relaxed text-slate-700">
              Need to price the compacted stone sub-base under your slab or compare DIY bag counts? Use our{" "}
              <Link href="/concrete/gravel-calculator" className={linkClass}>
                Gravel Calculator
              </Link>
              ,{" "}
              <Link href="/concrete/sand-calculator" className={linkClass}>
                Sand Calculator
              </Link>
              , or{" "}
              <Link href="/concrete/concrete-bag-calculator" className={linkClass}>
                Concrete Bag Calculator
              </Link>{" "}
              for exact material quantities.
            </p>
          </section>

          <section id="faq" className="mb-10 scroll-mt-6">
            <div className="mb-4 flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-red-600" />
              <h2 className="text-xl font-bold text-slate-950">
                Concrete Cost Calculator FAQs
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
              Calculate exact concrete volumes for specific pours with our{" "}
              <Link
                href="/concrete/concrete-slab-calculator"
                className={linkClass}
              >
                Concrete Slab Calculator
              </Link>{" "}
              or{" "}
              <Link
                href="/concrete/concrete-driveway-calculator"
                className={linkClass}
              >
                Concrete Driveway Calculator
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