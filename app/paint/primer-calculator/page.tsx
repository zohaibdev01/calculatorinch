// app/paint/primer-calculator/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  Home,
  Ruler,
} from "lucide-react";

import PrimerCalculatorClient from "./primer-calculator-client";
import { PrimerCalculatorVisual } from "./primer-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/paint/primer-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Primer Calculator: How Much Paint Primer Do I Need? (Sq Ft)";
const DESCRIPTION =
  "Free paint primer calculator. Estimate gallons or liters of primer needed for drywall, bare wood, masonry, or 1,000+ sq ft walls and ceilings with waste %.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    siteName: "Calculator Inch",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
};

const faqs = [
  {
    question: "How much primer do I need?",
    answer:
      "Primer quantity depends on surface area, surface type, and number of coats. Calculate total wall and ceiling area, deduct doors and windows, multiply by primer coats (usually 1), then divide by the primer's coverage rate — typically 400 sq ft/gal on sealed drywall, 350 sq ft/gal on bare drywall, 275 on bare wood, and 200 on masonry.",
  },
  {
    question: "How many sq ft does a gallon of primer cover?",
    answer:
      "A gallon of PVA or drywall primer typically covers 350 to 400 sq ft on sealed or painted drywall. On bare wood, coverage drops to ~275 sq ft/gal, and on porous masonry or brick it drops to ~200 sq ft/gal. Always check the primer can label for the exact rate.",
  },
  {
    question: "How much primer do I need for 1,000 square feet?",
    answer:
      "For 1,000 sq ft of bare drywall (350 sq ft/gal) with 10% waste, you need about 3.14 gallons — order 3 to 4 gallons for 1 coat. On sealed drywall (400 sq ft/gal), 1,000 sq ft needs ~2.75 gallons (3 gallons). On porous masonry (200 sq ft/gal), plan for 5.5 to 6 gallons.",
  },
  {
    question: "Do I need one coat or two coats of primer?",
    answer:
      "One coat is usually enough over previously painted surfaces. Two coats are recommended for bare wood, bare drywall, masonry, or when making dramatic color changes. Two coats may also be needed when covering dark colors, stains, or graffiti.",
  },
  {
    question: "Is primer really necessary before painting?",
    answer:
      "Yes, in most cases. Primer seals porous surfaces, improves paint adhesion, blocks stains and tannins, and helps the topcoat cover better. Skipping primer often means 2–3 topcoats instead of 2, which costs more in the long run and can lead to peeling or uneven finish.",
  },
  {
    question: "What primer should I use on bare drywall?",
    answer:
      "Use a PVA or drywall-specific primer on new drywall. These primers seal the paper face and prevent the topcoat from absorbing unevenly. Standard latex primers can work but may not cover as uniformly on new drywall joints and patches.",
  },
  {
    question: "Do I need special primer for wood trim or doors?",
    answer:
      "Bare wood needs an oil-based or shellac-based primer to block tannins and seal the grain. Water-based primers can raise the grain on bare wood. For previously painted trim, a bonding primer or light sanding plus standard latex primer is usually fine.",
  },
  {
    question: "How much primer for masonry or brick?",
    answer:
      "Masonry primer coverage is much lower — typically 200 sq ft/gal — because brick, concrete, and stucco are highly porous. Use an alkali-resistant masonry primer designed for the surface. Do not use interior drywall primer on exterior masonry.",
  },
  {
    question: "Does primer count as a paint coat?",
    answer:
      "No. Primer is a prep coat — it does not count as a finish coat. You still need 2 topcoats of paint for proper color and durability. So a room that needs primer + 2 paint coats actually involves 3 coats of material, not 2.",
  },
  {
    question: "Can I tint primer to match the topcoat?",
    answer:
      "Yes. Many paint stores can tint primer toward the topcoat color at no charge. Tinted primer helps the topcoat cover better and can reduce the number of paint coats needed, especially for dramatic color changes.",
  },
  {
    question: "Can I use metric measurements?",
    answer:
      "Yes. Select Metric to enter room dimensions in metres. The calculator reports primer volume in liters and coverage in sq m/L. Default primer coverage values convert to: 9.8 sq m/L (sealed), 8.6 (bare drywall), 6.7 (bare wood), 4.9 (masonry).",
  },
];

