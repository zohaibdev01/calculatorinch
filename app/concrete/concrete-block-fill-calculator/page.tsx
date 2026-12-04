// app/concrete/concrete-block-fill-calculator/page.tsx
import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import ConcreteBlockFillCalculatorClient from "./concrete-block-fill-calculator-client";
import { ConcreteBlockFillVisual } from "./concrete-block-fill-calculator-visuals";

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

/* ----------------------------- SEO Config ----------------------------- */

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
const CURRENT_PATH = "/concrete/concrete-block-fill-calculator";
const PAGE_URL = `${SITE_URL}${CURRENT_PATH}`;

const PAGE_TITLE =
  "Concrete Block Fill Calculator | Estimate CMU Grout Volume";
const PAGE_DESCRIPTION =
  "Calculate concrete grout volume to fill CMU hollow block cores in cubic yards, cubic feet, or cubic meters, plus block counts, bags, and mix ratios.";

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
  { name: "Gravel Calculator", href: "/concrete/gravel-calculator" },
  { name: "Sand Calculator", href: "/concrete/sand-calculator" },
  { name: "Concrete Cost Calculator", href: "/concrete/concrete-cost-calculator" },
];

const FAQS = [
  {
    question: "How much concrete grout do I need to fill CMU blocks?",
    answer:
      "For a standard 8x8x16 concrete block, full solid grout fill requires approximately 0.34 cubic feet of grout per block (34 cubic feet per 100 sq ft of wall). Partial filling (such as 16 in or 24 in on-center) requires proportionately less.",
  },
  {
    question: "How do I calculate grout volume for a CMU block wall?",
    answer:
      "Multiply wall length by height to get total square footage. Determine the block count (1.125 blocks per sq ft for standard CMUs). Multiply total wall area by the grout rate for your block thickness and core spacing, then divide by 27 for cubic yards.",
  },
  {
    question: "How many CMU blocks are in a square foot of wall?",
    answer:
      "Standard 8x8x16 CMU blocks (with 3/8-inch mortar joints) average 1.125 blocks per square foot of wall face area (or 112.5 blocks per 100 square feet).",
  },
  {
    question: "What is the difference between concrete mix and masonry grout?",
    answer:
      "Masonry grout has a higher slump (8 to 11 inches) and smaller aggregate sizes (fine sand or coarse pea gravel) so it flows easily into core cells without creating air voids around rebar.",
  },
  {
    question: "Do I need high-lift or low-lift grouting?",
    answer:
      "Low-lift grouting is poured in lifts up to 5 feet high as wall construction progresses. High-lift grouting is poured in lifts up to 24 feet high after the wall is built to full height, requiring cleanout openings at the base.",
  },
  {
    question: "How much waste allowance should I add for core filling?",
    answer:
      "Add 10% to 15% waste allowance to cover grout leakage into web cavities, bottom bed joints, and pour spillage.",
  },
  {
    question: "Should all cores in a retain wall be filled solid?",
    answer:
      "Retaining walls and below-grade foundation walls are generally grouted 100% solid for maximum flexural strength. Non-bearing partition walls may only grout cores containing rebar.",
  },
  {
    question: "How many 80 lb bags of mix do I need per CMU block?",
    answer:
      "One 80 lb bag yields about 0.60 cu ft of mixed grout, which is enough to fill roughly 1.7 to 1.8 cores in a standard 8-inch CMU block.",
  },
  {
    question: "Can I use this calculator for metric measurements?",
    answer:
      "Yes. Switch to Metric (m) to enter wall length and height in meters, getting volume results in cubic meters and 50 kg / 25 kg bag requirements.",
  },
  {
    question: "What mix ratio is recommended for site-mixed core grout?",
    answer:
      "A standard coarse grout mix uses 1 part Portland cement, 2.25 to 3 parts sand, and 1 to 2 parts pea gravel (or a pre-blended ASTM C476 masonry grout mix).",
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
        dateModified: "2026-12-04",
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
        name: "Concrete Block Fill Calculator",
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
            name: "Concrete Block Fill Calculator",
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
    <ConcreteBlockFillCalculatorClient
      initialBlockSize={trim(params.size)}
      initialFillOption={trim(params.fill)}
      initialDim1={trim(params.l)}
      initialDim2={trim(params.h)}
      initialWaste={trim(params.waste)}
      initialUnit={trim(params.u)}
      visual={<ConcreteBlockFillVisual />}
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
        {/* Breadcrumb */}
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
              Concrete Block Fill Calculator
            </li>
          </ol>
        </nav>

        {/* Hero */}
        <header className="mb-6 max-w-3xl">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-red-600">
            Free Construction Calculator
          </p>
          <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Concrete Block Fill Calculator
          </h1>
          <p className="text-base leading-relaxed text-slate-700">
            Estimate masonry grout volume to fill concrete block (CMU) hollow cores in cubic yards,
            cubic feet, or cubic meters. Calculate total block counts, core filling frequencies,
            bag quantities, and dry mix proportions.
          </p>
        </header>

        {/* Calculator */}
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

        {/* Quick Answer */}
        <section
          aria-labelledby="quick-answer-heading"
          className="mb-8 rounded-xl border border-red-200 bg-red-50/60 p-4 shadow-sm sm:p-5"
        >
          <h2
            id="quick-answer-heading"
            className="mb-2 flex items-center gap-2 text-base font-bold text-slate-950"
          >
            <CheckCircle2 className="h-4 w-4 text-red-600" /> How much concrete grout do I need for block fill?
          </h2>
          <p className="text-base font-medium leading-relaxed text-slate-800">
            A standard 8x8x16 CMU block wall requires roughly 34 cu ft of grout per 100 sq ft for solid fill (~0.34 cu ft/block). For a 50 ft × 8 ft wall (400 sq ft) with solid fill, you need ~136 cu ft (~5.0 cu yd base, or ~5.5 cu yd with 10% waste).
          </p>
        </section>

        {/* Content Article */}
        <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          {/* How to Calculate */}
          <section id="how-to-calculate" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Calculator className="h-5 w-5 text-red-600" /> How to calculate concrete for block fill
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-slate-700">
              Block fill calculations depend on CMU core volume, core spacing (solid fill vs. reinforced vertical cells), and total wall surface area. High slump masonry grout is poured into cores after vertical rebar is installed.
            </p>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-700">
                Basic formula
              </p>
              <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-800 sm:text-sm">
{`Wall Area (ft²) = Length (ft) × Height (ft)
Block Count ≈ Wall Area × 1.125 blocks/ft²
Base Grout Volume (ft³) = (Wall Area ÷ 100) × Grout Rate per 100 ft²
Volume with waste = Base volume × (1 + Waste %)
Cubic yards = Volume with waste ÷ 27
Formwork / Wall Face Area = 2 × Wall Area
Dry volume = Volume with waste × 1.54 (bulking factor)
Cement (1:2:3 Grout) = Dry volume × (1/6)`}
              </pre>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              <strong>Thickness conversion:</strong> 8&quot; block baseline = 34 ft³/100 ft². <strong>Metric:</strong> wall area (m²) × grout rate gives cubic meters directly.
            </p>
          </section>

          {/* Dimensions & Mix Guide */}
          <section id="dimensions-guide" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Ruler className="h-5 w-5 text-red-600" /> CMU block fill guide — grout rates &amp; core spacing
            </h2>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-800">
                  <tr>
                    <th scope="col" className="border-b p-2.5">CMU Block Size</th>
                    <th scope="col" className="border-b p-2.5">Core Filling Spacing</th>
                    <th scope="col" className="border-b p-2.5">Grout Vol / 100 ft²</th>
                    <th scope="col" className="border-b p-2.5">Recommended Mix</th>
                    <th scope="col" className="border-b p-2.5">Notes</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      8&quot; CMU (Standard)
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      Full Solid Fill (100%)
                    </td>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      34.0 ft³ / 0.96 m³
                    </td>
                    <td className="border-b p-2.5 font-mono">ASTM C476 Grout</td>
                    <td className="border-b p-2.5">
                      Retaining walls, foundation basements, shear walls
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      8&quot; CMU (Standard)
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      Cores @ 16&quot; o.c.
                    </td>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      18.0 ft³ / 0.51 m³
                    </td>
                    <td className="border-b p-2.5 font-mono">ASTM C476 Grout</td>
                    <td className="border-b p-2.5">
                      Grout every 2nd core with vertical rebar
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      8&quot; CMU (Standard)
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      Cores @ 24&quot; o.c.
                    </td>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      13.0 ft³ / 0.37 m³
                    </td>
                    <td className="border-b p-2.5 font-mono">ASTM C476 Grout</td>
                    <td className="border-b p-2.5">
                      Grout every 3rd core with vertical rebar
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      12&quot; CMU (Heavy Duty)
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      Full Solid Fill (100%)
                    </td>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      51.0 ft³ / 1.44 m³
                    </td>
                    <td className="border-b p-2.5 font-mono">Coarse Grout</td>
                    <td className="border-b p-2.5">
                      High load-bearing walls, structural columns
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2.5 text-xs text-slate-600">
              Structural block walls must comply with local building codes, rebar placement schedules, and masonry engineering plans.
            </p>
          </section>

          {/* Grouting Method Considerations */}
          <section id="grouting-methods" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 text-xl font-bold text-slate-950">
              Pouring and consolidating masonry grout
            </h2>
            <p className="mb-3 text-sm leading-relaxed text-slate-700">
              Grouting CMU wall cores requires proper lift management and consolidation to avoid blowouts or hollow pockets:
            </p>
            <ul className="mb-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
              <li>
                <strong>Lift height:</strong> low-lift grouting is placed in increments up to 5 ft high; high-lift grouting fills up to 24 ft walls in a single pour with cleanouts.
              </li>
              <li>
                <strong>Slump &amp; fluidity:</strong> mix grout to an 8&quot; to 11&quot; slump so it flows around rebar without leaving voids.
              </li>
              <li>
                <strong>Consolidation:</strong> mechanical pencil vibrators or rodding are required within 10–15 minutes of placement to consolidate the mix as water absorbs into block webs.
              </li>
              <li>
                <strong>Re-vibration:</strong> re-vibrate grout before initial set to close shrinkage gaps along block webs.
              </li>
            </ul>
            <p className="text-sm leading-relaxed text-slate-700">
              The calculator reports total volumes so you can order ready-mix grout trucks or batch bag mix efficiently.
            </p>
          </section>

          {/* Worked Example */}
          <section id="worked-example" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Calculator className="h-5 w-5 text-red-600" /> Worked example: 50 ft × 8 ft wall (8&quot; CMU, Solid Fill)
            </h2>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <p className="mb-3 text-sm text-slate-700">
                A 50 ft length × 8 ft height wall (400 ft²), 8&quot; CMU block, solid grout fill, 10% waste:
              </p>
              <ul className="space-y-1.5 font-mono text-xs text-slate-800 sm:text-sm">
                <li>• Wall Area = 50 × 8 = <strong>400 ft²</strong></li>
                <li>• CMU Block Count ≈ 400 × 1.125 = <strong>450 blocks</strong></li>
                <li>• Grout Rate = <strong>34.0 ft³ per 100 ft²</strong></li>
                <li>• Base Volume = (400 ÷ 100) × 34.0 = <strong>136.0 ft³</strong></li>
                <li>• Base Cubic Yards = 136.0 ÷ 27 = <strong>5.037 yd³</strong></li>
                <li>• With 10% waste = 5.037 × 1.10 = <strong>5.541 yd³</strong> (<strong>149.6 ft³</strong>)</li>
                <li>• Wall Face Area ≈ <strong>800 ft²</strong></li>
                <li>• Dry volume = 149.6 × 1.54 = <strong>230.38 ft³</strong></li>
                <li>• Cement at 1:2:3 = 230.38 × (1/6) = <strong>38.40 ft³</strong> ≈ <strong>38.4 bags (94 lb)</strong></li>
                <li>• Sand = 230.38 × (2/6) = <strong>76.79 ft³</strong></li>
                <li>• Aggregate = 230.38 × (3/6) = <strong>115.19 ft³</strong></li>
              </ul>
              <p className="mt-3 text-xs text-slate-600">
                Illustrative only. Ensure vertical rebar positioning matches engineered details. Order ready-mix grout or appropriate bag quantities.
              </p>
            </div>
          </section>

          {/* Formwork & Reinforcement */}
          <section id="formwork-reinforcement" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 text-xl font-bold text-slate-950">
              Reinforcement &amp; wall construction considerations
            </h2>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-700">
              <li>
                <strong>Vertical rebar:</strong> position steel rebar in center cell openings before grouting.
              </li>
              <li>
                <strong>Horizontal bond beams:</strong> place trough blocks with horizontal rebar every 4 ft to tie walls structurally.
              </li>
              <li>
                <strong>Cleanouts:</strong> provide 3&quot;×4&quot; cleanout holes at the bottom of cores for high-lift pours to remove mortar droppings.
              </li>
              <li>
                <strong>Mortar joints:</strong> ensure bed joints are fully set (at least 24 hours old) before pouring grout to resist hydraulic pressure.
              </li>
              <li>
                <strong>Curing:</strong> keep grouted walls damp for 3 to 7 days for maximum compressive strength.
              </li>
            </ul>
          </section>

          {/* Cost */}
          <section id="cost" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 text-xl font-bold text-slate-950">
              What affects concrete block fill cost?
            </h2>
            <p className="mb-3 text-sm leading-relaxed text-slate-700">
              CMU grout fill costs depend on total wall area, core spacing selection (solid vs. 16&quot;/24&quot; o.c.), rebar density, ready-mix grout truck charges, and grout pump equipment rental.
            </p>
            <p className="text-sm leading-relaxed text-slate-700">
              For complete project estimates, use our{" "}
              <Link href="/concrete/concrete-cost-calculator" className={linkClass}>
                Concrete Cost Calculator
              </Link>{" "}
              to budget material delivery and labor costs.
            </p>
          </section>

          {/* FAQ */}
          <section id="faq" className="mb-10 scroll-mt-6">
            <div className="mb-4 flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-red-600" />
              <h2 className="text-xl font-bold text-slate-950">
                Concrete Block Fill Calculator FAQs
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

          {/* Related Calculators */}
          <section id="related-calculators" className="scroll-mt-6">
            <h2 className="mb-2 flex items-center gap-2 text-xl font-bold text-slate-950">
              <BookOpen className="h-5 w-5 text-red-600" /> Related Concrete
              Calculators
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-slate-700">
              If you need to calculate for a different project type, use our dedicated tools like the{" "}
              <Link
                href="/concrete/concrete-wall-calculator"
                className={linkClass}
              >
                Concrete Wall Calculator
              </Link>{" "}
              or{" "}
              <Link
                href="/concrete/concrete-footing-calculator"
                className={linkClass}
              >
                Concrete Footing Calculator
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