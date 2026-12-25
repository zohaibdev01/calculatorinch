// app/guides/whole-house-painting-cost/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  ChevronRight,
  HelpCircle,
  Home,
  Paintbrush,
} from "lucide-react";
import { buildPageMetadata, resolveSiteUrl } from "@/lib/seo";

const SITE_URL = resolveSiteUrl();
const CURRENT_PATH = "/guides/whole-house-painting-cost";
const PAGE_URL = `${SITE_URL}${CURRENT_PATH}`;
const PUBLISHED_DATE = "2026-12-25";

const PAGE_TITLE =
  "Whole House Painting Cost (2026): Interior & Exterior Prices by Size";
const PAGE_DESCRIPTION =
  "See realistic 2026 whole house painting costs by square footage. Compare interior vs. exterior quotes, DIY material budgets, paint tiers, and labor splits for 1,000 to 3,000 sq ft homes.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: CURRENT_PATH,
  keywords: [
    "whole house painting cost",
    "whole house interior painting cost",
    "how much to paint a whole house",
    "how much does it cost to paint a whole house",
    "cost to paint a whole house",
    "house painting cost estimator",
    "interior painting rates",
  ],
});

const FAQS = [
  {
    question: "How much does it cost to paint a whole house?",
    answer:
      "Most US homeowners spend between $3,800 and $8,500 for a full interior repaint and $4,000 to $8,500 for a full exterior repaint on an average 2,000 sq ft home. Smaller 1,000 sq ft homes start around $1,700 to $3,800 inside, while 3,000 sq ft homes commonly run $5,800 to $13,000.",
  },
  {
    question: "How much do painters charge per square foot?",
    answer:
      "Typical 2026 interior painting rates run $2.00 to $6.00 per square foot of wall area (including paint and labor), with labor alone averaging $1.50 to $4.50 per sq ft. Exterior siding runs roughly $1.50 to $5.50 per sq ft depending on stories and prep.",
  },
  {
    question: "How much does it cost to paint a 2,000 sq ft house inside and out?",
    answer:
      "For a typical 2,000 sq ft home in 2026, professional interior painting runs about $3,800 to $8,500 and exterior painting runs about $4,000 to $8,500. Painting both in one contract usually lands between $7,800 and $17,000 depending on prep, story count, and whether trim and ceilings are included.",
  },
  {
    question: "How much of a house painting quote is labor vs. paint?",
    answer:
      "On most professional bids, labor accounts for 70% to 80% of the total price, while paint, primer, caulk, tape, and drop cloths make up the remaining 20% to 30%. That is why switching from a $40 gallon to a $70 gallon usually adds only a few hundred dollars to a whole-house job.",
  },
  {
    question: "Is it cheaper to paint the whole house yourself?",
    answer:
      "Yes, on upfront cash. DIY materials for a 2,000 sq ft interior typically cost $1,000 to $2,000 instead of $3,800 to $8,500 for a crew. The trade-off is time: expect 40 to 80 hours of masking, cutting in, rolling two coats, and cleanup across multiple weekends.",
  },
  {
    question: "What adds the most surprise cost to a painting estimate?",
    answer:
      "Surface prep and access drive the biggest jumps. Heavy scraping, drywall patching, or peeling exterior paint can add roughly 30% to a bid. Including ceilings, baseboards, doors, and cabinets adds another 20% to 40%, and a second story typically raises exterior pricing by 10%.",
  },
  {
    question: "When is the best time of year to book interior or exterior painters?",
    answer:
      "Demand climbs fast from February through June and peaks in late spring. Booking an interior repaint during late fall or winter often gives you better crew availability and softer pricing, while exterior work should wait for dry weather above 50 F.",
  },
];

function buildJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${PAGE_URL}#article`,
        headline: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        datePublished: PUBLISHED_DATE,
        dateModified: PUBLISHED_DATE,
        inLanguage: "en",
        image: `${SITE_URL}/images/guides/whole-house-painting-cost.jpg`,
        author: {
          "@type": "Organization",
          name: "Calculator Inch",
          url: SITE_URL,
        },
        publisher: {
          "@type": "Organization",
          name: "Calculator Inch",
          url: SITE_URL,
        },
        mainEntityOfPage: PAGE_URL,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
          { "@type": "ListItem", position: 3, name: "Whole House Painting Cost", item: PAGE_URL },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };
}

