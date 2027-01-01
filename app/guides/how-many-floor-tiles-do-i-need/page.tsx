import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight, Home, ShieldCheck } from "lucide-react";

const PAGE_URL = "https://calculatorinch.com/guides/how-many-floor-tiles-do-i-need";
const IMAGE_URL = "https://calculatorinch.com/images/guides/how-many-floor-tiles-do-i-need.jpg";

export const metadata: Metadata = {
  title: "How Many Floor Tiles Do I Need? (Box & Waste Chart)",
  description:
    "Calculate exact floor tiles, boxes, and waste allowance in sq ft or m2. Includes 12x12, 12x24, 300x300, and 600x600 mm worked examples plus 2027 tile cost ranges.",
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: "How Many Floor Tiles Do I Need? (Imperial & Metric Guide)",
    description:
      "Step-by-step floor tile & box formula, layout waste percentages (straight, offset, diagonal, herringbone), Metric & Imperial worked examples, and 2027 cost guide.",
    url: PAGE_URL,
    type: "article",
    images: [{ url: IMAGE_URL, width: 1280, height: 720, alt: "Comparison of straight grid, running bond, and diagonal floor tile layout patterns" }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How Many Floor Tiles Do I Need? (Imperial & Metric Box Guide)",
  description:
    "Global guide to calculating floor tile counts, full box orders, layout waste allowances, and 2027 ceramic vs. porcelain installation costs.",
  image: IMAGE_URL,
  author: { "@type": "Organization", name: "Calculator Inch", url: "https://calculatorinch.com" },
  publisher: {
    "@type": "Organization",
    name: "Calculator Inch",
    logo: { "@type": "ImageObject", url: "https://calculatorinch.com/favicon.png" },
  },
  datePublished: "2026-12-29",
  dateModified: "2026-12-29",
  mainEntityOfPage: PAGE_URL,
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://calculatorinch.com" },
    { "@type": "ListItem", position: 2, name: "Guides", item: "https://calculatorinch.com/guides" },
    { "@type": "ListItem", position: 3, name: "How Many Floor Tiles Do I Need?", item: PAGE_URL },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much extra tile should I buy for waste?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Add 5% to 10% waste for a simple rectangular room with a straight grid layout. Increase to 10% to 15% for diagonal (45-degree), offset/running-bond, or large-format tiles (over 24 in / 600 mm), and 15% to 20% for herringbone or complex rooms with multiple angles and obstacles.",
      },
    },
    {
      "@type": "Question",
      name: "How many square feet or square meters are in one box of tile?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Box coverage varies by tile size and brand, so always read the carton label. Common US averages are 10 sq ft/box (6x6 in), 12 sq ft/box (12x12 in), and 16 sq ft/box (12x24 in). A common metric carton of four 600x600 mm tiles covers 1.44 m2 (about 15.5 sq ft).",
      },
    },
    {
      "@type": "Question",
      name: "Should I round up tiles or boxes?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Always round up twice: first to the next whole tile, and then to the next full box or carton, because suppliers generally do not sell partial boxes. Ordering from the same dye lot / batch ensures matching color and shade.",
      },
    },
    {
      "@type": "Question",
      name: "How much does floor tile installation cost in 2027?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In the US, 2027 planning ranges commonly place complete installed tile floors at $7 to $25 per sq ft for standard jobs, though premium ceramic/porcelain projects with prep or intricate patterns can reach $12 to $40+ per sq ft. Tile labor alone typically runs $5 to $22 per sq ft depending on room complexity and material.",
      },
    },
  ],
};

