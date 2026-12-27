// app/flooring/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories } from "@/lib/calculators";
import CategoryDirectory from "@/components/CategoryDirectory";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const TITLE = "Flooring Calculators";
const DESCRIPTION =
  "Calculate flooring materials and costs for laminate, vinyl, hardwood, carpet, floor area, and underlayment projects in US or metric units.";
const PAGE_URL = `${SITE_URL}/flooring`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/flooring" },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    siteName: "Calculator Inch",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

export default function FlooringPage() {
  const category = categories.find((item) => item.href === "/flooring");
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
            How to Estimate Flooring Materials Accurately
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700">
            Whether you are ordering hardwood planks, luxury vinyl plank (LVP),
            laminate boxes, carpet rolls, or foam underlayment, every flooring
            takeoff follows the same core sequence: measure net floor area, add
            a realistic waste allowance for cuts, and round up to full cartons
            or rolls so all materials come from the same dye lot or batch.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <h3 className="text-sm font-semibold text-slate-900">
                1. Straight Room Layouts
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                For rectangular rooms with planks running parallel to the main
                wall, a <strong>10% waste factor</strong> usually covers end
                cuts, doorways, and minor trimming mistakes.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <h3 className="text-sm font-semibold text-slate-900">
                2. Diagonal or Tight Spaces
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                Angled layouts, herringbone patterns, hallways with multiple
                closets, and irregular corners typically need{" "}
                <strong>12% to 15% extra</strong> to avoid running short mid-row.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <h3 className="text-sm font-semibold text-slate-900">
                3. Full Box &amp; Roll Rounding
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                Always divide your adjusted square footage by the coverage per
                box printed on the product label, then round up to the next
                whole carton. Keep one spare box for future repairs.
              </p>
            </div>
          </div>

          <h2 className="mt-8 text-xl font-bold tracking-tight text-slate-900">
            Don&apos;t Forget Prep &amp; Hidden Line Items
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
            <li>
              <strong>Underlayment &amp; moisture barrier:</strong> Floating
              laminate and engineered wood floors often require separate
              underlayment unless foam backing is already attached to the planks.
            </li>
            <li>
              <strong>Transitions &amp; trim:</strong> Measure doorway widths
              for T-molding, reducers, stair nosing, and quarter-round or
              baseboard replacement before finalizing your budget.
            </li>
            <li>
              <strong>Subfloor leveling:</strong> Older wood or concrete
              subfloors may need self-leveling compound or grinding before new
              planks click together cleanly.
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}