// Internal linking — paint calculators only (excluding Primer Calculator itself)
const relatedCalculators = [
  ["Paint Calculator", "/paint/paint-calculator"],
  ["Wall Paint Calculator", "/paint/wall-paint-calculator"],
  ["Room Paint Calculator", "/paint/room-paint-calculator"],
  ["Ceiling Paint Calculator", "/paint/ceiling-paint-calculator"],
  ["Exterior Paint Calculator", "/paint/exterior-paint-calculator"],
  ["Paint Coverage Calculator", "/paint/paint-coverage-calculator"],
  ["House Painting Cost Calculator", "/paint/house-painting-cost-calculator"],
  ["Paint Cost Calculator", "/paint/paint-cost-calculator"],
];

function jsonLd() {
  const websiteId = `${SITE_URL}/#website`;
  const pageId = `${PAGE_URL}#webpage`;
  const breadcrumbId = `${PAGE_URL}#breadcrumb`;
  const appId = `${PAGE_URL}#software`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${SITE_URL}/`,
        name: "Calculator Inch",
      },
      {
        "@type": "WebPage",
        "@id": pageId,
        url: PAGE_URL,
        name: TITLE,
        description: DESCRIPTION,
        dateModified: "2026-12-22",
        isPartOf: { "@id": websiteId },
        about: {
          "@type": "Thing",
          name: "Paint primer quantity estimation for drywall, wood, masonry, and metal surfaces",
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": appId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Primer Calculator",
        applicationCategory: "UtilityApplication",
        applicationSubCategory: "Construction Calculator",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript",
        isAccessibleForFree: true,
        url: PAGE_URL,
        description: DESCRIPTION,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Paint",
            item: `${SITE_URL}/paint`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Primer Calculator",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function readParam(value: string | string[] | undefined, maxLength = 32) {
  return typeof value === "string" ? value.slice(0, maxLength) : "";
}

async function CalculatorSection({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;

  return (
    <PrimerCalculatorClient
      initialLength={readParam(params.l)}
      initialWidth={readParam(params.w)}
      initialHeight={readParam(params.h)}
      initialRoomCount={readParam(params.n)}
      initialIncludeCeiling={readParam(params.ceil)}
      initialDoorsPerRoom={readParam(params.d)}
      initialWindowsPerRoom={readParam(params.win)}
      initialAdditionalOpening={readParam(params.oa)}
      initialSurface={readParam(params.surf)}
      initialCoats={readParam(params.coats)}
      initialCoverage={readParam(params.cov)}
      initialWaste={readParam(params.waste)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function PrimerCalculatorPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const structuredData = JSON.stringify(jsonLd()).replace(/</g, "\\u003c");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />

      <div className="min-h-screen bg-slate-50 text-slate-900">
        <div className="mx-auto w-full max-w-6xl px-4 py-5 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-3">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 sm:text-sm">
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
              <li>
                <Link href="/paint" className="hover:text-red-700">
                  Paint
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="font-semibold text-slate-700">
                Primer Calculator
              </li>
            </ol>
          </nav>

          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free paint primer calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Primer Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate how much paint primer you need for walls and ceilings.
              Choose your surface type — sealed drywall, bare drywall, bare
              wood, masonry, or metal — and get gallons or liters instantly.
            </p>
          </header>

          <section
            id="calculator"
            aria-label="Primer quantity calculator"
            className="mb-10 scroll-mt-6"
          >
            <Suspense
              fallback={
                <div
                  className="grid gap-5 lg:grid-cols-12"
                  aria-label="Loading calculator"
                >
                  <div className="h-[680px] animate-pulse rounded-2xl bg-white lg:col-span-5" />
                  <div className="h-[680px] animate-pulse rounded-2xl bg-slate-100 lg:col-span-7" />
                </div>
              }
            >
              <CalculatorSection searchParams={searchParams} />
            </Suspense>
          </section>

          <div className="mb-8">
            <PrimerCalculatorVisual />
          </div>

          <section
            aria-labelledby="quick-answer-heading"
            className="mb-8 rounded-xl border border-red-200 bg-red-50/70 p-4 sm:p-5"
          >
            <h2
              id="quick-answer-heading"
              className="mb-2 flex items-center gap-2 font-bold text-slate-950"
            >
              <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-red-700" />
              How much primer do I need?
            </h2>
            <p className="leading-7 text-slate-800">
              One gallon of primer covers <strong>350–400 sq ft</strong> on
              drywall, <strong>275 sq ft</strong> on bare wood, and{" "}
              <strong>200 sq ft</strong> on masonry. Multiply net wall and
              ceiling area by coats (usually 1), divide by coverage, and add
              10% waste—for 1,000 sq ft of bare drywall, order{" "}
              <strong>3–4 gallons</strong>.
            </p>
          </section>

          <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <section id="how-to-calculate" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Calculator aria-hidden="true" className="h-5 w-5 text-red-700" />
                How to calculate primer required per sq ft
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Primer calculation is like paint calculation, but coverage
                varies more because primer is designed to soak into bare
                surfaces.
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Basic formula</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Wall area = Perimeter × Height
                  <br />
                  Primer surface = (Wall area − Openings) + Ceiling area
                  <br />
                  Primer volume = Primer surface × Coats ÷ Coverage
                  <br />
                  Primer volume with waste = Volume × (1 + Waste %)
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                Once your surface is primed, estimate finish topcoats with our{" "}
                <Link
                  href="/paint/paint-calculator"
                  className="font-semibold text-red-700 underline underline-offset-2 hover:text-red-800"
                >
                  paint calculator
                </Link>{" "}
                or{" "}
                <Link
                  href="/paint/wall-paint-calculator"
                  className="font-semibold text-red-700 underline underline-offset-2 hover:text-red-800"
                >
                  wall paint calculator
                </Link>{" "}
                for interiors, or switch to the{" "}
                <Link
                  href="/paint/exterior-paint-calculator"
                  className="font-semibold text-red-700 underline underline-offset-2 hover:text-red-800"
                >
                  exterior paint calculator
                </Link>{" "}
                for siding and masonry. You can also budget primer and finish
                gallons together using the{" "}
                <Link
                  href="/paint/paint-cost-calculator"
                  className="font-semibold text-red-700 underline underline-offset-2 hover:text-red-800"
                >
                  paint cost calculator
                </Link>
                .
              </p>
            </section>

            <section id="surface-coverage" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Primer coverage by surface type
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Surface
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Coverage (sq ft/gal)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Coverage (sq m/L)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Gal for 1,000 sq ft (+10%)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Sealed / previously painted drywall
                      </th>
                      <td className="p-3 font-mono text-slate-700">400</td>
                      <td className="p-3 font-mono text-slate-700">9.8</td>
                      <td className="p-3 font-mono text-slate-700">3 gal</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Bare drywall / new drywall
                      </th>
                      <td className="p-3 font-mono text-slate-700">350</td>
                      <td className="p-3 font-mono text-slate-700">8.6</td>
                      <td className="p-3 font-mono text-slate-700">4 gal</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Bare wood / unfinished trim
                      </th>
                      <td className="p-3 font-mono text-slate-700">275</td>
                      <td className="p-3 font-mono text-slate-700">6.7</td>
                      <td className="p-3 font-mono text-slate-700">4 gal</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Metal / previously painted
                      </th>
                      <td className="p-3 font-mono text-slate-700">350</td>
                      <td className="p-3 font-mono text-slate-700">8.6</td>
                      <td className="p-3 font-mono text-slate-700">4 gal</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="p-3 text-left font-medium text-slate-700"
                      >
                        Masonry / concrete / brick
                      </th>
                      <td className="p-3 font-mono text-slate-700">200</td>
                      <td className="p-3 font-mono text-slate-700">4.9</td>
                      <td className="p-3 font-mono text-slate-700">6 gal</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Values are typical for 1 coat. Rough-textured or heavy stain
                surfaces cover less; always check the product label.
              </p>
            </section>

            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: primer for a bedroom
              </h2>
              <p className="leading-7 text-slate-700">
                A 12 × 10 ft bedroom with 8 ft ceilings has 352 sq ft gross
                wall area. Deducting one door (21 sq ft) and one window (15 sq
                ft) leaves 316 sq ft net. On sealed drywall at 400 sq ft/gal
                coverage, one coat needs 0.79 gallons. Adding 10% waste gives
                0.87 gallons — order 1 gallon. On bare drywall at 350 sq ft/gal,
                that becomes 0.90 gallons + 10% = 0.99 — still 1 gallon, but
                close to the edge.
              </p>
            </section>

                        <section
              id="primer-types-and-coverage"
              data-seo-upgrade-batch4="primer"
              className="mb-10 scroll-mt-6"
            >
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Primer Types, Coverage Rates &amp; When Dedicated Primer Beats 2-in-1
              </h2>
              <p className="mb-4 text-sm leading-7 text-slate-700">
                Paint-and-primer-in-one works fine over clean, previously painted drywall in a similar shade. You still need a dedicated primer coat on raw drywall, bare wood, glossy cabinets, dark-to-light color changes, or water-stained ceilings.
              </p>

              <div className="mb-5 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Primer Type</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Coverage / Gallon</th>
                      <th scope="col" className="border-b p-3 font-bold text-slate-800">Best Surface</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700">
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">PVA Drywall Primer</th>
                      <td className="border-b p-3 font-mono">250 â€“ 350 sq ft</td>
                      <td className="border-b p-3">New, bare drywall &amp; fresh joint compound</td>
                    </tr>
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">Stain-Blocking (Oil / Shellac)</th>
                      <td className="border-b p-3 font-mono">300 â€“ 400 sq ft</td>
                      <td className="border-b p-3">Water marks, smoke odors, tannin bleed &amp; knots</td>
                    </tr>
                    <tr>
                      <th scope="row" className="border-b p-3 font-semibold">Bonding Primer</th>
                      <td className="border-b p-3 font-mono">350 â€“ 450 sq ft</td>
                      <td className="border-b p-3">Glossy trim, laminate cabinets, tile &amp; metal</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 font-semibold">Masonry Block Filler</th>
                      <td className="p-3 font-mono">75 â€“ 150 sq ft</td>
                      <td className="p-3">Porous concrete block (CMU), raw brick &amp; stucco</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                <p>
                  Planning your topcoat next? Check{" "}
                  <Link
                    href="/paint/paint-coverage-calculator"
                    className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                  >
                    paint coverage per gallon &amp; 5-gallon bucket
                  </Link>{" "}
                  or our{" "}
                  <Link
                    href="/guides/how-many-gallons-of-paint-for-a-house"
                    className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-800"
                  >
                    whole-house paint gallon guide
                  </Link>
                  .
                </p>
              </div>
            </section>

<section id="faq" className="mb-10 scroll-mt-6">
              <div className="mb-4 flex items-center gap-2">
                <HelpCircle aria-hidden="true" className="h-5 w-5 text-red-700" />
                <h2 className="text-xl font-bold text-slate-950">
                  Primer Calculator FAQs
                </h2>
              </div>
              <div className="space-y-3">
                {faqs.map((faq) => (
                  <details
                    key={faq.question}
                    open
                    className="group rounded-xl border border-slate-200 p-4"
                  >
                    <summary className="cursor-pointer font-semibold text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600">
                      {faq.question}
                    </summary>
                    <p className="mt-3 text-sm leading-7 text-slate-700">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>

            <section id="related-calculators" className="scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <BookOpen aria-hidden="true" className="h-5 w-5 text-red-700" />
                Related Paint Calculators
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Explore these related tools or browse the{" "}
                <Link
                  href="/paint"
                  className="font-semibold text-red-700 underline underline-offset-2 hover:text-red-800"
                >
                  full paint calculator directory
                </Link>{" "}
                for other painting estimates.
              </p>
              <ul className="grid gap-2.5 text-sm sm:grid-cols-2 lg:grid-cols-3">
                {relatedCalculators.map(([name, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="group flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-3 font-semibold text-slate-700 transition hover:border-red-300 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                    >
                      <span>{name}</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </article>
        </div>
      </div>
    </>
  );
}