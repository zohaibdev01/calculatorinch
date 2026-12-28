import type { Metadata } from "next";
import Link from "next/link";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const TITLE = "Can You Paint a Concrete Slab? (US & Metric Guide)";
const DESCRIPTION =
  "Yes, you can paint a concrete slab after 28 days of curing and a moisture test. See paint types, prep steps, and Imperial/Metric coverage per gallon or liter.";
const PAGE_URL = `${SITE_URL}/guides/can-you-paint-a-concrete-slab`;
const IMAGE_URL = `${SITE_URL}/images/guides/can-you-paint-a-concrete-slab.jpg`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/guides/can-you-paint-a-concrete-slab" },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    siteName: "Calculator Inch",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: IMAGE_URL, width: 1344, height: 756, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE_URL],
  },
};

const faqs = [
  {
    q: "Can you paint a newly poured concrete slab?",
    a: "Not right away. Wait at least 28 days for new concrete to cure and release excess moisture before painting. Sealing or painting too early traps water underneath and causes bubbling or peeling.",
  },
  {
    q: "Do I need primer before painting a concrete slab?",
    a: "Yes. Bare concrete is porous and alkaline. Applying one coat of masonry or concrete bonding primer helps the finish paint grip evenly, lowers paint absorption, and prevents peeling.",
  },
  {
    q: "What is the best paint for a concrete patio or garage slab?",
    a: "For patios, walkways, and light residential slabs, exterior acrylic latex porch-and-floor paint works well. For garages and workshops with hot tires or oil spills, choose a concrete epoxy or polyurethane floor coating.",
  },
  {
    q: "How much paint do I need for a concrete slab?",
    a: "Most masonry and floor coatings cover 250 to 350 sq ft per US gallon (roughly 6 to 8.5 m2 per liter) on the first coat, and slightly more on the second coat. Always calculate for two thin coats rather than one heavy coat.",
  },
];

export default function CanYouPaintAConcreteSlabPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: TITLE,
        description: DESCRIPTION,
        image: IMAGE_URL,
        datePublished: "2026-12-28",
        dateModified: "2026-12-28",
        author: { "@type": "Organization", name: "Calculator Inch" },
        publisher: {
          "@type": "Organization",
          name: "Calculator Inch",
          url: SITE_URL,
        },
        mainEntityOfPage: { "@type": "WebPage", "@id": PAGE_URL },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
          { "@type": "ListItem", position: 3, name: "Can You Paint a Concrete Slab?", item: PAGE_URL },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-slate-600">
        <Link href="/" className="hover:text-orange-600">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/guides" className="hover:text-orange-600">Guides</Link>
        <span className="mx-2">/</span>
        <span className="text-slate-900">Can You Paint a Concrete Slab?</span>
      </nav>

      <header>
        <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
          Global DIY &amp; Construction Guide (US &amp; Metric)
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Can You Paint a Concrete Slab? (Steps, Paint Types &amp; Coverage)
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-700">
          <strong>Yes, you can paint a concrete slab</strong> &mdash; as long as
          it has cured for at least <strong>28 days</strong>, passes a simple
          24-hour moisture test, and is cleaned, primed, and coated with a{" "}
          <strong>masonry, acrylic floor, or epoxy paint</strong> made for
          concrete. Skipping prep is the number one reason painted slabs peel
          within a year.
        </p>
      </header>

      <div className="mt-6 rounded-xl border border-orange-200 bg-orange-50 p-4 text-sm text-slate-800">
        Need exact quantities in US gallons or metric liters? Check our{" "}
        <Link
          href="/paint/paint-coverage-calculator"
          className="font-semibold text-orange-700 underline"
        >
          Paint Coverage Calculator
        </Link>{" "}
        or estimate your full slab area with the{" "}
        <Link
          href="/concrete/concrete-slab-calculator"
          className="font-semibold text-orange-700 underline"
        >
          Concrete Slab Calculator
        </Link>
        .
      </div>

      <figure className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <img
          src="/images/guides/can-you-paint-a-concrete-slab.jpg"
          alt="5-step guide to painting a concrete slab: cure 28 days, 24-hour moisture test, clean and etch, prime, and apply two thin coats, plus Imperial and Metric paint coverage"
          className="h-auto w-full object-cover"
          width={1344}
          height={756}
        />
        <figcaption className="border-t border-slate-100 px-4 py-2.5 text-xs text-slate-600">
          Always confirm exact cure time and coverage rates printed on your
          paint or epoxy manufacturer&apos;s technical data sheet.
        </figcaption>
      </figure>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Best Paint Types &amp; Coverage (Imperial &amp; Metric)
        </h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Coating Type</th>
                <th className="px-4 py-3 font-semibold">Best For</th>
                <th className="px-4 py-3 font-semibold">US Coverage</th>
                <th className="px-4 py-3 font-semibold">Metric Coverage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white text-slate-800">
              <tr>
                <td className="px-4 py-3 font-medium">Exterior Acrylic Latex</td>
                <td className="px-4 py-3">Patios, walkways, porches</td>
                <td className="px-4 py-3">250 - 350 sq ft / gal</td>
                <td className="px-4 py-3">6.0 - 8.5 m&sup2; / L</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Concrete Epoxy (1 or 2-Part)</td>
                <td className="px-4 py-3">Garages, workshops, shops</td>
                <td className="px-4 py-3">250 - 400 sq ft / gal</td>
                <td className="px-4 py-3">6.0 - 10.0 m&sup2; / L</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Elastomeric Masonry Paint</td>
                <td className="px-4 py-3">Hairline cracks, damp exteriors</td>
                <td className="px-4 py-3">100 - 150 sq ft / gal</td>
                <td className="px-4 py-3">2.5 - 3.7 m&sup2; / L</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-slate-500">
          Rough, broom-finished, or porous slabs absorb more coating than smooth
          troweled surfaces. Add 10% to 15% extra paint for texture and edges.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          5 Steps to Paint a Concrete Slab So It Lasts
        </h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-base leading-relaxed text-slate-700">
          <li>
            <strong>Wait for full cure (28 days minimum):</strong> Newly poured
            slabs hold high moisture and alkalinity. Wait at least 4 weeks (longer
            in cool or humid climates) before applying primer or paint.
          </li>
          <li>
            <strong>Run a 24-hour moisture test:</strong> Tape a 2&times;2 ft
            (60&times;60 cm) square of clear plastic sheeting tightly to the slab.
            Wait 24 hours. If condensation appears under the plastic or the
            concrete looks darker, moisture is still rising through the slab and
            standard paint will peel.
          </li>
          <li>
            <strong>Clean, repair, and etch:</strong> Sweep and degrease oil
            spots, patch cracks with concrete filler, and pressure-wash or scrub
            the slab. Smooth, glossy slabs should be lightly etched or ground so
            the primer can grip mechanically. Let dry completely (24 to 48 hours).
          </li>
          <li>
            <strong>Apply concrete bonding primer:</strong> Roll on one even
            coat of masonry or concrete floor primer. Primer seals porous spots,
            reduces topcoat usage, and prevents flaking.
          </li>
          <li>
            <strong>Apply two thin finish coats:</strong> Cut in edges with a
            brush and roll two thin coats (never one thick coat). Consider
            mixing in a non-slip additive for outdoor patios, pool decks, or
            steps that get wet.
          </li>
        </ol>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Example Paint Estimate (US &amp; Metric)
        </h2>
        <p className="mt-2 text-base leading-relaxed text-slate-700">
          For a standard <strong>20&times;20 ft (400 sq ft / 37 m&sup2;)</strong>{" "}
          patio slab using acrylic latex paint at 300 sq ft/gal (7.4 m&sup2;/L):
        </p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700">
          <li>
            <strong>Primer (1 coat):</strong> ~1.3 gal &rarr; buy{" "}
            <strong>2 US gallons</strong> (or ~5 L &rarr; buy <strong>1&times;5 L or 2&times;2.5 L tins</strong>).
          </li>
          <li>
            <strong>Finish Paint (2 coats):</strong> 800 sq ft total &divide;
            300 sq ft/gal = ~2.7 gal &rarr; buy <strong>3 US gallons</strong>{" "}
            (or 74 m&sup2; &divide; 7.4 m&sup2;/L = <strong>10 liters</strong>).
          </li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Frequently Asked Questions
        </h2>
        <div className="mt-4 space-y-4">
          {faqs.map((item) => (
            <div
              key={item.q}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <h3 className="text-base font-semibold text-slate-900">{item.q}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-base font-semibold text-slate-900">
          Related Tools &amp; Guides
        </h2>
        <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
          <li>
            <Link
              href="/paint/paint-cost-calculator"
              className="font-medium text-orange-600 hover:underline"
            >
              Paint Cost Calculator
            </Link>{" "}
            - Estimate paint, primer, and labor for your project.
          </li>
          <li>
            <Link
              href="/guides/20x20-concrete-slab-cost"
              className="font-medium text-orange-600 hover:underline"
            >
              20&times;20 Concrete Slab Cost Guide
            </Link>{" "}
            - Material and labor breakdowns for a 400 sq ft slab.
          </li>
          <li>
            <Link
              href="/guides/rebar-spacing-for-concrete-slab"
              className="font-medium text-orange-600 hover:underline"
            >
              Rebar Spacing Chart for Concrete Slabs
            </Link>{" "}
            - Reinforcement spacing for 4, 5, and 6-inch slabs.
          </li>
        </ul>
      </section>
    </main>
  );
}