import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator, CheckCircle2, Home, AlertTriangle } from "lucide-react";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com").replace(/\/+$/, "");
const PAGE_URL = `${SITE_URL}/guides/how-much-concrete-to-fill-cmu-block`;

export const metadata: Metadata = {
  title: {
    absolute: "How Much Concrete to Fill a CMU Block? (6, 8, 10 & 12-Inch Chart)",
  },
  description:
    "Full field guide to filling 6, 8, 10, and 12-inch hollow CMU blocks: exact cubic yards, 80 lb bag counts, shell-and-web math, solid vs. partial grouting, and pour-day mistakes to avoid.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    siteName: "Calculator Inch",
    title: "How Much Concrete to Fill a CMU Block? (6, 8, 10 & 12-Inch Chart)",
    description:
      "Core-fill volume per block, blocks per cubic yard, worked wall examples, and real-world tips on grout slump and rebar clearance.",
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
        { "@type": "ListItem", position: 3, name: "CMU Block Fill Guide", item: PAGE_URL },
      ],
    },
    {
      "@type": "Article",
      headline: "How Much Concrete to Fill a CMU Block? (6, 8, 10 & 12-Inch Chart)",
      description:
        "Complete field reference for calculating concrete and masonry grout volume inside hollow concrete masonry unit (CMU) walls.",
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
["How many 8-inch CMU blocks does 1 cubic yard fill?","Roughly 90 to 100 standard 8×8×16 blocks filled completely, which works out to about 80–90 sq ft of finished wall face."],["Can I use regular 80 lb concrete bags inside cinder blocks?","For shallow garden walls, fence posts, or small patches, yes — just don’t leave it overly stiff. For taller structural walls with tight rebar clearance, use fine or coarse masonry core grout so it flows smoothly without honeycombing."],["How many 80 lb bags do I need for 100 blocks?","For standard 8-inch blocks filled solid, figure on 50 bags net — or 55 bags with a realistic 10% buffer."],["How much concrete fills just one core of an 8-inch block?","About 0.13 to 0.15 cubic feet — roughly a quarter of one 80 lb bag."]
      ].map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

