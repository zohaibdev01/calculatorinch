import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator, CheckCircle2, ChevronRight, Home } from "lucide-react";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com").replace(/\/+$/, "");
const PAGE_PATH = "/guides/how-many-gallons-of-paint-for-a-house";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "How Many Gallons of Paint for a House? (Quart, Gallon & 5-Gal Chart)";
const DESCRIPTION =
  "Find how many gallons of paint you need for 1,000 to 3,000 sq ft interior and exterior homes—plus exact coverage for 1 pint, 1 quart, 1 gallon, and 5-gallon buckets.";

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
    q: "How many gallons of paint for a 2,000 sq ft house exterior?",
    a: "A 2,000 sq ft house exterior typically needs 10 to 15 gallons of paint for two coats at 300-350 sq ft/gal after subtracting doors, windows, and garage openings. Rough stucco, brick, or heavy siding texture can push that to 15-20 gallons.",
  },
  {
    q: "How much does a 5-gallon bucket of paint cover?",
    a: "A 5-gallon bucket covers roughly 1,750 sq ft with 1 coat at 350 sq ft/gal (up to 2,000 sq ft for premium interior latex). For 2 full coats, plan on 875 to 1,000 sq ft per 5-gallon bucket.",
  },
  {
    q: "How many square feet does a quart or pint of paint cover?",
    a: "One quart (32 fl oz) covers about 87-100 sq ft per coat (44-50 sq ft for 2 coats). One pint (16 fl oz) covers about 44-50 sq ft per coat (22-25 sq ft for 2 coats).",
  },
  {
    q: "How many gallons of interior paint for a 2,000 sq ft house?",
    a: "A 2,000 sq ft home usually has 2,200-2,800 sq ft of paintable interior wall area, needing about 13 to 18 gallons for 2 coats (plus trim, doors, and ceiling paint calculated separately).",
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
          { "@type": "ListItem", position: 3, name: "House Paint Gallons Guide", item: PAGE_URL },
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

export default function HousePaintGallonsGuidePage() {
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
              <li className="font-semibold text-slate-700">House Paint Gallons Guide</li>
            </ol>
          </nav>

          <header className="mb-6">
            <p className="mb-1 text-xs font-bold uppercase tracking-wider text-red-700">Paint Coverage &amp; Cost Guide</p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">{TITLE}</h1>
            <p className="mt-2 text-base leading-7 text-slate-600">{DESCRIPTION}</p>
          </header>

          <section className="mb-8 rounded-xl border border-red-200 bg-red-50/70 p-4 sm:p-5">
            <h2 className="mb-2 flex items-center gap-2 font-bold text-slate-950">
              <CheckCircle2 className="h-5 w-5 text-red-700" />
              Quick Answer
            </h2>
            <p className="leading-7 text-slate-800">
              For a <strong>2,000 sq ft house</strong> (2 coats): plan on <strong>13&ndash;18 gallons</strong> for interior
              walls and <strong>10&ndash;15 gallons</strong> for exterior siding. One standard gallon covers{" "}
              <strong>350 sq ft per coat</strong>, a <strong>5-gallon bucket covers ~1,750 sq ft</strong> (1 coat),
              a <strong>quart covers ~87&ndash;100 sq ft</strong>, and a <strong>pint covers ~44&ndash;50 sq ft</strong>.
            </p>
          </section>

          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <h2 className="mb-3 text-xl font-bold text-slate-950">Paint Coverage by Container Size (Smooth, Primed Surface)</h2>
            <div className="mb-8 overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-600">
                  <tr>
                    <th className="px-4 py-3 font-bold">Container Size</th>
                    <th className="px-4 py-3 font-bold">1 Coat (sq ft)</th>
                    <th className="px-4 py-3 font-bold">2 Coats (sq ft)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr><td className="px-4 py-3 font-semibold">1 Pint (16 fl oz)</td><td className="px-4 py-3 font-mono">44&ndash;50 sq ft</td><td className="px-4 py-3 font-mono">22&ndash;25 sq ft</td></tr>
                  <tr><td className="px-4 py-3 font-semibold">1 Quart (32 fl oz)</td><td className="px-4 py-3 font-mono">87&ndash;100 sq ft</td><td className="px-4 py-3 font-mono">44&ndash;50 sq ft</td></tr>
                  <tr className="bg-red-50/30"><td className="px-4 py-3 font-semibold">1 Gallon (128 fl oz)</td><td className="px-4 py-3 font-mono">350&ndash;400 sq ft</td><td className="px-4 py-3 font-mono">175&ndash;200 sq ft</td></tr>
                  <tr><td className="px-4 py-3 font-semibold">5-Gallon Bucket</td><td className="px-4 py-3 font-mono">1,750&ndash;2,000 sq ft</td><td className="px-4 py-3 font-mono">875&ndash;1,000 sq ft</td></tr>
                </tbody>
              </table>
            </div>

            <h2 className="mb-3 text-xl font-bold text-slate-950">Whole-House Paint Gallons &amp; 2026 Cost Estimates</h2>
            <div className="mb-8 overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-600">
                  <tr>
                    <th className="px-4 py-3 font-bold">Home Size</th>
                    <th className="px-4 py-3 font-bold">Interior (2 Coats)</th>
                    <th className="px-4 py-3 font-bold">Exterior (2 Coats)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr><td className="px-4 py-3 font-semibold">1,000 sq ft</td><td className="px-4 py-3 font-mono">7&ndash;9 gal</td><td className="px-4 py-3 font-mono">5&ndash;8 gal</td></tr>
                  <tr className="bg-red-50/30"><td className="px-4 py-3 font-semibold">2,000 sq ft</td><td className="px-4 py-3 font-mono">13&ndash;18 gal</td><td className="px-4 py-3 font-mono">10&ndash;15 gal</td></tr>
                  <tr><td className="px-4 py-3 font-semibold">3,000 sq ft</td><td className="px-4 py-3 font-mono">20&ndash;27 gal</td><td className="px-4 py-3 font-mono">15&ndash;22 gal</td></tr>
                </tbody>
              </table>
            </div>

            <h2 className="mb-3 text-xl font-bold text-slate-950">Free Paint Estimators</h2>
            <div className="mb-8 grid gap-3 sm:grid-cols-2">
              <Link href="/paint/house-painting-cost-calculator" className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 font-semibold text-slate-900 hover:border-red-300 hover:text-red-700">
                <span className="inline-flex items-center gap-2"><Calculator className="h-4 w-4 text-red-700" />House Painting Cost Calculator</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/paint/paint-coverage-calculator" className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 font-semibold text-slate-900 hover:border-red-300 hover:text-red-700">
                <span className="inline-flex items-center gap-2"><Calculator className="h-4 w-4 text-red-700" />Paint Coverage Calculator</span>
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