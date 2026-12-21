import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata, resolveSiteUrl } from "@/lib/seo";
import ConcreteMixCalculatorClient from "./concrete-mix-calculator-client";
import { ConcreteMixVisual } from "./concrete-mix-calculator-visuals";
import {
  BookOpen,
  ChevronRight,
  HelpCircle,
  Home,
  Calculator,
  CheckCircle2,
  ArrowRight,
  Ruler,
  Layers,
} from "lucide-react";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const SITE_URL = resolveSiteUrl();
const CURRENT_PATH = "/concrete/concrete-mix-calculator";
const PAGE_URL = `${SITE_URL}${CURRENT_PATH}`;
const MODIFIED_DATE = "2026-12-15";

const PAGE_TITLE =
  "Concrete Mix Calculator | Cement, Sand & Gravel Ratio by Volume";
const PAGE_DESCRIPTION =
  "Calculate exact cement, sand, and gravel quantities using concrete mix ratio by volume (1:2:3, 1:2:4, 1:1.5:3, 1:3:6), 1.54 dry volume factor, and waste.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: CURRENT_PATH,
  keywords: [
    "concrete mix calculator",
    "cement sand gravel ratio",
    "concrete mix ratio by volume",
    "1 2 3 concrete mix ratio",
    "1 2 4 concrete mix ratio",
    "1 1.5 3 concrete mix ratio",
    "concrete dry volume factor 1.54",
    "how much cement sand gravel for concrete slab",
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
  { name: "Concrete Weight Calculator", href: "/concrete/concrete-weight-calculator" },
  { name: "Concrete Cost Calculator", href: "/concrete/concrete-cost-calculator" },
  { name: "Sand Calculator", href: "/concrete/sand-calculator" },
  { name: "Gravel Calculator", href: "/concrete/gravel-calculator" },
  { name: "Concrete Wall Calculator", href: "/concrete/concrete-wall-calculator" },
  { name: "Concrete Column Calculator", href: "/concrete/concrete-column-calculator" },
  { name: "Concrete Stairs Calculator", href: "/concrete/concrete-stairs-calculator" },
  { name: "Flow Fill Calculator", href: "/concrete/flow-fill-calculator" },
];

