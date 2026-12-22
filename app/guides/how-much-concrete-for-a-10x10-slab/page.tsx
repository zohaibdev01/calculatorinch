import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator, CheckCircle2, Home, AlertTriangle } from "lucide-react";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com").replace(/\/+$/, "");
const PAGE_URL = `${SITE_URL}/guides/how-much-concrete-for-a-10x10-slab`;

export const metadata: Metadata = {
  title: {
    absolute: "How Much Concrete for a 10x10 Slab? (Yards, Bags & Cost)",
  },
  description:
    "A 10x10 ft concrete slab (4 in thick) needs 1.23 cu yd net, or 1.36 cu yd (62 bags of 80 lb mix) with 10% waste. Includes 4, 5 & 6 inch tables and cost.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    siteName: "Calculator Inch",
    title: "How Much Concrete for a 10x10 Slab? (Yards, Bags & Cost)",
    description:
      "Exact cubic yards and 40, 60 & 80 lb bag counts for a 10x10 concrete slab at 4, 5, and 6 inches thick, with 10% waste and short-load fee tips.",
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
        { "@type": "ListItem", position: 3, name: "10x10 Concrete Slab", item: PAGE_URL },
      ],
    },
    {
      "@type": "Article",
      headline: "How Much Concrete for a 10x10 Slab? (Yards, Bags & Cost)",
      description:
        "Exact cubic yards, bag counts, and cost estimates for pouring a 10x10 ft concrete slab at 4, 5, and 6 inches thick.",
      datePublished: "2026-12-22",
      dateModified: "2026-12-22",
      author: { "@type": "Organization", name: "Calculator Inch" },
      publisher: { "@type": "Organization", name: "Calculator Inch", url: `${SITE_URL}/` },
      mainEntityOfPage: PAGE_URL,
    },
  ],
};

