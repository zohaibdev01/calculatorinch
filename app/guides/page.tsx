import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, ChevronRight, Home } from "lucide-react";

const PAGE_URL = "https://calculatorinch.com/guides";

export const metadata: Metadata = {
  title: "Construction & Material Estimating Guides | Calculator Inch",
  description:
    "Step-by-step guides with charts and worked examples for concrete slabs, bag yields, CMU block core fill, tile adhesive coverage, and house painting costs.",
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
};

const guides = [
  {
    href: "/guides/kitchen-backsplash-tile-cost-guide",
    category: "Tile & Cost",
    title: "Kitchen Backsplash Tile Cost Guide (2026)",
    desc: "Material and installation costs per sq ft and sq m (ceramic, porcelain, glass, stone), tile and box counts with waste, grout and adhesive coverage, and DIY vs. pro breakdowns.",
  },
  {
    href: "/guides/how-many-floor-tiles-do-i-need",
    category: "Tile & Flooring",
    title: "How Many Floor Tiles Do I Need?",
    desc: "Step-by-step tile & box formula with waste percentages (straight, offset, diagonal), 12x12/24x24 & 300/600 mm examples, and 2026 cost ranges.",
  },
  {
    href: "/guides/how-to-insulate-a-concrete-slab-floor",
    category: "Concrete & Thermal",
    title: "How to Insulate a Concrete Slab Floor",
    desc: "XPS vs. EPS vs. PIR thickness chart in inches & mm, R-value & U-value targets (2024 IRC & UK Part L), vapor barrier placement, and sheet counts.",
  },
  {
    href: "/guides/can-you-paint-a-concrete-slab",
    category: "Concrete & Paint",
    title: "Can You Paint a Concrete Slab? (US & Metric)",
    desc: "28-day cure rule, 24-hour moisture test, primer steps, and Imperial/Metric coverage per gallon or liter for patios, garages, and exterior slabs.",
  },
  {
    href: "/guides/30x30-concrete-slab-cost",
    category: "Concrete Cost",
    title: "30x30 Concrete Slab Cost (900 sq ft)",
    desc: "2026 installed prices, cubic yards (11.11 yd3 net at 4 in), 80 lb bag math vs. ready-mix trucks, and 4, 5, and 6-inch slab cost breakdowns.",
  },
  {
    href: "/guides/rebar-spacing-for-concrete-slab",
    category: "Concrete & Rebar",
    title: "Rebar Spacing for Concrete Slab (ACI 318)",
    desc: "4, 5, and 6-inch slab spacing chart, chair heights, 2-inch edge cover, 40d lap splice lengths, and rebar vs. wire mesh steel area.",
  },
  {
    href: "/guides/whole-house-painting-cost",
    category: "Painting Cost",
    title: "Whole House Painting Cost (2026 Breakdown)",
    desc: "Interior and exterior 2026 prices for 1,000 to 3,000 sq ft homes, DIY material budgets, paint grade tiers, and the 70-80% labor split.",
  },
  {
    href: "/guides/how-much-concrete-to-fill-cmu-block",
    category: "Masonry & Concrete",
    title: "How Much Concrete to Fill a CMU Block?",
    desc: "Exact cubic feet, 80 lb bag counts, and blocks per cubic yard for 6, 8, 10, and 12-inch hollow CMU blocks - with solid vs. partial grouting math.",
  },
  {
    href: "/guides/how-much-tile-adhesive-do-i-need",
    category: "Tile & Grout",
    title: "How Much Tile Adhesive Do I Need?",
    desc: "Thinset mortar coverage per 50 lb US bag by trowel notch size (1/4, 3/8, and 1/2 inch), 20 kg metric comparison, and wet-area tips.",
  },
  {
    href: "/guides/how-many-gallons-of-paint-for-a-house",
    category: "Paint & Coverage",
    title: "How Many Gallons of Paint for a House?",
    desc: "Interior and exterior gallons for 1,000-3,000 sq ft homes, 2026 cost estimates, plus coverage for 1 pint, 1 quart, 1 gallon, and 5-gallon buckets.",
  },
  {
    href: "/guides/cost-to-paint-a-12x12-room",
    category: "Painting Cost",
    title: "Cost to Paint a 12x12 Room (DIY vs. Pro)",
    desc: "Exact gallon counts, DIY supplies, pro painter quotes, and a practical quote review checklist for a standard 12x12 bedroom or office.",
  },
  {
    href: "/guides/20x20-concrete-slab-cost",
    category: "Concrete Cost",
    title: "20x20 Concrete Slab Cost (400 sq ft)",
    desc: "2026 material, labor, and finish pricing for a 20x20 patio, garage, or shop slab at 4, 5, and 6 inches thick - including short-load fees.",
  },
  {
    href: "/guides/how-much-concrete-for-a-10x10-slab",
    category: "Concrete",
    title: "How Much Concrete for a 10x10 Slab?",
    desc: "Exact cubic yards and 40, 60, and 80 lb bag counts for a 100 sq ft slab at 4, 5, and 6 inches thick, with 10% waste and IRC notes.",
  },
  {
    href: "/guides/concrete-slab-cost-guide",
    category: "Concrete Cost",
    title: "Concrete Slab Cost Guide",
    desc: "Breakdowns for concrete material, site prep, gravel base, reinforcement, finishing labor, and how to compare contractor bids fairly.",
  },
  {
    href: "/guides/how-many-80lb-bags-of-concrete-for-a-fence-post",
    category: "Concrete",
    title: "How Many 80 lb Bags of Concrete for a Fence Post?",
    desc: "Exact bag counts by post size, hole diameter, and hole depth with practical setting tips.",
  },
];

export default function GuidesHubPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 sm:text-sm">
            <li>
              <Link href="/" className="inline-flex items-center gap-1 hover:text-red-700">
                <Home className="h-3.5 w-3.5" aria-hidden="true" />Home
              </Link>
            </li>
            <li><ChevronRight className="h-3.5 w-3.5" aria-hidden="true" /></li>
            <li className="font-semibold text-slate-700">Guides</li>
          </ol>
        </nav>

        <header className="mb-8 max-w-3xl">
          <p className="mb-1 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-700">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Estimating Guides
          </p>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Construction &amp; Material Guides
          </h1>
          <p className="mt-2 text-base leading-7 text-slate-600">
            Quick-reference tables, worked examples, and practical estimating formulas for concrete, masonry, tile, and paint projects.
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2">
          {guides.map((g) => (
            <Link
              key={g.href}
              href={g.href}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-red-300"
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-red-700">{g.category}</p>
                <h2 className="mt-1 text-lg font-bold text-slate-950 group-hover:text-red-700">{g.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{g.desc}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-red-700">
                Read guide <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}