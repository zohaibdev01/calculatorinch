// app/guides/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, ChevronRight, Home } from "lucide-react";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_URL = `${SITE_URL}/guides`;

export const metadata: Metadata = {
  title: "Construction & Material Estimation Guides",
  description:
    "Step-by-step material calculation guides, bag charts, and 2026 cost formulas for concrete, paint, brick, tile, and flooring projects.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    siteName: "Calculator Inch",
    title: "Construction & Material Estimation Guides | Calculator Inch",
    description:
      "Step-by-step material calculation guides, bag charts, and 2026 cost formulas for concrete, paint, brick, tile, and flooring projects.",
  },
  twitter: {
    card: "summary",
    title: "Construction & Material Estimation Guides | Calculator Inch",
    description:
      "Step-by-step material calculation guides, bag charts, and 2026 cost formulas for concrete, paint, brick, tile, and flooring projects.",
  },
  robots: { index: true, follow: true },
};

const GUIDES = [
  {
    title: "How Much Does a Concrete Slab Cost in 2026? (4\" & 6\" Pricing Guide)",
    description:
      "Compare 2026 ready-mix concrete prices per cubic yard, installed slab cost per square foot, short-load fees, and DIY 80 lb bag math.",
    href: "/guides/concrete-slab-cost-guide",
    category: "Concrete",
    readTime: "7 min read",
  },
  {
    title: "How Many 80lb Bags of Concrete for a Fence Post? (Chart & Formula)",
    description:
      "Find out exactly how many 80lb bags of concrete you need per fence post based on hole diameter and depth.",
    href: "/guides/how-many-80lb-bags-of-concrete-for-a-fence-post",
    category: "Concrete",
    readTime: "6 min read",
  },
];

function buildJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: "Construction & Material Estimation Guides",
        description:
          "Step-by-step material calculation guides, bag charts, and 2026 cost formulas for concrete, paint, brick, tile, and flooring projects.",
        inLanguage: "en",
        dateModified: "2026-12-14",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: GUIDES.map((guide, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: guide.title,
            url: `${SITE_URL}${guide.href}`,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Guides", item: PAGE_URL },
        ],
      },
    ],
  };
}

export default function GuidesIndexPage() {
  const jsonLd = JSON.stringify(buildJsonLd()).replace(/</g, "\\u003c");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />

      <div className="min-h-screen bg-slate-50 text-slate-900">
        <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-1.5 text-xs text-slate-500 sm:text-sm">
              <li>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1 hover:text-red-700"
                >
                  <Home aria-hidden="true" className="h-3.5 w-3.5" />
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="font-semibold text-slate-700">
                Guides
              </li>
            </ol>
          </nav>

          <header className="mb-8 max-w-2xl">
            <p className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-700">
              <BookOpen aria-hidden="true" className="h-4 w-4" />
              Material Estimation Guides
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
              Construction &amp; DIY Guides
            </h1>
            <p className="mt-2 text-base text-slate-600">
              Practical formulas, bag charts, and cost breakdowns paired with our
              free construction calculators.
            </p>
          </header>

          <div className="grid gap-4 sm:grid-cols-2">
            {GUIDES.map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-red-300"
              >
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-red-700">
                    {guide.category}
                  </span>
                  <h2 className="mt-1 text-lg font-bold text-slate-950 group-hover:text-red-700">
                    {guide.title}
                  </h2>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                    {guide.description}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>{guide.readTime}</span>
                  <span className="inline-flex items-center gap-1 text-red-700">
                    Read Guide <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Trade Hub Links (G9–G13) */}
          <section
            aria-labelledby="browse-trade-hubs"
            className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
          >
            <h2
              id="browse-trade-hubs"
              className="text-lg font-bold text-slate-950"
            >
              Browse Calculators by Trade
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              Jump directly to our trade hubs to run project estimates: explore{" "}
              <Link
                href="/concrete"
                className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
              >
                concrete calculators
              </Link>{" "}
              for slabs, footings, and fence posts,{" "}
              <Link
                href="/brick-block"
                className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
              >
                brick and block calculators
              </Link>{" "}
              for masonry walls and mortar,{" "}
              <Link
                href="/tile"
                className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
              >
                tile calculators
              </Link>{" "}
              for floors, walls, and grout,{" "}
              <Link
                href="/paint"
                className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
              >
                paint calculators
              </Link>{" "}
              for interior and exterior coverage, and{" "}
              <Link
                href="/flooring"
                className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
              >
                flooring calculators
              </Link>{" "}
              for laminate, vinyl, hardwood, and carpet.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}