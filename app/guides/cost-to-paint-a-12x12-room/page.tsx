import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator, CheckCircle2, Home, ClipboardCheck } from "lucide-react";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com").replace(/\/+$/, "");
const PAGE_URL = `${SITE_URL}/guides/cost-to-paint-a-12x12-room`;

export const metadata: Metadata = {
  title: {
    absolute: "Cost to Paint a 12x12 Room (2026): DIY vs. Pro & Gallons",
  },
  description:
    "Painting a 12x12 room costs $95–$185 DIY (2 gallons for 2 coats on 8 ft walls) or $500–$950 professionally. Includes ceiling, 9 ft wall math & quote checklist.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    siteName: "Calculator Inch",
    title: "Cost to Paint a 12x12 Room (2026): DIY vs. Pro & Gallons",
    description:
      "Exact gallon counts, DIY supplies, pro painter quotes, and a quote review checklist for painting a 12x12 bedroom or living room.",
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
        { "@type": "ListItem", position: 3, name: "Cost to Paint a 12x12 Room", item: PAGE_URL },
      ],
    },
    {
      "@type": "Article",
      headline: "Cost to Paint a 12x12 Room (2026): DIY vs. Pro & Gallons",
      description:
        "Complete material, labor, and gallon breakdown for painting a standard 12x12 ft interior room.",
      datePublished: "2026-12-22",
      dateModified: "2026-12-22",
      author: { "@type": "Organization", name: "Calculator Inch" },
      publisher: { "@type": "Organization", name: "Calculator Inch", url: `${SITE_URL}/` },
      mainEntityOfPage: PAGE_URL,
    },
  ],
};

export default function Paint12x12RoomGuidePage() {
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
          <span className="font-semibold text-[#222]">Cost to Paint a 12×12 Room</span>
        </nav>

        <span className="text-[11px] font-bold tracking-[1.4px] text-[#d65f4d] uppercase">
          Painting Cost Guide
        </span>
        <h1 className="mt-1.5 text-[clamp(28px,4vw,38px)] leading-tight font-extrabold tracking-[-0.8px] text-[#222]">
          Cost to Paint a 12×12 Room (DIY vs. Pro)
        </h1>
        <p className="mt-3 text-[15.5px] leading-relaxed text-[#555]">
          Gallon estimates, material costs, professional painter rates, and a practical quote checklist for a standard 12×12 bedroom or home office.
        </p>

        <section className="mt-6 rounded-2xl border border-[#f0d6d1] bg-[#fff4f2] p-5">
          <div className="mb-1.5 flex items-center gap-2 text-xs font-bold tracking-wide text-[#d65f4d] uppercase">
            <CheckCircle2 size={15} aria-hidden="true" /> Quick Answer
          </div>
          <p className="m-0 text-[15px] leading-relaxed text-[#333]">
            Painting a <strong>12×12 room</strong> (walls only, 8 ft ceilings) typically costs <strong>$95–$185 DIY</strong> using <strong>2 gallons</strong> for two coats, or <strong>$500–$950 professionally installed</strong>. Adding ceiling, primer, and trim pushes pro quotes higher.
          </p>
        </section>

        <section className="mt-8 overflow-x-auto rounded-2xl border border-[#e6e6e6] bg-white p-5">
          <h2 className="m-0 mb-4 text-xl font-bold text-[#222]">
            12×12 Room Cost &amp; Paint Breakdown
          </h2>
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#ececec] text-xs tracking-wide text-[#666] uppercase">
                <th className="py-2.5 pr-4">Scope</th>
                <th className="py-2.5 pr-4">Paint Needed (2 Coats)</th>
                <th className="py-2.5 pr-4">DIY Cost</th>
                <th className="py-2.5">Pro Painter Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f2f2f2]">
              <tr>
                <td className="py-3 pr-4 font-semibold">Walls only (8 ft ceiling)</td>
                <td className="py-3 pr-4">2 gallons</td>
                <td className="py-3 pr-4">$95–$185</td>
                <td className="py-3 font-semibold">$500–$950</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold">Walls only (9 ft ceiling)</td>
                <td className="py-3 pr-4">3 gallons</td>
                <td className="py-3 pr-4">$125–$245</td>
                <td className="py-3 font-semibold">$600–$1,100</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold">Walls + Ceiling (144 sq ft)</td>
                <td className="py-3 pr-4">3 gal wall/ceiling</td>
                <td className="py-3 pr-4">$150–$300</td>
                <td className="py-3 font-semibold">$700–$1,300</td>
              </tr>
            </tbody>
          </table>
          <p className="mt-3 mb-0 text-xs text-[#666]">
            Math assumes 48 ft perimeter, minus 1 door (20 sq ft) and 2 windows (30 sq ft) = 334 sq ft net wall area on 8 ft ceilings (382 sq ft on 9 ft ceilings), at 350 sq ft/gal coverage per coat.
          </p>
        </section>

        <section className="mt-6 rounded-2xl border border-[#e6e6e6] bg-[#fafafa] p-5">
          <div className="mb-2 flex items-center gap-2 text-xs font-bold text-[#222] uppercase">
            <ClipboardCheck size={15} className="text-[#d65f4d]" aria-hidden="true" />
            Pro Quote Review Checklist
          </div>
          <ul className="m-0 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#444]">
            <li><strong>25–45% Paint &amp; Supplies:</strong> Confirm paint brand/grade (mid-grade typically $30–$60/gal), primer, tape, and caulk are itemized.</li>
            <li><strong>45–65% Labor:</strong> Verify whether drywall patching, sanding, furniture moving, doors, and baseboards are included.</li>
            <li><strong>10–15% Contingency:</strong> Keep buffer for dark-to-light color changes or heavily textured walls that lower coverage to 250–300 sq ft/gal.</li>
          </ul>
        </section>

        <section className="mt-8 rounded-2xl border border-[#e6e6e6] bg-white p-6">
          <h2 className="m-0 text-lg font-bold text-[#222]">Calculate Your Exact Room or Whole House</h2>
          <p className="mt-1.5 text-sm text-[#666]">
            Adjust room dimensions, coat count, doors, windows, and local labor rates:
          </p>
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
              href="/guides/how-many-gallons-of-paint-for-a-house"
              className="inline-flex items-center gap-2 rounded-lg border border-[#dfd5d3] bg-white px-4 py-2.5 text-sm font-semibold text-[#333] hover:border-[#d65f4d] hover:text-[#d65f4d]"
            >
              Whole House Paint Guide <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}