export default function WholeHousePaintingCostGuide() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildJsonLd()).replace(/</g, "\\u003c"),
        }}
      />

      <nav
        aria-label="Breadcrumb"
        className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-slate-600"
      >
        <Link href="/" className="inline-flex items-center gap-1 hover:text-red-700">
          <Home className="h-3.5 w-3.5" aria-hidden="true" /> Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
        <Link href="/guides" className="hover:text-red-700">
          Guides
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
        <span className="font-semibold text-slate-900">Whole House Painting Cost</span>
      </nav>

      <header className="mb-8">
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-red-700">
          2026 Cost &amp; Estimating Guide
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          Whole House Painting Cost in 2026: Interior &amp; Exterior Breakdown
        </h1>
        <p className="mt-3 text-base leading-7 text-slate-700">
          Painting an entire 2,000 sq ft home with a pro crew typically runs{" "}
          <strong>$3,800 to $8,500 inside</strong> and{" "}
          <strong>$4,000 to $8,500 outside</strong> in 2026. If you buy materials and roll it yourself, interior paint and supplies usually land between{" "}
          <strong>$1,000 and $2,000</strong>. The wide spread comes down to prep work, trim, ceiling height, and paint grade &mdash; not just square footage.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3 rounded-xl border border-red-100 bg-red-50/50 p-4 text-sm text-slate-800">
          <Calculator className="h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
          <p className="flex-1">
            Want numbers built from your exact rooms and local labor rate? Try our{" "}
            <Link
              href="/paint/house-painting-cost-calculator"
              className="font-bold text-red-700 underline underline-offset-2 hover:text-red-800"
            >
              House Painting Cost Calculator
            </Link>{" "}
            before calling contractors.
          </p>
        </div>
      </header>

      <figure className="mb-9 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <img
          src="/images/guides/whole-house-painting-cost.jpg"
          alt="2026 whole house painting cost breakdown comparing interior and exterior prices for 1,000, 2,000, and 3,000 sq ft homes alongside the labor vs. material split"
          className="h-auto w-full object-cover"
          width={1344}
          height={756}
        />
        <figcaption className="border-t border-slate-100 px-4 py-2.5 text-xs text-slate-500">
          2026 US planning ranges assuming 8-9 ft ceilings, mid-grade paint ($35-$55/gal), and two coats.
        </figcaption>
      </figure>

      <section id="cost-by-size" className="mb-10 scroll-mt-6">
        <h2 className="mb-3 flex items-center gap-2 text-2xl font-bold text-slate-950">
          <Paintbrush className="h-5 w-5 text-red-700" aria-hidden="true" />
          How Much to Paint a Whole House? (2026 Cost by Size)
        </h2>
        <p className="mb-4 text-sm leading-7 text-slate-700">
          Most painters price interior walls at <strong>$2.00 to $6.00 per sq ft</strong> of wall area (roughly $1.50 to $4.50 in labor alone) and exterior siding at <strong>$1.50 to $5.50 per sq ft</strong>. The table below translates those rates into rough whole-house totals for standard 2-coat repaints.
        </p>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-800">
              <tr>
                <th scope="col" className="border-b p-3 font-bold">Home Floor Size</th>
                <th scope="col" className="border-b p-3 font-bold">Paint Needed (2 Coats)</th>
                <th scope="col" className="border-b p-3 font-bold">DIY Materials</th>
                <th scope="col" className="border-b p-3 font-bold">Pro Interior</th>
                <th scope="col" className="border-b p-3 font-bold">Pro Exterior</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              <tr>
                <th scope="row" className="border-b p-3 font-semibold">1,000 sq ft</th>
                <td className="border-b p-3 font-mono">7 - 9 gal</td>
                <td className="border-b p-3 font-mono">$450 - $950</td>
                <td className="border-b p-3 font-mono">$1,700 - $3,800</td>
                <td className="border-b p-3 font-mono">$2,000 - $4,300</td>
              </tr>
              <tr>
                <th scope="row" className="border-b p-3 font-semibold">1,200 sq ft</th>
                <td className="border-b p-3 font-mono">8 - 11 gal</td>
                <td className="border-b p-3 font-mono">$550 - $1,150</td>
                <td className="border-b p-3 font-mono">$2,200 - $4,800</td>
                <td className="border-b p-3 font-mono">$2,400 - $5,200</td>
              </tr>
              <tr>
                <th scope="row" className="border-b p-3 font-semibold">1,700 sq ft</th>
                <td className="border-b p-3 font-mono">11 - 15 gal</td>
                <td className="border-b p-3 font-mono">$800 - $1,600</td>
                <td className="border-b p-3 font-mono">$3,000 - $6,800</td>
                <td className="border-b p-3 font-mono">$3,200 - $6,800</td>
              </tr>
              <tr className="bg-red-50/30">
                <th scope="row" className="border-b p-3 font-semibold">2,000 sq ft</th>
                <td className="border-b p-3 font-mono">13 - 18 gal</td>
                <td className="border-b p-3 font-mono">$1,000 - $2,000</td>
                <td className="border-b p-3 font-mono font-semibold">$3,800 - $8,500</td>
                <td className="border-b p-3 font-mono font-semibold">$4,000 - $8,500</td>
              </tr>
              <tr>
                <th scope="row" className="border-b p-3 font-semibold">2,700 sq ft</th>
                <td className="border-b p-3 font-mono">18 - 24 gal</td>
                <td className="border-b p-3 font-mono">$1,400 - $2,800</td>
                <td className="border-b p-3 font-mono">$5,000 - $11,500</td>
                <td className="border-b p-3 font-mono">$5,500 - $12,000</td>
              </tr>
              <tr>
                <th scope="row" className="p-3 font-semibold">3,000 sq ft</th>
                <td className="p-3 font-mono">20 - 27 gal</td>
                <td className="p-3 font-mono">$1,600 - $3,200</td>
                <td className="p-3 font-mono">$5,800 - $13,000</td>
                <td className="p-3 font-mono">$5,500 - $12,000</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-2.5 text-xs text-slate-500">
          Ranges reflect mid-grade paint ($35-$55/gal) and light prep. Adding ceilings, baseboards, doors, or cabinets typically adds 20% to 40%.
        </p>
      </section>

      <section id="material-and-labor" className="mb-10 scroll-mt-6">
        <h2 className="mb-3 text-2xl font-bold text-slate-950">
          Whole House Interior Painting Cost: Labor vs. Paint Rates
        </h2>
        <p className="mb-4 text-sm leading-7 text-slate-700">
          On a written contractor bid, you are mostly paying for careful prep, crisp cut-ins, and crew time &mdash; not gallons in the van. Labor typically eats <strong>70% to 80%</strong> of the total bill, while paint, primer, caulk, tape, and drop cloths account for <strong>20% to 30%</strong>.
        </p>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-800">
              <tr>
                <th scope="col" className="border-b p-3 font-bold">Cost Line Item</th>
                <th scope="col" className="border-b p-3 font-bold">Typical 2026 Rate</th>
                <th scope="col" className="border-b p-3 font-bold">Best Use</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              <tr>
                <th scope="row" className="border-b p-3 font-semibold">Budget interior paint</th>
                <td className="border-b p-3 font-mono">$20 - $30 / gal</td>
                <td className="border-b p-3">Rental turnovers, closets, low-traffic rooms</td>
              </tr>
              <tr>
                <th scope="row" className="border-b p-3 font-semibold">Mid-grade interior paint</th>
                <td className="border-b p-3 font-mono">$35 - $55 / gal</td>
                <td className="border-b p-3">Bedrooms, living rooms, standard repaints</td>
              </tr>
              <tr>
                <th scope="row" className="border-b p-3 font-semibold">Premium scrubbable paint</th>
                <td className="border-b p-3 font-mono">$60 - $90 / gal</td>
                <td className="border-b p-3">Kitchens, bathrooms, hallways, bold color shifts</td>
              </tr>
              <tr>
                <th scope="row" className="border-b p-3 font-semibold">Primer</th>
                <td className="border-b p-3 font-mono">$20 - $35 / gal</td>
                <td className="border-b p-3">New drywall, water stains, dark-to-light covers</td>
              </tr>
              <tr>
                <th scope="row" className="p-3 font-semibold">Pro painter labor</th>
                <td className="p-3 font-mono">$40 - $85 / hr</td>
                <td className="p-3">Per painter; regional range runs $25 - $100/hr</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm leading-7 text-slate-700">
          One easy money-saver for whole-home jobs: buy <strong>5-gallon buckets</strong> instead of single gallons for your main wall color. It usually trims 15% to 25% off the per-gallon price and keeps color batches uniform across connected rooms.
        </p>
      </section>

      <section id="what-moves-quotes" className="mb-10 scroll-mt-6">
        <h2 className="mb-3 text-2xl font-bold text-slate-950">
          Why Two Quotes for the Same House Can Differ by $4,000
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <h3 className="text-sm font-bold text-slate-950">Surface prep &amp; repairs (+30%)</h3>
            <p className="mt-1.5 text-sm leading-6 text-slate-700">
              A repaint over clean, intact walls takes light sanding and spot-filling. Heavy drywall patching, wallpaper removal, chalky stucco, or peeling exterior trim can easily bump a bid by roughly 30%.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <h3 className="text-sm font-bold text-slate-950">Trim, ceilings &amp; doors (+20% to 40%)</h3>
            <p className="mt-1.5 text-sm leading-6 text-slate-700">
              Rolling flat walls goes fast. Cutting in around crown molding, painting six-panel doors, and spraying baseboards eats up hours of slow detail work, which is why &quot;walls only&quot; bids look much cheaper.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <h3 className="text-sm font-bold text-slate-950">Stories &amp; exterior access (+10%+)</h3>
            <p className="mt-1.5 text-sm leading-6 text-slate-700">
              Single-story exteriors move quickly off short ladders. Adding a second story usually adds around 10% for tall ladders, scaffolding, and safety setup; three-story homes often add 20% or more.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <h3 className="text-sm font-bold text-slate-950">Dark-to-light color changes</h3>
            <p className="mt-1.5 text-sm leading-6 text-slate-700">
              Covering deep navy, red, or hunter green with a pale neutral usually needs a tinted primer coat plus two finish coats. That extra pass adds paint and labor across every room.
            </p>
          </div>
        </div>
      </section>

      <section id="worked-example" className="mb-10 scroll-mt-6">
        <h2 className="mb-3 text-2xl font-bold text-slate-950">
          Line-Item Check: Painting 2,400 sq ft of Interior Wall Area
        </h2>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm leading-7 text-slate-700">
          <p className="mb-2">
            Say you want to verify a contractor quote for a light-prep, two-coat interior repaint with 2,400 sq ft of net wall area (after subtracting doors and windows):
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <strong>Paint needed:</strong> 2,400 sq ft x 2 coats = 4,800 sq ft / 350 sq ft per gallon = ~14 gal. Adding a ~10% buffer brings the order to <strong>16 gallons</strong> (three 5-gal buckets + 1 gal).
            </li>
            <li>
              <strong>Paint cost:</strong> 16 gal x $45/gal mid-grade = <strong>$720</strong>.
            </li>
            <li>
              <strong>Labor estimate:</strong> 2,400 sq ft x $2.50/sq ft = <strong>$6,000</strong>.
            </li>
            <li>
              <strong>Supplies &amp; masking:</strong> tape, caulk, plastic, rollers = ~<strong>$200</strong>.
            </li>
            <li>
              <strong>Sanity-check total:</strong> roughly <strong>$6,920</strong> (about $2.88/sq ft of wall area). Any bid miles below that probably skips sanding, a second coat, or proper masking.
            </li>
          </ul>
        </div>
      </section>

      <section id="faq" className="mb-10 scroll-mt-6">
        <div className="mb-4 flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-red-700" aria-hidden="true" />
          <h2 className="text-2xl font-bold text-slate-950">Whole House Painting FAQs</h2>
        </div>
        <div className="space-y-3">
          {FAQS.map((faq) => (
            <details key={faq.question} open className="rounded-xl border border-slate-200 p-4">
              <summary className="cursor-pointer font-semibold text-slate-900">
                {faq.question}
              </summary>
              <p className="mt-2 text-sm leading-6 text-slate-700">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="related-tools" className="scroll-mt-6">
        <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
          <BookOpen className="h-5 w-5 text-red-700" aria-hidden="true" />
          Related Paint Calculators &amp; Guides
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { name: "House Painting Cost Calculator", href: "/paint/house-painting-cost-calculator" },
            { name: "Exterior Paint Calculator", href: "/paint/exterior-paint-calculator" },
            { name: "Paint Coverage Calculator", href: "/paint/paint-coverage-calculator" },
            { name: "Primer Calculator", href: "/paint/primer-calculator" },
            { name: "Gallons of Paint for a House", href: "/guides/how-many-gallons-of-paint-for-a-house" },
            { name: "Cost to Paint a 12x12 Room", href: "/guides/cost-to-paint-a-12x12-room" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center justify-between rounded-lg border border-slate-200 bg-white p-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-red-300 hover:text-red-700"
            >
              <span>{item.name}</span>
              <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-red-700" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}