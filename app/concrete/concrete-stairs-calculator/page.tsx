// app/concrete/concrete-stairs-calculator/page.tsx
import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import ConcreteStairsCalculatorClient from "./concrete-stairs-calculator-client";
import { ConcreteStairsVisual } from "./concrete-stairs-calculator-visuals";

import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  Home,
  MoveUpRight,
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
const CURRENT_PATH = "/concrete/concrete-stairs-calculator";
const PAGE_URL = `${SITE_URL}${CURRENT_PATH}`;

const PAGE_TITLE =
  "Concrete Stairs Calculator: Volume, Bags, Cost & Formwork";
const PAGE_DESCRIPTION =
  "Free concrete stairs calculator for sloped carriage and solid block steps. Estimate cubic yards, concrete bags, 1:2:3 mix, cost, and formwork area.";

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
  "group flex items-center justify-between rounded-lg border border-slate-200 bg-white p-3 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-red-300 hover:text-red-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500";

const ALL_CONCRETE_CALCULATORS = [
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
  { name: "Sand Calculator", href: "/concrete/sand-calculator" },
  { name: "Concrete Cost Calculator", href: "/concrete/concrete-cost-calculator" },
  { name: "Flow Fill Calculator", href: "/concrete/flow-fill-calculator" },
  { name: "Concrete Mix Calculator", href: "/concrete/concrete-mix-calculator" },
];

const RELATED_CALCULATORS = ALL_CONCRETE_CALCULATORS.filter(
  (c) => c.href !== CURRENT_PATH,
);

