// app/concrete/sand-calculator/page.tsx
import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import SandCalculatorClient from "./sand-calculator-client";
import { SandVisual } from "./sand-calculator-visuals";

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
const CURRENT_PATH = "/concrete/sand-calculator";
const PAGE_URL = `${SITE_URL}${CURRENT_PATH}`;

const PAGE_TITLE =
  "Sand Calculator | Estimate Sand Volume, Tons & Bags";
const PAGE_DESCRIPTION =
  "Calculate sand volume in cubic yards, cubic feet, or cubic meters, plus weight in tons or tonnes and bags for paver bedding, leveling, and sandboxes.";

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
  { name: "Gravel Calculator", href: "/concrete/gravel-calculator" },
  { name: "Concrete Cost Calculator", href: "/concrete/concrete-cost-calculator" },
  { name: "Concrete Mix Calculator", href: "/concrete/concrete-mix-calculator" },
  { name: "Flow Fill Calculator", href: "/concrete/flow-fill-calculator" },
  { name: "Concrete Weight Calculator", href: "/concrete/concrete-weight-calculator" }
];

const FAQS = [
  {
    question: "How much sand do I need for my project?",
    answer:
      "Multiply surface area (Length × Width in feet, or π × Radius² for a circular area) by depth in feet (inches ÷ 12) to find cubic feet. Divide by 27 for cubic yards, add a compaction/waste factor (typically 10%), and multiply by bulk density (~1.275 short tons/yd³ for dry sand) to estimate weight.",
  },
  {
    question: "How do I calculate sand volume in cubic yards and cubic meters?",
    answer:
      "For imperial units: (Area in sq ft × Depth in in ÷ 12) ÷ 27 = cubic yards. For metric units: Area in sq m × (Depth in cm ÷ 100) = cubic meters.",
  },
  {
    question: "How deep should sand be for paver bedding, leveling, or sandboxes?",
    answer:
      "Compacted paver bedding sand is typically 1 to 1.5 inches (2.5–4 cm), turf or slab leveling/topdressing is commonly 0.5 to 2 inches (1.3–5 cm), and play sandboxes often range from 6 to 12 inches (15–30 cm) deep.",
  },
  {
    question: "How much does a cubic yard of sand weigh?",
    answer:
      "Dry loose sand typically weighs around 1.20 to 1.35 short tons per cubic yard (2,400 to 2,700 lb, or ~1,420–1,600 kg/m³). Damp or wet sand is heavier, often around 1.425 to 1.75 short tons/yd³ (2,850 to 3,500 lb, or ~1,690–2,080 kg/m³).",
  },
  {
    question: "Why should I add a waste or compaction allowance?",
    answer:
      "Loose sand settles when compacted, fills minor subgrade dips, and experiences edge spillage. A 10% allowance helps prevent running short mid-project.",
  },
  {
    question: "Should I buy bagged sand or order bulk delivery?",
    answer:
      "Bagged sand is convenient for small repairs, planters, or tight-access spots under roughly 0.5 to 1 cubic yard. Bulk truckload delivery by the cubic yard or ton is generally much more economical for larger areas.",
  },
  {
    question: "How do I calculate circular sand areas such as round sandboxes or fire pits?",
    answer:
      "Select Circular in the calculator, enter the diameter in feet or meters, and enter the depth and waste factor. The calculator computes radius = diameter ÷ 2 and area = π × radius².",
  },
  {
    question: "Does moisture or sand type change sand weight?",
    answer:
      "Yes. Damp or wet sand weighs noticeably more per cubic yard or cubic meter than dry sand, and coarse mason/concrete sand differs from fine play sand. Adjust the bulk density field if you have supplier specifications.",
  },
  {
    question: "Can I switch between imperial and metric units?",
    answer:
      "Yes. Use the measurement toggle to work in feet and inches (cubic yards, cubic feet, short tons) or meters and centimeters (cubic meters, metric tonnes).",
  },
  {
    question: "What preparation helps keep sand beds even and stable?",
    answer:
      "Clear debris and organic matter, grade or screed accurately, contain edges with borders or restraints so sand cannot wash or squeeze out, and compact bedding layers where required.",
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
        name: "Sand Calculator",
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
            name: "Sand Calculator",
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
    <SandCalculatorClient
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
              Sand Calculator
            </li>
          </ol>
        </nav>

        <header className="mb-6 max-w-3xl">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-red-600">
            Free Construction Calculator
          </p>
          <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Sand Calculator
          </h1>
          <p className="text-base leading-relaxed text-slate-700">
            Estimate sand volume in cubic yards, cubic feet, or cubic meters, plus weight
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
            <SandVisual />
          </div>

        <section
          aria-labelledby="quick-answer-heading"
          className="mb-8 rounded-xl border border-red-200 bg-red-50/60 p-4 shadow-sm sm:p-5"
        >
          <h2
            id="quick-answer-heading"
            className="mb-2 flex items-center gap-2 text-base font-bold text-slate-950"
          >
            <CheckCircle2 className="h-4 w-4 text-red-600" /> How much sand do I need?
          </h2>
          <p className="text-base font-medium leading-relaxed text-slate-800">
            Multiply area by depth (in feet) to get cubic feet, divide by 27 for cubic yards,
            add around 10% for compaction and waste, and multiply by bulk density (~1.275 short tons/yd³
            for dry sand) to estimate weight.
          </p>
        </section>

        <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <section id="how-to-calculate" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Calculator className="h-5 w-5 text-red-600" /> How to calculate sand volume &amp; weight
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-slate-700">
              Sand orders are priced by volume (cubic yards or cubic meters) or by weight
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
              <Ruler className="h-5 w-5 text-red-600" /> Common Sand Depths by Project
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-slate-700">
              Recommended sand depth depends on the application, whether it acts as a thin
              bedding/leveling layer or a deeper fill.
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
                      Paver Bedding Layer
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      1 – 1.5 inches
                    </td>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      2.5 – 4 cm
                    </td>
                    <td className="border-b p-2.5">
                      Screeded over compacted aggregate base; avoid thick loose lifts
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      Lawn / Soil Leveling &amp; Topdressing
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      0.5 – 2 inches
                    </td>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      1.3 – 5 cm
                    </td>
                    <td className="border-b p-2.5">
                      Blend with topsoil/compost as needed for turf or garden beds
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      Pipe / Conduit Trench Bedding
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      4 – 6 inches
                    </td>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      10 – 15 cm
                    </td>
                    <td className="border-b p-2.5">
                      Provides uniform support and cushions utility lines
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      Play Sandboxes
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      6 – 12 inches
                    </td>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      15 – 30 cm
                    </td>
                    <td className="border-b p-2.5">
                      Use washed play sand with proper border containment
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
              Proper placement and containment keep sand layers uniform and prevent settling or washouts:
            </p>
            <ul className="mb-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
              <li>
                <strong>Base &amp; drainage:</strong> prepare a firm, well-drained base and use geotextile fabric where separation from soil is needed.
              </li>
              <li>
                <strong>Screeding &amp; compaction:</strong> screed bedding sand to an even thickness and compact according to your paver or project specification.
              </li>
              <li>
                <strong>Moisture &amp; density:</strong> damp or wet sand is heavier and behaves differently than dry loose sand—adjust bulk density if using supplier data.
              </li>
              <li>
                <strong>Edge restraint:</strong> solid edging or box walls keep sand from migrating outward under load or rain.
              </li>
            </ul>
            <p className="text-sm leading-relaxed text-slate-700">
              Use the total volume and weight output above to order bulk loads or bag quantities with margin for settlement.
            </p>
          </section>

          <section id="worked-example" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Calculator className="h-5 w-5 text-red-600" /> Worked Example:
              20 ft × 10 ft Area at 2 in Depth
            </h2>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <p className="mb-3 text-sm text-slate-700">
                Suppose you are placing sand over a{" "}
                <strong>20 ft × 10 ft rectangular space to a 2-inch depth</strong> with{" "}
                <strong>10% waste</strong> and a bulk density of <strong>1.275 tons/yd³</strong>:
              </p>
              <ul className="space-y-1.5 font-mono text-xs text-slate-800 sm:text-sm">
                <li>• Length = <strong>20.0 ft</strong>, Width = <strong>10.0 ft</strong></li>
                <li>• Surface area = 20.0 × 10.0 = <strong>200.0 ft²</strong></li>
                <li>• Depth = 2 ÷ 12 = <strong>0.1667 ft</strong></li>
                <li>• Base volume = 200.0 × 0.1667 = <strong>33.33 ft³</strong></li>
                <li>• Base cubic yards = 33.33 ÷ 27 = <strong>1.235 yd³</strong></li>
                <li>• Waste &amp; compaction allowance (10%) = 1.235 × 0.10 = <strong>0.123 yd³</strong></li>
                <li>• Total volume with waste = 1.235 + 0.123 = <strong>1.358 yd³</strong> (<strong>36.67 ft³</strong> / <strong>1.038 m³</strong>)</li>
                <li>• Estimated weight = 1.358 yd³ × 1.275 tons/yd³ = <strong>1.73 short tons</strong> (<strong>3,463 lb</strong> / <strong>1.57 tonnes</strong>)</li>
                <li>• Approximate 50 lb bags (~0.50 ft³ each) = 36.67 ÷ 0.50 = <strong>74 bags</strong></li>
              </ul>
              <p className="mt-3 text-xs text-slate-600">
                Illustrative only. Verify sand density and moisture with your quarry or supplier before ordering.
              </p>
            </div>
          </section>

          <section id="cost" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 text-xl font-bold text-slate-950">
              What affects sand project cost?
            </h2>
            <p className="mb-3 text-sm leading-relaxed text-slate-700">
              Sand costs vary by sand grade (mason sand, concrete sand, play sand, polymeric/bedding sand),
              whether you buy bagged or bulk, delivery distance, minimum truckload fees,
              and site preparation or compaction labor.
            </p>
            <p className="text-sm leading-relaxed text-slate-700">
              If your project also involves concrete or gravel, explore our{" "}
              <Link href="/concrete/gravel-calculator" className={linkClass}>
                Gravel Calculator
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
                Sand Calculator FAQs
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
                href="/concrete/gravel-calculator"
                className={linkClass}
              >
                Gravel Calculator
              </Link>
              , or explore our{" "}
              <Link href="/concrete" className={linkClass}>
                concrete calculator hub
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