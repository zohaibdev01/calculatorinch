// app/concrete/rebar-calculator/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  HelpCircle,
  Home,
  Ruler,
} from "lucide-react";
import { buildPageMetadata, resolveSiteUrl } from "@/lib/seo";
import RebarCalculatorClient from "./rebar-calculator-client";
import { RebarVisual } from "./rebar-calculator-visuals";

const SITE_URL = resolveSiteUrl();
const CURRENT_PATH = "/concrete/rebar-calculator";
const PAGE_URL = `${SITE_URL}${CURRENT_PATH}`;
const MODIFIED_DATE = "2026-12-25";

const PAGE_TITLE =
  "Rebar Calculator for Concrete Slab - Steel Bars, Weight & Cost";
const PAGE_DESCRIPTION =
  "Free steel rebar calculator for concrete slabs, driveways, and patios. Calculate exact bar counts, 20-ft sticks, rebar weight (ASTM A615), spacing, chairs, tie wire, and 2026 cost.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: CURRENT_PATH,
  keywords: [
    "rebar calculator",
    "rebar calculator for slab",
    "rebar calculator for concrete slab",
    "steel rebar calculator",
    "rebar weight calculator",
    "steel rebar weight calculator",
    "rebar spacing for concrete slab",
    "reinforcement calculator",
    "how to calculate rebar for slab",
  ],
});

const FAQS = [
  {
    question: "How do I calculate rebar for a concrete slab?",
    answer:
      "Subtract twice your edge cover from each slab side to get the clear span. Divide each clear span by your grid spacing (in inches) and add 1 to find the number of bars running the opposite way. Multiply bars by clear bar length in both directions, add 10% for lap splices and cuts, then divide by 20 ft (or 10 ft) to get the sticks to buy.",
  },
  {
    question: "How much rebar do I need for a 20x20 concrete slab?",
    answer:
      "With #4 rebar (1/2 in) on a 12-inch grid and 2-inch edge cover, a 20x20 ft slab takes 20 bars each way (about 787 linear feet before waste). Adding 10% for cuts and lap splices brings the order to ~865 linear feet, or 44 sticks of 20-foot rebar (~588 lb of steel).",
  },
  {
    question:
      "What rebar size and spacing is standard for a residential slab or driveway?",
    answer:
      "Most residential patios, garage slabs, and driveways use #4 rebar (1/2 inch) spaced at 12 to 18 inches on center in both directions. Heavy equipment pads or structural footings often step up to #5 bars. Always confirm with local building codes.",
  },
  {
    question: "How much should rebar overlap at a splice?",
    answer:
      "A common planning rule is 40 bar diameters (40d): roughly 15 inches for #3 rebar, 20 inches for #4, 25 inches for #5, and 30 inches for #6. Tie each lap splice securely with wire in at least two spots.",
  },
  {
    question: "How much does a 20-foot stick of #4 rebar weigh?",
    answer:
      "Per ASTM A615 nominal weights, #4 rebar weighs 0.668 lb per linear foot - so one 20-foot stick weighs about 13.4 lb (roughly 150 sticks per US short ton).",
  },
  {
    question: "How many rebar chairs do I need for a slab?",
    answer:
      "A practical rule of thumb for flatwork is one chair or dobie block roughly every 4 ft x 4 ft (16 sq ft) on a single mat so the steel stays suspended near mid-slab depth instead of sinking onto the gravel.",
  },
];

function buildJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        inLanguage: "en",
        dateModified: MODIFIED_DATE,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${PAGE_URL}#calculator`,
        name: "Rebar Calculator for Slab",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Web",
        url: PAGE_URL,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Concrete Calculators",
            item: `${SITE_URL}/concrete`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Rebar Calculator",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };
}

