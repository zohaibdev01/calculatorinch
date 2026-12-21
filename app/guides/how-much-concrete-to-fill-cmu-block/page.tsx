import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator, CheckCircle2, ChevronRight, Home } from "lucide-react";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com").replace(/\/+$/, "");
const PAGE_PATH = "/guides/how-much-concrete-to-fill-cmu-block";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "How Much Concrete to Fill a CMU Block? (6, 8, 10 & 12-Inch Chart)";
const DESCRIPTION =
  "Exact concrete and grout fill volumes per 6-inch, 8-inch, 10-inch, and 12-inch CMU block, bags needed per 100 blocks, and cubic yards per sq ft of wall.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { type: "article", url: PAGE_URL, siteName: "Calculator Inch", title: TITLE, description: DESCRIPTION },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
};

const faqs = [
  {
    q: "How much concrete does it take to fill one 8-inch CMU block?",
    a: "One standard 8x8x16 hollow CMU block holds roughly 0.25 to 0.30 cubic feet of concrete or core grout when both cores are fully filled (about 0.5 to 0.55 of an 80 lb concrete bag, or ~3.3 filled blocks per 80 lb bag).",
  },
  {
    q: "How many 8-inch CMU blocks does 1 cubic yard of concrete fill?",
    a: "One cubic yard (27 cu ft) fills roughly 90 to 108 standard 8-inch CMU blocks completely, or about 80 to 95 sq ft of solid-grouted 8-inch block wall (at 1.125 blocks per sq ft).",
  },
  {
    q: "How many 80 lb bags of concrete do I need to fill 100 blocks?",
    a: "For 100 standard 8-inch CMU blocks with full core fill (0.30 cu ft/block = 30 cu ft), you need about 50 bags of 80 lb concrete mix (yielding 0.60 cu ft per bag). Add 10% waste to bring the order to 55 bags.",
  },
  {
    q: "Should I use concrete or masonry grout to fill CMU block cores?",
    a: "For reinforced structural walls with tight rebar clearance, use high-slump masonry grout (fine or coarse, 8-10 inch slump) so it flows cleanly around steel without voids. For simple fence posts or light DIY fills, pea-gravel concrete mix is commonly used.",
  },
];

function buildJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: TITLE,
        description: DESCRIPTION,
        url: PAGE_URL,
        datePublished: "2026-12-21",
        dateModified: "2026-12-21",
        author: { "@type": "Organization", name: "Calculator Inch" },
        publisher: { "@type": "Organization", name: "Calculator Inch", url: SITE_URL },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
          { "@type": "ListItem", position: 3, name: "CMU Block Fill Guide", item: PAGE_URL },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

