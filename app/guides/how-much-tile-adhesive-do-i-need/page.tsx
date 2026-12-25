import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator, CheckCircle2, Home, AlertTriangle } from "lucide-react";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com").replace(/\/+$/, "");
const PAGE_URL = `${SITE_URL}/guides/how-much-tile-adhesive-do-i-need`;

export const metadata: Metadata = {
  title: {
    absolute: "How Much Tile Adhesive Do I Need? (50 lb Thinset & Trowel Chart)",
  },
  description:
    "Full guide to tile adhesive and thinset mortar coverage per 50 lb US bag by trowel notch size (1/4, 3/8, and 1/2 in), modified vs. unmodified tips, worked bathroom example, and 20 kg metric comparison.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    siteName: "Calculator Inch",
    title: "How Much Tile Adhesive Do I Need? (50 lb Thinset & Trowel Chart)",
    description:
      "Thinset bag coverage rates for mosaic, 12×12, and 12×24+ large-format tiles with back-buttering math and field mistakes to avoid.",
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
        { "@type": "ListItem", position: 3, name: "Tile Adhesive Guide", item: PAGE_URL },
      ],
    },
    {
      "@type": "Article",
      headline: "How Much Tile Adhesive Do I Need? (50 lb Thinset & Trowel Chart)",
      description:
        "Practical thinset mortar coverage guide with trowel notch sizes, real bathroom floor math, and wet-area bond tips.",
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
["How many square feet does a 50 lb bag of thinset cover?","Roughly 90–100 sq ft with a 1/4″×1/4″ notch, 60–75 sq ft with a 1/4″×3/8″ notch, or 40–50 sq ft with a 1/2″×1/2″ notch."],["Which trowel size is best for 12×24 floor tiles?","Use a 1/2″ × 1/2″ square-notch trowel and flat-trowel (back-butter) a thin skim coat on the back of every tile so you hit full coverage without hollow corners."],["Is tile adhesive different from grout?","Yes — thinset mortar goes underneath to bond the tile to the substrate. Grout fills the narrow joints between tiles once the mortar sets, and uses far less weight per square foot."]
      ].map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

