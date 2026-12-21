// app/concrete/flow-fill-calculator/page.tsx

import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata, resolveSiteUrl } from "@/lib/seo";
import FlowFillCalculatorClient from "./flow-fill-calculator-client";
import { FlowFillVisual } from "./flow-fill-calculator-visuals";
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

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const SITE_URL = resolveSiteUrl();
const CURRENT_PATH = "/concrete/flow-fill-calculator";
const PAGE_URL = `${SITE_URL}${CURRENT_PATH}`;
const MODIFIED_DATE = "2026-12-15";

const PAGE_TITLE =
  "Flow Fill Calculator | Flowable Fill (CLSM) Volume, Weight & Cost";
const PAGE_DESCRIPTION =
  "Free flow fill calculator (CLSM). Calculate cubic yards, cubic meters, tons, and cost for utility trenches (with pipe deduction), culverts, and tank fills.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: CURRENT_PATH,
  keywords: [
    "flow fill calculator",
    "flowable fill calculator",
    "clsm calculator",
    "controlled low strength material calculator",
    "flowable fill volume and weight",
    "trench flow fill calculator",
  ],
});

const linkClass =
  "font-semibold text-red-600 underline decoration-red-300 underline-offset-2 hover:text-red-800";
const cardLinkClass =
  "group flex items-center justify-between rounded-lg border border-slate-200 bg-white p-3 font-semibold text-sm text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-red-300 hover:text-red-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500";

const RELATED_CALCULATORS = [
  { name: "Concrete Calculator", href: "/concrete/concrete-calculator" },
  { name: "Concrete Yard Calculator", href: "/concrete/concrete-yard-calculator" },
  { name: "Concrete Volume Calculator", href: "/concrete/concrete-volume-calculator" },
  { name: "Concrete Cost Calculator", href: "/concrete/concrete-cost-calculator" },
  { name: "Concrete Weight Calculator", href: "/concrete/concrete-weight-calculator" },
  { name: "Concrete Mix Calculator", href: "/concrete/concrete-mix-calculator" },
  { name: "Gravel Calculator", href: "/concrete/gravel-calculator" },
  { name: "Sand Calculator", href: "/concrete/sand-calculator" },
];

const FAQS = [
  {
    question: "What is flow fill (flowable fill / CLSM)?",
    answer:
      "Flow fill—also called flowable fill or Controlled Low-Strength Material (CLSM)—is a self-leveling, self-compacting cementitious slurry used instead of compacted soil or gravel to backfill utility trenches, bed pipes, and fill abandoned underground tanks or voids.",
  },
  {
    question: "How do I calculate how much flow fill I need for a trench?",
    answer:
      "Multiply Trench Length × Width × Fill Depth in feet, subtract the volume of any pipe inside the trench (π × (Pipe Radius in ft)² × Length), divide by 27 to convert cubic feet to cubic yards, and add 5%–10% waste for uneven trench walls.",
  },
  {
    question: "How much does 1 cubic yard of flow fill weigh?",
    answer:
      "Standard excavatable flowable fill (50–150 PSI) weighs roughly 115 to 125 lb per cubic foot, or about 3,100 to 3,375 lb (1.55 to 1.69 short tons) per cubic yard. Structural high-strength mixes weigh ~130 lb/ft³ (~1.75 tons/yd³), while cellular lightweight flow fill weighs ~65 lb/ft³.",
  },
  {
    question: "How much does flowable fill cost per cubic yard?",
    answer:
      "Ready-mix flowable fill typically costs $110 to $165 per cubic yard delivered, depending on local cement and fly-ash prices, strength grade, and short-load delivery minimums.",
  },
  {
    question: "Can flowable fill be excavated later?",
    answer:
      "Yes—if you specify excavatable CLSM (typically capped at 50 to 150 PSI at 28 days), a standard backhoe or hand shovel can dig it back up for future utility repairs. Structural mixes above 200–300 PSI are much harder to remove.",
  },
  {
    question: "Does flow fill require mechanical compaction?",
    answer:
      "No. Flow fill is self-consolidating and flows around pipes and irregular voids without vibrating or tamping, eliminating settlement issues common with poorly compacted soil backfill.",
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
        name: "Flow Fill Calculator",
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
            name: "Flow Fill Calculator",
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
    <FlowFillCalculatorClient
      initialMode={getParam(resolvedParams, "mode")}
      initialLength={getParam(resolvedParams, "l")}
      initialWidth={getParam(resolvedParams, "w")}
      initialDepth={getParam(resolvedParams, "d")}
      initialPipeDiameter={getParam(resolvedParams, "pipe")}
      initialTankDiameter={getParam(resolvedParams, "td")}
      initialVolume={getParam(resolvedParams, "vol")}
      initialGrade={getParam(resolvedParams, "grade")}
      initialWaste={getParam(resolvedParams, "waste")}
      initialPrice={getParam(resolvedParams, "price")}
      initialUnit={getParam(resolvedParams, "u")}
    />
  );
}

