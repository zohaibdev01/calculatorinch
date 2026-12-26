// app/guides/rebar-spacing-for-concrete-slab/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  ChevronRight,
  HelpCircle,
  Home,
  Ruler,
} from "lucide-react";
import { buildPageMetadata, resolveSiteUrl } from "@/lib/seo";

const SITE_URL = resolveSiteUrl();
const CURRENT_PATH = "/guides/rebar-spacing-for-concrete-slab";
const PAGE_URL = `${SITE_URL}${CURRENT_PATH}`;
const PUBLISHED_DATE = "2026-12-26";

const PAGE_TITLE =
  "Rebar Spacing for Concrete Slab: 4, 5 & 6 Inch Chart (ACI 318)";
const PAGE_DESCRIPTION =
  "Practical rebar spacing chart for concrete slabs, driveways, patios, and garages. Learn ACI 318 max spacing, bar size, chair height, concrete cover, and 40d lap splice lengths.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: CURRENT_PATH,
  keywords: [
    "rebar spacing for concrete slab",
    "rebar spacing in slab",
    "rebar size for concrete slab",
    "rebar spacing for driveway",
    "rebar spacing chart",
    "4 inch concrete slab rebar spacing",
  ],
});

const FAQS = [
  {
    question: "What is the standard rebar spacing for a 4-inch concrete slab?",
    answer:
      "Most residential 4-inch slabs use #4 rebar (1/2 inch) spaced 12 to 18 inches on center each way, or #3 bars for light patios without vehicles. Under ACI 318-19 shrinkage-and-temperature rules, spacing caps at 18 inches; for structural principal bars, the limit is 3 times slab thickness (12 inches for a 4-inch slab).",
  },
  {
    question: "Should rebar sit on the bottom or middle of a concrete slab?",
    answer:
      "Never lay rebar directly on the gravel base. Set bars on plastic or wire rebar chairs so the grid sits near mid-depth to the upper third of the slab: about 2-inch chairs for a 4-inch slab, 2.5-inch chairs for a 5-inch slab, and 3-inch chairs for a 6-inch slab.",
  },
  {
    question: "How far should rebar stay from the edge of the concrete?",
    answer:
      "Standard practice keeps rebar 2 inches back from formed slab edges and 3 inches away from concrete cast permanently against soil (such as footings). For exposed formed concrete using #5 bars or smaller, ACI 318-19 sets a 1.5-inch minimum cover.",
  },
  {
    question: "How much should rebar overlap at a lap splice?",
    answer:
      "A common planning rule is 40 bar diameters (40d): 15 inches for #3 bars, 20 inches for #4, 25 inches for #5, and 30 inches for #6. Tie each lap in at least two spots and stagger adjacent splices so they do not form one weak line across the slab.",
  },
  {
    question: "Is rebar better than wire mesh for a driveway or garage slab?",
    answer:
      "Yes. Standard 6x6-W1.4 wire mesh provides only 0.028 sq in of steel per foot of slab width, while #4 rebar at 18 inches on center provides 0.133 sq in per foot - nearly five times more steel area and much easier to hold at the right height on chairs during the pour.",
  },
];

function buildJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${PAGE_URL}#article`,
        headline: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        datePublished: PUBLISHED_DATE,
        dateModified: PUBLISHED_DATE,
        inLanguage: "en",
        image: `${SITE_URL}/images/guides/rebar-spacing-for-concrete-slab.jpg`,
        author: {
          "@type": "Organization",
          name: "Calculator Inch",
          url: SITE_URL,
        },
        publisher: {
          "@type": "Organization",
          name: "Calculator Inch",
          url: SITE_URL,
        },
        mainEntityOfPage: PAGE_URL,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
          { "@type": "ListItem", position: 3, name: "Rebar Spacing for Concrete Slab", item: PAGE_URL },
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