export default function TileAdhesiveGuidePage() {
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
          <span className="font-semibold text-[#222]">Tile Adhesive Guide</span>
        </nav>

        <span className="text-[11px] font-bold tracking-[1.4px] text-[#d65f4d] uppercase">
          Tile &amp; Grout Guide
        </span>
        <h1 className="mt-1.5 text-[clamp(28px,4vw,38px)] leading-tight font-extrabold tracking-[-0.8px] text-[#222]">
          How Much Tile Adhesive Do I Need? (Thinset Coverage &amp; Trowel Chart)
        </h1>
        <p className="mt-3 text-[15.5px] leading-relaxed text-[#555]">
          The sq ft number printed on the back of a thinset bag assumes a laser-flat concrete floor and someone who never drops a scoop. On an actual bathroom or kitchen remodel, your trowel notch — plus back-buttering and minor subfloor dips — determines whether three bags finish the room or leave you driving back to the store with mortar drying in the bucket.
        </p>

        <section className="mt-6 rounded-2xl border border-[#f0d6d1] bg-[#fff4f2] p-5">
          <div className="mb-1.5 flex items-center gap-2 text-xs font-bold tracking-wide text-[#d65f4d] uppercase">
            <CheckCircle2 size={15} aria-hidden="true" /> Quick Answer
          </div>
          <p className="m-0 text-[15px] leading-relaxed text-[#333]">
            One standard <strong>50 lb US bag of thinset mortar</strong> covers roughly <strong>60–75 sq ft</strong> with a <strong>1/4″×3/8″ trowel</strong> (common for 8–16″ tile) or <strong>40–50 sq ft</strong> with a <strong>1/2″×1/2″ trowel</strong> (12×24″ and large-format tile). Always tack on <strong>10–15% extra</strong> for back-buttering and bucket waste.
          </p>
        </section>

        <figure className="mt-8 w-full overflow-hidden rounded-2xl border border-[#e6e6e6] bg-[#faf8f7] p-3">
          <img
            src="/images/guides/tile-adhesive-coverage-chart.jpeg"
            alt="Technical cross-section diagram showing thinset mortar coverage per 50 lb US bag for 1/4x1/4, 1/4x3/8, and 1/2x1/2 square-notch trowels"
            width={1344}
            height={756}
            loading="lazy"
            className="h-auto w-full rounded-xl"
          />
          <figcaption className="mt-2.5 text-center text-xs text-[#666]">
            Standard 50 lb US thinset coverage by square-notch trowel size. Outside the US, 20 kg (44 lb) bags cover roughly 12% less area.
          </figcaption>
        </figure>

        <section className="mt-8 overflow-x-auto rounded-2xl border border-[#e6e6e6] bg-white p-5">
          <h2 className="m-0 mb-4 text-xl font-bold text-[#222]">
            Thinset Coverage by Trowel Notch Size (50 lb US Bag)
          </h2>
          <table className="w-full min-w-[580px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#ececec] text-xs tracking-wide text-[#666] uppercase">
                <th className="py-2.5 pr-4">Notch Size</th>
                <th className="py-2.5 pr-4">Best Tile Size</th>
                <th className="py-2.5 pr-4">50 lb US Bag</th>
                <th className="py-2.5 pr-4">20 kg Metric Bag</th>
                <th className="py-2.5">Bags / 200 sq ft</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f2f2f2]">
              <tr>
                <td className="py-3 pr-4 font-semibold">3/16″ × 5/32″ (V-notch)</td>
                <td className="py-3 pr-4">Mosaics &amp; small wall tile</td>
                <td className="py-3 pr-4">120–140 sq ft</td>
                <td className="py-3 pr-4">~105–120 sq ft</td>
                <td className="py-3">2 bags</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold">1/4″ × 1/4″ (Square)</td>
                <td className="py-3 pr-4">Up to 8″ × 8″</td>
                <td className="py-3 pr-4">90–100 sq ft</td>
                <td className="py-3 pr-4">~80–88 sq ft</td>
                <td className="py-3">3 bags</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold">1/4″ × 3/8″ (Square)</td>
                <td className="py-3 pr-4">8″×8″ to 16″×16″</td>
                <td className="py-3 pr-4 font-semibold">60–75 sq ft</td>
                <td className="py-3 pr-4">~53–66 sq ft</td>
                <td className="py-3 font-semibold">3–4 bags</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold">1/2″ × 1/2″ (Square)</td>
                <td className="py-3 pr-4">12″×24″+ &amp; heavy stone</td>
                <td className="py-3 pr-4 font-semibold">40–50 sq ft</td>
                <td className="py-3 pr-4">~35–44 sq ft</td>
                <td className="py-3 font-semibold">5 bags</td>
              </tr>
            </tbody>
          </table>
          <p className="mt-3 mb-0 text-xs text-[#666]">
            Numbers reflect typical published technical data sheets for polymer-modified mortars (such as Custom Building Products VersaBond and Mapei Kerabond blends). Always glance at the specific bag label if you&apos;re using lightweight large-format mortar — those often stretch slightly further per pound.
          </p>
        </section>

        <section className="mt-8 space-y-4 text-[15px] leading-relaxed text-[#444]">
          <h2 className="text-xl font-bold text-[#222]">Worked Example: 12 ft × 15 ft Floor with 12×24 Porcelain</h2>
          <p>
            Picture a 180 sq ft kitchen or master bath floor using popular 12×24″ porcelain tile:
          </p>
          <ol className="list-decimal space-y-1.5 pl-5">
            <li>Floor area: <strong>12 × 15 = 180 sq ft</strong>.</li>
            <li>Trowel choice: <strong>1/2″ × 1/2″ square notch</strong> (40–50 sq ft per 50 lb bag — use 45 sq ft as a fair midpoint).</li>
            <li>Base mortar needed: <strong>180 ÷ 45 = 4.0 bags</strong>.</li>
            <li>Add <strong>15%</strong> for back-buttering every tile and bucket cleanup: <strong>4.0 × 1.15 = 4.6 bags</strong>.</li>
            <li>Round up to whole bags: buy <strong>5 bags of 50 lb thinset</strong>.</li>
          </ol>
          <p>
            If your store allows returns on unopened bags, buying that fifth bag is free insurance against stopping halfway through your last row.
          </p>
        </section>

        <section className="mt-8 space-y-4 text-[15px] leading-relaxed text-[#444]">
          <h2 className="text-xl font-bold text-[#222]">Modified vs. Unmodified Thinset (Quick Rule)</h2>
          <p>
            Walking down the mortar aisle, you&apos;ll see two main types:
          </p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li><strong>Polymer-modified thinset:</strong> The everyday choice for porcelain tile, backer board, and concrete floors. Stronger bond and better flexibility for normal residential movement.</li>
            <li><strong>Unmodified thinset:</strong> Usually required when setting tile over certain waterproofing membranes (check the membrane spec sheet — modified mortar can take forever to cure sandwiched between porcelain and a vapor-tight sheet).</li>
          </ul>
          <p>
            For large-format tile (any side 15 inches or longer), look for a bag labeled <strong>LFT (Large Format Tile)</strong> or non-sag mortar. It holds taller 1/2″ ridges without slumping so corners don&apos;t sink out of level overnight.
          </p>
        </section>

        <section className="mt-6 rounded-2xl border border-[#e6e6e6] bg-[#fafafa] p-5">
          <div className="mb-1.5 flex items-center gap-2 text-xs font-bold text-[#222] uppercase">
            <AlertTriangle size={15} className="text-[#d65f4d]" aria-hidden="true" />
            5 Field Mistakes That Cause Hollow Tiles
          </div>
          <ul className="m-0 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#444]">
            <li><strong>Using thinset to level deep dips:</strong> Patch any hollow deeper than 1/4″ with self-leveling compound first. Thinset shrinks and cracks when built up too thick.</li>
            <li><strong>Not collapsing the ridges:</strong> Always trowel in straight lines (never swirls) and slide the tile slightly back and forth to flatten the ridges into a solid bed.</li>
            <li><strong>Setting over &ldquo;skinned&rdquo; mortar:</strong> If mortar stops transferring onto your finger, scrape it up and re-trowel. Sprinkling water on top won&apos;t fix it.</li>
            <li><strong>Skipping the wet-area check:</strong> Dry floors need <strong>80% mortar coverage</strong> behind each tile. Showers and outdoor patios need <strong>95%</strong>. Pull up one test tile early to see what&apos;s really happening underneath.</li>
            <li><strong>Ignoring slake time:</strong> Mix, wait 5–10 minutes, then stir briefly again before troweling. Skipping slake time makes the mix stiff and grainy.</li>
          </ul>
        </section>

        <section className="mt-8 rounded-2xl border border-[#e6e6e6] bg-white p-6">
          <h2 className="m-0 text-lg font-bold text-[#222]">Calculate Your Exact Adhesive &amp; Grout</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/tile/tile-adhesive-calculator"
              className="inline-flex items-center gap-2 rounded-lg bg-[#d65f4d] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#bd4e3e]"
            >
              <Calculator size={16} aria-hidden="true" /> Tile Adhesive Calculator
            </Link>
            <Link
              href="/tile/tile-grout-calculator"
              className="inline-flex items-center gap-2 rounded-lg border border-[#dfd5d3] bg-white px-4 py-2.5 text-sm font-semibold text-[#333] hover:border-[#d65f4d] hover:text-[#d65f4d]"
            >
              Tile Grout Calculator <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-xl font-bold text-[#222]">Frequently Asked Questions</h2>
          <div className="rounded-xl border border-[#e6e6e6] bg-white p-4">
            <h3 className="m-0 text-sm font-bold text-[#222]">How many square feet does a 50 lb bag of thinset cover?</h3>
            <p className="mt-1.5 mb-0 text-sm leading-relaxed text-[#555]">
              Roughly <strong>90–100 sq ft</strong> with a 1/4″×1/4″ notch, <strong>60–75 sq ft</strong> with a 1/4″×3/8″ notch, or <strong>40–50 sq ft</strong> with a 1/2″×1/2″ notch.
            </p>
          </div>
          <div className="rounded-xl border border-[#e6e6e6] bg-white p-4">
            <h3 className="m-0 text-sm font-bold text-[#222]">Which trowel size is best for 12×24 floor tiles?</h3>
            <p className="mt-1.5 mb-0 text-sm leading-relaxed text-[#555]">
              Use a <strong>1/2″ × 1/2″ square-notch trowel</strong> and flat-trowel (back-butter) a thin skim coat on the back of every tile so you hit full coverage without hollow corners.
            </p>
          </div>
          <div className="rounded-xl border border-[#e6e6e6] bg-white p-4">
            <h3 className="m-0 text-sm font-bold text-[#222]">Is tile adhesive different from grout?</h3>
            <p className="mt-1.5 mb-0 text-sm leading-relaxed text-[#555]">
              Yes — thinset mortar goes underneath to bond the tile to the substrate. Grout fills the narrow joints between tiles once the mortar sets, and uses far less weight per square foot.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}