export default function FlowFillCalculatorPage({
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
              Flow Fill Calculator
            </li>
          </ol>
        </nav>

        <header className="mb-6 max-w-3xl">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-red-600">
            Free Construction Calculator
          </p>
          <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Flow Fill Calculator (Flowable Fill / CLSM)
          </h1>
          <p className="text-base leading-relaxed text-slate-700">
            Calculate cubic yards, cubic meters, weight in tons, mixer trucks,
            and cost for Controlled Low-Strength Material (CLSM) in utility
            trenches (with pipe deduction), abandoned tanks, and void fills.
          </p>
        </header>

        <section id="calculator" className="mb-12 scroll-mt-6">
          <Suspense
            fallback={
              <div className="grid animate-pulse gap-5 lg:grid-cols-12">
                <div className="h-[520px] rounded-2xl border bg-white p-4 lg:col-span-5" />
                <div className="h-[520px] rounded-2xl border bg-slate-50/80 p-4 lg:col-span-7" />
              </div>
            }
          >
            <CalculatorWithParams searchParams={searchParams} />
          </Suspense>
        </section>

          <div className="mb-8">
            <FlowFillVisual />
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
            calculate flow fill volume?
          </h2>
          <p className="text-base font-medium leading-relaxed text-slate-800">
            Multiply trench <strong>Length × Width × Depth (in ft)</strong>,
            subtract any pipe volume (<strong>π × r² × L</strong>), divide by{" "}
            <strong>27</strong> for cubic yards, and add{" "}
            <strong>5%–10%</strong> for over-excavation. Standard excavatable
            flow fill weighs about <strong>1.62 tons per yd³</strong> (~120
            lb/ft³) and costs ~$110–$165/yd³.
          </p>
        </section>

        <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <section id="how-to-calculate" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Calculator className="h-5 w-5 text-red-600" /> Flowable fill
              (CLSM) formulas
            </h2>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-800 sm:text-sm">
{`Gross Trench Volume (ft³) = Length (ft) × Width (ft) × Depth (ft)
Pipe Deduction (ft³) = π × [(Pipe OD in ÷ 12) ÷ 2]² × Length (ft)
Net Volume (yd³) = (Gross ft³ − Pipe Deduction ft³) ÷ 27
Order Volume (yd³) = Net Volume (yd³) × (1 + Waste % ÷ 100)
Weight (tons) = (Order Volume yd³ × 27 × Unit Weight lb/ft³) ÷ 2,000`}
              </pre>
            </div>
          </section>

          <section id="mix-grades" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Layers className="h-5 w-5 text-red-600" /> Standard Flow Fill
              Grades &amp; Unit Weights
            </h2>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-800">
                  <tr>
                    <th scope="col" className="border-b p-3">Mix Grade</th>
                    <th scope="col" className="border-b p-3">28-Day Strength</th>
                    <th scope="col" className="border-b p-3">Unit Weight</th>
                    <th scope="col" className="border-b p-3">Typical Use</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  <tr>
                    <th scope="row" className="border-b p-3 font-semibold">
                      Excavatable CLSM
                    </th>
                    <td className="border-b p-3 font-mono text-red-600">
                      50 – 150 PSI
                    </td>
                    <td className="border-b p-3 font-mono">
                      ~120 lb/ft³ (1.62 tons/yd³)
                    </td>
                    <td className="border-b p-3">
                      Utility trenches, water/sewer pipe bedding
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-3 font-semibold">
                      Structural Flow Fill
                    </th>
                    <td className="border-b p-3 font-mono text-red-600">
                      200 – 500 PSI
                    </td>
                    <td className="border-b p-3 font-mono">
                      ~130 lb/ft³ (1.76 tons/yd³)
                    </td>
                    <td className="border-b p-3">
                      Bridge abutments, pavement base, heavy loads
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="p-3 font-semibold">
                      Cellular / Lightweight
                    </th>
                    <td className="p-3 font-mono text-red-600">
                      40 – 100 PSI
                    </td>
                    <td className="p-3 font-mono">
                      ~65 lb/ft³ (0.88 tons/yd³)
                    </td>
                    <td className="p-3">
                      Soft soils, tank abandonment, reduced earth pressure
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section id="worked-example" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Ruler className="h-5 w-5 text-red-600" /> Worked Example: 50 ft
              Trench with 8&quot; Pipe
            </h2>
            <p className="text-sm leading-relaxed text-slate-700">
              A <strong>50 ft × 2 ft × 3 ft</strong> utility trench has a gross
              volume of <strong>300 ft³</strong> (11.11 yd³). Subtracting an
              8-inch OD pipe running 50 ft (<strong>17.45 ft³</strong> / 0.65
              yd³) leaves <strong>10.46 yd³</strong> net. Adding 5% waste gives{" "}
              <strong>10.99 yd³</strong> (~17.8 tons at 120 lb/ft³).
            </p>
          </section>

          <section id="faq" className="mb-10 scroll-mt-6">
            <div className="mb-4 flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-red-600" />
              <h2 className="text-xl font-bold text-slate-950">
                Flow Fill Calculator FAQs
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
              <BookOpen className="h-5 w-5 text-red-600" /> Related Concrete
              Calculators
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-slate-700">
              Need standard structural concrete or aggregate backfill instead of CLSM? Use our{" "}
              <Link href="/concrete/concrete-calculator" className={linkClass}>
                Concrete Calculator
              </Link>
              ,{" "}
              <Link
                href="/concrete/concrete-volume-calculator"
                className={linkClass}
              >
                Concrete Volume Calculator
              </Link>
              ,{" "}
              <Link
                href="/concrete/concrete-weight-calculator"
                className={linkClass}
              >
                Concrete Weight Calculator
              </Link>
              ,{" "}
              <Link href="/concrete/gravel-calculator" className={linkClass}>
                Gravel Calculator
              </Link>
              , or{" "}
              <Link
                href="/concrete/concrete-cost-calculator"
                className={linkClass}
              >
                Concrete Cost Calculator
              </Link>
              , or browse our{" "}
              <Link href="/concrete" className={linkClass}>
                full concrete calculator directory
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