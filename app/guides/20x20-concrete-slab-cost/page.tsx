import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator, CheckCircle2, Home, AlertTriangle } from "lucide-react";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com").replace(/\/+$/, "");
const PAGE_URL = `${SITE_URL}/guides/20x20-concrete-slab-cost`;

export const metadata: Metadata = {
  title: {
    absolute: "20x20 Concrete Slab Cost (2026): Material, Labor & Yards",
  },
  description:
    "A 20x20 ft concrete slab (400 sq ft) costs $2,400–$4,800 installed at 4 in thick and needs 4.94 cu yd net (5.5 yd³ with waste). Full 4, 5 & 6 in breakdown.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    siteName: "Calculator Inch",
    title: "20x20 Concrete Slab Cost (2026): Material, Labor & Yards",
    description:
      "Full 20x20 concrete slab breakdown by thickness (4, 5, and 6 inches), ready-mix vs. DIY bags, labor finish rates, and reinforcement costs.",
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
        { "@type": "ListItem", position: 3, name: "20x20 Concrete Slab Cost", item: PAGE_URL },
      ],
    },
    {
      "@type": "Article",
      headline: "20x20 Concrete Slab Cost (2026): Material, Labor & Yards",
      description:
        "Complete cost and concrete volume breakdown for a 20x20 ft (400 sq ft) patio, garage, or shop slab.",
      datePublished: "2026-12-22",
      dateModified: "2026-12-22",
      author: { "@type": "Organization", name: "Calculator Inch" },
      publisher: { "@type": "Organization", name: "Calculator Inch", url: `${SITE_URL}/` },
      mainEntityOfPage: PAGE_URL,
    },
  ],
};

