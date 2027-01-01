import type { Metadata } from "next";
import Link from "next/link";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const TITLE = "30x30 Concrete Slab Cost (2027): 4, 5 & 6 Inch Breakdown";
const DESCRIPTION =
  "A 30x30 concrete slab (900 sq ft) costs $5,400 to $7,200 installed at 4 inches thick in 2027. See exact cubic yards, 80-lb bags, rebar, and labor costs.";
const PAGE_URL = `${SITE_URL}/guides/30x30-concrete-slab-cost`;
const IMAGE_URL = `${SITE_URL}/images/guides/30x30-concrete-slab-cost.jpg`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/guides/30x30-concrete-slab-cost" },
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
    q: "How much does a 30x30 concrete slab 4 inches thick cost in 2027?",
    a: "A standard 4-inch-thick 30x30 concrete slab (900 sq ft) typically costs $5,400 to $7,200 installed by a contractor ($6 to $8 per sq ft) for a broom finish. Heavy rebar grids, thick gravel bases, excavation, or decorative finishes can push the total to $6,500 to $11,000.",
  },
  {
    q: "How many yards of concrete do I need for a 30x30 slab?",
    a: "At 4 inches thick, a 30x30 slab (900 sq ft) needs 11.11 cubic yards net. Adding a 10% waste allowance brings your order to roughly 12.22 cubic yards (typically ordered as 12.5 yards across two ready-mix trucks). At 5 inches it needs 13.89 yards net, and at 6 inches it needs 16.67 yards net.",
  },
  {
    q: "How many 80-lb bags of concrete for a 30x30 slab?",
    a: "A 4-inch 30x30 slab takes 500 eighty-pound bags net (550 bags with 10% waste). Bagged mix is rarely practical or cheaper at this size: 550 bags cost roughly $3,300 to $4,400 before labor, compared to roughly $1,340 to $2,320 delivered by ready-mix truck.",
  },
  {
    q: "Is there a short-load fee on a 30x30 concrete slab?",
    a: "No. Most ready-mix trucks hold about 10 cubic yards, and a 30x30 slab at 4 inches needs over 12 yards with waste. You will avoid short-load fees, though you should confirm delivery scheduling for two truckloads so the pour stays wet and finishes evenly.",
  },
];

