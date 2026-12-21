// app/brick-block/mortar-mix-calculator/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  Home,
  Ruler,
} from "lucide-react";

import MortarMixCalculatorClient from "./mortar-mix-calculator-client";
import { MortarMixCalculatorVisual } from "./mortar-mix-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/brick-block/mortar-mix-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Mortar Mix Calculator: Cement, Sand & Lime for Mortar";
const DESCRIPTION =
  "Estimate cement bags, sand volume, lime, and water for brick and block walls. Supports Type M, S, N, O, K and 4:1 cement-to-sand mortar mix ratios.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    siteName: "Calculator Inch",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

const faqs = [
  {
    question: "How do I calculate mortar mix for a brick wall?",
    answer:
      "First find the net wall area and multiply by the mortar rate for your wall type and joint thickness (≈0.0204 cu ft/sq ft for single-wythe brick with 3/8-inch joints). Multiply by a dry-volume factor of 1.33, then split the dry volume by the mix ratio. For Type N (1:1:6), 1/8 of the dry volume is cement, 1/8 is lime, and 6/8 is sand.",
  },
  {
    question: "What is the difference between Type M, S, N, O, and K mortar?",
    answer:
      "Type M (1:1/4:3.5) is the highest-strength mix for foundations, retaining walls, and heavy loads. Type S (1:1/2:4.5) is high strength for below-grade or structural walls. Type N (1:1:6) is the standard above-grade mix. Type O (1:2:9) is low strength for non-load-bearing interior walls, and Type K (1:3:12) is very low strength for restoration work.",
  },
  {
    question: "How much cement and sand do I need for mortar?",
    answer:
      "A 20 ft × 8 ft single-wythe brick wall with 3/8-inch joints and 10% waste needs about 3.59 cu ft of wet mortar. With Type N and the 1.33 dry factor, that becomes about 4.77 cu ft dry → ~0.60 cu ft cement (1 × 94 lb bag rounded up), ~3.58 cu ft sand (≈0.13 cu yd, ~358 lb), and ~0.60 cu ft lime (1 × 50 lb bag rounded up).",
  },
  {
    question: "What is a 4:1 mortar mix used for?",
    answer:
      "A 4:1 mortar mix (4 parts sand to 1 part cement by volume, with no lime) is commonly used for general brickwork, blockwork, or rendering where a simple cement-to-sand batch is specified. Because it lacks lime for extra plasticity, workability can be stiffer than a cement-lime mix.",
  },
  {
    question: "How much water goes into mortar?",
    answer:
      "Water is added to achieve workability rather than a fixed rigid formula. As a rough guide, plan around 5.5 gallons per 94 lb bag of cement (water-to-cement ratio ≈ 0.5 by weight). Adjust gradually on site so the mortar holds its shape on a trowel without bleeding.",
  },
  {
    question: "Can I use this calculator for pre-blended mortar?",
    answer:
      "No — this calculator is for site-mixed mortar (cement, lime, and sand). For pre-blended bagged mortar, use the main Mortar Calculator, which estimates bag counts directly.",
  },
  {
    question: "Why multiply wet volume by 1.33?",
    answer:
      "Dry sand bulks when damp and the finished mortar compacts and shrinks slightly in place. Multiplying wet mortar volume by 1.33 converts in-place volume to dry material volume so you order enough cement, lime, and sand.",
  },
  {
    question: "Can I use this with metric measurements?",
    answer:
      "Yes. Switch to Metric to enter length and height in metres. The calculator returns cubic metres and tonnes of sand, 50 kg cement bags, 25 kg lime bags, and litres of water.",
  },
];

const relatedCalculators = [
  ["Brick Calculator", "/brick-block/brick-calculator"],
  ["Brick Paver Calculator", "/brick-block/brick-paver-calculator"],
  ["Brick Wall Calculator", "/brick-block/brick-wall-calculator"],
  ["Concrete Block Calculator", "/brick-block/concrete-block-calculator"],
  ["Cinder Block Calculator", "/brick-block/cinder-block-calculator"],
  ["Block Wall Calculator", "/brick-block/block-wall-calculator"],
  ["Mortar Calculator", "/brick-block/mortar-calculator"],
  ["Brick Cost Calculator", "/brick-block/brick-cost-calculator"],
];

