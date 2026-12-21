// app/concrete/concrete-curb-calculator/page.tsx
import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import ConcreteCurbCalculatorClient from "./concrete-curb-calculator-client";
import { ConcreteCurbVisual } from "./concrete-curb-calculator-visuals";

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
const CURRENT_PATH = "/concrete/concrete-curb-calculator";
const PAGE_URL = `${SITE_URL}${CURRENT_PATH}`;

const PAGE_TITLE =
  "Concrete Curb Calculator | Estimate Concrete for Curbs & Gutters";
const PAGE_DESCRIPTION =
  "Free concrete curb calculator for barrier curbs, landscape edging, and curb-and-gutter runs. Estimate cubic yards, bags, dry mix ratios, and waste.";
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
  { name: "Concrete Block Fill Calculator", href: "/concrete/concrete-block-fill-calculator" },
  { name: "Gravel Calculator", href: "/concrete/gravel-calculator" },
  { name: "Sand Calculator", href: "/concrete/sand-calculator" },
  { name: "Concrete Cost Calculator", href: "/concrete/concrete-cost-calculator" },
  { name: "Concrete Mix Calculator", href: "/concrete/concrete-mix-calculator" },
  { name: "Concrete Weight Calculator", href: "/concrete/concrete-weight-calculator" },
  { name: "Flow Fill Calculator", href: "/concrete/flow-fill-calculator" },
];