const FAQS = [
  {
    question: "What is the best concrete mix ratio for slabs, patios, and footings?",
    answer:
      "A 1:2:3 cement, sand, and gravel ratio (~3,000 PSI) is the most popular general-purpose structural mix for residential slabs, driveways, and garage floors. A 1:2:4 mix (~2,500 PSI) is widely used for patios, walkways, and standard footings, while 1:1.5:3 (~3,500–4,000 PSI) suits heavy beams and columns, and 1:3:6 is used for lean sub-bases.",
  },
  {
    question:
      "What is the standard cement, sand, and gravel ratio by volume for 1 cubic yard of concrete?",
    answer:
      "Using the 1.54 dry volume factor (41.58 ft³ dry materials per 1 yd³ wet concrete), a 1:2:3 mix needs 6.93 ft³ cement (~7.0 bags of 94 lb), 13.86 ft³ sand (0.51 yd³), and 20.79 ft³ gravel (0.77 yd³). A 1:2:4 mix needs 5.94 ft³ cement (~6.0 bags), 11.88 ft³ sand (0.44 yd³), and 23.76 ft³ gravel (0.88 yd³).",
  },
  {
    question: "Why is dry volume multiplied by 1.54 in concrete mix calculations?",
    answer:
      "Dry cement, sand, and gravel particles contain microscopic and inter-particle air voids. When mixed with water and compacted into forms, those voids close up and the mixture shrinks, so roughly 1.54 times the finished wet volume of dry ingredients is needed.",
  },
  {
    question: "How do I calculate cement, sand, and gravel from a mix ratio?",
    answer:
      "First compute wet volume (Length × Width × Thickness) and apply a 5%–10% waste allowance. Multiply by 1.54 to get dry volume, add the ratio numbers together to get total parts, and multiply dry volume by (each ingredient's part ÷ total parts).",
  },
  {
    question: "Why should I add a 5% to 10% waste allowance to concrete mix estimates?",
    answer:
      "Uneven subgrade excavation, slight formwork bowing, spillage during mixing, and residual material left in mixers or wheelbarrows increase actual material needs. Adding 5% to 10% prevents running short mid-pour.",
  },
  {
    question: "How does water affect concrete mix strength?",
    answer:
      "Too much water lowers concrete compressive strength, increases shrinkage cracking, and causes bleeding or surface dusting. Use only enough clean water to achieve workable consistency for your placing and finishing method.",
  },
  {
    question: "Should I use volume proportions or weight proportions for concrete?",
    answer:
      "Volume batching (such as 1:2:3 or 1:2:4) is practical for small site mixes and estimating material quantities, while structural specifications and ready-mix batch plants rely on weight-based mix designs and water-cement ratios for consistent strength.",
  },
  {
    question: "How many bags of cement do I need for a concrete mix?",
    answer:
      "Divide the required cement volume by single-bag yield or multiply cement volume by cement bulk density (~1,440 kg/m³ or ~94 lb/ft³) and divide by bag weight (such as 50 kg or 94 lb), then round up to whole bags.",
  },
  {
    question: "Can I enter an already-known cubic yard or cubic meter volume?",
    answer:
      "Yes. Switch the Input Method toggle to Known Volume and enter your concrete volume in cubic yards (yd³) or cubic meters (m³), choose your mix ratio and waste percentage, and click Calculate Mix.",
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
        name: "Concrete Mix Calculator",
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
            name: "Concrete Mix Calculator",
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
    <ConcreteMixCalculatorClient
      initialMode={getParam(resolvedParams, "mode")}
      initialDim1={getParam(resolvedParams, "l")}
      initialDim2={getParam(resolvedParams, "w")}
      initialDim3={getParam(resolvedParams, "d")}
      initialVol={getParam(resolvedParams, "vol")}
      initialRatio={getParam(resolvedParams, "ratio")}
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
              Concrete Mix Calculator
            </li>
          </ol>
        </nav>

        <header className="mb-6 max-w-3xl">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-red-600">
            Free Construction Calculator
          </p>

          <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Concrete Mix Calculator
          </h1>
          <p className="text-base leading-relaxed text-slate-700">
            Calculate cement, sand, and gravel quantities for slabs and pours
            using standard concrete mix ratios by volume (1:2:3, 1:2:4,
            1:1.5:3, 1:3:6), waste allowance, and the 1.54 dry-volume factor.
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
            <ConcreteMixVisual />
          </div>

        <section
          aria-labelledby="quick-answer-heading"
          className="mb-8 rounded-xl border border-red-200 bg-red-50/60 p-4 shadow-sm sm:p-5"
        >
          <h2
            id="quick-answer-heading"
            className="mb-2 flex items-center gap-2 text-base font-bold text-slate-950"
          >
            <CheckCircle2 className="h-4 w-4 text-red-600" /> How do you
            calculate cement, sand, and gravel ratio by volume?
          </h2>
          <p className="text-base font-medium leading-relaxed text-slate-800">
            Find your wet concrete volume (including waste), multiply by{" "}
            <strong>1.54</strong> for dry material volume, add the ratio parts
            together, and multiply dry volume by each ingredient&apos;s share
            (for example, 1/6 cement, 2/6 sand, and 3/6 gravel for a{" "}
            <strong>1:2:3 mix</strong>, or 1/7, 2/7, and 4/7 for a{" "}
            <strong>1:2:4 mix</strong>).
          </p>
        </section>

        <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <section id="how-to-calculate" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Calculator className="h-5 w-5 text-red-600" /> How to calculate
              cement, sand, and gravel
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-slate-700">
              Dry ingredients occupy more total volume before mixing than cured
              concrete because sand and gravel pack tightly and cement fills
              remaining voids.
            </p>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-700">
                Concrete mix ratio by volume formula
              </p>
              <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-800 sm:text-sm">
{`Wet Volume (yd³) = [Length (ft) × Width (ft) × (Thickness in ÷ 12) ÷ 27] × (1 + Waste %)
Dry Volume (yd³) = Wet Volume (yd³) × 1.54
Total Parts = Cement Part + Sand Part + Gravel Part
Cement Volume = Dry Volume × (Cement Part ÷ Total Parts)
Sand Volume = Dry Volume × (Sand Part ÷ Total Parts)
Gravel Volume = Dry Volume × (Gravel Part ÷ Total Parts)`}
              </pre>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              <strong>Metric formula:</strong> Wet Volume (m³) = Length (m) ×
              Width (m) × (Thickness cm ÷ 100) × (1 + Waste %), and Dry Volume
              (m³) = Wet Volume × 1.54.
            </p>
          </section>

          <section id="mix-ratios-guide" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Ruler className="h-5 w-5 text-red-600" /> Standard Cement, Sand
              &amp; Gravel Ratios (By Volume)
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-slate-700">
              Match your concrete mix ratio to structural demands, exposure
              conditions, and element thickness.
            </p>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-800">
                  <tr>
                    <th scope="col" className="border-b p-2.5">Mix Ratio</th>
                    <th scope="col" className="border-b p-2.5">Total Parts</th>
                    <th scope="col" className="border-b p-2.5">Cement Share</th>
                    <th scope="col" className="border-b p-2.5">Approx. Strength</th>
                    <th scope="col" className="border-b p-2.5">Typical Application</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-mono font-semibold text-red-600">
                      1 : 2 : 3
                    </th>
                    <td className="border-b p-2.5 font-mono">6</td>
                    <td className="border-b p-2.5 font-mono">16.7%</td>
                    <td className="border-b p-2.5">~3,000 PSI (M20)</td>
                    <td className="border-b p-2.5">
                      Structural slabs, driveways, garage floors, exterior patios
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-mono font-semibold text-red-600">
                      1 : 2 : 4
                    </th>
                    <td className="border-b p-2.5 font-mono">7</td>
                    <td className="border-b p-2.5 font-mono">14.3%</td>
                    <td className="border-b p-2.5">~2,500 PSI (M15)</td>
                    <td className="border-b p-2.5">
                      Standard slabs, patios, walkways, and general footings
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-mono font-semibold text-red-600">
                      1 : 1.5 : 3
                    </th>
                    <td className="border-b p-2.5 font-mono">5.5</td>
                    <td className="border-b p-2.5 font-mono">18.2%</td>
                    <td className="border-b p-2.5">~3,500–4,000 PSI (M25)</td>
                    <td className="border-b p-2.5">
                      Heavy-duty structural beams, lintels, columns, and driveways
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="p-2.5 font-mono font-semibold text-red-600">
                      1 : 3 : 6
                    </th>
                    <td className="p-2.5 font-mono">10</td>
                    <td className="p-2.5 font-mono">10.0%</td>
                    <td className="p-2.5">~1,500–2,000 PSI (M10)</td>
                    <td className="p-2.5">
                      Lean concrete, blinding layers, and non-structural sub-base fill
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section id="per-yard-quantities" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 text-xl font-bold text-slate-950">
              Cement, sand &amp; gravel per 1 cubic yard (1 yd³) and 1 cubic
              meter (1 m³)
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-slate-700">
              Quick dry-material reference per unit of wet concrete (using the
              1.54 dry volume factor, before site waste):
            </p>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-800">
                  <tr>
                    <th scope="col" className="border-b p-2.5">Ratio (C:S:G)</th>
                    <th scope="col" className="border-b p-2.5">
                      Per 1 yd³ (94 lb Bags / Sand / Gravel)
                    </th>
                    <th scope="col" className="border-b p-2.5">
                      Per 1 m³ (50 kg Bags / Sand / Gravel)
                    </th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-mono font-semibold text-red-600">
                      1 : 2 : 3
                    </th>
                    <td className="border-b p-2.5">
                      7.0 bags (6.93 ft³) · 0.51 yd³ sand · 0.77 yd³ gravel
                    </td>
                    <td className="border-b p-2.5">
                      7.4 bags (370 kg) · 0.51 m³ sand · 0.77 m³ gravel
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-mono font-semibold text-red-600">
                      1 : 2 : 4
                    </th>
                    <td className="border-b p-2.5">
                      6.0 bags (5.94 ft³) · 0.44 yd³ sand · 0.88 yd³ gravel
                    </td>
                    <td className="border-b p-2.5">
                      6.3 bags (317 kg) · 0.44 m³ sand · 0.88 m³ gravel
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="p-2.5 font-mono font-semibold text-red-600">
                      1 : 1.5 : 3
                    </th>
                    <td className="p-2.5">
                      7.6 bags (7.56 ft³) · 0.42 yd³ sand · 0.84 yd³ gravel
                    </td>
                    <td className="p-2.5">
                      8.1 bags (403 kg) · 0.42 m³ sand · 0.84 m³ gravel
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section id="mixing-tips" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Layers className="h-5 w-5 text-red-600" /> Best practices for
              mixing and batching concrete
            </h2>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-700">
              <li>
                <strong>Control water carefully:</strong> add water gradually so
                the mix stays workable without becoming soupy, which reduces
                strength and increases cracking.
              </li>
              <li>
                <strong>Use clean, well-graded aggregates:</strong> washed sand
                and clean gravel free of silt, clay, or organic debris bond
                better with cement paste.
              </li>
              <li>
                <strong>Include a waste buffer:</strong> 5% to 10% extra helps
                absorb subgrade irregularities, form movement, and minor
                spillage.
              </li>
              <li>
                <strong>Cure consistently:</strong> keep placed concrete moist or
                sealed during early curing so hydration continues properly.
              </li>
            </ul>
          </section>

          <section id="worked-example" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Calculator className="h-5 w-5 text-red-600" /> Worked Example: 20
              ft × 10 ft Slab (4 in Thick) with a 1:2:4 Mix &amp; 10% Waste
            </h2>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <p className="mb-3 text-sm text-slate-700">
                For a <strong>20 ft × 10 ft slab at 4 inches thick</strong>{" "}
                using a <strong>1:2:4 mix</strong> and{" "}
                <strong>10% waste</strong>:
              </p>
              <ul className="space-y-1.5 font-mono text-xs text-slate-800 sm:text-sm">
                <li>
                  • Base volume = (20.0 × 10.0 × 4 ÷ 12) ÷ 27 ={" "}
                  <strong>2.469 yd³</strong>
                </li>
                <li>
                  • Wet volume (with 10% waste) = 2.469 × 1.10 ={" "}
                  <strong>2.716 yd³</strong>
                </li>
                <li>
                  • Dry volume (× 1.54) = 2.716 × 1.54 ={" "}
                  <strong>4.183 yd³</strong> (1 + 2 + 4 = 7 parts)
                </li>
                <li>
                  • Cement (1 ÷ 7) = 4.183 × (1 ÷ 7) ={" "}
                  <strong>0.598 yd³</strong>
                </li>
                <li>
                  • Sand (2 ÷ 7) = 4.183 × (2 ÷ 7) = <strong>1.195 yd³</strong>
                </li>
                <li>
                  • Gravel (4 ÷ 7) = 4.183 × (4 ÷ 7) ={" "}
                  <strong>2.390 yd³</strong>
                </li>
              </ul>
            </div>
          </section>

          <section id="material-links" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 text-xl font-bold text-slate-950">
              Pricing materials, bag counts, and slab volume
            </h2>
            <p className="text-sm leading-relaxed text-slate-700">
              Estimate overall budget with our{" "}
              <Link href="/concrete/concrete-cost-calculator" className={linkClass}>
                Concrete Cost Calculator
              </Link>
              , check pre-mixed bag counts with the{" "}
              <Link href="/concrete/concrete-bag-calculator" className={linkClass}>
                Concrete Bag Calculator
              </Link>
              , or isolate{" "}
              <Link href="/concrete/cement-calculator" className={linkClass}>
                Cement
              </Link>
              ,{" "}
              <Link href="/concrete/sand-calculator" className={linkClass}>
                Sand
              </Link>
              , and{" "}
              <Link href="/concrete/gravel-calculator" className={linkClass}>
                Gravel
              </Link>{" "}
              quantities.
            </p>
          </section>

          <section id="faq" className="mb-10 scroll-mt-6">
            <div className="mb-4 flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-red-600" />
              <h2 className="text-xl font-bold text-slate-950">
                Concrete Mix Calculator FAQs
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
              Start from finished pour dimensions with our{" "}
              <Link
                href="/concrete/concrete-slab-calculator"
                className={linkClass}
              >
                Concrete Slab Calculator
              </Link>{" "}
              or{" "}
              <Link
                href="/concrete/concrete-volume-calculator"
                className={linkClass}
              >
                Concrete Volume Calculator
              </Link>
              , or explore{" "}
              <Link href="/concrete" className={linkClass}>
                more concrete calculators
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