export default function TenByTenSlabGuidePage() {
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
          <span className="font-semibold text-[#222]">10×10 Concrete Slab</span>
        </nav>

        <span className="text-[11px] font-bold tracking-[1.4px] text-[#d65f4d] uppercase">
          Concrete Guide
        </span>
        <h1 className="mt-1.5 text-[clamp(28px,4vw,38px)] leading-tight font-extrabold tracking-[-0.8px] text-[#222]">
          How Much Concrete for a 10×10 Slab?
        </h1>
        <p className="mt-3 text-[15.5px] leading-relaxed text-[#555]">
          Exact cubic yards, bag counts (40, 60, and 80 lb), and DIY vs. installed cost estimates for a 100 sq ft slab at 4, 5, and 6 inches thick.
        </p>

        <section className="mt-6 rounded-2xl border border-[#f0d6d1] bg-[#fff4f2] p-5">
          <div className="mb-1.5 flex items-center gap-2 text-xs font-bold tracking-wide text-[#d65f4d] uppercase">
            <CheckCircle2 size={15} aria-hidden="true" /> Quick Answer
          </div>
          <p className="m-0 text-[15px] leading-relaxed text-[#333]">
            A standard <strong>10×10 ft concrete slab (4 in thick)</strong> requires <strong>1.23 cubic yards</strong> net (33.33 cu ft). With a standard <strong>10% waste allowance</strong>, plan for <strong>1.36 cubic yards</strong> — or <strong>62 bags of 80 lb</strong> concrete mix (82 bags of 60 lb).
          </p>
        </section>

        <section className="mt-8 overflow-x-auto rounded-2xl border border-[#e6e6e6] bg-white p-5">
          <h2 className="m-0 mb-4 text-xl font-bold text-[#222]">
            10×10 Slab Concrete Chart (By Thickness)
          </h2>
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#ececec] text-xs tracking-wide text-[#666] uppercase">
                <th className="py-2.5 pr-4">Thickness</th>
                <th className="py-2.5 pr-4">Net Cu Yd</th>
                <th className="py-2.5 pr-4">With 10% Waste</th>
                <th className="py-2.5 pr-4">80 lb Bags*</th>
                <th className="py-2.5">60 lb Bags*</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f2f2f2]">
              <tr>
                <td className="py-3 pr-4 font-semibold">4 in (shed / patio)</td>
                <td className="py-3 pr-4">1.23 yd³</td>
                <td className="py-3 pr-4 font-semibold">1.36 yd³</td>
                <td className="py-3 pr-4">62 bags</td>
                <td className="py-3">82 bags</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold">5 in (light vehicle)</td>
                <td className="py-3 pr-4">1.54 yd³</td>
                <td className="py-3 pr-4 font-semibold">1.70 yd³</td>
                <td className="py-3 pr-4">77 bags</td>
                <td className="py-3">102 bags</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold">6 in (heavy load)</td>
                <td className="py-3 pr-4">1.85 yd³</td>
                <td className="py-3 pr-4 font-semibold">2.04 yd³</td>
                <td className="py-3 pr-4">92 bags</td>
                <td className="py-3">123 bags</td>
              </tr>
            </tbody>
          </table>
          <p className="mt-3 mb-0 text-xs text-[#666]">
            *Assumes standard published yields of 0.60 cu ft per 80 lb bag and 0.45 cu ft per 60 lb bag, rounded up to whole bags including 10% waste. For 40 lb bags (0.30 cu ft yield), a 4-inch slab needs ~123 bags.
          </p>
        </section>

        <section className="mt-6 rounded-2xl border border-[#e6e6e6] bg-[#fafafa] p-5">
          <div className="mb-1.5 flex items-center gap-2 text-xs font-bold text-[#222] uppercase">
            <AlertTriangle size={15} className="text-[#d65f4d]" aria-hidden="true" />
            Bags vs. Ready-Mix Cost Tip (Short-Load Fee)
          </div>
          <p className="m-0 text-sm leading-relaxed text-[#444]">
            A 10×10 slab at 4 inches is well below a full 10-cubic-yard ready-mix truck. Many concrete plants charge a <strong>short-load fee of $40–$60 per cubic yard</strong> on small deliveries. Always compare the delivered ready-mix quote (concrete + short-load fee) against buying <strong>62 bags of 80 lb mix</strong> (roughly $310–$496 at $5–$8/bag) plus mixer rental.
          </p>
        </section>

        <section className="mt-8 space-y-3 text-[15px] leading-relaxed text-[#444]">
          <h2 className="text-xl font-bold text-[#222]">Step-by-Step Math (4-Inch Slab)</h2>
          <ol className="list-decimal space-y-1.5 pl-5">
            <li>Surface area: <strong>10 ft × 10 ft = 100 sq ft</strong>.</li>
            <li>Volume in cubic feet: <strong>100 × (4 ÷ 12) = 33.33 cu ft</strong>.</li>
            <li>Convert to cubic yards: <strong>33.33 ÷ 27 = 1.23 cu yd</strong>.</li>
            <li>Add 10% waste: <strong>1.23 × 1.10 = 1.36 cu yd</strong> (36.67 cu ft).</li>
            <li>For residential floor slabs, IRC R506.1 specifies a minimum thickness of <strong>3.5 inches</strong>; 4 inches is the standard choice for patios and shed pads.</li>
          </ol>
        </section>

        <section className="mt-8 rounded-2xl border border-[#e6e6e6] bg-white p-6">
          <h2 className="m-0 text-lg font-bold text-[#222]">Calculate a Custom Slab Size</h2>
          <p className="mt-1.5 text-sm text-[#666]">
            Need thickened edges, wire mesh, or a different size? Run exact numbers in seconds:
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/concrete/concrete-slab-calculator"
              className="inline-flex items-center gap-2 rounded-lg bg-[#d65f4d] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#bd4e3e]"
            >
              <Calculator size={16} aria-hidden="true" /> Concrete Slab Calculator
            </Link>
            <Link
              href="/concrete/concrete-bag-calculator"
              className="inline-flex items-center gap-2 rounded-lg border border-[#dfd5d3] bg-white px-4 py-2.5 text-sm font-semibold text-[#333] hover:border-[#d65f4d] hover:text-[#d65f4d]"
            >
              Concrete Bag Calculator <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link
              href="/guides/20x20-concrete-slab-cost"
              className="inline-flex items-center gap-2 rounded-lg border border-[#dfd5d3] bg-white px-4 py-2.5 text-sm font-semibold text-[#333] hover:border-[#d65f4d] hover:text-[#d65f4d]"
            >
              20×20 Slab Cost Guide <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}