export default function CmuBlockFillGuidePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()).replace(/</g, "\\u003c") }}
      />
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <div className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 sm:text-sm">
              <li><Link href="/" className="inline-flex items-center gap-1 hover:text-red-700"><Home className="h-3.5 w-3.5" />Home</Link></li>
              <li><ChevronRight className="h-3.5 w-3.5" /></li>
              <li><Link href="/guides" className="hover:text-red-700">Guides</Link></li>
              <li><ChevronRight className="h-3.5 w-3.5" /></li>
              <li className="font-semibold text-slate-700">CMU Block Fill Guide</li>
            </ol>
          </nav>

          <header className="mb-6">
            <p className="mb-1 text-xs font-bold uppercase tracking-wider text-red-700">Masonry &amp; Concrete Guide</p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">{TITLE}</h1>
            <p className="mt-2 text-base leading-7 text-slate-600">{DESCRIPTION}</p>
          </header>

          <section className="mb-8 rounded-xl border border-red-200 bg-red-50/70 p-4 sm:p-5">
            <h2 className="mb-2 flex items-center gap-2 font-bold text-slate-950">
              <CheckCircle2 className="h-5 w-5 text-red-700" />
              Quick Answer
            </h2>
            <p className="leading-7 text-slate-800">
              A standard <strong>8-inch hollow CMU block (8&times;8&times;16)</strong> takes roughly{" "}
              <strong>0.25 to 0.30 cubic feet</strong> of concrete or grout to fill both cores completely.
              That works out to about <strong>2 blocks per 80 lb bag</strong> (or ~50 bags per 100 blocks) and{" "}
              <strong>90&ndash;108 filled blocks per cubic yard</strong>. Always add <strong>10% waste</strong>{" "}
              for spillage and slight core variations between manufacturers.
            </p>
          </section>

          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <h2 className="mb-3 text-xl font-bold text-slate-950">Concrete &amp; Grout Fill Chart by Block Size</h2>
            <p className="mb-4 text-sm leading-6 text-slate-700">
              Core volumes vary slightly by brand (normal-weight vs. lightweight units and web thickness). Use these
              industry planning averages for full-core fills:
            </p>

            <div className="mb-8 overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-600">
                  <tr>
                    <th className="px-4 py-3 font-bold">CMU Block Size</th>
                    <th className="px-4 py-3 font-bold">Fill / Block (ft&sup3;)</th>
                    <th className="px-4 py-3 font-bold">80 lb Bags / 100 Blocks</th>
                    <th className="px-4 py-3 font-bold">Blocks / Cubic Yard</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr><td className="px-4 py-3 font-semibold">6&times;8&times;16 in</td><td className="px-4 py-3 font-mono">0.17&ndash;0.20</td><td className="px-4 py-3 font-mono">28&ndash;34 bags</td><td className="px-4 py-3 font-mono">135&ndash;160</td></tr>
                  <tr className="bg-red-50/30"><td className="px-4 py-3 font-semibold">8&times;8&times;16 in (Standard)</td><td className="px-4 py-3 font-mono">0.25&ndash;0.30</td><td className="px-4 py-3 font-mono">42&ndash;50 bags</td><td className="px-4 py-3 font-mono">90&ndash;108</td></tr>
                  <tr><td className="px-4 py-3 font-semibold">10&times;8&times;16 in</td><td className="px-4 py-3 font-mono">0.36&ndash;0.41</td><td className="px-4 py-3 font-mono">60&ndash;69 bags</td><td className="px-4 py-3 font-mono">66&ndash;75</td></tr>
                  <tr><td className="px-4 py-3 font-semibold">12&times;8&times;16 in</td><td className="px-4 py-3 font-mono">0.44&ndash;0.50</td><td className="px-4 py-3 font-mono">73&ndash;84 bags</td><td className="px-4 py-3 font-mono">54&ndash;61</td></tr>
                </tbody>
              </table>
            </div>

            <h2 className="mb-3 text-xl font-bold text-slate-950">Worked Example: 100 sq ft Wall (8-Inch Block)</h2>
            <ol className="mb-8 list-decimal space-y-2 pl-5 text-sm leading-7 text-slate-700">
              <li>A standard 8&times;8&times;16 block covers ~0.889 sq ft, so 100 sq ft requires <strong>113 blocks</strong>.</li>
              <li>Using 0.30 cu ft per block: 113 &times; 0.30 = <strong>33.9 cu ft</strong>.</li>
              <li>Convert to cubic yards: 33.9 &divide; 27 = <strong>1.26 yd&sup3;</strong> (add 10% waste = <strong>1.39 yd&sup3;</strong>).</li>
              <li>Using 80 lb bags (0.60 cu ft yield/bag): 33.9 &divide; 0.60 = 56.5 bags &rarr; add 10% waste = <strong>63 bags</strong>.</li>
            </ol>

            <h2 className="mb-3 text-xl font-bold text-slate-950">Run Your Exact Numbers</h2>
            <div className="mb-8 grid gap-3 sm:grid-cols-2">
              <Link href="/concrete/concrete-block-fill-calculator" className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 font-semibold text-slate-900 hover:border-red-300 hover:text-red-700">
                <span className="inline-flex items-center gap-2"><Calculator className="h-4 w-4 text-red-700" />Concrete Block Fill Calculator</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/brick-block/block-fill-calculator" className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 font-semibold text-slate-900 hover:border-red-300 hover:text-red-700">
                <span className="inline-flex items-center gap-2"><Calculator className="h-4 w-4 text-red-700" />Block Fill (CMU Grout) Calculator</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <h2 className="mb-4 text-xl font-bold text-slate-950">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((f) => (
                <div key={f.q} className="rounded-xl border border-slate-200 p-4">
                  <h3 className="font-bold text-slate-900">{f.q}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-700">{f.a}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </>
  );
}