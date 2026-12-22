import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata, resolveSiteUrl } from "@/lib/seo";
import ConcreteWeightCalculatorClient from "./concrete-weight-calculator-client";
import { ConcreteWeightVisual } from "./concrete-weight-calculator-visuals";
import {
  BookOpen,
  ChevronRight,
  HelpCircle,
  Home,
  Calculator,
  CheckCircle2,
  ArrowRight,
  Ruler,
  Scale,
} from "lucide-react";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const SITE_URL = resolveSiteUrl();
const CURRENT_PATH = "/concrete/concrete-weight-calculator";
const PAGE_URL = `${SITE_URL}${CURRENT_PATH}`;
const MODIFIED_DATE = "2026-12-22";

const PAGE_TITLE =
  "Concrete Weight Calculator – Calculate Concrete Weight (lb, Tons & kg)";
const PAGE_DESCRIPTION =
  "Use our free concrete weight calculator to calculate concrete weight and calculate weight of concrete for slabs, footings, and pours in lb, tons, and kg.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: CURRENT_PATH,
  keywords: [
    "concrete weight calculator",
    "calculate concrete weight",
    "calculate weight of concrete",
    "weight of concrete calculator",
    "calculating weight of concrete",
    "how to calculate concrete weight",
    "how do you calculate the weight of concrete",
    "how to calculate unit weight of concrete",
    "weight of 1 yard of concrete",
    "concrete density lb per cubic yard",
    "concrete weight in kg",
  ],
});

const linkClass =
  "font-semibold text-red-600 underline decoration-red-300 underline-offset-2 hover:text-red-800";
const cardLinkClass =
  "group flex items-center justify-between rounded-lg border border-slate-200 bg-white p-3 font-semibold text-sm text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-red-300 hover:text-red-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500";

const RELATED_CALCULATORS = [
  { name: "Concrete Calculator", href: "/concrete/concrete-calculator" },
  { name: "Concrete Volume Calculator", href: "/concrete/concrete-volume-calculator" },
  { name: "Concrete Slab Calculator", href: "/concrete/concrete-slab-calculator" },
  { name: "Concrete Yard Calculator", href: "/concrete/concrete-yard-calculator" },
  { name: "Concrete Bag Calculator", href: "/concrete/concrete-bag-calculator" },
  { name: "Concrete Cost Calculator", href: "/concrete/concrete-cost-calculator" },
  { name: "Concrete Mix Calculator", href: "/concrete/concrete-mix-calculator" },
  { name: "Gravel Calculator", href: "/concrete/gravel-calculator" },
  { name: "Sand Calculator", href: "/concrete/sand-calculator" },
  { name: "Flow Fill Calculator", href: "/concrete/flow-fill-calculator" },
  { name: "Concrete Driveway Calculator", href: "/concrete/concrete-driveway-calculator" },
  { name: "Concrete Patio Calculator", href: "/concrete/concrete-patio-calculator" },
  { name: "Concrete Wall Calculator", href: "/concrete/concrete-wall-calculator" },
];

