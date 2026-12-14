// app/concrete/fence-post-concrete-calculator/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  ChevronRight,
  HelpCircle,
  Home,
  Package,
  Ruler,
} from "lucide-react";

import FencePostConcreteCalculatorClient from "./fence-post-concrete-calculator-client";
import { FencePostConcreteVisual } from "./fence-post-concrete-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/concrete/fence-post-concrete-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Fence Post Concrete Calculator: Bags per Post (50, 60, 80 lb)";
const DESCRIPTION =
  "Enter post size, hole size, depth and post count. Get 50, 60 and 80 lb bags per post and total, with gravel and 10% waste.";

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
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
};

const faqs = [
  {
    question: "How many bags per fence post?",
    answer:
      "Use the quick-reference table above and confirm with your exact hole size in the calculator. Most 4×4 posts (3.5×3.5 in actual) in a 12 in wide, 30 in deep hole with 6 in gravel need 3 bags of 80 lb, 4 bags of 60 lb, or 5 bags of 50 lb concrete per post.",
  },
  {
    question: "Should I use 60 lb or 80 lb concrete bags for fence posts?",
    answer:
      "Same hole, more bags with 60 lb: a 60 lb bag yields 0.45 cu ft (75% of an 80 lb bag at 0.60 cu ft). The calculator shows 50, 60, and 80 lb counts side by side so you can buy whichever size is easiest to carry or on sale—always check the bag label for yield.",
  },
  {
    question: "Do you subtract the post volume from the concrete calculation?",
    answer:
      "Yes. A buried 4×4 post displaces roughly 0.26 cu ft over a 36 in pour (and 0.17 cu ft over a 24 in pour). Subtracting actual post displacement (3.5×3.5 in for 4×4, 5.5×5.5 in for 6×6) keeps you from overbuying.",
  },
  {
    question: "Do I need gravel at the bottom of a fence post hole?",
    answer:
      "Yes—4 to 6 inches of compacted gravel under the post improves drainage and helps keep water from pooling against the wood bottom. Entering gravel depth in the calculator reduces concrete fill depth automatically, or price bulk stone in our Gravel Calculator.",
  },
  {
    question: "Should I use fast-setting or standard concrete mix?",
    answer:
      "Fast-setting concrete typically sets enough to support the post in 20–40 minutes without mixing in a wheelbarrow, while standard 80 lb mix needs bracing for 24+ hours. Follow the bag directions for water and cure time either way.",
  },
  {
    question: "Should I buy an extra bag for irregular or sandy holes?",
    answer:
      "Yes. The calculator defaults to 10% waste for firm soil; increase waste to 15%–25% for sandy, rocky, or bell-bottomed holes and buy at least one extra bag for touch-ups and crowning.",
  },
];

const relatedCalculators = [
  ["Concrete Bag Calculator", "/concrete/concrete-bag-calculator"],
  ["Concrete Column Calculator", "/concrete/concrete-column-calculator"],
  ["Gravel Calculator", "/concrete/gravel-calculator"],
  ["Concrete Calculator", "/concrete/concrete-calculator"],
  ["Concrete Footing Calculator", "/concrete/concrete-footing-calculator"],
  ["Concrete Cost Calculator", "/concrete/concrete-cost-calculator"],
];