export default function FloorTileGuidePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-slate-600">
          <Link href="/" className="flex items-center gap-1 hover:text-orange-700">
            <Home className="h-4 w-4" /> Home
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/guides" className="hover:text-orange-700">Guides</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="font-medium text-slate-900">How Many Floor Tiles Do I Need?</span>
        </nav>

        <header className="mb-8">
          <span className="inline-flex items-center rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-orange-800">
            Tile &amp; Flooring
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            How Many Floor Tiles Do I Need? (Box &amp; Waste Guide)
          </h1>
          <p className="mt-3 text-lg text-slate-600">
            Ordering too few tiles risks a mismatched dye lot mid-project; ordering too many wastes budget.
            Use this step-by-step formula, layout waste chart, and <strong>Imperial &amp; Metric</strong>
            worked examples to buy the exact number of boxes.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-500">
            <span>Updated: December 29, 2027</span>
            <span>Units: sq ft / in &amp; m&sup2; / mm</span>
            <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
              <ShieldCheck className="h-4 w-4" /> Quantity-First + 2027 Costs
            </span>
          </div>
        </header>

        <figure className="mb-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <img
            src="/images/guides/how-many-floor-tiles-do-i-need.jpg"
            alt="Three floor tile layout patterns compared side by side: straight grid, running bond offset, and 45-degree diagonal"
            className="h-auto w-full object-cover"
            width={1280}
            height={720}
          />
          <figcaption className="border-t border-slate-100 bg-slate-50 px-4 py-3 text-center text-xs text-slate-600">
            Layout pattern sets your waste factor: straight grid (5-10%), offset / running bond (10-12%),
            and 45-degree diagonal (12-15%).
          </figcaption>
        </figure>

        <section className="mb-10 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">1. The 4-Step Floor Tile Formula</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-slate-700">
            <li><strong>Floor Area:</strong> Length &times; Width (subtract cabinets, islands, or tubs you will not tile).</li>
            <li><strong>Adjusted Area:</strong> Floor Area &times; (1 + Waste % &divide; 100).</li>
            <li><strong>Total Tiles:</strong> Round UP (Adjusted Area &divide; Area of 1 Tile).</li>
            <li><strong>Full Boxes:</strong> Round UP (Total Tiles &divide; Tiles per Box) &mdash; or Adjusted Area &divide; Coverage per Box.</li>
          </ol>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-900">2. Tile Waste Allowance by Layout Pattern</h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Layout / Room Condition</th>
                  <th className="px-4 py-3 font-semibold">Recommended Waste</th>
                  <th className="px-4 py-3 font-semibold">Why</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">Straight grid (simple room)</td>
                  <td className="px-4 py-3">5% - 10%</td>
                  <td className="px-4 py-3">Minimal edge cuts; offcuts often reusable</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="px-4 py-3 font-semibold text-slate-900">Offset / running bond</td>
                  <td className="px-4 py-3">10% - 12%</td>
                  <td className="px-4 py-3">Half-tile starters along alternating walls</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">Diagonal (45&deg;)</td>
                  <td className="px-4 py-3">12% - 15%</td>
                  <td className="px-4 py-3">Triangular cuts along every perimeter wall</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="px-4 py-3 font-semibold text-slate-900">Large format (&gt; 24 in / 600 mm)</td>
                  <td className="px-4 py-3">12% - 15%</td>
                  <td className="px-4 py-3">Single breakage or mistake costs a full slab</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">Herringbone / complex angles</td>
                  <td className="px-4 py-3">15% - 20%</td>
                  <td className="px-4 py-3">Heavy mitered cuts around doorways &amp; corners</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-900">3. Common Tile Box Coverage (Imperial &amp; Metric)</h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Tile Size</th>
                  <th className="px-4 py-3 font-semibold">Area per Tile</th>
                  <th className="px-4 py-3 font-semibold">Typical Box Coverage</th>
                  <th className="px-4 py-3 font-semibold">Recommended Trowel</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">6 &times; 6 in (150 &times; 150 mm)</td>
                  <td className="px-4 py-3">0.25 sq ft (0.0225 m&sup2;)</td>
                  <td className="px-4 py-3">~10 sq ft / box</td>
                  <td className="px-4 py-3">3/16 in V-notch</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="px-4 py-3 font-semibold text-slate-900">12 &times; 12 in (300 &times; 300 mm)</td>
                  <td className="px-4 py-3">1.00 sq ft (0.09 m&sup2;)</td>
                  <td className="px-4 py-3">~12 sq ft / box (0.90 m&sup2; for 10 pcs)</td>
                  <td className="px-4 py-3">1/4 in square-notch</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">12 &times; 24 in (300 &times; 600 mm)</td>
                  <td className="px-4 py-3">2.00 sq ft (0.18 m&sup2;)</td>
                  <td className="px-4 py-3">~16 sq ft / box (8 tiles)</td>
                  <td className="px-4 py-3">1/2 in square-notch</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="px-4 py-3 font-semibold text-slate-900">24 &times; 24 in (600 &times; 600 mm)</td>
                  <td className="px-4 py-3">3.87 sq ft (0.36 m&sup2;)</td>
                  <td className="px-4 py-3">~15.5 sq ft / box (1.44 m&sup2; for 4 pcs)</td>
                  <td className="px-4 py-3">1/2 in square-notch</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            Box sizes vary by manufacturer &mdash; always verify exact coverage on the carton label before finalizing your order.
          </p>
        </section>

        <section className="mb-10 rounded-xl border border-orange-200 bg-orange-50 p-6">
          <h2 className="text-xl font-bold text-slate-900">4. Worked Examples (US &amp; Metric)</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-orange-200 bg-white p-4">
              <h3 className="text-sm font-bold uppercase tracking-wide text-orange-800">US Example: 15 &times; 12 ft Room</h3>
              <ul className="mt-2 space-y-1 text-sm text-slate-700">
                <li>Room area: <strong>180 sq ft</strong></li>
                <li>With 10% waste: <strong>198 sq ft</strong></li>
                <li>Tile: 12 &times; 24 in (2 sq ft each, 8/box)</li>
                <li>Tiles needed: 198 &divide; 2 = <strong>99 tiles</strong></li>
                <li>Boxes to order: 99 &divide; 8 = 12.38 &rarr; <strong>13 boxes</strong></li>
              </ul>
            </div>
            <div className="rounded-lg border border-orange-200 bg-white p-4">
              <h3 className="text-sm font-bold uppercase tracking-wide text-orange-800">Metric Example: 4.2 &times; 3.6 m Room</h3>
              <ul className="mt-2 space-y-1 text-sm text-slate-700">
                <li>Room area: <strong>15.12 m&sup2;</strong></li>
                <li>With 10% waste: <strong>16.63 m&sup2;</strong></li>
                <li>Tile: 600 &times; 600 mm (4/box = 1.44 m&sup2;)</li>
                <li>Boxes: 16.63 &divide; 1.44 = 11.55 &rarr; <strong>12 boxes</strong></li>
                <li>Total tiles: 12 &times; 4 = <strong>48 tiles</strong></li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-900">5. 2027 Floor Tile Cost Reference (US)</h2>
          <p className="mt-2 text-slate-700">
            Actual pricing varies by country, region, and subfloor prep. Use these 2027 US planning ranges as a quick sanity check:
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Material / Item</th>
                  <th className="px-4 py-3 font-semibold">Material Only (per sq ft)</th>
                  <th className="px-4 py-3 font-semibold">Installed Typical Range</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">Ceramic Tile</td>
                  <td className="px-4 py-3">$1 - $8+</td>
                  <td className="px-4 py-3">$7 - $25 / sq ft (up to $40 custom)</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="px-4 py-3 font-semibold text-slate-900">Porcelain Tile</td>
                  <td className="px-4 py-3">$3 - $14+</td>
                  <td className="px-4 py-3">$12 - $30+ / sq ft</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">Natural Stone (Marble / Slate)</td>
                  <td className="px-4 py-3">$7 - $25+</td>
                  <td className="px-4 py-3">$15 - $50 / sq ft</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="px-4 py-3 font-semibold text-slate-900">Old Tile Removal / Leveling</td>
                  <td className="px-4 py-3">N/A</td>
                  <td className="px-4 py-3">$2 - $8 / sq ft extra</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            Example: A <strong>150 sq ft (14 m&sup2;)</strong> standard tile floor at $15-$20/sq ft installed lands near <strong>$2,250 to $3,000</strong> before demolition or subfloor repair.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-900">6. Frequently Asked Questions</h2>
          <div className="mt-4 space-y-4">
            {faqSchema.mainEntity.map((item) => (
              <div key={item.name} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="text-base font-bold text-slate-900">{item.name}</h3>
                <p className="mt-2 text-sm text-slate-700">{item.acceptedAnswer.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl bg-slate-900 p-6 text-white sm:p-8">
          <h2 className="text-xl font-bold">Estimate Adhesive, Grout &amp; Boxes Instantly</h2>
          <p className="mt-2 text-sm text-slate-300">
            Plug your room dimensions directly into our free tile calculators or check thinset bag coverage:
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/tile"
              className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-500"
            >
              Tile Calculators <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/guides/how-much-tile-adhesive-do-i-need"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Tile Adhesive Coverage Guide
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}