export default function RebarCalculatorPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildJsonLd()).replace(/</g, "\\u003c"),
        }}
      />

      <nav
        aria-label="Breadcrumb"
        className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-slate-600"
      >
        <Link href="/" className="inline-flex items-center gap-1 hover:text-red-700">
          <Home className="h-3.5 w-3.5" aria-hidden="true" /> Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
        <Link href="/concrete" className="hover:text-red-700">
          Concrete Calculators
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
        <span className="font-semibold text-slate-900">Rebar Calculator</span>
      </nav>

      <header className="mb-7">
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-red-700">
          Concrete Reinforcement Takeoff
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          Rebar Calculator for Concrete Slab
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">
          Use this free steel rebar calculator to estimate exact bar counts,
          20-foot sticks, rebar weight, chairs, and cost for a patio, garage
          floor, or driveway. Enter your slab dimensions in Imperial or Metric
          below and click Calculate Rebar for a complete takeoff with edge cover
          and lap splices included.
        </p>
      </header>

      <section id="calculator" className="mb-12">
        <Suspense
          fallback={
            <div className="h-64 rounded-2xl border border-slate-200 bg-slate-50" />
          }
        >
          <RebarCalculatorClient visual={<RebarVisual />} />
        </Suspense>
      </section>

      <section id="rebar-weight-chart" className="mb-10 scroll-mt-6">
        <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
          <Ruler className="h-5 w-5 text-red-700" aria-hidden="true" />
          Steel Rebar Weight Calculator Chart (ASTM A615) &amp; 2026 Prices
        </h2>
        <p className="mb-4 text-sm leading-7 text-slate-700">
          Steel yards often quote rebar by the ton (~<strong>$1,300 - $2,000 per ton</strong>), while retail stores sell 10-foot or 20-foot sticks. Here are the nominal weights and rough planning prices so you can compare quotes apples to apples.
        </p>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-800">
              <tr>
                <th scope="col" className="border-b p-3 font-bold">Bar Size</th>
                <th scope="col" className="border-b p-3 font-bold">Weight (lb/ft)</th>
                <th scope="col" className="border-b p-3 font-bold">20-ft Stick</th>
                <th scope="col" className="border-b p-3 font-bold">Sticks / Ton</th>
                <th scope="col" className="border-b p-3 font-bold">40d Lap Splice</th>
                <th scope="col" className="border-b p-3 font-bold">Est. Cost / ft</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              <tr>
                <th scope="row" className="border-b p-3 font-semibold">#3 (3/8 in)</th>
                <td className="border-b p-3 font-mono">0.376 lb/ft</td>
                <td className="border-b p-3 font-mono">7.5 lb</td>
                <td className="border-b p-3 font-mono">266</td>
                <td className="border-b p-3 font-mono">15 in</td>
                <td className="border-b p-3 font-mono">$0.40 - $1.25</td>
              </tr>
              <tr>
                <th scope="row" className="border-b p-3 font-semibold">#4 (1/2 in)</th>
                <td className="border-b p-3 font-mono">0.668 lb/ft</td>
                <td className="border-b p-3 font-mono">13.4 lb</td>
                <td className="border-b p-3 font-mono">150</td>
                <td className="border-b p-3 font-mono">20 in</td>
                <td className="border-b p-3 font-mono">$0.50 - $1.75</td>
              </tr>
              <tr>
                <th scope="row" className="border-b p-3 font-semibold">#5 (5/8 in)</th>
                <td className="border-b p-3 font-mono">1.043 lb/ft</td>
                <td className="border-b p-3 font-mono">20.9 lb</td>
                <td className="border-b p-3 font-mono">96</td>
                <td className="border-b p-3 font-mono">25 in</td>
                <td className="border-b p-3 font-mono">$0.70 - $2.25</td>
              </tr>
              <tr>
                <th scope="row" className="border-b p-3 font-semibold">#6 (3/4 in)</th>
                <td className="border-b p-3 font-mono">1.502 lb/ft</td>
                <td className="border-b p-3 font-mono">30.0 lb</td>
                <td className="border-b p-3 font-mono">67</td>
                <td className="border-b p-3 font-mono">30 in</td>
                <td className="border-b p-3 font-mono">$0.90 - $2.75</td>
              </tr>
              <tr>
                <th scope="row" className="p-3 font-semibold">#8 (1 in)</th>
                <td className="p-3 font-mono">2.670 lb/ft</td>
                <td className="p-3 font-mono">53.4 lb</td>
                <td className="p-3 font-mono">37</td>
                <td className="p-3 font-mono">40 in</td>
                <td className="p-3 font-mono">$1.25 - $4.50</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="spacing-guide" className="mb-10 scroll-mt-6">
        <h2 className="mb-3 text-xl font-bold text-slate-950">
          Rebar Spacing for Concrete Slab &amp; Cover Rules (ACI 318)
        </h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-800">
              <tr>
                <th scope="col" className="border-b p-3 font-bold">Project Type</th>
                <th scope="col" className="border-b p-3 font-bold">Typical Bar Size</th>
                <th scope="col" className="border-b p-3 font-bold">Typical Spacing</th>
                <th scope="col" className="border-b p-3 font-bold">Edge / Bottom Cover</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              <tr>
                <th scope="row" className="border-b p-3 font-semibold">Patio / Walkway Slab</th>
                <td className="border-b p-3">#3 or #4</td>
                <td className="border-b p-3">12&quot;-18&quot; each way</td>
                <td className="border-b p-3">1.5&quot;-2&quot; bottom</td>
              </tr>
              <tr>
                <th scope="row" className="border-b p-3 font-semibold">Garage Slab / Driveway</th>
                <td className="border-b p-3">#4 (1/2 in)</td>
                <td className="border-b p-3">12&quot;-18&quot; each way</td>
                <td className="border-b p-3">2&quot; bottom &amp; edges</td>
              </tr>
              <tr>
                <th scope="row" className="border-b p-3 font-semibold">Strip Footing</th>
                <td className="border-b p-3">#4 or #5</td>
                <td className="border-b p-3">2-3 continuous bars</td>
                <td className="border-b p-3">3&quot; (cast against soil)</td>
              </tr>
              <tr>
                <th scope="row" className="p-3 font-semibold">Retaining Wall</th>
                <td className="p-3">#5 or #6</td>
                <td className="p-3">12&quot; vert / 16&quot; horiz</td>
                <td className="p-3">1.5&quot;-3&quot; per exposure</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="worked-example" className="mb-10 scroll-mt-6">
        <h2 className="mb-3 text-xl font-bold text-slate-950">
          How to Calculate Rebar for a Slab (20 x 20 ft Example)
        </h2>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-700">
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <strong>Clear span per side:</strong> 240 in - 4 in (2&quot; cover each edge) = <strong>236 in (19.67 ft)</strong>.
            </li>
            <li>
              <strong>Bars each way:</strong> floor(236 / 12) + 1 = <strong>20 bars</strong> each way (40 bars total).
            </li>
            <li>
              <strong>Linear feet (+10% laps/cuts):</strong> 40 x 19.67 = 787 ft -&gt; <strong>865 linear ft</strong>.
            </li>
            <li>
              <strong>20-ft sticks to order:</strong> ceil(865 / 20) = <strong>44 sticks</strong> (~<strong>588 lb</strong> of #4 steel, plus <strong>25 chairs</strong>).
            </li>
          </ul>
        </div>
      </section>

      <section id="faq" className="mb-10 scroll-mt-6">
        <div className="mb-4 flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-red-700" aria-hidden="true" />
          <h2 className="text-xl font-bold text-slate-950">Rebar Calculator FAQs</h2>
        </div>
        <div className="space-y-3">
          {FAQS.map((faq) => (
            <details key={faq.question} open className="rounded-xl border border-slate-200 p-4">
              <summary className="cursor-pointer font-semibold text-slate-900">
                {faq.question}
              </summary>
              <p className="mt-2 text-sm leading-6 text-slate-700">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="related-calculators" className="scroll-mt-6">
        <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
          <BookOpen className="h-5 w-5 text-red-700" aria-hidden="true" /> Related Concrete Calculators &amp; Guides
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { name: "Concrete Slab Calculator", href: "/concrete/concrete-slab-calculator" },
            { name: "Concrete Cost Calculator", href: "/concrete/concrete-cost-calculator" },
            { name: "Concrete Driveway Calculator", href: "/concrete/concrete-driveway-calculator" },
            { name: "Concrete Weight Calculator", href: "/concrete/concrete-weight-calculator" },
            { name: "20x20 Slab Cost Guide", href: "/guides/20x20-concrete-slab-cost" },
            { name: "10x10 Slab Guide", href: "/guides/how-much-concrete-for-a-10x10-slab" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center justify-between rounded-lg border border-slate-200 bg-white p-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-red-300 hover:text-red-700"
            >
              <span>{item.name}</span>
              <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-red-700" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}