export default function TwentyByTwentySlabCostPage() {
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
          <span className="font-semibold text-[#222]">20×20 Concrete Slab Cost</span>
        </nav>

        <span className="text-[11px] font-bold tracking-[1.4px] text-[#d65f4d] uppercase">
          Concrete Cost Guide
        </span>
        <h1 className="mt-1.5 text-[clamp(28px,4vw,38px)] leading-tight font-extrabold tracking-[-0.8px] text-[#222]">
          20×20 Concrete Slab Cost (400 sq ft)
        </h1>
        <p className="mt-3 text-[15.5px] leading-relaxed text-[#555]">
          Typical 2026 US pricing for a 20×20 patio, two-car garage pad, or workshop slab — covering ready-mix volume, short-load fees, gravel base, rebar, and finish labor.
        </p>

        <section className="mt-6 rounded-2xl border border-[#f0d6d1] bg-[#fff4f2] p-5">
          <div className="mb-1.5 flex items-center gap-2 text-xs font-bold tracking-wide text-[#d65f4d] uppercase">
            <CheckCircle2 size={15} aria-hidden="true" /> Quick Answer
          </div>
          <p className="m-0 text-[15px] leading-relaxed text-[#333]">
            A standard <strong>20×20 ft concrete slab (4 in thick)</strong> costs roughly <strong>$2,400–$4,800 professionally installed</strong> ($6–$12/sq ft) and requires <strong>4.94 cubic yards</strong> net (<strong>5.5 cu yd</strong> with 10% waste, or <strong>245 bags of 80 lb mix</strong>).
          </p>
        </section>

        <section className="mt-8 overflow-x-auto rounded-2xl border border-[#e6e6e6] bg-white p-5">
          <h2 className="m-0 mb-4 text-xl font-bold text-[#222]">
            20×20 Slab Cost &amp; Volume by Thickness
          </h2>
          <table className="w-full min-w-[580px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#ececec] text-xs tracking-wide text-[#666] uppercase">
                <th className="py-2.5 pr-4">Thickness</th>
                <th className="py-2.5 pr-4">Typical Use</th>
                <th className="py-2.5 pr-4">Order (+10% Waste)</th>
                <th className="py-2.5 pr-4">Concrete Only*</th>
                <th className="py-2.5">Installed Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f2f2f2]">
              <tr>
                <td className="py-3 pr-4 font-semibold">4 in</td>
                <td className="py-3 pr-4">Patio, standard slab</td>
                <td className="py-3 pr-4">5.5 yd³</td>
                <td className="py-3 pr-4">$715–$1,045</td>
                <td className="py-3 font-semibold">$2,400–$4,800</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold">5 in</td>
                <td className="py-3 pr-4">2-car garage</td>
                <td className="py-3 pr-4">7.0 yd³</td>
                <td className="py-3 pr-4">$910–$1,330</td>
                <td className="py-3 font-semibold">$2,800–$5,600</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold">6 in</td>
                <td className="py-3 pr-4">Shop / heavy loads</td>
                <td className="py-3 pr-4">8.5 yd³</td>
                <td className="py-3 pr-4">$1,105–$1,615</td>
                <td className="py-3 font-semibold">$3,200–$6,400</td>
              </tr>
            </tbody>
          </table>
          <p className="mt-3 mb-0 text-xs text-[#666]">
            *Concrete-only estimates use $130–$190 per cubic yard delivered (3,000–4,000 PSI). Regional labor rates, site grading, rebar, and decorative finishes adjust final installed quotes.
          </p>
        </section>

        <section className="mt-8 overflow-x-auto rounded-2xl border border-[#e6e6e6] bg-white p-5">
          <h2 className="m-0 mb-4 text-xl font-bold text-[#222]">
            Common Add-Ons &amp; Finish Labor (400 sq ft)
          </h2>
          <table className="w-full min-w-[520px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#ececec] text-xs tracking-wide text-[#666] uppercase">
                <th className="py-2.5 pr-4">Line Item</th>
                <th className="py-2.5 pr-4">Unit Rate</th>
                <th className="py-2.5">20×20 Slab Estimate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f2f2f2]">
              <tr>
                <td className="py-3 pr-4 font-semibold">Compacted gravel base</td>
                <td className="py-3 pr-4">$1.50–$3.00 / sq ft</td>
                <td className="py-3">$600–$1,200</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold">Wire mesh / Rebar grid</td>
                <td className="py-3 pr-4">$0.35–$1.50 / sq ft</td>
                <td className="py-3">$140–$600</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold">Broom finish labor</td>
                <td className="py-3 pr-4">$3.00–$6.00 / sq ft</td>
                <td className="py-3">$1,200–$2,400</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold">Stamped / decorative finish</td>
                <td className="py-3 pr-4">$9.00–$16.00 / sq ft</td>
                <td className="py-3">$3,600–$6,400</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="mt-6 rounded-2xl border border-[#e6e6e6] bg-[#fafafa] p-5">
          <div className="mb-1.5 flex items-center gap-2 text-xs font-bold text-[#222] uppercase">
            <AlertTriangle size={15} className="text-[#d65f4d]" aria-hidden="true" />
            Watch for Short-Load Fees
          </div>
          <p className="m-0 text-sm leading-relaxed text-[#444]">
            Because 5.5 yd³ is below a standard 10 yd³ ready-mix truck load, suppliers often add a <strong>$40–$60 per cubic yard short-load fee</strong> (roughly $220–$330 extra). Confirm delivery, pump fees, and waiting time charges in writing before pour day.
          </p>
        </section>

        <section className="mt-8 rounded-2xl border border-[#e6e6e6] bg-white p-6">
          <h2 className="m-0 text-lg font-bold text-[#222]">Estimate Your Exact Slab Price</h2>
          <p className="mt-1.5 text-sm text-[#666]">
            Enter your local ready-mix price, labor rate, and dimensions for a tailored breakdown:
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/concrete/concrete-cost-calculator"
              className="inline-flex items-center gap-2 rounded-lg bg-[#d65f4d] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#bd4e3e]"
            >
              <Calculator size={16} aria-hidden="true" /> Concrete Cost Calculator
            </Link>
            <Link
              href="/concrete/concrete-slab-calculator"
              className="inline-flex items-center gap-2 rounded-lg border border-[#dfd5d3] bg-white px-4 py-2.5 text-sm font-semibold text-[#333] hover:border-[#d65f4d] hover:text-[#d65f4d]"
            >
              Slab Volume Calculator <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link
              href="/guides/concrete-slab-cost-guide"
              className="inline-flex items-center gap-2 rounded-lg border border-[#dfd5d3] bg-white px-4 py-2.5 text-sm font-semibold text-[#333] hover:border-[#d65f4d] hover:text-[#d65f4d]"
            >
              Full Slab Cost Guide <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}