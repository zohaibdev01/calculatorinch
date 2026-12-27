// app/tile/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories } from "@/lib/calculators";
import CategoryDirectory from "@/components/CategoryDirectory";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const TITLE = "Tile Calculators";
const DESCRIPTION =
  "Explore free tile calculators for floors, walls, bathrooms, showers, backsplashes, grout, thinset adhesive, spacing, and total tile project costs.";
const PAGE_URL = `${SITE_URL}/tile`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/tile" },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    siteName: "Calculator Inch",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

export default function TilePage() {
  const category = categories.find((item) => item.href === "/tile");
  if (!category) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: TITLE,
        description: DESCRIPTION,
        dateModified: "2026-12-27",
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: TITLE, item: PAGE_URL },
        ],
      },
      {
        "@type": "ItemList",
        name: TITLE,
        itemListElement: category.calculators.map((calc, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: calc.name,
          url: `${SITE_URL}${calc.href}`,
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <CategoryDirectory category={category} />

      <section className="mx-auto max-w-5xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            How to Plan a Tile Takeoff Without Running Short
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700">
            A reliable tile estimate goes beyond counting floor or wall tiles.
            Break your project into three parts: tile boxes with cutting waste,
            thinset adhesive coverage based on your trowel notch size, and grout
            quantity matched to joint width and tile thickness.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <h3 className="text-sm font-semibold text-slate-900">
                Tile Waste Factor
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                Add <strong>10% extra</strong> for standard grid layouts and{" "}
                <strong>15% to 20%</strong> for diagonal, herringbone, small
                bathrooms, or large-format tiles with lots of perimeter cuts.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <h3 className="text-sm font-semibold text-slate-900">
                Thinset &amp; Trowel Size
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                Larger tiles need deeper trowel notches and more mortar per
                square foot. A 1/4&times;1/4 in notch stretches much further than
                a 1/2&times;1/2 in notch used for heavy porcelain slabs.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <h3 className="text-sm font-semibold text-slate-900">
                Grout Joint Sizing
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                Smaller mosaic tiles have far more joint length per square foot
                than large floor tiles, so grout bag counts can double even for
                the same room size.
              </p>
            </div>
          </div>

          <h2 className="mt-8 text-xl font-bold tracking-tight text-slate-900">
            Helpful Tile Reference Guide
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            Not sure how many bags of mortar to buy for your trowel size? Read
            our full coverage chart:{" "}
            <Link
              href="/guides/how-much-tile-adhesive-do-i-need"
              className="font-medium text-orange-600 hover:underline"
            >
              How Much Tile Adhesive Do I Need? (Trowel Size &amp; Bag Chart)
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}