export default function ThirtyByThirtyConcreteSlabCostPage() {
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
          { "@type": "ListItem", position: 3, name: "30x30 Concrete Slab Cost", item: PAGE_URL },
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
        <span className="text-slate-900">30&times;30 Concrete Slab Cost</span>
      </nav>

      <header>
        <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
          2027 Concrete Estimating Guide
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          30&times;30 Concrete Slab Cost (2027): 4, 5 &amp; 6 Inch Breakdown
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-700">
          A <strong>30&times;30 concrete slab covers 900 square feet</strong> and
          typically costs <strong>$5,400 to $7,200 installed</strong> at 4 inches
          thick ($6 to $8 per sq ft) for a standard broom finish. For concrete
          alone, you need <strong>11.11 cubic yards net</strong> (about{" "}
          <strong>12.2 yards with 10% waste</strong>), which runs roughly{" "}
          <strong>$1,340 to $2,320 delivered</strong> by ready-mix truck.
        </p>
      </header>

      <div className="mt-6 rounded-xl border border-orange-200 bg-orange-50 p-4 text-sm text-slate-800">
        Need exact numbers for your own slab width, thickness, or local price per
        yard? Run it in our{" "}
        <Link
          href="/concrete/concrete-slab-calculator"
          className="font-semibold text-orange-700 underline"
        >
          Concrete Slab Calculator
        </Link>{" "}
        or plan your steel grid with the{" "}
        <Link
          href="/concrete/rebar-calculator"
          className="font-semibold text-orange-700 underline"
        >
          Rebar Calculator
        </Link>
        .
      </div>

      <figure className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <img
          src="/images/guides/30x30-concrete-slab-cost.jpg"
          alt="30x30 concrete slab 900 sq ft breakdown showing 4-inch volume of 11.11 cubic yards, ready-mix concrete cost, and 2027 installed cost range"
          className="h-auto w-full object-cover"
          width={1344}
          height={756}
        />
        <figcaption className="border-t border-slate-100 px-4 py-2.5 text-xs text-slate-600">
          National 2027 planning ranges for a 900 sq ft slab. Verify local
          ready-mix pricing, permits, and soil prep requirements before bidding.
        </figcaption>
      </figure>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          30&times;30 Concrete Slab Cost &amp; Volume by Thickness
        </h2>
        <p className="mt-2 text-base text-slate-700">
          A 4-inch slab fits patios, courts, and light sheds. Detached garages,
          shops, and heavy vehicles usually step up to 5 or 6 inches thick with
          rebar reinforcement.
        </p>

        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Thickness</th>
                <th className="px-4 py-3 font-semibold">Net Volume</th>
                <th className="px-4 py-3 font-semibold">With 10% Waste</th>
                <th className="px-4 py-3 font-semibold">Ready-Mix Only*</th>
                <th className="px-4 py-3 font-semibold">2027 Installed</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white text-slate-800">
              <tr>
                <td className="px-4 py-3 font-medium">4 inches (Patio / Shed)</td>
                <td className="px-4 py-3">11.11 yd&sup3;</td>
                <td className="px-4 py-3">12.22 yd&sup3;</td>
                <td className="px-4 py-3">$1,340 - $2,320</td>
                <td className="px-4 py-3 font-semibold">$5,400 - $7,200</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">5 inches (Garage)</td>
                <td className="px-4 py-3">13.89 yd&sup3;</td>
                <td className="px-4 py-3">15.28 yd&sup3;</td>
                <td className="px-4 py-3">$1,680 - $2,900</td>
                <td className="px-4 py-3 font-semibold">$6,300 - $8,400</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">6 inches (Shop / Heavy)</td>
                <td className="px-4 py-3">16.67 yd&sup3;</td>
                <td className="px-4 py-3">18.33 yd&sup3;</td>
                <td className="px-4 py-3">$2,020 - $3,480</td>
                <td className="px-4 py-3 font-semibold">$7,200 - $9,000+</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-slate-500">
          *Ready-mix concrete only assumes $110 to $190 per cubic yard delivered
          on the waste-adjusted order volume (no short-load fee since volume
          exceeds a standard 10-yard truck).
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Where the Money Goes on a 900 Sq Ft Pour
        </h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-[520px] border-collapse text-left text-sm">
            <thead className="bg-slate-100 text-slate-900">
              <tr>
                <th className="px-4 py-3 font-semibold">Line Item</th>
                <th className="px-4 py-3 font-semibold">Typical Unit Rate</th>
                <th className="px-4 py-3 font-semibold">Est. 900 Sq Ft Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white text-slate-800">
              <tr>
                <td className="px-4 py-3">Ready-mix concrete (4 in, 12.2 yd&sup3;)</td>
                <td className="px-4 py-3">$110 - $190 / yd&sup3;</td>
                <td className="px-4 py-3">$1,340 - $2,320</td>
              </tr>
              <tr>
                <td className="px-4 py-3">Compacted gravel sub-base (4-6 in)</td>
                <td className="px-4 py-3">$1.00 - $3.00 / sq ft</td>
                <td className="px-4 py-3">$900 - $2,700</td>
              </tr>
              <tr>
                <td className="px-4 py-3">Reinforcement (wire mesh or #4 rebar)</td>
                <td className="px-4 py-3">$0.35 - $1.50 / sq ft</td>
                <td className="px-4 py-3">$315 - $1,350</td>
              </tr>
              <tr>
                <td className="px-4 py-3">Forming, placing &amp; broom-finish labor</td>
                <td className="px-4 py-3">$3.00 - $5.00 / sq ft</td>
                <td className="px-4 py-3">$2,700 - $4,500</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-slate-700">
          Comparing two quotes that are thousands apart? Check whether both bids
          include a compacted gravel base, vapor barrier, control joints, and
          rebar on chairs. See our{" "}
          <Link
            href="/guides/rebar-spacing-for-concrete-slab"
            className="font-medium text-orange-600 hover:underline"
          >
            Rebar Spacing Guide (4, 5 &amp; 6 Inch Chart)
          </Link>{" "}
          for ACI 318-19 sizing rules.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Ready-Mix Truck vs. 80-lb Bags
        </h2>
        <p className="mt-2 text-base leading-relaxed text-slate-700">
          One 80-lb bag yields roughly 0.60 cubic feet, so pouring a 4-inch
          30&times;30 slab (300 cubic feet) takes <strong>500 bags net</strong>{" "}
          or <strong>550 bags with 10% waste</strong>. At $6 to $8 per bag,
          that is <strong>$3,300 to $4,400</strong> for materials alone, plus
          hours of mixing before the first section sets. Ordering{" "}
          <strong>two ready-mix trucks (about 12.5 yd&sup3; total)</strong> is
          both cheaper and far more consistent structurally.
        </p>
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
          Compare Other Slab Sizes
        </h2>
        <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
          <li>
            <Link
              href="/guides/how-much-concrete-for-a-10x10-slab"
              className="font-medium text-orange-600 hover:underline"
            >
              How Much Concrete for a 10&times;10 Slab?
            </Link>{" "}
            (100 sq ft - small sheds &amp; pads)
          </li>
          <li>
            <Link
              href="/guides/20x20-concrete-slab-cost"
              className="font-medium text-orange-600 hover:underline"
            >
              20&times;20 Concrete Slab Cost (2027)
            </Link>{" "}
            (400 sq ft - 2-car pads &amp; workshops)
          </li>
        </ul>
      </section>
    </main>
  );
}