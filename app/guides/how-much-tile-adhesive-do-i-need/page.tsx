import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator, CheckCircle2, ChevronRight, Home } from "lucide-react";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com").replace(/\/+$/, "");
const PAGE_PATH = "/guides/how-much-tile-adhesive-do-i-need";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "How Much Tile Adhesive Do I Need? (Thinset Coverage & Trowel Chart)";
const DESCRIPTION =
  "Estimate thinset mortar and tile adhesive bags by trowel notch size (1/4, 3/8, and 1/2 inch). Includes coverage per 50 lb bag, tile size tips, and grout basics.";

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
    q: "How many square feet does a 50 lb bag of thinset cover?",
    a: "A 50 lb bag of thinset mortar typically covers 90-100 sq ft with a 1/4x1/4 inch trowel, 60-70 sq ft with a 1/4x3/8 inch trowel, and 40-50 sq ft with a 1/2x1/2 inch trowel. Back-buttering large-format tiles reduces coverage by about 15-20%.",
  },
  {
    q: "Which trowel size should I use for 12x24 floor tiles?",
    a: "Most installers use a 1/2x1/2 inch square-notch trowel (or 1/4x3/8 inch on very flat floors) plus light back-buttering on the back of each 12x24 tile to reach proper mortar coverage (80% dry areas, 95% wet/shower areas).",
  },
  {
    q: "Should I add extra waste allowance when buying tile adhesive?",
    a: "Yes. Add 10-15% extra mortar to account for flat spots in the subfloor, back-buttering, mixing waste inside the bucket, and trowel clean-up.",
  },
  {
    q: "Is tile adhesive different from grout?",
    a: "Yes. Tile adhesive (thinset mortar) bonds the tile to the floor or wall underneath. Grout fills the narrow joints between tiles afterward and uses far less material per square foot.",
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
          { "@type": "ListItem", position: 3, name: "Tile Adhesive Guide", item: PAGE_URL },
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

export default function TileAdhesiveGuidePage() {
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
              <li className="font-semibold text-slate-700">Tile Adhesive Guide</li>
            </ol>
          </nav>

          <header className="mb-6">
            <p className="mb-1 text-xs font-bold uppercase tracking-wider text-red-700">Tile &amp; Grout Guide</p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">{TITLE}</h1>
            <p className="mt-2 text-base leading-7 text-slate-600">{DESCRIPTION}</p>
          </header>

          <section className="mb-8 rounded-xl border border-red-200 bg-red-50/70 p-4 sm:p-5">
            <h2 className="mb-2 flex items-center gap-2 font-bold text-slate-950">
              <CheckCircle2 className="h-5 w-5 text-red-700" />
              Quick Answer
            </h2>
            <p className="leading-7 text-slate-800">
              One <strong>50 lb bag of thinset tile adhesive</strong> covers roughly{" "}
              <strong>60&ndash;70 sq ft</strong> using a <strong>1/4&times;3/8 in</strong> trowel (common for 8&ndash;12 in
              tiles) or <strong>40&ndash;50 sq ft</strong> with a <strong>1/2&times;1/2 in</strong> trowel (for large-format
              12&times;24+ tiles). Add <strong>10&ndash;15% extra</strong> for uneven subfloors and back-buttering.
            </p>
          </section>

          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <h2 className="mb-3 text-xl font-bold text-slate-950">Thinset Coverage by Trowel Notch Size (50 lb Bag)</h2>
            <div className="mb-8 overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-600">
                  <tr>
                    <th className="px-4 py-3 font-bold">Notch Size</th>
                    <th className="px-4 py-3 font-bold">Best Tile Size</th>
                    <th className="px-4 py-3 font-bold">Coverage / 50 lb Bag</th>
                    <th className="px-4 py-3 font-bold">Bags / 200 sq ft</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr><td className="px-4 py-3 font-semibold">3/16 &times; 5/32 in (V-notch)</td><td className="px-4 py-3">Mosaic &amp; small wall tiles</td><td className="px-4 py-3 font-mono">120&ndash;140 sq ft</td><td className="px-4 py-3 font-mono">2 bags</td></tr>
                  <tr><td className="px-4 py-3 font-semibold">1/4 &times; 1/4 in (Square)</td><td className="px-4 py-3">Up to 8&times;8 in</td><td className="px-4 py-3 font-mono">90&ndash;100 sq ft</td><td className="px-4 py-3 font-mono">3 bags</td></tr>
                  <tr className="bg-red-50/30"><td className="px-4 py-3 font-semibold">1/4 &times; 3/8 in (Square)</td><td className="px-4 py-3">8&times;8 to 16&times;16 in</td><td className="px-4 py-3 font-mono">60&ndash;70 sq ft</td><td className="px-4 py-3 font-mono">3&ndash;4 bags</td></tr>
                  <tr><td className="px-4 py-3 font-semibold">1/2 &times; 1/2 in (Square)</td><td className="px-4 py-3">12&times;24+ &amp; heavy stone</td><td className="px-4 py-3 font-mono">40&ndash;50 sq ft</td><td className="px-4 py-3 font-mono">5 bags</td></tr>
                </tbody>
              </table>
            </div>

            <h2 className="mb-3 text-xl font-bold text-slate-950">Calculate Exact Adhesive, Grout &amp; Tile Quantities</h2>
            <div className="mb-8 grid gap-3 sm:grid-cols-2">
              <Link href="/tile/tile-adhesive-calculator" className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 font-semibold text-slate-900 hover:border-red-300 hover:text-red-700">
                <span className="inline-flex items-center gap-2"><Calculator className="h-4 w-4 text-red-700" />Tile Adhesive Calculator</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/tile/tile-grout-calculator" className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 font-semibold text-slate-900 hover:border-red-300 hover:text-red-700">
                <span className="inline-flex items-center gap-2"><Calculator className="h-4 w-4 text-red-700" />Tile Grout Calculator</span>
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