function jsonLd() {
  const websiteId = `${SITE_URL}/#website`;
  const pageId = `${PAGE_URL}#webpage`;
  const breadcrumbId = `${PAGE_URL}#breadcrumb`;
  const appId = `${PAGE_URL}#software`;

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
        about: {
          "@type": "Thing",
          name: "Fence post concrete bag estimation for 50 lb, 60 lb, and 80 lb bags with gravel base and post displacement",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Fence Post Concrete Calculator",
        applicationCategory: "UtilityApplication",
        applicationSubCategory: "Construction Calculator",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript",
        isAccessibleForFree: true,
        url: PAGE_URL,
        description: DESCRIPTION,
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
            name: "Fence Post Concrete Calculator",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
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
    <FencePostConcreteCalculatorClient
      initialPreset={readParam(params.preset)}
      initialCustomW={readParam(params.cw)}
      initialCustomD={readParam(params.cd)}
      initialHoleDia={readParam(params.dia)}
      initialHoleDepth={readParam(params.depth)}
      initialGravel={readParam(params.gravel)}
      initialPosts={readParam(params.posts)}
      initialWaste={readParam(params.waste)}
      initialBagPrice={readParam(params.price)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function FencePostConcreteCalculatorPage({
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
                <Link href="/concrete" className="hover:text-red-700">
                  Concrete
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="font-semibold text-slate-700">
                Fence Post Concrete Calculator
              </li>
            </ol>
          </nav>

          {/* H1 — Widget immediately below H1 */}
          <header className="mb-4 max-w-3xl">
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Fence Post Concrete Calculator
            </h1>
          </header>

          <section
            id="calculator"
            aria-label="Fence post concrete calculator"
            className="mb-10 scroll-mt-6"
          >
            <Suspense
              fallback={
                <div className="grid gap-5 lg:grid-cols-12">
                  <div className="h-[520px] animate-pulse rounded-2xl bg-white lg:col-span-5" />
                  <div className="h-[520px] animate-pulse rounded-2xl bg-slate-100 lg:col-span-7" />
                </div>
              }
            >
              <CalculatorSection searchParams={searchParams} />
            </Suspense>
          </section>

          <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <FencePostConcreteVisual />

            {/* §6 Quick-reference table */}
            <section id="quick-reference" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Package aria-hidden="true" className="h-5 w-5 text-red-700" />
                Quick reference: bags per post
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">Post</th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Hole dia × total depth
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">Fill depth</th>
                      <th scope="col" className="p-3 font-bold text-slate-800">80 lb (0.60)</th>
                      <th scope="col" className="p-3 font-bold text-slate-800">60 lb (0.45)</th>
                      <th scope="col" className="p-3 font-bold text-slate-800">50 lb (0.375)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-medium text-slate-700">
                        4×4 (3.5 in)
                      </th>
                      <td className="p-3 font-mono text-slate-700">10 in × 30 in</td>
                      <td className="p-3 font-mono text-slate-700">24 in</td>
                      <td className="p-3 font-mono font-semibold text-red-700">2</td>
                      <td className="p-3 font-mono text-slate-700">3</td>
                      <td className="p-3 font-mono text-slate-700">3</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-medium text-slate-700">
                        4×4 (3.5 in)
                      </th>
                      <td className="p-3 font-mono text-slate-700">12 in × 30 in</td>
                      <td className="p-3 font-mono text-slate-700">24 in</td>
                      <td className="p-3 font-mono font-semibold text-red-700">3</td>
                      <td className="p-3 font-mono text-slate-700">4</td>
                      <td className="p-3 font-mono text-slate-700">5</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-medium text-slate-700">
                        4×4 (3.5 in)
                      </th>
                      <td className="p-3 font-mono text-slate-700">12 in × 36 in</td>
                      <td className="p-3 font-mono text-slate-700">30 in</td>
                      <td className="p-3 font-mono font-semibold text-red-700">4</td>
                      <td className="p-3 font-mono text-slate-700">5</td>
                      <td className="p-3 font-mono text-slate-700">6</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-medium text-slate-700">
                        4×4 (3.5 in)
                      </th>
                      <td className="p-3 font-mono text-slate-700">10 in × 42 in</td>
                      <td className="p-3 font-mono text-slate-700">36 in</td>
                      <td className="p-3 font-mono font-semibold text-red-700">3</td>
                      <td className="p-3 font-mono text-slate-700">4</td>
                      <td className="p-3 font-mono text-slate-700">5</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-medium text-slate-700">
                        6×6 (5.5 in)
                      </th>
                      <td className="p-3 font-mono text-slate-700">14 in × 36 in</td>
                      <td className="p-3 font-mono text-slate-700">30 in</td>
                      <td className="p-3 font-mono font-semibold text-red-700">4</td>
                      <td className="p-3 font-mono text-slate-700">6</td>
                      <td className="p-3 font-mono text-slate-700">7</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-medium text-slate-700">
                        6×6 (5.5 in)
                      </th>
                      <td className="p-3 font-mono text-slate-700">16 in × 42 in</td>
                      <td className="p-3 font-mono text-slate-700">36 in</td>
                      <td className="p-3 font-mono font-semibold text-red-700">7</td>
                      <td className="p-3 font-mono text-slate-700">9</td>
                      <td className="p-3 font-mono text-slate-700">11</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-2.5 text-xs text-slate-600">
                Assumes 6 in gravel base, 10% waste, actual post sizes, rounds up per
                post.
              </p>
            </section>

            {/* §3 Formulas and yields */}
            <section id="how-many-bags" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Calculator aria-hidden="true" className="h-5 w-5 text-red-700" />
                How many bags of concrete per fence post?
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Whether you call it a concrete calculator for fence posts or a
                concrete fence post calculator, the math subtracts actual buried post
                displacement from the cylinder hole volume over the concrete fill depth:
              </p>
              <div className="mb-5 rounded-xl bg-slate-50 p-4 font-mono text-xs leading-7 text-slate-800 sm:text-sm">
                Fill depth = hole depth − gravel base depth
                <br />
                Hole volume = π × (hole diameter / 2)² × fill depth
                <br />
                Post volume = post width × post depth × fill depth (round: π × r² × fill depth)
                <br />
                Net concrete = (hole volume − post volume) × (1 + waste %)
                <br />
                Bags per post = ceil(net concrete ÷ bag yield)
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">Bag Size</th>
                      <th scope="col" className="p-3 font-bold text-slate-800">Yield (cu ft)</th>
                      <th scope="col" className="p-3 font-bold text-slate-800">Yield (m³)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-medium text-slate-700">50 lb</th>
                      <td className="p-3 font-mono text-slate-700">0.375</td>
                      <td className="p-3 font-mono text-slate-700">0.0106</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-medium text-slate-700">60 lb</th>
                      <td className="p-3 font-mono text-slate-700">0.45</td>
                      <td className="p-3 font-mono text-slate-700">0.0127</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-medium text-slate-700">80 lb</th>
                      <td className="p-3 font-mono text-slate-700">0.60</td>
                      <td className="p-3 font-mono text-slate-700">0.0170</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-700">
                <strong>Bags round up per post. A partial bag left over beats a short hole.</strong>{" "}
                Always check the bag label for yield, as brand yields vary. For slabs or
                other pours, use our{" "}
                <Link
                  href="/concrete/concrete-bag-calculator"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Concrete Bag Calculator
                </Link>
                .
              </p>
            </section>

            {/* Hole depth & width rules */}
            <section id="hole-rules" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                How deep and wide should the hole be?
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  <strong>Hole diameter (3× rule):</strong> Dig 3× the actual post
                  width—for a 4×4 post (3.5 in actual), dig a <strong>10–12 in</strong>{" "}
                  wide hole.
                </li>
                <li>
                  <strong>Hole depth (1/3 rule + frost line):</strong> Bury 1/3 of the
                  above-ground fence height (minimum <strong>24 in</strong>) and always
                  dig below your local frost line (24–36 in for a typical 6 ft fence).
                </li>
                <li>
                  <strong>Gravel &amp; crown:</strong> Place <strong>4–6 in</strong> of
                  gravel at the bottom for drainage, and slope (crown) the top of the
                  concrete away from the post to shed rainwater.
                </li>
              </ul>
              <p className="mt-3 text-sm leading-6 text-slate-700">
                Read our full{" "}
                <Link
                  href="/guides/how-many-80lb-bags-of-concrete-for-a-fence-post"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  how many 80 lb bags of concrete for a fence post
                </Link>{" "}
                guide for regional frost-line depths and wet-mix vs. dry-pour rules.
              </p>
            </section>

            {/* §7 Worked examples */}
            <section id="worked-examples" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Worked examples (actual post dimensions)
              </h2>
              <div className="space-y-4">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
                  <h3 className="mb-2 text-base font-bold text-slate-900">
                    Example A: Defaults Run (10 posts, 4×4, 12 in hole, 30 in total, 6 in gravel)
                  </h3>
                  <ul className="space-y-1 font-mono text-xs text-slate-800 sm:text-sm">
                    <li>• Concrete fill depth = 30 − 6 = <strong>24 in</strong></li>
                    <li>• Hole volume = π × 6² × 24 = 2,714 in³ = <strong>1.57 cu ft</strong></li>
                    <li>• Post volume = 3.5 × 3.5 × 24 = 294 in³ = <strong>0.17 cu ft</strong></li>
                    <li>• Net concrete = 1.40 cu ft × 1.10 waste = <strong>1.54 cu ft</strong></li>
                    <li>
                      • Per post: 80 lb = <strong>3 bags</strong> | 60 lb ={" "}
                      <strong>4 bags</strong> | 50 lb = <strong>5 bags</strong>
                    </li>
                    <li>
                      • Job total (×10 posts): <strong>30 × 80 lb / 40 × 60 lb / 50 × 50 lb</strong>
                    </li>
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
                  <h3 className="mb-2 text-base font-bold text-slate-900">
                    Example B: 6 ft Privacy Fence (4×4, 10 in hole, 42 in total = 36 in concrete + 6 in gravel)
                  </h3>
                  <ul className="space-y-1 font-mono text-xs text-slate-800 sm:text-sm">
                    <li>• Hole volume = <strong>1.64 cu ft</strong> | Minus 4×4 post = <strong>0.26 cu ft</strong></li>
                    <li>• Net = 1.38 cu ft × 1.10 waste = <strong>1.52 cu ft</strong></li>
                    <li>
                      • 80 lb bags: 1.52 ÷ 0.60 = 2.53 → <strong>3 bags/post</strong>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* §6 Second table — by fence job */}
            <section id="by-fence-job" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Fence post concrete by job
              </h2>
              <p className="mb-3 text-sm leading-6 text-slate-700">
                Note: This guide table uses <strong>concrete fill depth</strong> (excluding
                the 4–6 in gravel base), whereas the quick-reference table above uses{" "}
                <strong>total hole depth</strong>.
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">Job (concrete depth basis)</th>
                      <th scope="col" className="p-3 font-bold text-slate-800">Hole</th>
                      <th scope="col" className="p-3 font-bold text-slate-800">Concrete depth</th>
                      <th scope="col" className="p-3 font-bold text-slate-800">80 lb</th>
                      <th scope="col" className="p-3 font-bold text-slate-800">60 lb</th>
                      <th scope="col" className="p-3 font-bold text-slate-800">50 lb fast-set</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-medium text-slate-700">
                        4 ft fence, line post
                      </th>
                      <td className="p-3 font-mono text-slate-700">8 in</td>
                      <td className="p-3 font-mono text-slate-700">24 in</td>
                      <td className="p-3 font-mono font-semibold text-red-700">2</td>
                      <td className="p-3 font-mono text-slate-700">2</td>
                      <td className="p-3 font-mono text-slate-700">2–3</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-medium text-slate-700">
                        Deep frost post
                      </th>
                      <td className="p-3 font-mono text-slate-700">10 in</td>
                      <td className="p-3 font-mono text-slate-700">48 in</td>
                      <td className="p-3 font-mono font-semibold text-red-700">4</td>
                      <td className="p-3 font-mono text-slate-700">5</td>
                      <td className="p-3 font-mono text-slate-700">6</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-medium text-slate-700">
                        Corner / end post
                      </th>
                      <td className="p-3 font-mono text-slate-700">12 in</td>
                      <td className="p-3 font-mono text-slate-700">36 in</td>
                      <td className="p-3 font-mono font-semibold text-red-700">4</td>
                      <td className="p-3 font-mono text-slate-700">5</td>
                      <td className="p-3 font-mono text-slate-700">6</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-medium text-slate-700">
                        Double-gate post, 6×6
                      </th>
                      <td className="p-3 font-mono text-slate-700">12 in</td>
                      <td className="p-3 font-mono text-slate-700">48 in</td>
                      <td className="p-3 font-mono font-semibold text-red-700">5</td>
                      <td className="p-3 font-mono text-slate-700">7</td>
                      <td className="p-3 font-mono text-slate-700">8</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-700">
                <strong>100 ft fence example:</strong> 11 line posts × 3 + 2 corner/end × 4 +
                2 gate posts × 5 + 2 spare = <strong>53 × 80 lb = 4,240 lb</strong>. See the
                full chart and cost breakdown in{" "}
                <Link
                  href="/guides/how-many-80lb-bags-of-concrete-for-a-fence-post"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  how many 80 lb bags of concrete for a fence post
                </Link>
                .
              </p>
            </section>

            {/* §8 FAQs */}
            <section id="faq" className="mb-10 scroll-mt-6">
              <div className="mb-4 flex items-center gap-2">
                <HelpCircle aria-hidden="true" className="h-5 w-5 text-red-700" />
                <h2 className="text-xl font-bold text-slate-950">Common questions</h2>
              </div>
              <div className="space-y-3">
                {faqs.map((faq) => (
                  <details
                    key={faq.question}
                    open
                    className="group rounded-xl border border-slate-200 p-4"
                  >
                    <summary className="cursor-pointer font-semibold text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600">
                      {faq.question}
                    </summary>
                    <p className="mt-3 text-sm leading-7 text-slate-700">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>

            <section id="related-calculators" className="scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <BookOpen aria-hidden="true" className="h-5 w-5 text-red-700" />
                Related Concrete Calculators
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Explore more tools across our{" "}
                <Link
                  href="/concrete"
                  className="font-semibold text-red-700 underline hover:text-red-800"
                >
                  Concrete Calculators Hub
                </Link>
                .
              </p>
              <ul className="grid gap-2.5 text-sm sm:grid-cols-2 lg:grid-cols-3">
                {relatedCalculators.map(([name, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="group flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-3 font-semibold text-slate-700 transition hover:border-red-300 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                    >
                      <span>{name}</span>
                      <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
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