const FAQS = [
  {
    question: "How to calculate concrete weight and how do you calculate the weight of concrete?",
    answer:
      "To calculate concrete weight, multiply the concrete volume by its density: Weight = Volume × Density. For a slab in feet and inches, find volume in cubic yards using [Length (ft) × Width (ft) × (Thickness in ÷ 12)] ÷ 27, then multiply by ~4,050 lb/yd³ for pounds.",
  },
  {
    question: "How to calculate unit weight of concrete?",
    answer:
      "Unit weight (density) of concrete is mass or weight per unit volume (such as lb/ft³, lb/yd³, or kg/m³). Standard normal-weight concrete has a unit weight of about 150 lb/ft³ (4,050 lb/yd³ or ~2,400 kg/m³), while lightweight concrete is lower depending on aggregate type and air content.",
  },
  {
    question: "How much does 1 cubic yard of concrete weigh?",
    answer:
      "Standard normal-weight concrete weighs approximately 4,050 lb per cubic yard (about 2.025 short tons, 150 lb per cubic foot, or ~1,837 kg / ~2,400 kg per cubic meter), depending on mix proportions, aggregate density, and moisture.",
  },
  {
    question: "How much does a 4-inch concrete slab weigh per square foot?",
    answer:
      "A 4-inch (0.333 ft) normal-weight concrete slab at ~150 lb/ft³ weighs about 50 lb per square foot (150 × 4 ÷ 12 = 50 lb/ft², or roughly 244 kg/m² for a 10 cm slab at 2,400 kg/m³).",
  },
  {
    question: "Why does concrete weight matter for hauling, trailers, and structures?",
    answer:
      "Concrete is heavy, so checking total weight helps prevent exceeding vehicle, trailer, or axle payload limits and supports structural dead-load and sub-base bearing checks.",
  },
  {
    question: "Does lightweight concrete weigh less than normal-weight concrete?",
    answer:
      "Yes. Lightweight concrete typically ranges from about 2,400 to 3,200 lb/yd³ (roughly 1,440 to 1,900 kg/m³) depending on lightweight aggregates and air content, making it useful where reducing dead load is important.",
  },
  {
    question: "Can I enter a known cubic yard or cubic meter volume directly?",
    answer:
      "Yes. Switch the Input Method toggle to Known Volume and enter your concrete volume in cubic yards or cubic meters, adjust density if needed, and click Calculate Weight.",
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
        name: "Concrete Weight Calculator",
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
            name: "Concrete Weight Calculator",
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
    <ConcreteWeightCalculatorClient
      initialMode={getParam(resolvedParams, "mode")}
      initialDim1={getParam(resolvedParams, "l")}
      initialDim2={getParam(resolvedParams, "w")}
      initialDim3={getParam(resolvedParams, "d")}
      initialVol={getParam(resolvedParams, "vol")}
      initialDensity={getParam(resolvedParams, "rho")}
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
              Concrete Weight Calculator
            </li>
          </ol>
        </nav>

        <header className="mb-6 max-w-3xl">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-red-600">
            Free Construction Calculator
          </p>

          <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Concrete Weight Calculator
          </h1>
          <p className="text-base leading-relaxed text-slate-700">
            Use this weight of concrete calculator to calculate concrete weight and
            calculate weight of concrete for slabs, footings, and pours in pounds (lb),
            short tons, and kilograms (kg).
          </p>
        </header>

        <section id="calculator" className="mb-12 scroll-mt-6">
          <Suspense
            fallback={
              <div className="grid animate-pulse gap-5 lg:grid-cols-12">
                <div className="h-[560px] rounded-2xl border bg-white p-4 lg:col-span-5" />
                <div className="h-[560px] rounded-2xl border bg-slate-50/80 p-4 lg:col-span-7" />
              </div>
            }
          >
            <CalculatorWithParams searchParams={searchParams} />
          </Suspense>
        </section>

          <div className="mb-8">
            <ConcreteWeightVisual />
          </div>

        <section
          aria-labelledby="quick-answer-heading"
          className="mb-8 rounded-xl border border-red-200 bg-red-50/60 p-4 shadow-sm sm:p-5"
        >
          <h2
            id="quick-answer-heading"
            className="mb-2 flex items-center gap-2 text-base font-bold text-slate-950"
          >
            <CheckCircle2 className="h-4 w-4 text-red-600" /> How much does concrete weigh?
          </h2>
          <p className="text-base font-medium leading-relaxed text-slate-800">
            Standard normal-weight concrete weighs about <strong>4,050 lb per cubic yard</strong>{" "}
            (roughly 150 lb/ft³) or around <strong>2,400 kg per cubic meter</strong>.
          </p>
        </section>

        <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <section id="how-to-calculate" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Calculator className="h-5 w-5 text-red-600" /> How to Calculate Concrete Weight (Formula &amp; Examples)
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-slate-700">
              When calculating weight of concrete, first find volume from slab or pour dimensions
              (or enter a known volume), apply any allowance percentage, and multiply by your
              concrete density or unit weight.
            </p>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-700">
                Weight formula
              </p>
              <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-800 sm:text-sm">
{`Volume (yd³) = [Length (ft) × Width (ft) × (Thickness in ÷ 12) ÷ 27] × (1 + Allowance %)
Weight (lb) = Volume (yd³) × Density (lb/yd³)
Weight (kg) = Weight (lb) ÷ 2.20462262`}
              </pre>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              <strong>Metric formula:</strong> Volume (m³) = Length (m) × Width (m) × (Thickness cm ÷ 100) × (1 + Allowance %), and Weight (kg) = Volume (m³) × Density (kg/m³).
            </p>
          </section>

          <section id="density-guide" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Ruler className="h-5 w-5 text-red-600" /> Concrete Density &amp; Slab Weight Benchmarks
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-slate-700">
              Use these reference values when estimating loads, hauling capacity, or slab weight.
            </p>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-800">
                  <tr>
                    <th scope="col" className="border-b p-2.5">Material / Slab Type</th>
                    <th scope="col" className="border-b p-2.5">Imperial Reference</th>
                    <th scope="col" className="border-b p-2.5">Metric Reference</th>
                    <th scope="col" className="border-b p-2.5">Notes</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      Normal-Weight Concrete
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      ~4,050 lb/yd³ (~150 lb/ft³)
                    </td>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      ~2,400 kg/m³
                    </td>
                    <td className="border-b p-2.5">
                      Standard ready-mix for slabs, driveways, and footings
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      4-Inch Slab Surface Weight
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      ~50 lb / ft²
                    </td>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      ~244 kg / m² (10 cm)
                    </td>
                    <td className="border-b p-2.5">
                      Increases proportionally as slab thickness increases
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="p-2.5 font-semibold">
                      Lightweight Concrete
                    </th>
                    <td className="p-2.5 font-mono text-red-600">
                      ~2,400 – 3,200 lb/yd³
                    </td>
                    <td className="p-2.5 font-mono text-red-600">
                      ~1,440 – 1,900 kg/m³
                    </td>
                    <td className="p-2.5">
                      Varies with lightweight aggregate and air entrainment
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section id="common-weights" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Scale className="h-5 w-5 text-red-600" /> Quick Concrete Weight Reference Chart
            </h2>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-800">
                  <tr>
                    <th scope="col" className="border-b p-2.5">Pour / Slab Size</th>
                    <th scope="col" className="border-b p-2.5">Volume</th>
                    <th scope="col" className="border-b p-2.5">Weight (lb / Tons)</th>
                    <th scope="col" className="border-b p-2.5">Weight (kg)</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      1 Cubic Foot
                    </th>
                    <td className="border-b p-2.5 font-mono">1.00 ft³</td>
                    <td className="border-b p-2.5 font-mono">150 lb (0.075 tons)</td>
                    <td className="border-b p-2.5 font-mono">68.0 kg</td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      1 Cubic Yard
                    </th>
                    <td className="border-b p-2.5 font-mono">1.00 yd³</td>
                    <td className="border-b p-2.5 font-mono">4,050 lb (2.025 tons)</td>
                    <td className="border-b p-2.5 font-mono">1,837.0 kg</td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      10 × 10 ft Slab (4 in)
                    </th>
                    <td className="border-b p-2.5 font-mono">1.23 yd³</td>
                    <td className="border-b p-2.5 font-mono">5,000 lb (2.50 tons)</td>
                    <td className="border-b p-2.5 font-mono">2,268.0 kg</td>
                  </tr>
                  <tr>
                    <th scope="row" className="p-2.5 font-semibold">
                      20 × 20 ft Driveway (4 in)
                    </th>
                    <td className="p-2.5 font-mono">4.94 yd³</td>
                    <td className="p-2.5 font-mono">20,000 lb (10.0 tons)</td>
                    <td className="p-2.5 font-mono">9,071.8 kg</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

                    <section
            id="unit-weight-reference"
            data-seo-upgrade-2026-12-22="true"
            className="mb-10 scroll-mt-6"
          >
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Scale className="h-5 w-5 text-red-600" /> Plain vs. Reinforced Slab Weight &amp; Container Weights
            </h2>
            <p className="mb-4 text-sm leading-6 text-slate-700">
              Structural engineers and ready-mix plants separate plain unreinforced concrete (<strong>145 lb/ft³</strong> or <strong>3,915 lb/yd³</strong>) from steel-reinforced concrete with rebar or wire mesh (<strong>150 lb/ft³</strong> or <strong>4,050 lb/yd³</strong>). As a quick rule of thumb grounded in ASCE 7 Table C3.1-2, normal-weight reinforced concrete adds roughly <strong>12.5 psf per inch of thickness</strong> (Eurocode 1 uses <strong>24–25 kN/m³</strong>).
            </p>
            <div className="mb-5 overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-800">
                  <tr>
                    <th scope="col" className="border-b p-2.5">Slab Thickness</th>
                    <th scope="col" className="border-b p-2.5">Plain (145 pcf)</th>
                    <th scope="col" className="border-b p-2.5">Rebar / Mesh (150 pcf)</th>
                    <th scope="col" className="border-b p-2.5">Per 100 sq ft (150 pcf)</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">4 inches</th>
                    <td className="border-b p-2.5 font-mono">48.3 psf</td>
                    <td className="border-b p-2.5 font-mono">50.0 psf</td>
                    <td className="border-b p-2.5 font-mono">5,000 lb (2.50 tons)</td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">6 inches</th>
                    <td className="border-b p-2.5 font-mono">72.5 psf</td>
                    <td className="border-b p-2.5 font-mono">75.0 psf</td>
                    <td className="border-b p-2.5 font-mono">7,500 lb (3.75 tons)</td>
                  </tr>
                  <tr>
                    <th scope="row" className="p-2.5 font-semibold">8 inches</th>
                    <td className="p-2.5 font-mono">96.7 psf</td>
                    <td className="p-2.5 font-mono">100.0 psf</td>
                    <td className="p-2.5 font-mono">10,000 lb (5.00 tons)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mb-5 overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-800">
                  <tr>
                    <th scope="col" className="border-b p-2.5">Bucket / Pail Size</th>
                    <th scope="col" className="border-b p-2.5">Approx. Wet Concrete Weight</th>
                    <th scope="col" className="border-b p-2.5">Quick Hauling Note</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">1-gallon pail</th>
                    <td className="border-b p-2.5 font-mono">19.4 lb</td>
                    <td className="border-b p-2.5">Easy one-hand carry for small patch pours</td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">2-gallon pail</th>
                    <td className="border-b p-2.5 font-mono">38.8 lb</td>
                    <td className="border-b p-2.5">Similar to carrying a small bag of mortar</td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">3.5-gallon bucket</th>
                    <td className="border-b p-2.5 font-mono">67.8 lb</td>
                    <td className="border-b p-2.5">Close to lifting a 60–80 lb dry concrete bag</td>
                  </tr>
                  <tr>
                    <th scope="row" className="p-2.5 font-semibold">5-gallon bucket</th>
                    <td className="p-2.5 font-mono">96.9 lb</td>
                    <td className="p-2.5">Roughly 41 buckets equal 1 cubic yard (1.837 metric tonnes)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
              <p className="mb-2 font-semibold text-slate-900">
                Unit weight benchmarks by mix type (ACI 318 &amp; NRMCA references)
              </p>
              <p className="mb-2">
                <strong>Lightweight concrete:</strong> ~110 pcf &nbsp;|&nbsp; <strong>Typical pre-mixed bag concrete:</strong> ~133 pcf &nbsp;|&nbsp; <strong>Normal-weight reinforced concrete:</strong> ~150 pcf (2.025 US short tons / 1.837 metric tonnes per yd³).
              </p>
              <p>
                Planning a specific slab size? Check our worked guides for{" "}
                <Link href="/guides/how-much-concrete-for-a-10x10-slab" className={linkClass}>
                  10×10 concrete slab volume &amp; weight
                </Link>{" "}
                and{" "}
                <Link href="/guides/20x20-concrete-slab-cost" className={linkClass}>
                  20×20 garage slab cost &amp; load planning
                </Link>
                .
              </p>
            </div>
          </section>

<section id="hauling-tips" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Scale className="h-5 w-5 text-red-600" /> Hauling and load-planning checklist
            </h2>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-700">
              <li>
                <strong>Check payload vs. GVWR:</strong> compare total concrete or bagged weight against vehicle and trailer payload capacity, not gross weight alone.
              </li>
              <li>
                <strong>Account for moisture and reinforcement:</strong> damp aggregates, freshly mixed concrete, and steel rebar can add weight beyond nominal estimates.
              </li>
              <li>
                <strong>Verify ground and slab support:</strong> ensure supporting soil, compacted base, or framing is rated for the expected load.
              </li>
            </ul>
          </section>

          <section id="worked-example" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Calculator className="h-5 w-5 text-red-600" /> Worked Example:
              12 ft × 10 ft Slab (4 in Thick) at 4,050 lb/yd³
            </h2>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <p className="mb-3 text-sm text-slate-700">
                For a <strong>12 ft × 10 ft concrete slab at 4 inches thick</strong> at{" "}
                <strong>4,050 lb/yd³</strong>:
              </p>
              <ul className="space-y-1.5 font-mono text-xs text-slate-800 sm:text-sm">
                <li>• Volume = (12.0 × 10.0 × 4 ÷ 12) ÷ 27 = <strong>1.481 yd³</strong> (<strong>40.0 ft³</strong> / <strong>1.133 m³</strong>)</li>
                <li>• Weight (lb) = 1.481 × 4,050 = <strong>6,000.0 lb</strong> (<strong>3.00 short tons</strong>)</li>
                <li>• Weight (kg) = 6,000.0 ÷ 2.20462262 = <strong>2,721.6 kg</strong> (<strong>2.72 metric tons</strong>)</li>
              </ul>
            </div>
          </section>

          <section id="volume-cost-links" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 text-xl font-bold text-slate-950">
              Volume, mix proportions, and cost estimation
            </h2>
            <p className="text-sm leading-relaxed text-slate-700">
              Calculate slab or pour volume first with our{" "}
              <Link href="/concrete/concrete-volume-calculator" className={linkClass}>
                Concrete Volume Calculator
              </Link>{" "}
              or{" "}
              <Link href="/concrete/concrete-slab-calculator" className={linkClass}>
                Concrete Slab Calculator
              </Link>
              , check mix ingredients via the{" "}
              <Link href="/concrete/concrete-mix-calculator" className={linkClass}>
                Concrete Mix Calculator
              </Link>
              , or budget with the{" "}
              <Link href="/concrete/concrete-cost-calculator" className={linkClass}>
                Concrete Cost Calculator
              </Link>
              .
            </p>
          </section>

          <section id="faq" className="mb-10 scroll-mt-6">
            <div className="mb-4 flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-red-600" />
              <h2 className="text-xl font-bold text-slate-950">
                Concrete Weight Calculator FAQs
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
              Explore related concrete tools including our{" "}
              <Link
                href="/concrete/concrete-bag-calculator"
                className={linkClass}
              >
                Concrete Bag Calculator
              </Link>{" "}
              and{" "}
              <Link
                href="/concrete/concrete-yard-calculator"
                className={linkClass}
              >
                Concrete Yard Calculator
              </Link>
              , or browse our{" "}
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