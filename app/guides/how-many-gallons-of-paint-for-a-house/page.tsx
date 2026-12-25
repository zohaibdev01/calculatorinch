import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator, CheckCircle2, Home, AlertTriangle } from "lucide-react";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com").replace(/\/+$/, "");
const PAGE_URL = `${SITE_URL}/guides/how-many-gallons-of-paint-for-a-house`;

export const metadata: Metadata = {
  title: {
    absolute: "How Many Gallons of Paint for a House? (2026 Chart & Cost Guide)",
  },
  description:
    "Full guide to estimating interior and exterior paint for 1,000–3,000 sq ft homes: gallon charts, 2026 DIY vs. pro cost ranges, container coverage, primer tips, and 5-gallon bucket savings.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    siteName: "Calculator Inch",
    title: "How Many Gallons of Paint for a House? (2026 Chart & Cost Guide)",
    description:
      "How many gallons you really need for 2 coats, room-measuring shortcuts, paint sheen rules, and typical 2026 painting costs.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
        { "@type": "ListItem", position: 3, name: "House Paint Gallons Guide", item: PAGE_URL },
      ],
    },
    {
      "@type": "Article",
      headline: "How Many Gallons of Paint for a House? (2026 Chart & Cost Guide)",
      description:
        "Complete estimating guide for whole-house interior and exterior paint gallons, container coverage, and 2026 budgets.",
      datePublished: "2026-12-21",
      dateModified: "2026-12-22",
      author: { "@type": "Organization", name: "Calculator Inch" },
      publisher: { "@type": "Organization", name: "Calculator Inch", url: `${SITE_URL}/` },
      mainEntityOfPage: PAGE_URL,
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: [
["How much does a 5-gallon bucket of paint cover?","Roughly 1,750–2,000 sq ft for one coat, or 875–1,000 sq ft for two coats on smooth, primed walls."],["How much does a quart or pint cover?","A quart (32 fl oz) covers about 87–100 sq ft for one coat (great for doors, trim, or a small powder-room accent wall). A pint (16 fl oz) covers about 44–50 sq ft."],["Is “paint + primer in one” actually enough?","It works fine when repainting a similar shade over clean, previously painted drywall. On bare drywall patches, water stains, glossy trim, or drastic dark-to-light color changes, a dedicated primer still wins every time."]
      ].map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

export default function HousePaintGallonsGuidePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <main className="mx-auto w-[min(860px,calc(100%-32px))] py-10 text-[#262626]">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-[#666]">
          <Link href="/" className="inline-flex items-center gap-1 hover:text-[#d65f4d]">
            <Home size={13} aria-hidden="true" /> Home
          </Link>
          <span>›</span>
          <Link href="/guides" className="hover:text-[#d65f4d]">Guides</Link>
          <span>›</span>
          <span className="font-semibold text-[#222]">House Paint Gallons Guide</span>
        </nav>

        <span className="text-[11px] font-bold tracking-[1.4px] text-[#d65f4d] uppercase">
          Paint Coverage &amp; Cost Guide
        </span>
        <h1 className="mt-1.5 text-[clamp(28px,4vw,38px)] leading-tight font-extrabold tracking-[-0.8px] text-[#222]">
          How Many Gallons of Paint for a House? (Quart, Gallon &amp; 5-Gal Chart)
        </h1>
        <p className="mt-3 text-[15.5px] leading-relaxed text-[#555]">
          Nobody enjoys standing at the paint counter trying to guess whether two 5-gallon buckets will make it down the hallway — or worse, coming up half a gallon short and hoping the next mix matches. Because floor square footage isn&apos;t the same as paintable wall area, a little quick math up front saves real money and extra store trips.
        </p>

        <section className="mt-6 rounded-2xl border border-[#f0d6d1] bg-[#fff4f2] p-5">
          <div className="mb-1.5 flex items-center gap-2 text-xs font-bold tracking-wide text-[#d65f4d] uppercase">
            <CheckCircle2 size={15} aria-hidden="true" /> Quick Answer
          </div>
          <p className="m-0 text-[15px] leading-relaxed text-[#333]">
            For a <strong>2,000 sq ft home</strong> (2 coats): figure on <strong>12–14 gallons</strong> for standard 8 ft interior walls (up to 18 gal with vaulted ceilings or heavy texture) and <strong>10–15 gallons</strong> for exterior siding. One standard gallon covers roughly <strong>350–400 sq ft per coat</strong> on smooth, primed drywall.
          </p>
        </section>

        <figure className="mt-8 w-full overflow-hidden rounded-2xl border border-[#e6e6e6] bg-[#faf8f7] p-3">
          <img
            src="/images/guides/house-paint-gallons-chart.jpeg"
            alt="Horizontal bar chart comparing whole-house interior paint gallons for 1,000, 1,500, 2,000, and 3,000 sq ft homes alongside container coverage rates"
            width={1344}
            height={756}
            loading="lazy"
            className="h-auto w-full rounded-xl"
          />
          <figcaption className="mt-2.5 text-center text-xs text-[#666]">
            Interior wall estimates assume 2 coats on 8 ft ceilings with standard window and door deductions.
          </figcaption>
        </figure>

        <section className="mt-8 overflow-x-auto rounded-2xl border border-[#e6e6e6] bg-white p-5">
          <h2 className="m-0 mb-4 text-xl font-bold text-[#222]">
            Paint Coverage by Container Size (Smooth, Primed Surface)
          </h2>
          <table className="w-full min-w-[520px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#ececec] text-xs tracking-wide text-[#666] uppercase">
                <th className="py-2.5 pr-4">Container Size</th>
                <th className="py-2.5 pr-4">1 Coat Coverage</th>
                <th className="py-2.5">2 Coats Coverage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f2f2f2]">
              <tr>
                <td className="py-3 pr-4 font-semibold">1 Pint (16 fl oz)</td>
                <td className="py-3 pr-4">44–50 sq ft</td>
                <td className="py-3">22–25 sq ft</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold">1 Quart (32 fl oz)</td>
                <td className="py-3 pr-4">87–100 sq ft</td>
                <td className="py-3">44–50 sq ft</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold">1 Gallon (128 fl oz)</td>
                <td className="py-3 pr-4">350–400 sq ft</td>
                <td className="py-3">175–200 sq ft</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold">5-Gallon Bucket</td>
                <td className="py-3 pr-4 font-semibold">1,750–2,000 sq ft</td>
                <td className="py-3 font-semibold">875–1,000 sq ft</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="mt-8 overflow-x-auto rounded-2xl border border-[#e6e6e6] bg-white p-5">
          <h2 className="m-0 mb-4 text-xl font-bold text-[#222]">
            Whole-House Paint Gallons &amp; 2026 Cost Estimates
          </h2>
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#ececec] text-xs tracking-wide text-[#666] uppercase">
                <th className="py-2.5 pr-4">Home Size</th>
                <th className="py-2.5 pr-4">Interior (2 Coats)</th>
                <th className="py-2.5 pr-4">Exterior (2 Coats)</th>
                <th className="py-2.5 pr-4">Paint Only*</th>
                <th className="py-2.5">Pro Interior Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f2f2f2]">
              <tr>
                <td className="py-3 pr-4 font-semibold">1,000 sq ft</td>
                <td className="py-3 pr-4">6–7 gal</td>
                <td className="py-3 pr-4">5–8 gal</td>
                <td className="py-3 pr-4">$210–$420</td>
                <td className="py-3 font-semibold">$2,000–$4,500</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold">1,500 sq ft</td>
                <td className="py-3 pr-4">9–11 gal</td>
                <td className="py-3 pr-4">8–11 gal</td>
                <td className="py-3 pr-4">$315–$660</td>
                <td className="py-3 font-semibold">$3,000–$6,750</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold">2,000 sq ft</td>
                <td className="py-3 pr-4">12–14 gal</td>
                <td className="py-3 pr-4">10–15 gal</td>
                <td className="py-3 pr-4">$420–$840</td>
                <td className="py-3 font-semibold">$4,000–$9,000</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold">2,500 sq ft</td>
                <td className="py-3 pr-4">15–18 gal</td>
                <td className="py-3 pr-4">12–18 gal</td>
                <td className="py-3 pr-4">$525–$1,080</td>
                <td className="py-3 font-semibold">$5,000–$11,250</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold">3,000 sq ft</td>
                <td className="py-3 pr-4">20–27 gal</td>
                <td className="py-3 pr-4">15–22 gal</td>
                <td className="py-3 pr-4">$700–$1,620</td>
                <td className="py-3 font-semibold">$6,000–$13,500</td>
              </tr>
            </tbody>
          </table>
          <p className="mt-3 mb-0 text-xs text-[#666]">
            *Paint-only column uses $35–$60/gallon for mid-grade interior latex (excludes primer, tape, rollers, ceilings, and trim). Pro interior ranges reflect typical 2026 US pricing of $2.00–$4.50 per sq ft of floor area depending on prep work, ceiling height, and regional labor rates.
          </p>
        </section>

        <section className="mt-8 space-y-4 text-[15px] leading-relaxed text-[#444]">
          <h2 className="text-xl font-bold text-[#222]">How to Measure Your Walls Fast (Real Math)</h2>
          <p>
            If you want an exact number instead of a rough range, grab a tape measure for one room at a time:
          </p>
          <ol className="list-decimal space-y-1.5 pl-5">
            <li>Add all four wall lengths together to get the <strong>perimeter</strong>.</li>
            <li>Multiply perimeter by <strong>ceiling height</strong> (8, 9, or 10 ft).</li>
            <li>Subtract <strong>20 sq ft</strong> for every standard door and <strong>15 sq ft</strong> for every standard window.</li>
            <li>Multiply by the number of coats (usually <strong>2</strong>), then divide by <strong>350 sq ft/gal</strong>.</li>
          </ol>
          <p>
            For example, a 12×12 bedroom with 8 ft ceilings has a 48 ft perimeter (384 sq ft gross). Minus one door and two windows (50 sq ft), you&apos;ve got <strong>334 sq ft of actual wall</strong>. Two coats equals 668 sq ft — divided by 350 is <strong>1.91 gallons</strong>, so buy 2 gallons. Always calculate ceilings, baseboards, and doors separately since they use different sheens (flat for ceilings, semi-gloss for trim).
          </p>
        </section>

        <section className="mt-8 space-y-4 text-[15px] leading-relaxed text-[#444]">
          <h2 className="text-xl font-bold text-[#222]">1-Gallon Cans vs. 5-Gallon Buckets</h2>
          <p>
            Whenever you need <strong>4 gallons or more of the exact same color</strong> (like a whole-house off-white or neutral gray), buy a 5-gallon bucket. It usually saves <strong>10–15%</strong> over single gallons and eliminates tiny tint variations between cans. One practical catch: a full 5-gallon bucket weighs roughly 55–60 pounds, so pick up a 5-gallon grid screen and an empty 1-gallon pour pitcher if you&apos;re working off a ladder.
          </p>
          <p>
            If you do buy multiple 1-gallon cans of the same color, &ldquo;box&rdquo; them — pour them together into one clean 5-gallon bucket and stir well before rolling. That one 60-second habit prevents subtle shade lines right in the middle of a sunny living room wall.
          </p>
        </section>

        <section className="mt-6 rounded-2xl border border-[#e6e6e6] bg-[#fafafa] p-5">
          <div className="mb-1.5 flex items-center gap-2 text-xs font-bold text-[#222] uppercase">
            <AlertTriangle size={15} className="text-[#d65f4d]" aria-hidden="true" />
            Surfaces &amp; Color Changes That Burn Extra Paint
          </div>
          <ul className="m-0 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#444]">
            <li><strong>Bare drywall, stucco, brick, and heavy knockdown texture:</strong> Coverage drops sharply to <strong>200–300 sq ft per gallon</strong>.</li>
            <li><strong>Dark-to-light repaints:</strong> Covering deep navy, forest green, or red with white? Roll one coat of <strong>tinted primer</strong> first — it&apos;s cheaper than putting three or four coats of finish paint on the wall.</li>
            <li><strong>10 ft or vaulted ceilings:</strong> Tall walls add 25–40% more paintable square footage than an 8 ft home with the exact same floor plan.</li>
          </ul>
        </section>

        <section className="mt-8 rounded-2xl border border-[#e6e6e6] bg-white p-6">
          <h2 className="m-0 text-lg font-bold text-[#222]">Free Paint Estimators</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/paint/house-painting-cost-calculator"
              className="inline-flex items-center gap-2 rounded-lg bg-[#d65f4d] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#bd4e3e]"
            >
              <Calculator size={16} aria-hidden="true" /> House Painting Cost Calculator
            </Link>
            <Link
              href="/paint/paint-coverage-calculator"
              className="inline-flex items-center gap-2 rounded-lg border border-[#dfd5d3] bg-white px-4 py-2.5 text-sm font-semibold text-[#333] hover:border-[#d65f4d] hover:text-[#d65f4d]"
            >
              Paint Coverage Calculator <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link
              href="/guides/cost-to-paint-a-12x12-room"
              className="inline-flex items-center gap-2 rounded-lg border border-[#dfd5d3] bg-white px-4 py-2.5 text-sm font-semibold text-[#333] hover:border-[#d65f4d] hover:text-[#d65f4d]"
            >
              12×12 Room Cost Guide <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-xl font-bold text-[#222]">Frequently Asked Questions</h2>
          <div className="rounded-xl border border-[#e6e6e6] bg-white p-4">
            <h3 className="m-0 text-sm font-bold text-[#222]">How much does a 5-gallon bucket of paint cover?</h3>
            <p className="mt-1.5 mb-0 text-sm leading-relaxed text-[#555]">
              Roughly <strong>1,750–2,000 sq ft for one coat</strong>, or <strong>875–1,000 sq ft for two coats</strong> on smooth, primed walls.
            </p>
          </div>
          <div className="rounded-xl border border-[#e6e6e6] bg-white p-4">
            <h3 className="m-0 text-sm font-bold text-[#222]">How much does a quart or pint cover?</h3>
            <p className="mt-1.5 mb-0 text-sm leading-relaxed text-[#555]">
              A quart (32 fl oz) covers about <strong>87–100 sq ft for one coat</strong> (great for doors, trim, or a small powder-room accent wall). A pint (16 fl oz) covers about <strong>44–50 sq ft</strong>.
            </p>
          </div>
          <div className="rounded-xl border border-[#e6e6e6] bg-white p-4">
            <h3 className="m-0 text-sm font-bold text-[#222]">Is &ldquo;paint + primer in one&rdquo; actually enough?</h3>
            <p className="mt-1.5 mb-0 text-sm leading-relaxed text-[#555]">
              It works fine when repainting a similar shade over clean, previously painted drywall. On bare drywall patches, water stains, glossy trim, or drastic dark-to-light color changes, a dedicated primer still wins every time.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}