const FAQS = [
  {
    question: "How much concrete do I need for a curb?",
    answer:
      "Multiply the cross-sectional area (Curb Width × Curb Height converted to feet) by the total curb length in feet. Divide by 27 for cubic yards (or multiply by 0.0283168 for cubic meters) and add 10% for waste.",
  },
  {
    question: "How do I calculate the volume of a concrete curb?",
    answer:
      "Convert width and height from inches to feet (divide by 12), multiply Width × Height × Length to get cubic feet, and add gutter flag volume (Gutter Width × Flag Depth × Length) if pouring curb-and-gutter. Divide cubic feet by 27 to get cubic yards.",
  },
  {
    question: "What is the standard width and depth for a concrete curb?",
    answer:
      "Commercial barrier curbs typically measure 6 to 8 inches wide and 12 to 18 inches deep. Landscape edging curbs are commonly 4 to 6 inches wide and 4 to 6 inches deep.",
  },
  {
    question: "How many bags of concrete mix do I need for a curb?",
    answer:
      "Divide total cubic feet (including waste) by the yield of your bag size—typically about 0.60 cu ft for an 80 lb bag, 0.45 cu ft for a 60 lb bag, or 0.30 cu ft for a 40 lb bag—and round up to whole bags.",
  },
  {
    question: "Do concrete curbs need rebar or reinforcement?",
    answer:
      "Continuous reinforcement (such as #4 rebar) or fiber reinforcement is strongly recommended for structural, driveway, and parking lot curbs to resist cracking from soil movement and vehicle impact.",
  },
  {
    question: "How do I build and brace formwork for concrete curbs?",
    answer:
      "Set straight, rigid form boards staked firmly along the trench line, brace against outward lateral pressure, apply form release agent, and keep forms level and true to grade before pouring.",
  },
  {
    question: "How long does it take for concrete curbs to cure and set?",
    answer:
      "Curb concrete typically sets enough to strip forms in 24 to 48 hours (longer in cold weather) and reaches design strength around 28 days. Keep heavy vehicles off adjacent edges until properly cured.",
  },
  {
    question: "How do I prevent chipping and joint spalling on curbs?",
    answer:
      "Tool rounded edges with an edger tool, install contraction joints every 5 to 10 feet and expansion joints every 20 to 30 feet, and avoid over-finishing or trapping bleed water on the surface.",
  },
  {
    question: "Can I use this calculator for metric measurements?",
    answer:
      "Yes. Switch the measurement toggle to Metric (cm / m) to enter curb length in meters and width, height, or gutter width in centimeters, with results in cubic meters and metric bags.",
  },
  {
    question: "What is the best concrete mix for curbs?",
    answer:
      "A durable exterior mix rated at 3,500 to 4,000 PSI—or a 1:2:3 cement, sand, and aggregate proportion for site-batched mixes—works well for curbs exposed to weather and traffic.",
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
        name: "Concrete Curb Calculator",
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
            name: "Concrete Curb Calculator",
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
    <ConcreteCurbCalculatorClient
      initialShape={trim(params.shape)}
      initialDim1={trim(params.l)}
      initialDim2={trim(params.h)}
      initialDim3={trim(params.w)}
      initialDim4={trim(params.gw)}
      initialDim5={trim(params.gt)}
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

      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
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
              Concrete Curb Calculator
            </li>
          </ol>
        </nav>

        <header className="mb-6 max-w-3xl">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-red-600">
            Free Construction Calculator
          </p>
          <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Concrete Curb Calculator
          </h1>
          <p className="text-base leading-relaxed text-slate-700">
            Estimate concrete volume for barrier curbs, landscape edging, and
            curb-and-gutter runs in cubic yards, cubic feet, or cubic meters.
            Add waste allowances, review dry mix proportions, and calculate
            pre-mixed bag quantities.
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
            <ConcreteCurbVisual />
          </div>

        <section
          aria-labelledby="quick-answer-heading"
          className="mb-8 rounded-xl border border-red-200 bg-red-50/60 p-4 shadow-sm sm:p-5"
        >
          <h2
            id="quick-answer-heading"
            className="mb-2 flex items-center gap-2 text-base font-bold text-slate-950"
          >
            <CheckCircle2 className="h-4 w-4 text-red-600" /> How much concrete
            do I need for a curb?
          </h2>
          <p className="text-base font-medium leading-relaxed text-slate-800">
            Multiply the cross-sectional area (Width × Height in feet) by the
            curb length in feet. Convert to cubic yards (divide by 27) or cubic
            meters, then add 10% for waste. For a standard 6 in × 12 in curb over
            50 ft, base volume is 25 cu ft (~0.93 cu yd, or ~1.02 cu yd with 10%
            waste).
          </p>
        </section>

        <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <section id="how-to-calculate" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Calculator className="h-5 w-5 text-red-600" /> How to calculate
              concrete for curbs
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-slate-700">
              Curb concrete is a linear formed section — calculate the
              cross-sectional area first, then multiply by the total curb
              length. For curb-and-gutter runs, add the gutter flag area to the
              curb section area before multiplying by length.
            </p>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-700">
                Basic formula
              </p>
              <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-800 sm:text-sm">
{`Standard curb area (ft²) = Width (ft) × Height (ft)
Curb & gutter area (ft²) = (Width × Height) + (Gutter Width × Flag Depth)
Base volume (ft³) = Cross-section (ft²) × Length (ft)
Volume with waste = Base volume × (1 + Waste %)
Cubic yards = Volume with waste ÷ 27
Dry volume = Volume with waste × 1.54 (bulking factor)
Cement (1:2:3) = Dry volume × (1/6)`}
              </pre>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              <strong>Dimension conversion:</strong> inches ÷ 12 = feet.{" "}
              <strong>Metric:</strong> convert centimeters to meters (÷ 100) and
              multiply by length (m) for cubic meters directly.
            </p>
          </section>

          <section id="dimensions-guide" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Ruler className="h-5 w-5 text-red-600" /> Curb type guide —
              dimensions &amp; mix
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-slate-700">
              Select curb dimensions and mix ratios according to traffic exposure,
              drainage function, and site conditions.
            </p>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-800">
                  <tr>
                    <th className="border-b p-2.5">Curb Type</th>
                    <th className="border-b p-2.5">Typical Width</th>
                    <th className="border-b p-2.5">Typical Height / Depth</th>
                    <th className="border-b p-2.5">Recommended Mix</th>
                    <th className="border-b p-2.5">Notes</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      Landscape Edging Curb
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      4 – 6 in / 10 – 15 cm
                    </td>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      4 – 6 in / 10 – 15 cm
                    </td>
                    <td className="border-b p-2.5 font-mono">1 : 2 : 3</td>
                    <td className="border-b p-2.5">
                      Garden borders &amp; lawn edging; light reinforcement
                      optional
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      Mountable / Roll Curb
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      6 – 8 in / 15 – 20 cm
                    </td>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      8 – 12 in / 20 – 30 cm
                    </td>
                    <td className="border-b p-2.5 font-mono">1 : 2 : 3</td>
                    <td className="border-b p-2.5">
                      Driveway aprons &amp; residential streets; compacted base
                      required
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      Barrier / Parking Curb
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      6 – 8 in / 15 – 20 cm
                    </td>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      12 – 18 in / 30 – 45 cm
                    </td>
                    <td className="border-b p-2.5 font-mono">1 : 2 : 3</td>
                    <td className="border-b p-2.5">
                      Vehicle impact resistance; use continuous rebar &amp;
                      control joints
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      Curb &amp; Gutter Section
                    </th>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      6 in / 15 cm curb
                    </td>
                    <td className="border-b p-2.5 font-mono text-red-600">
                      12 in / 30 cm + flag
                    </td>
                    <td className="border-b p-2.5 font-mono">1 : 2 : 3</td>
                    <td className="border-b p-2.5">
                      Roadway drainage channel; verify slope &amp; flag width on
                      plans
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2.5 text-xs text-slate-600">
              Structural and municipal curbs must follow engineered drawings and
              local standards for joint spacing, reinforcement cover, and frost
              depth.
            </p>
          </section>

          <section id="pouring-curbs" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 text-xl font-bold text-slate-950">
              Pouring long or continuous curb runs
            </h2>
            <p className="mb-3 text-sm leading-relaxed text-slate-700">
              Longer or deeper curb runs should be placed continuously along the
              trench or form line, managing form pressure and joint placement:
            </p>
            <ul className="mb-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
              <li>
                <strong>Formwork pressure:</strong> stake and brace side forms
                closely so wet concrete does not bulge or bow outward during
                placement.
              </li>
              <li>
                <strong>Consolidation:</strong> consolidate concrete cleanly
                without over-vibrating, which can segregate aggregate or push
                mix under form edges.
              </li>
              <li>
                <strong>Control &amp; cold joints:</strong> place contraction
                joints at regular intervals, and if a pour must pause, stop
                cleanly at a planned joint rather than mid-span.
              </li>
              <li>
                <strong>Workability:</strong> maintain a consistent slump and
                finish edges while the surface is workable before bleed water is
                trapped.
              </li>
            </ul>
            <p className="text-sm leading-relaxed text-slate-700">
              Use the total volume and bag estimates from the calculator above—or
              check{" "}
              <Link href="/concrete/concrete-bag-calculator" className={linkClass}>
                Concrete Bag Calculator
              </Link>{" "}
              and{" "}
              <Link href="/concrete/concrete-mix-calculator" className={linkClass}>
                Concrete Mix Calculator
              </Link>{" "}
              counts—to schedule deliveries or batching without running short
              mid-run.
            </p>
          </section>

          <section id="worked-example" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Calculator className="h-5 w-5 text-red-600" /> Worked example: 50
              ft curb at 6 in width × 12 in height
            </h2>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <p className="mb-3 text-sm text-slate-700">
                A <strong>50 ft curb, 6 in width, 12 in height, 1:2:3 mix, 10% waste</strong>:
              </p>
              <ul className="space-y-1.5 font-mono text-xs text-slate-800 sm:text-sm">
                <li>• Width = 6 ÷ 12 = <strong>0.500 ft</strong></li>
                <li>• Height = 12 ÷ 12 = <strong>1.000 ft</strong></li>
                <li>• Length = <strong>50.0 ft</strong></li>
                <li>
                  • Cross-section = 0.500 × 1.000 = <strong>0.50 ft²</strong>
                </li>
                <li>
                  • Base volume = 0.50 × 50.0 = <strong>25.00 ft³</strong>
                </li>
                <li>
                  • Cubic yards = 25.00 ÷ 27 = <strong>0.926 yd³</strong>
                </li>
                <li>
                  • With 10% waste = 0.926 × 1.10 = <strong>1.019 yd³</strong>{" "}
                  (<strong>27.50 ft³</strong>)
                </li>
                <li>
                  • Dry volume = 27.50 × 1.54 = <strong>42.35 ft³</strong>
                </li>
                <li>
                  • Cement at 1:2:3 = 42.35 × (1/6) = <strong>7.06 ft³</strong>
                </li>
                <li>
                  • Sand at 1:2:3 = 42.35 × (2/6) = <strong>14.12 ft³</strong>
                </li>
                <li>
                  • Aggregate at 1:2:3 = 42.35 × (3/6) ={" "}
                  <strong>21.18 ft³</strong>
                </li>
              </ul>
              <p className="mt-3 text-xs text-slate-600">
                Illustrative only. Add reinforcement (rebar or mesh) where
                required and ensure the subgrade is compacted. Order from your
                ready-mix supplier or use bags with the exact volume.
              </p>
            </div>
          </section>

          <section id="formwork-reinforcement" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 text-xl font-bold text-slate-950">
              Formwork &amp; reinforcement considerations
            </h2>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-700">
              <li>
                <strong>Form boards:</strong> straight, rigid lumber or steel
                curb forms that define the top profile and vertical face.
              </li>
              <li>
                <strong>Stakes &amp; bracing:</strong> drive stakes firmly into
                firm soil and brace every few feet to prevent outward movement.
              </li>
              <li>
                <strong>Release agent:</strong> apply form release oil prior to
                pouring for clean stripping and smoother concrete faces.
              </li>
              <li>
                <strong>Stripping time:</strong> typically 24–48 hours for curb
                forms, longer in cool or damp weather.
              </li>
              <li>
                <strong>Reinforcement:</strong> use continuous rebar or wire mesh
                where curbs cross driveways, carry loads, or span softer soil.
              </li>
              <li>
                <strong>Joints &amp; edging:</strong> tool rounded edges and cut
                contraction joints to control shrinkage cracking.
              </li>
            </ul>
          </section>

          <section id="cost" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 text-xl font-bold text-slate-950">
              What affects concrete curb cost?
            </h2>
            <p className="mb-3 text-sm leading-relaxed text-slate-700">
              Concrete curb prices vary by location and project. Your quote may
              depend on the mix specification, total order volume, delivery
              distance, minimum-load charges, site access, formwork,
              reinforcement (rebar), and labor.
            </p>
            <p className="text-sm leading-relaxed text-slate-700">
              For complete project budgeting, use our{" "}
              <Link
                href="/concrete/concrete-cost-calculator"
                className={linkClass}
              >
                Concrete Cost Calculator
              </Link>{" "}
              to organize material and labor estimates. Confirm local prices with
              suppliers.
            </p>
          </section>

         <section id="faq" className="mb-10 scroll-mt-6">
            <div className="mb-4 flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-red-600" />
              <h2 className="text-xl font-bold text-slate-950">
                Concrete Curb Calculator FAQs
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
              If you need to calculate for a different project type, use our
              dedicated tools like the{" "}
              <Link
                href="/concrete/concrete-slab-calculator"
                className={linkClass}
              >
                Concrete Slab Calculator
              </Link>{" "}
              or{" "}
              <Link
                href="/concrete/concrete-footing-calculator"
                className={linkClass}
              >
                Concrete Footing Calculator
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
      </main>
    </>
  );
}