const FAQS = [
  {
    question: "How much concrete do I need for stairs?",
    answer:
      "For sloped carriage stairs, add each step triangle (0.5 × Rise × Tread) and the sloped throat slab (√(Rise² + Tread²) × Throat Depth), multiply by stair width and step count, and add 10% waste. For full solid-block stairs, multiply n × (n + 1) ÷ 2 by one step block volume (Rise × Tread × Width) plus 10% waste.",
  },
  {
    question: "How do I calculate the volume of concrete stairs?",
    answer:
      "Measure rise (step height), tread (step depth), width, step count, and throat depth (for a sloped carriage slab) or select Solid Block Fill. Convert inches to feet (divide by 12) or centimeters to meters (divide by 100), compute volume in ft³ or m³, and divide by 27 to get cubic yards.",
  },
  {
    question: "What is the standard rise and run for stairs?",
    answer:
      "Residential stairs commonly use a rise of about 7 to 7.5 inches (18–19 cm) and a tread depth of 10 to 11 inches (25–28 cm), often checked against the comfort rule 2R + T ≈ 24–25 in (60–64 cm). Always verify local building codes before forming stairs.",
  },
  {
    question: "How many bags of concrete mix do I need for stairs?",
    answer:
      "A 3-step sloped stair (7 in rise, 11 in tread, 36 in width, 5 in throat depth, 10% waste) is roughly 0.25 yd³ (about 6.7 ft³), requiring roughly 12 bags of 80 lb or 15 bags of 60 lb premixed concrete. The calculator shows exact bag counts for imperial and metric sizes.",
  },
  {
    question: "Do concrete stairs need rebar or wire mesh?",
    answer:
      "Yes, exterior steps, deck stairs, and load-bearing flights typically use rebar or welded wire reinforcement to resist cracking and bending stresses. Follow a structural engineer's drawings for structural or elevated stairs.",
  },
  {
    question: "How do I build the formwork for concrete stairs?",
    answer:
      "Build sturdy side stringers (angled forms) with well-braced riser boards so wet concrete does not bow or push the forms out. Coat contact faces with form release oil and brace sides every 2–3 ft.",
  },
  {
    question: "How long does it take for concrete stairs to cure?",
    answer:
      "Concrete typically sets enough to strip vertical riser/side forms in 24–48 hours (longer in cool weather), while reaching full design strength takes about 28 days. Keep concrete damp or cured during the first several days.",
  },
  {
    question: "How do I prevent slipping on concrete stairs?",
    answer:
      "Finish treads with a light broom texture while concrete is still plastic, bevel or round nosing edges slightly, and consider slip-resistant nosing strips or coatings on outdoor steps.",
  },
  {
    question: "Can I use this calculator for metric measurements?",
    answer:
      "Yes. Switch Measurement System to Metric to enter rise, tread, width, and throat depth in centimeters, and view volume in cubic meters (m³), 50 kg / 25 kg bag counts, and 1:2:3 dry mix quantities in metric units.",
  },
  {
    question: "What is the best concrete mix for stairs?",
    answer:
      "A 1:2:3 (cement:sand:aggregate) mix or ~3,000–3,500 PSI concrete is common for general stairs, while colder climates or heavier loads often call for a richer mix (such as 1:1.5:3) or air-entrained concrete.",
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
        dateModified: "2026-12-22",
        inLanguage: "en",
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
        name: "Concrete Stairs Calculator",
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
            name: "Concrete Stairs Calculator",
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
  const trim = (v: unknown, max = 24) =>
    typeof v === "string" ? v.slice(0, max) : "";

  return (
    <ConcreteStairsCalculatorClient
      initialSteps={trim(params.steps)}
      initialRise={trim(params.rise)}
      initialTread={trim(params.tread)}
      initialWidth={trim(params.width)}
      initialType={trim(params.type)}
      initialThroat={trim(params.throat)}
      initialLanding={trim(params.landing)}
      initialWaste={trim(params.waste)}
      initialUnit={trim(params.u)}
      initialReadyMixCost={trim(params.rmCost)}
      initialBagCost={trim(params.bagCost)}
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
              Concrete Stairs Calculator
            </li>
          </ol>
        </nav>

        <header className="mb-6 max-w-3xl">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-red-600">
            Free Construction Calculator
          </p>
          <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Concrete Stairs Calculator
          </h1>
          <p className="text-base leading-relaxed text-slate-700">
            Estimate concrete volume for stairs and staircases in cubic yards,
            cubic feet, or cubic meters. Choose sloped carriage (waist slab) or
            solid block fill, add waste and material prices, and get bag
            counts, 1:2:3 dry mix ratios, pitch angle, and formwork area.
          </p>
        </header>

        <section id="calculator" className="mb-12 scroll-mt-6">
          <Suspense
            fallback={
              <div className="grid animate-pulse gap-5 lg:grid-cols-12">
                <div className="h-[780px] rounded-2xl border bg-white p-4 lg:col-span-5" />
                <div className="h-[780px] rounded-2xl border bg-slate-50/80 p-4 lg:col-span-7" />
              </div>
            }
          >
            <CalculatorWithParams searchParams={searchParams} />
          </Suspense>
        </section>

          <div className="mb-8">
            <ConcreteStairsVisual />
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
            do I need for stairs?
          </h2>
          <p className="text-base font-medium leading-relaxed text-slate-800">
            For sloped carriage stairs, add each step triangle (0.5 × Rise ×
            Tread) and the sloped throat slab (√(Rise² + Tread²) × Throat
            Depth), multiply by step count and width, and add 10% waste. For
            full solid-block stairs, multiply n × (n + 1) ÷ 2 by one step block
            volume (Rise × Tread × Width) plus waste, then divide ft³ by 27 for
            cubic yards.
          </p>
        </section>

        <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <section id="how-to-calculate" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Calculator className="h-5 w-5 text-red-600" /> How to calculate
              concrete for stairs
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-slate-700">
              Stair volume depends on whether you are pouring a sloped carriage
              (waist slab) with step triangles or filling a full stepped block
              profile. Convert inches to feet (÷ 12) or centimeters to meters (÷
              100) before multiplying.
            </p>

            <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <h3 className="mb-2 text-sm font-bold text-slate-900">
                Stair volume formulas
              </h3>
              <div className="space-y-1 font-mono text-xs text-slate-800 sm:text-sm">
                <p>
                  Sloped Carriage: Volume = n × (0.5 × R × T + √(R² + T²) × d) × W
                </p>
                <p>
                  Solid Block Fill: Volume = [n × (n + 1) ÷ 2] × R × T × W
                </p>
                <p>Volume with waste = Base volume × (1 + Waste %)</p>
                <p>Cubic yards (from ft³) = Volume with waste ÷ 27</p>
                <p>
                  Formwork area ≈ Risers + Treads + 2 Side Stringers
                </p>
                <p>Dry volume = Volume with waste × 1.54 (bulking factor)</p>
                <p>Cement (1:2:3) = Dry volume × (1/6)</p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-slate-700">
              <strong>Unit note:</strong> Cross-section inputs in Imperial are in{" "}
              <em>inches</em> (divide by 12 for feet) and in Metric are in{" "}
              <em>centimeters</em> (divide by 100 for meters). For small step
              pours, compare 40 lb, 60 lb, and 80 lb bag yields in our{" "}
              <Link href="/concrete/concrete-bag-calculator" className={linkClass}>
                concrete bag calculator
              </Link>{" "}
              or check 1:2:3 dry ratios in the{" "}
              <Link href="/concrete/concrete-mix-calculator" className={linkClass}>
                concrete mix calculator
              </Link>
              .
            </p>
          </section>

          <section id="size-guide" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Ruler className="h-5 w-5 text-red-600" /> Stair type guide —
              dimensions &amp; mix
            </h2>

            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-800">
                  <tr>
                    <th scope="col" className="border-b p-2.5">
                      Stair Type
                    </th>
                    <th scope="col" className="border-b p-2.5">
                      Typical Rise
                    </th>
                    <th scope="col" className="border-b p-2.5">
                      Typical Tread
                    </th>
                    <th scope="col" className="border-b p-2.5">
                      Recommended Mix
                    </th>
                    <th scope="col" className="border-b p-2.5">
                      Notes
                    </th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      Garden / Step Entry
                    </th>
                    <td className="border-b p-2.5">6 in / 15 cm</td>
                    <td className="border-b p-2.5">12 in / 30 cm</td>
                    <td className="border-b p-2.5">1 : 2 : 3</td>
                    <td className="border-b p-2.5">Low traffic, mesh optional</td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      Deck Stairs
                    </th>
                    <td className="border-b p-2.5">7 in / 18 cm</td>
                    <td className="border-b p-2.5">11 in / 28 cm</td>
                    <td className="border-b p-2.5">1 : 2 : 3</td>
                    <td className="border-b p-2.5">
                      Needs footing &amp; reinforcement
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      Basement / Utility
                    </th>
                    <td className="border-b p-2.5">7.5 in / 19 cm</td>
                    <td className="border-b p-2.5">10 in / 25 cm</td>
                    <td className="border-b p-2.5">1 : 2 : 3</td>
                    <td className="border-b p-2.5">
                      Indoor cure, moisture barrier
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="border-b p-2.5 font-semibold">
                      Curved / Decorative
                    </th>
                    <td className="border-b p-2.5">6 in / 15 cm</td>
                    <td className="border-b p-2.5">14 in / 35 cm</td>
                    <td className="border-b p-2.5">1 : 2 : 3</td>
                    <td className="border-b p-2.5">
                      Flexible formwork, heavy rebar
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              Structural stairs must follow the engineer&apos;s specification.
              Local building codes govern maximum rise, minimum tread, and
              handrail rules.
            </p>
          </section>

          <section id="pour-lifts" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <MoveUpRight className="h-5 w-5 text-red-600" /> Pouring &amp;
              finishing best practices
            </h2>
            <p className="mb-3 text-sm leading-relaxed text-slate-700">
              Stairs are typically poured from the bottom riser upward so wet
              concrete doesn&apos;t spill out of lower forms:
            </p>
            <ul className="mb-4 list-disc space-y-1 pl-5 text-sm text-slate-700">
              <li>
                <strong>Formwork pressure</strong> — brace riser boards and
                stringers firmly so wet concrete does not bulge the sides.
              </li>
              <li>
                <strong>Consolidation</strong> — tap forms or vibrate gently to
                remove honeycombing without pushing mix over riser tops.
              </li>
              <li>
                <strong>Cold joints</strong> — if an interruption is unavoidable,
                stop cleanly at a riser face rather than mid-tread.
              </li>
              <li>
                <strong>Workability</strong> — keep slump consistent across the
                pour so treads can be floated and broom-finished evenly.
              </li>
            </ul>
          </section>

          <section id="worked-example" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
              <Calculator className="h-5 w-5 text-red-600" /> Worked example: 3
              steps at 7 in rise (sloped carriage)
            </h2>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <p className="mb-3 text-sm text-slate-700">
                3 steps, 7 in rise (0.5833 ft), 11 in tread (0.9167 ft), 36 in
                width (3.0 ft), 5 in throat depth (0.4167 ft), 1:2:3 mix, 10%
                waste:
              </p>
              <ul className="list-disc space-y-1.5 pl-4 font-mono text-xs text-slate-800 sm:text-sm">
                <li>
                  Step triangle area = 0.5 × 0.5833 × 0.9167 ={" "}
                  <strong>0.2674 ft²</strong>
                </li>
                <li>
                  Incline length = √(0.5833² + 0.9167²) ={" "}
                  <strong>1.0863 ft</strong>
                </li>
                <li>
                  Throat slab area per step = 1.0863 × 0.4167 ={" "}
                  <strong>0.4526 ft²</strong>
                </li>
                <li>
                  Base volume = 3 × (0.2674 + 0.4526) × 3.0 ={" "}
                  <strong>6.48 ft³</strong> (0.240 yd³)
                </li>
                <li>
                  With 10% waste = 6.48 × 1.10 ={" "}
                  <strong>7.13 ft³</strong> (<strong>0.264 yd³</strong>)
                </li>
                <li>
                  80 lb premixed bags = ⌈7.13 ÷ 0.60⌉ ={" "}
                  <strong>12 bags</strong>
                </li>
                <li>
                  Dry volume = 7.13 × 1.54 = <strong>10.98 ft³</strong>
                </li>
                <li>
                  Cement at 1:2:3 = 10.98 × (1/6) ={" "}
                  <strong>1.83 bags (94 lb)</strong>
                </li>
                <li>
                  Sand = 10.98 × (2/6) = <strong>3.66 ft³</strong> ·
                  Aggregate = 10.98 × (3/6) = <strong>5.49 ft³</strong>
                </li>
              </ul>
              <p className="mt-3 text-xs text-slate-600">
                Illustrative only. Verify reinforcement, footing depth, and local
                codes for your project, and budget total material and labor
                with our{" "}
                <Link href="/concrete/concrete-cost-calculator" className={linkClass}>
                  Concrete Cost Calculator
                </Link>
                .
              </p>
            </div>
          </section>

          <section id="formwork" className="mb-10 scroll-mt-6">
            <h2 className="mb-3 text-xl font-bold text-slate-950">
              Formwork &amp; reinforcement considerations
            </h2>
            <ul className="mb-4 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
              <li>
                <strong>Stringers</strong> — layout angled side forms accurately
                so every rise and tread matches.
              </li>
              <li>
                <strong>Riser boards</strong> — keep level and plumb for uniform
                step heights.
              </li>
              <li>
                <strong>Bracing</strong> — brace every 2–3 ft along the
                stringers to prevent bowing.
              </li>
              <li>
                <strong>Release agent</strong> — apply to form faces for clean
                stripping.
              </li>
              <li>
                <strong>Stripping time</strong> — typically 24–48 hours for
                stair forms, longer in cold weather.
              </li>
              <li>
                <strong>Reinforcement</strong> — use rebar or wire mesh to
                resist cracking, especially on exterior or load-bearing stairs.
              </li>
              <li>
                <strong>Nosing</strong> — add slip-resistant nosing or a broom
                finish on treads.
              </li>
            </ul>
          </section>

                      <section
              id="irc-stair-dimensions"
              data-seo-upgrade-batch4="stairs"
              className="mb-10 scroll-mt-6"
            >
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Residential Concrete Stair Code Benchmarks (IRC Section R311.7)
              </h2>
              <p className="mb-4 text-sm leading-7 text-slate-700">
                Always confirm local amendments with your building department before setting forms. Most US residential jurisdictions follow these standard International Residential Code (IRC) stair limits for safe riser and tread geometry.
              </p>

              <div className="mb-5 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Stair Measurement</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">IRC Standard Limit</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Formwork Tip</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700">
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">Max Riser Height</th>
                      <td className="border-b p-3 font-mono">7-3/4 in (196 mm)</td>
                      <td className="border-b p-3">Divide total rise evenly; keep under 3/8&quot; variation</td>
                    </tr>
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">Min Tread Depth</th>
                      <td className="border-b p-3 font-mono">10 in (254 mm)</td>
                      <td className="border-b p-3">11â€“12&quot; feels more comfortable on exterior steps</td>
                    </tr>
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">Min Stair Width</th>
                      <td className="border-b p-3 font-mono">36 in (914 mm)</td>
                      <td className="border-b p-3">48&quot;+ is common for front-entry concrete stoops</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 font-semibold">Typical Throat Thickness</th>
                      <td className="p-3 font-mono">4 â€“ 6 in</td>
                      <td className="p-3">Pour stiff low-slump mix so risers hold their shape</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                <p>
                  Adding a landing slab at the top or bottom? Pair this with our{" "}
                  <Link
                    href="/concrete/concrete-slab-calculator"
                    className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                  >
                    concrete slab calculator
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/concrete/concrete-weight-calculator"
                    className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                  >
                    concrete weight calculator
                  </Link>{" "}
                  to check total load and yardage.
                </p>
              </div>
            </section>

<section id="faq" className="mb-10 scroll-mt-6">
            <div className="mb-4 flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-red-600" />
              <h2 className="text-xl font-bold text-slate-950">
                Concrete Stairs Calculator FAQs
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
              Explore{" "}
              <Link href="/concrete" className={linkClass}>
                more concrete calculators
              </Link>
              , or estimate another element with the{" "}
              <Link
                href="/concrete/concrete-column-calculator"
                className={linkClass}
              >
                Concrete Column Calculator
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