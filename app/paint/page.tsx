// app/paint/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories } from "@/lib/calculators";
import CategoryDirectory from "@/components/CategoryDirectory";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const TITLE = "Paint Calculators";
const DESCRIPTION =
  "Explore free paint calculators for walls, rooms, ceilings, exterior projects, primer, paint coverage, and whole-house painting costs.";
const PAGE_URL = `${SITE_URL}/paint`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/paint" },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    siteName: "Calculator Inch",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

export default function PaintPage() {
  const category = categories.find((item) => item.href === "/paint");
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
            How to Choose the Right Paint Calculator
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700">
            Buying too little paint stops a project mid-wall, while buying extra
            gallons wastes budget on unused cans. Start by picking the tool that
            matches your project scope so your gallon count, primer, and labor
            numbers line up cleanly:
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <h3 className="text-base font-semibold text-slate-900">
                <Link
                  href="/paint/paint-cost-calculator"
                  className="text-orange-600 hover:underline"
                >
                  Paint Cost Calculator
                </Link>
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                Best for a single room, bedroom, living area, ceiling, or small
                interior project. Enter wall dimensions, doors, windows, coats,
                and local paint or labor rates to estimate paint quantity and
                project cost.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <h3 className="text-base font-semibold text-slate-900">
                <Link
                  href="/paint/house-painting-cost-calculator"
                  className="text-orange-600 hover:underline"
                >
                  House Painting Cost Calculator
                </Link>
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                Best for whole-home interior or exterior jobs. Use house square
                footage, number of stories, and scope details to build a
                realistic full-house estimate before comparing contractor bids.
              </p>
            </div>
          </div>

          <h2 className="mt-8 text-xl font-bold tracking-tight text-slate-900">
            Quick Estimating Tips Before You Buy Paint
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
            <li>
              <strong>Check coverage per gallon:</strong> Most standard interior
              acrylic latex paints cover roughly 350 to 400 sq ft per gallon on
              smooth, primed drywall. Textured walls, bare drywall, and masonry
              absorb more paint and need a lower coverage allowance.
            </li>
            <li>
              <strong>Plan for two coats:</strong> Color changes, bathrooms, and
              high-traffic hallways almost always need two full finish coats.
              Pair dark-to-light transitions with a dedicated primer coat first.
            </li>
            <li>
              <strong>Subtract large openings accurately:</strong> Standard
              interior doors remove roughly 20 sq ft and average windows remove
              12 to 15 sq ft from your gross wall area, though rounding slightly
              up keeps touch-up paint on hand.
            </li>
          </ul>

          <h2 className="mt-8 text-xl font-bold tracking-tight text-slate-900">
            Helpful Painting Reference Guides
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            <li>
              <Link
                href="/guides/whole-house-painting-cost"
                className="font-medium text-orange-600 hover:underline"
              >
                Whole House Painting Cost Guide (2027 Breakdown)
              </Link>{" "}
              - Interior vs. exterior cost tables by home size and prep work.
            </li>
            <li>
              <Link
                href="/guides/cost-to-paint-a-12x12-room"
                className="font-medium text-orange-600 hover:underline"
              >
                Cost to Paint a 12&times;12 Room
              </Link>{" "}
              - Exact wall square footage, DIY supply budget, and pro labor
              comparison.
            </li>
            <li>
              <Link
                href="/guides/how-many-gallons-of-paint-for-a-house"
                className="font-medium text-orange-600 hover:underline"
              >
                How Many Gallons of Paint for a House?
              </Link>{" "}
              - Room-by-room gallon sizing rules and coat multipliers.
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}