export default function CmuBlockFillGuidePage() {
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
          <span className="font-semibold text-[#222]">CMU Block Fill Guide</span>
        </nav>

        <span className="text-[11px] font-bold tracking-[1.4px] text-[#d65f4d] uppercase">
          Masonry &amp; Concrete
        </span>
        <h1 className="mt-1.5 text-[clamp(28px,4vw,38px)] leading-tight font-extrabold tracking-[-0.8px] text-[#222]">
          How Much Concrete to Fill a CMU Block? (6, 8, 10 &amp; 12-Inch Chart)
        </h1>
        <p className="mt-3 text-[15.5px] leading-relaxed text-[#555]">
          Running short on core fill halfway down a block wall is miserable. You can&apos;t just &ldquo;finish the last three cores next weekend&rdquo; when rebar is sticking out and inspectors want a clean bond. On top of that, two block plants in the same city can cast slightly thicker webs, which shifts the real volume by 10% or more. Below are the numbers masons actually order by — plus how to measure your own block in two minutes before buying a single bag.
        </p>

        <section className="mt-6 rounded-2xl border border-[#f0d6d1] bg-[#fff4f2] p-5">
          <div className="mb-1.5 flex items-center gap-2 text-xs font-bold tracking-wide text-[#d65f4d] uppercase">
            <CheckCircle2 size={15} aria-hidden="true" /> Quick Answer
          </div>
          <p className="m-0 text-[15px] leading-relaxed text-[#333]">
            One standard <strong>8×8×16 hollow CMU block</strong> takes about <strong>0.25 to 0.30 cubic feet</strong> of concrete or core grout to fill both cells completely. For <strong>100 blocks</strong>, order <strong>1.0–1.1 cubic yards</strong> of ready-mix grout — or roughly <strong>50–55 bags of 80 lb concrete mix</strong> after adding 10% waste for spillage and wheelbarrow hang-up.
          </p>
        </section>

        <figure className="mt-8 w-full overflow-hidden rounded-2xl border border-[#e6e6e6] bg-[#faf8f7] p-3">
          <img
            src="/images/guides/cmu-block-fill-chart.jpeg"
            alt="Technical diagram comparing concrete core-fill volume per 100 standard 6-inch, 8-inch, 10-inch, and 12-inch hollow CMU blocks"
            width={1344}
            height={756}
            loading="lazy"
            className="h-auto w-full rounded-xl"
          />
          <figcaption className="mt-2.5 text-center text-xs text-[#666]">
            Quick field chart for 100 standard 8″×16″ face hollow CMU blocks. Always round up on pour day.
          </figcaption>
        </figure>

        <section className="mt-8 overflow-x-auto rounded-2xl border border-[#e6e6e6] bg-white p-5">
          <h2 className="m-0 mb-4 text-xl font-bold text-[#222]">
            Concrete &amp; Grout Fill Chart by Block Size
          </h2>
          <table className="w-full min-w-[580px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#ececec] text-xs tracking-wide text-[#666] uppercase">
                <th className="py-2.5 pr-4">Nominal Size</th>
                <th className="py-2.5 pr-4">Per Block (cu ft)</th>
                <th className="py-2.5 pr-4">Per 100 Blocks</th>
                <th className="py-2.5 pr-4">Blocks / cu yd</th>
                <th className="py-2.5">80 lb Bags / 100*</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f2f2f2]">
              <tr>
                <td className="py-3 pr-4 font-semibold">6″ × 8″ × 16″</td>
                <td className="py-3 pr-4">0.22 cu ft</td>
                <td className="py-3 pr-4">0.83 yd³</td>
                <td className="py-3 pr-4">~120 blocks</td>
                <td className="py-3">~41 bags</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold">8″ × 8″ × 16″</td>
                <td className="py-3 pr-4">0.27–0.30 cu ft</td>
                <td className="py-3 pr-4 font-semibold">1.00–1.11 yd³</td>
                <td className="py-3 pr-4">~90–100 blocks</td>
                <td className="py-3 font-semibold">~50–55 bags</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold">10″ × 8″ × 16″</td>
                <td className="py-3 pr-4">0.33 cu ft</td>
                <td className="py-3 pr-4">1.23 yd³</td>
                <td className="py-3 pr-4">~80 blocks</td>
                <td className="py-3">~61 bags</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold">12″ × 8″ × 16″</td>
                <td className="py-3 pr-4">0.41 cu ft</td>
                <td className="py-3 pr-4">1.54 yd³</td>
                <td className="py-3 pr-4">~65 blocks</td>
                <td className="py-3">~76 bags</td>
              </tr>
            </tbody>
          </table>
          <p className="mt-3 mb-0 text-xs text-[#666]">
            *Assumes 0.60 cu ft yield per 80 lb bag. Blocks are sold by nominal size — an &ldquo;8-inch&rdquo; block actually measures 7-5/8″ wide × 7-5/8″ tall × 15-5/8″ long to leave room for 3/8″ mortar joints.
          </p>
        </section>

        <section className="mt-8 space-y-4 text-[15px] leading-relaxed text-[#444]">
          <h2 className="text-xl font-bold text-[#222]">How to Check Your Exact Block Volume in 2 Minutes</h2>
          <p>
            Generic charts get you close, but if you&apos;re ordering a full grout truck or dealing with lightweight architectural blocks, grab a tape measure and check one block right off the pallet. Core cavities taper slightly toward the top, so measure halfway down the cell if you can reach it:
          </p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Measure the inside <strong>width</strong> of one core (in inches).</li>
            <li>Measure the inside <strong>length</strong> of one core (in inches).</li>
            <li>Multiply by the block&apos;s actual <strong>height</strong> (usually 7.625″), then multiply by <strong>2 cores</strong>.</li>
            <li>Divide that total by <strong>1,728</strong> to convert cubic inches into cubic feet per block.</li>
          </ul>
          <p>
            For example, if each core measures 5″ wide by 5.5″ long and 7.625″ tall, one core holds 209.7 cu in, so both cores hold 419.4 cu in. Divide by 1,728 and you get <strong>0.24 cu ft per block</strong>. Notice how bond-beam blocks (the U-shaped blocks at the top of a wall) hold more grout per linear foot than regular stretcher blocks — add those separately if you&apos;re filling a top tie beam.
          </p>
        </section>

        <section className="mt-8 space-y-4 text-[15px] leading-relaxed text-[#444]">
          <h2 className="text-xl font-bold text-[#222]">Worked Example: 20 ft × 6 ft Retaining Wall (Solid vs. Partial)</h2>
          <p>
            Let&apos;s say you&apos;ve laid a 20-foot-long, 6-foot-high wall out of standard 8×8×16 blocks:
          </p>
          <ol className="list-decimal space-y-1.5 pl-5">
            <li>Wall face area: <strong>20 × 6 = 120 sq ft</strong>.</li>
            <li>Total blocks (at 1.125 blocks/sq ft): <strong>120 × 1.125 = 135 blocks</strong>.</li>
            <li><strong>If grouting solid:</strong> 135 × 0.28 cu ft = <strong>37.8 cu ft</strong> (1.40 yd³). With 10% waste, plan for <strong>1.55 yd³</strong> — or roughly <strong>70 bags of 80 lb mix</strong>.</li>
            <li><strong>If partially grouting every 48″ on center:</strong> A 20-foot wall has 6 vertical rebar cells (0, 4, 8, 12, 16, and 20 ft) running 9 courses high (72″ ÷ 8″). That&apos;s 54 single cores total. At ~0.14 cu ft per core, you only need <strong>7.6 cu ft</strong> — about <strong>14 bags of 80 lb mix</strong> with waste.</li>
          </ol>
          <p>
            That difference matters. On a partially grouted wall, hand-mixing 14 bags in a rented drum mixer saves hundreds of dollars compared to paying a short-load fee on a ready-mix truck.
          </p>
        </section>

        <section className="mt-6 rounded-2xl border border-[#e6e6e6] bg-[#fafafa] p-5">
          <div className="mb-1.5 flex items-center gap-2 text-xs font-bold text-[#222] uppercase">
            <AlertTriangle size={15} className="text-[#d65f4d]" aria-hidden="true" />
            4 Mistakes That Cause Problems on Pour Day
          </div>
          <ul className="m-0 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#444]">
            <li><strong>Using stiff concrete with big gravel:</strong> Large 3/4″ stone loves to wedge against rebar and &ldquo;bridge&rdquo; halfway down a cell, leaving the bottom half completely empty. Use <strong>8–10 inch slump masonry core grout</strong> or pea-gravel mix instead.</li>
            <li><strong>Forgetting mortar droppings:</strong> Excess mortar squeezed inside the cores during laying steals real space and can choke off a cell. Clean out heavy droppings before pouring.</li>
            <li><strong>Pouring a tall wall in one dry shot:</strong> In hot weather, dry CMU sucks water out of grout fast. Lightly mist the block cores ahead of time and pour in lifts (commonly 4–5 ft max on DIY walls without heavy bracing) while rodding each lift.</li>
            <li><strong>Not counting short-load fees:</strong> Orders under 10 yd³ usually carry a <strong>$40–$60/yd³ short-load fee</strong>. If you only need 0.5–1.0 yd³, compare the total truck bill against bagged mix + a mixer rental.</li>
          </ul>
        </section>

        <section className="mt-8 rounded-2xl border border-[#e6e6e6] bg-white p-6">
          <h2 className="m-0 text-lg font-bold text-[#222]">Run Your Exact Wall Numbers</h2>
          <p className="mt-1.5 text-sm text-[#666]">
            Enter wall length, height, block size, and partial vs. solid grouting to get exact bag and yard totals:
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/concrete/concrete-block-fill-calculator"
              className="inline-flex items-center gap-2 rounded-lg bg-[#d65f4d] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#bd4e3e]"
            >
              <Calculator size={16} aria-hidden="true" /> Concrete Block Fill Calculator
            </Link>
            <Link
              href="/brick-block/block-fill-calculator"
              className="inline-flex items-center gap-2 rounded-lg border border-[#dfd5d3] bg-white px-4 py-2.5 text-sm font-semibold text-[#333] hover:border-[#d65f4d] hover:text-[#d65f4d]"
            >
              Block Fill (CMU Grout) Calculator <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-xl font-bold text-[#222]">Frequently Asked Questions</h2>
          <div className="rounded-xl border border-[#e6e6e6] bg-white p-4">
            <h3 className="m-0 text-sm font-bold text-[#222]">How many 8-inch CMU blocks does 1 cubic yard fill?</h3>
            <p className="mt-1.5 mb-0 text-sm leading-relaxed text-[#555]">
              Roughly <strong>90 to 100 standard 8×8×16 blocks</strong> filled completely, which works out to about 80–90 sq ft of finished wall face.
            </p>
          </div>
          <div className="rounded-xl border border-[#e6e6e6] bg-white p-4">
            <h3 className="m-0 text-sm font-bold text-[#222]">Can I use regular 80 lb concrete bags inside cinder blocks?</h3>
            <p className="mt-1.5 mb-0 text-sm leading-relaxed text-[#555]">
              For shallow garden walls, fence posts, or small patches, yes — just don&apos;t leave it overly stiff. For taller structural walls with tight rebar clearance, use fine or coarse masonry core grout so it flows smoothly without honeycombing.
            </p>
          </div>
          <div className="rounded-xl border border-[#e6e6e6] bg-white p-4">
            <h3 className="m-0 text-sm font-bold text-[#222]">How many 80 lb bags do I need for 100 blocks?</h3>
            <p className="mt-1.5 mb-0 text-sm leading-relaxed text-[#555]">
              For standard 8-inch blocks filled solid, figure on <strong>50 bags net</strong> — or <strong>55 bags</strong> with a realistic 10% buffer.
            </p>
          </div>
          <div className="rounded-xl border border-[#e6e6e6] bg-white p-4">
            <h3 className="m-0 text-sm font-bold text-[#222]">How much concrete fills just one core of an 8-inch block?</h3>
            <p className="mt-1.5 mb-0 text-sm leading-relaxed text-[#555]">
              About <strong>0.13 to 0.15 cubic feet</strong> — roughly a quarter of one 80 lb bag.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}