function jsonLd() {
  const websiteId = `${SITE_URL}/#website`;
  const pageId = `${PAGE_URL}#webpage`;
  const calculatorId = `${PAGE_URL}#calculator`;
  const breadcrumbId = `${PAGE_URL}#breadcrumb`;
  const faqId = `${PAGE_URL}#faq`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${SITE_URL}/`,
        name: "Calculator Inch",
      },
      {
        "@type": "WebPage",
        "@id": pageId,
        url: PAGE_URL,
        name: TITLE,
        description: DESCRIPTION,
        dateModified: "2026-12-14",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": calculatorId },
        about: {
          "@type": "Thing",
          name: "Mortar mix proportions for brick and concrete block walls",
        },
        breadcrumb: { "@id": breadcrumbId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": calculatorId,
        name: "Mortar Mix Calculator",
        url: PAGE_URL,
        description: DESCRIPTION,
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
            name: "Brick & Block",
            item: `${SITE_URL}/brick-block`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Mortar Mix Calculator",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };
}

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function readParam(value: string | string[] | undefined, maxLength = 32) {
  return typeof value === "string" ? value.slice(0, maxLength) : "";
}

async function CalculatorSection({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;

  return (
    <MortarMixCalculatorClient
      initialLength={readParam(params.l)}
      initialHeight={readParam(params.h)}
      initialOpeningArea={readParam(params.oa)}
      initialWallType={readParam(params.type)}
      initialJoint={readParam(params.joint)}
      initialMix={readParam(params.mix)}
      initialWaste={readParam(params.waste)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function MortarMixCalculatorPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const structuredData = JSON.stringify(jsonLd()).replace(/</g, "\\u003c");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />

      <div className="min-h-screen bg-slate-50 text-slate-900">
        <div className="mx-auto w-full max-w-6xl px-4 py-5 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-3">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 sm:text-sm">
              <li>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1 hover:text-red-700"
                >
                  <Home aria-hidden="true" className="h-3.5 w-3.5" />
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li>
                <Link href="/brick-block" className="hover:text-red-700">
                  Brick &amp; Block
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="font-semibold text-slate-700">
                Mortar Mix Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Mortar Mix Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate how much cement, sand, and lime you need to mix masonry
              mortar for a brick or block wall. Choose a mix type (Type M, S, N,
              O, K or 4:1 cement:sand) and get exact ingredient quantities.
            </p>
          </header>

          {/* Calculator */}
          <section
            id="calculator"
            aria-label="Mortar mix quantity calculator"
            className="mb-10 scroll-mt-6"
          >
            <Suspense
              fallback={
                <div
                  className="grid gap-5 lg:grid-cols-12"
                  aria-label="Loading calculator"
                >
                  <div className="h-[540px] animate-pulse rounded-2xl bg-white lg:col-span-5" />
                  <div className="h-[540px] animate-pulse rounded-2xl bg-slate-100 lg:col-span-7" />
                </div>
              }
            >
              <CalculatorSection searchParams={searchParams} />
            </Suspense>
          </section>

          <div className="mb-8">
            <MortarMixCalculatorVisual />
          </div>

          {/* Quick answer */}
          <section
            aria-labelledby="quick-answer-heading"
            className="mb-8 rounded-xl border border-red-200 bg-red-50/70 p-4 sm:p-5"
          >
            <h2
              id="quick-answer-heading"
              className="mb-2 flex items-center gap-2 font-bold text-slate-950"
            >
              <CheckCircle2
                aria-hidden="true"
                className="h-5 w-5 text-red-700"
              />
              How much cement and sand do I need for mortar?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply the net wall area by the mortar rate for your wall type
              and joint thickness, apply the 1.33 dry-volume factor, and split
              by the mix ratio. For a standard single-wythe brick wall with
              3/8-inch joints and Type N mortar, budget roughly 0.60 cu ft of
              cement and 0.13 cubic yards of sand per 160 square feet of wall
              face. See the calculator above for your exact wall dimensions.
            </p>
          </section>

          <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            {/* How to */}
            <section id="how-to-calculate" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Calculator
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                How to calculate mortar mix quantities
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                A mortar mix estimate starts with wet mortar volume, converts
                that to dry material volume, and then divides the dry volume by
                the mix ratio. Cement is converted to bags, sand to volume and
                weight, and lime to bags (if the mix contains lime).
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Basic formula</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Net wall area = Wall length × Wall height − Opening area
                  <br />
                  Wet mortar volume = Net wall area × Mortar rate × (1 + Waste %
                  ÷ 100)
                  <br />
                  Dry material volume = Wet mortar volume × 1.33
                  <br />
                  Cement volume = Dry volume × (Cement parts ÷ Total parts)
                  <br />
                  Lime volume = Dry volume × (Lime parts ÷ Total parts)
                  <br />
                  Sand volume = Dry volume × (Sand parts ÷ Total parts)
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                The 1.33 factor converts wet, in-place mortar volume to dry
                batching volume. It accounts for sand bulking and slight
                shrinkage of the cured mortar. Cement is typically bought in 94
                lb bags (1 cu ft) in the US or 50 kg bags in metric, and
                hydrated lime in 50 lb or 25 kg bags. If you prefer pre-blended
                60-lb or 80-lb bags instead of batching on site, use our{" "}
                <Link
                  href="/brick-block/mortar-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  mortar calculator
                </Link>
                . Need unit counts first? Estimate bricks or blocks with our{" "}
                <Link
                  href="/brick-block/brick-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  brick calculator
                </Link>{" "}
                or{" "}
                <Link
                  href="/brick-block/concrete-block-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  concrete block calculator
                </Link>
                .
              </p>
            </section>

            {/* Mix types table */}
            <section id="mix-types" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Mortar mix types &amp; ratios
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">Mix type</th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Cement : Lime : Sand
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Approx. strength
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Typical use
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Type M
                      </th>
                      <td className="p-3 font-mono text-slate-700">
                        1 : 0.25 : 3.5
                      </td>
                      <td className="p-3 text-slate-600">≈ 2,500 psi</td>
                      <td className="p-3 text-slate-600">
                        Foundations, retaining walls, heavy loads
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Type S
                      </th>
                      <td className="p-3 font-mono text-slate-700">
                        1 : 0.5 : 4.5
                      </td>
                      <td className="p-3 text-slate-600">≈ 1,800 psi</td>
                      <td className="p-3 text-slate-600">
                        Below-grade masonry, structural walls
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Type N
                      </th>
                      <td className="p-3 font-mono text-slate-700">1 : 1 : 6</td>
                      <td className="p-3 text-slate-600">≈ 750 psi</td>
                      <td className="p-3 text-slate-600">
                        Above-grade exterior &amp; interior (standard)
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Type O
                      </th>
                      <td className="p-3 font-mono text-slate-700">1 : 2 : 9</td>
                      <td className="p-3 text-slate-600">≈ 350 psi</td>
                      <td className="p-3 text-slate-600">
                        Non-load-bearing interior walls
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        Type K
                      </th>
                      <td className="p-3 font-mono text-slate-700">
                        1 : 3 : 12
                      </td>
                      <td className="p-3 text-slate-600">≈ 75 psi</td>
                      <td className="p-3 text-slate-600">
                        Non-structural, restoration work
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        4:1 Cement–Sand
                      </th>
                      <td className="p-3 font-mono text-slate-700">1 : 0 : 4</td>
                      <td className="p-3 text-slate-600">Varies</td>
                      <td className="p-3 text-slate-600">
                        No lime; 1 part cement to 4 parts sand
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Values are by volume. Follow project specifications — mortar
                type should be selected by a qualified designer based on
                exposure and structural requirements.
              </p>
            </section>

            {/* Worked example */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: Type N mortar for a brick wall
              </h2>
              <p className="leading-7 text-slate-700">
                A 20 ft × 8 ft single-wythe brick wall with no openings has a
                net area of 160 sq ft. At 3/8-inch joints the rate is 0.0204
                cu ft/sq ft, so wet mortar is 3.26 cu ft. With 10% waste it
                becomes 3.59 cu ft. The dry volume is 3.59 × 1.33 = 4.77 cu ft.
              </p>
              <p className="mt-3 leading-7 text-slate-700">
                For Type N (1:1:6, total 8 parts): cement = 4.77 × 1/8 = 0.60
                cu ft (1 × 94 lb bag rounded up); lime = 4.77 × 1/8 = 0.60 cu
                ft (1 × 50 lb bag rounded up); sand = 4.77 × 6/8 = 3.58 cu ft
                (≈0.13 cu yd, ≈358 lb). Water is roughly 3.1 gallons.
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Illustrative only. Confirm against the product bag label and
                project specification.
              </p>
            </section>

            {/* Planning tips */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                What affects mortar mix quantities?
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>Wall area — minus doors, windows, and other openings.</li>
                <li>Wall type — brick vs. block and single vs. double wythe.</li>
                <li>Joint thickness — thicker joints use more mortar.</li>
                <li>Mix ratio — richer mixes use more cement and less sand.</li>
                <li>Waste allowance — for spillage, mixing loss, and cleanup.</li>
                <li>
                  Sand moisture — damp sand bulks; the 1.33 factor accounts
                  for typical conditions but adjust for very wet or very dry
                  sand.
                </li>
                <li>
                  Grout for reinforced, core-filled walls is measured
                  separately and is not included here.
                </li>
              </ul>
            </section>

            {/* FAQ */}
            <section id="faq" className="mb-10 scroll-mt-6">
              <div className="mb-4 flex items-center gap-2">
                <HelpCircle
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                <h2 className="text-xl font-bold text-slate-950">
                  Mortar Mix Calculator FAQs
                </h2>
              </div>
              <div className="space-y-4">
                {faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-xl border border-slate-200 bg-slate-50/40 p-4 sm:p-5"
                  >
                    <h3 className="text-base font-bold text-slate-900">
                      {faq.question}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-700">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Related calculators */}
            <section id="related-calculators" className="scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <BookOpen aria-hidden="true" className="h-5 w-5 text-red-700" />
                Related Brick &amp; Block Calculators
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Explore these related tools or browse{" "}
                <Link
                  href="/brick-block"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  all brick and block calculators
                </Link>{" "}
                for other masonry and construction estimates.
              </p>
              <ul className="grid gap-2.5 text-sm sm:grid-cols-2 lg:grid-cols-3">
                {relatedCalculators.map(([name, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="group flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-3 font-semibold text-slate-700 transition hover:border-red-300 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                    >
                      <span>{name}</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </article>
        </div>
      </div>
    </>
  );
}