export default function RebarSpacingGuide() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-10">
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
        <Link href="/guides" className="hover:text-red-700">
          Guides
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
        <span className="font-semibold text-slate-900">Rebar Spacing for Concrete Slab</span>
      </nav>

      <header className="mb-8">
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-red-700">
          ACI 318 &amp; IRC Reference Guide
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          Rebar Spacing for Concrete Slab: 4, 5 &amp; 6 Inch Chart
        </h1>
        <p className="mt-3 text-base leading-7 text-slate-700">
          For most residential concrete slabs, patios, garage floors, and driveways, the practical standard is{" "}
          <strong>#4 rebar (1/2 inch) spaced 12 to 18 inches on center</strong>{" "}
          in both directions. Under ACI 318-19 shrinkage-and-temperature limits, spacing should not exceed{" "}
          <strong>18 inches</strong> (the lesser of 5 times slab thickness or 18 inches). Structural slabs that carry building loads cap closer, at 3 times thickness or 18 inches.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3 rounded-xl border border-red-100 bg-red-50/50 p-4 text-sm text-slate-800">
          <Calculator className="h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
          <p className="flex-1">
            Already picked your spacing? Count exact bars, 20-ft sticks, chairs, and weight with our{" "}
            <Link
              href="/concrete/rebar-calculator"
              className="font-bold text-red-700 underline underline-offset-2 hover:text-red-800"
            >
              Rebar Calculator for Concrete Slab
            </Link>
            .
          </p>
        </div>
      </header>

      <figure className="mb-9 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <img
          src="/images/guides/rebar-spacing-for-concrete-slab.jpg"
          alt="Cross-section diagram showing rebar chair height for 4-inch, 5-inch, and 6-inch concrete slabs alongside ACI 318 spacing rules and 40d lap splice lengths"
          className="h-auto w-full object-cover"
          width={1344}
          height={756}
        />
        <figcaption className="border-t border-slate-100 px-4 py-2.5 text-xs text-slate-500">
          Typical residential slab placement rules. Always follow stamped plans or local building department specs when required.
        </figcaption>
      </figure>

      <section id="spacing-chart" className="mb-10 scroll-mt-6">
        <h2 className="mb-3 flex items-center gap-2 text-2xl font-bold text-slate-950">
          <Ruler className="h-5 w-5 text-red-700" aria-hidden="true" />
          Rebar Size &amp; Spacing Chart by Project Type
        </h2>
        <p className="mb-4 text-sm leading-7 text-slate-700">
          Spacing is always measured center-to-center (&quot;on center&quot; or o.c.). Closer spacing puts more steel into the slab and helps keep shrinkage cracks tight under heavy vehicles.
        </p>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-800">
              <tr>
                <th scope="col" className="border-b p-3 font-bold">Project Type</th>
                <th scope="col" className="border-b p-3 font-bold">Slab Thickness</th>
                <th scope="col" className="border-b p-3 font-bold">Typical Bar Size</th>
                <th scope="col" className="border-b p-3 font-bold">Grid Spacing (o.c.)</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              <tr>
                <th scope="row" className="border-b p-3 font-semibold">Patio, walkway, shed floor</th>
                <td className="border-b p-3 font-mono">4 in</td>
                <td className="border-b p-3">#3 (3/8&quot;) or #4</td>
                <td className="border-b p-3">12&quot; - 18&quot; each way</td>
              </tr>
              <tr>
                <th scope="row" className="border-b p-3 font-semibold">Standard garage floor</th>
                <td className="border-b p-3 font-mono">4 - 5 in</td>
                <td className="border-b p-3">#4 (1/2&quot;)</td>
                <td className="border-b p-3">12&quot; - 18&quot; each way</td>
              </tr>
              <tr className="bg-red-50/30">
                <th scope="row" className="border-b p-3 font-semibold">Residential driveway</th>
                <td className="border-b p-3 font-mono">4 - 6 in</td>
                <td className="border-b p-3">#4 (1/2&quot;)</td>
                <td className="border-b p-3 font-semibold">12&quot; - 16&quot; each way</td>
              </tr>
              <tr>
                <th scope="row" className="border-b p-3 font-semibold">RV pad / heavy equipment</th>
                <td className="border-b p-3 font-mono">6 - 8 in</td>
                <td className="border-b p-3">#4 or #5 (5/8&quot;)</td>
                <td className="border-b p-3">12&quot; each way</td>
              </tr>
              <tr>
                <th scope="row" className="p-3 font-semibold">Continuous strip footing</th>
                <td className="p-3 font-mono">6+ in (IRC min)</td>
                <td className="p-3">#4 or #5</td>
                <td className="p-3">2+ continuous bars</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="chair-height-cover" className="mb-10 scroll-mt-6">
        <h2 className="mb-3 text-2xl font-bold text-slate-950">
          Chair Height &amp; Concrete Cover Rules
        </h2>
        <p className="mb-4 text-sm leading-7 text-slate-700">
          Rebar only works if concrete wraps completely around it. Steel left resting on gravel rusts and adds almost no crack control. Use proper plastic or wire chairs roughly every 3 to 4 feet (about 1 chair per 16 sq ft on a single mat) &mdash; never bricks, rocks, or scrap wood.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-800">
                <tr>
                  <th scope="col" className="border-b p-3 font-bold">Slab Depth</th>
                  <th scope="col" className="border-b p-3 font-bold">Chair Height</th>
                </tr>
              </thead>
              <tbody className="text-slate-700">
                <tr>
                  <th scope="row" className="border-b p-3 font-semibold">4 in slab</th>
                  <td className="border-b p-3 font-mono">2 in (mid-depth)</td>
                </tr>
                <tr>
                  <th scope="row" className="border-b p-3 font-semibold">5 in slab</th>
                  <td className="border-b p-3 font-mono">2.5 in</td>
                </tr>
                <tr>
                  <th scope="row" className="p-3 font-semibold">6 in slab</th>
                  <td className="p-3 font-mono">3 in (mid to upper third)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-800">
                <tr>
                  <th scope="col" className="border-b p-3 font-bold">Exposure (ACI 318-19)</th>
                  <th scope="col" className="border-b p-3 font-bold">Min. Cover</th>
                </tr>
              </thead>
              <tbody className="text-slate-700">
                <tr>
                  <th scope="row" className="border-b p-3 font-semibold">Cast against soil</th>
                  <td className="border-b p-3 font-mono">3 in</td>
                </tr>
                <tr>
                  <th scope="row" className="border-b p-3 font-semibold">Exposed weather (#5 &amp; smaller)</th>
                  <td className="border-b p-3 font-mono">1.5 in (2&quot; typical)</td>
                </tr>
                <tr>
                  <th scope="row" className="p-3 font-semibold">Indoors, not exposed</th>
                  <td className="p-3 font-mono">0.75 in</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="lap-splices" className="mb-10 scroll-mt-6">
        <h2 className="mb-3 text-2xl font-bold text-slate-950">
          Lap Splice Lengths (40d Planning Rule)
        </h2>
        <p className="mb-4 text-sm leading-7 text-slate-700">
          Stock rebar comes in 20-foot (or 10-foot retail) sticks. Whenever a run is longer than one stick, overlap the two bars so concrete transfers load smoothly from one bar to the next. Tie every lap securely in at least two spots and stagger splices so adjacent bars do not end on the same line.
        </p>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-800">
              <tr>
                <th scope="col" className="border-b p-3 font-bold">Bar Size</th>
                <th scope="col" className="border-b p-3 font-bold">Diameter</th>
                <th scope="col" className="border-b p-3 font-bold">40d Overlap</th>
                <th scope="col" className="border-b p-3 font-bold">Weight / ft</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              <tr>
                <th scope="row" className="border-b p-3 font-semibold">#3 bar</th>
                <td className="border-b p-3 font-mono">3/8 in</td>
                <td className="border-b p-3 font-mono">15 in</td>
                <td className="border-b p-3 font-mono">0.376 lb/ft</td>
              </tr>
              <tr>
                <th scope="row" className="border-b p-3 font-semibold">#4 bar</th>
                <td className="border-b p-3 font-mono">1/2 in</td>
                <td className="border-b p-3 font-mono">20 in</td>
                <td className="border-b p-3 font-mono">0.668 lb/ft</td>
              </tr>
              <tr>
                <th scope="row" className="border-b p-3 font-semibold">#5 bar</th>
                <td className="border-b p-3 font-mono">5/8 in</td>
                <td className="border-b p-3 font-mono">25 in</td>
                <td className="border-b p-3 font-mono">1.043 lb/ft</td>
              </tr>
              <tr>
                <th scope="row" className="p-3 font-semibold">#6 bar</th>
                <td className="p-3 font-mono">3/4 in</td>
                <td className="p-3 font-mono">30 in</td>
                <td className="p-3 font-mono">1.502 lb/ft</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="rebar-vs-mesh" className="mb-10 scroll-mt-6">
        <h2 className="mb-3 text-2xl font-bold text-slate-950">
          Rebar vs. Wire Mesh: Steel Area Comparison
        </h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-800">
              <tr>
                <th scope="col" className="border-b p-3 font-bold">Reinforcement</th>
                <th scope="col" className="border-b p-3 font-bold">Steel per Foot</th>
                <th scope="col" className="border-b p-3 font-bold">Typical Best Fit</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              <tr>
                <th scope="row" className="border-b p-3 font-semibold">6x6-W1.4 wire mesh</th>
                <td className="border-b p-3 font-mono">0.028 sq in/ft</td>
                <td className="border-b p-3">Light foot-traffic patios &amp; walkways</td>
              </tr>
              <tr>
                <th scope="row" className="border-b p-3 font-semibold">6x6-W2.9 wire mesh</th>
                <td className="border-b p-3 font-mono">0.058 sq in/ft</td>
                <td className="border-b p-3">Light residential slabs (needs chairs)</td>
              </tr>
              <tr>
                <th scope="row" className="border-b p-3 font-semibold">#3 rebar @ 18&quot; o.c.</th>
                <td className="border-b p-3 font-mono">0.073 sq in/ft</td>
                <td className="border-b p-3">Patios, shed floors, sidewalks</td>
              </tr>
              <tr className="bg-red-50/30">
                <th scope="row" className="p-3 font-semibold">#4 rebar @ 18&quot; o.c.</th>
                <td className="p-3 font-mono font-semibold">0.133 sq in/ft</td>
                <td className="p-3">Driveways, garage floors, shops</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="faq" className="mb-10 scroll-mt-6">
        <div className="mb-4 flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-red-700" aria-hidden="true" />
          <h2 className="text-2xl font-bold text-slate-950">Rebar Spacing FAQs</h2>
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

      <section id="related-tools" className="scroll-mt-6">
        <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
          <BookOpen className="h-5 w-5 text-red-700" aria-hidden="true" />
          Related Concrete Calculators &amp; Guides
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { name: "Rebar Calculator", href: "/concrete/rebar-calculator" },
            { name: "Concrete Slab Calculator", href: "/concrete/concrete-slab-calculator" },
            { name: "Concrete Driveway Calculator", href: "/concrete/concrete-driveway-calculator" },
            { name: "Concrete Footing Calculator", href: "/concrete/concrete-footing-calculator" },
            { name: "20x20 Concrete Slab Cost", href: "/guides/20x20-concrete-slab-cost" },
            { name: "10x10 Concrete Slab Guide", href: "/guides/how-much-concrete-for-a-10x10-slab" },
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
    </article>
  );
}