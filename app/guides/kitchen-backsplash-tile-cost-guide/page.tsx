import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Kitchen Backsplash Tile Cost Guide (2026) | Imperial & Metric",
  description:
    "2026 kitchen backsplash tile cost and quantity guide with ceramic, porcelain, glass, and stone ranges, waste allowances, thinset/grout counts, and Imperial + Metric worked examples.",
  alternates: {
    canonical: "https://calculatorinch.com/guides/kitchen-backsplash-tile-cost-guide",
  },
  openGraph: {
    title: "Kitchen Backsplash Tile Cost Guide (2026) | Imperial & Metric",
    description:
      "Plan backsplash tile boxes, waste %, thinset, grout, and typical 2026 installed cost ranges in both sq ft and square meters.",
    url: "https://calculatorinch.com/guides/kitchen-backsplash-tile-cost-guide",
    type: "article",
  },
};

export default function KitchenBacksplashCostGuidePage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 text-slate-800">
      <nav className="mb-6 text-sm text-slate-500">
        <Link href="/" className="hover:text-slate-900">
          Home
        </Link>{" "}
        /{" "}
        <Link href="/guides" className="hover:text-slate-900">
          Guides
        </Link>{" "}
        / <span className="text-slate-800">Kitchen Backsplash Tile Cost Guide</span>
      </nav>

      <header className="mb-8">
        <p className="mb-2 inline-block rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-800">
          Tile &amp; Remodeling &bull; Updated 2026
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Kitchen Backsplash Tile Cost &amp; Quantity Guide (Imperial &amp; Metric)
        </h1>
        <p className="mt-3 text-lg text-slate-600">
          A typical 30 sq ft (2.8 m&sup2;) kitchen backsplash runs roughly $500 to $1,500
          professionally installed in 2026, depending heavily on tile type and pattern complexity.
          Before budgeting labor, start with exact quantities so you buy the right box count,
          adhesive, and grout the first time.
        </p>
      </header>

      <figure className="mb-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <Image
          src="/images/guides/kitchen-backsplash-tile-cost-guide.jpg"
          alt="Kitchen backsplash tile cost and quantity guide for a standard 30 sq ft (2.8 m2) layout comparing ceramic, porcelain, glass mosaic, and natural stone"
          width={1344}
          height={756}
          className="h-auto w-full"
          priority
        />
        <figcaption className="px-4 py-3 text-xs text-slate-500">
          Planning ranges combine typical material and labor costs across standard backsplash
          layouts. Local labor rates and outlet cuts can shift final quotes.
        </figcaption>
      </figure>

      <section className="mb-10">
        <h2 className="mb-3 text-2xl font-bold text-slate-900">
          2026 Installed Cost by Tile Material (Planning Ranges)
        </h2>
        <p className="mb-4 text-slate-600">
          Use the table below to compare typical material-only and fully installed rates in both
          Imperial (sq ft) and Metric (m&sup2;) planning units. Exact quotes vary by country,
          regional labor rates, and layout complexity.
        </p>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900 !text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Tile Material</th>
                <th className="px-4 py-3 font-semibold">Material Only (/ sq ft)</th>
                <th className="px-4 py-3 font-semibold">Installed (/ sq ft)</th>
                <th className="px-4 py-3 font-semibold">Installed (/ m&sup2;)</th>
                <th className="px-4 py-3 font-semibold">30 sq ft (2.8 m&sup2;) Est.</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium">Ceramic / Subway</td>
                <td className="px-4 py-3">$1 &ndash; $8</td>
                <td className="px-4 py-3">$10 &ndash; $20</td>
                <td className="px-4 py-3">$110 &ndash; $220</td>
                <td className="px-4 py-3">$300 &ndash; $600</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="px-4 py-3 font-medium">Porcelain</td>
                <td className="px-4 py-3">$2 &ndash; $10</td>
                <td className="px-4 py-3">$15 &ndash; $28</td>
                <td className="px-4 py-3">$160 &ndash; $300</td>
                <td className="px-4 py-3">$450 &ndash; $840</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Glass Mosaic</td>
                <td className="px-4 py-3">$5 &ndash; $25</td>
                <td className="px-4 py-3">$20 &ndash; $40</td>
                <td className="px-4 py-3">$215 &ndash; $430</td>
                <td className="px-4 py-3">$600 &ndash; $1,200</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="px-4 py-3 font-medium">Natural Stone</td>
                <td className="px-4 py-3">$5 &ndash; $25</td>
                <td className="px-4 py-3">$25 &ndash; $45</td>
                <td className="px-4 py-3">$270 &ndash; $485</td>
                <td className="px-4 py-3">$750 &ndash; $1,350</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-slate-500">
          Sources: 2026 cost-range benchmarks from HomeGuide, Angi, and Thumbtack. Removing an old
          backsplash typically adds $2 &ndash; $6 per sq ft ($22 &ndash; $65 per m&sup2;).
        </p>
      </section>

      <section className="mb-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <h2 className="mb-2 text-xl font-bold text-slate-900">
            Worked Example: Imperial (20 ft &times; 1.5 ft)
          </h2>
          <ul className="space-y-2 text-sm text-slate-700">
            <li>
              <strong>Base area:</strong> 20 ft &times; 1.5 ft = 30 sq ft.
            </li>
            <li>
              <strong>Add 15% waste (subway + outlets):</strong> 30 &times; 1.15 = 34.5 sq ft.
            </li>
            <li>
              <strong>Tile boxes (10 sq ft/box):</strong> 34.5 &divide; 10 = 3.45 &rarr; order{" "}
              <strong>4 boxes</strong>.
            </li>
            <li>
              <strong>Thinset &amp; grout:</strong> Plan 1&ndash;2 bags thinset mortar and 1 bag
              grout (confirm exact yield on bag label).
            </li>
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <h2 className="mb-2 text-xl font-bold text-slate-900">
            Worked Example: Metric (6.0 m &times; 0.45 m)
          </h2>
          <ul className="space-y-2 text-sm text-slate-700">
            <li>
              <strong>Base area:</strong> 6.0 m &times; 0.45 m = 2.70 m&sup2;.
            </li>
            <li>
              <strong>Add 15% waste (cuts + sockets):</strong> 2.70 &times; 1.15 = 3.11 m&sup2;.
            </li>
            <li>
              <strong>Tile boxes (1.0 m&sup2;/box):</strong> 3.11 &divide; 1.0 = 3.11 &rarr; order{" "}
              <strong>4 boxes</strong>.
            </li>
            <li>
              <strong>Adhesive &amp; grout:</strong> Plan 1 bag (20&ndash;25 kg) tile adhesive and
              1 small bag (2&ndash;5 kg) grout.
            </li>
          </ul>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="mb-3 text-2xl font-bold text-slate-900">
          What Drives Backsplash Quotes Higher?
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-slate-700">
          <li>
            <strong>Outlet and switch cuts:</strong> Small kitchens often have 4 to 8 electrical
            boxes requiring precision wet-saw notches that slow installation.
          </li>
          <li>
            <strong>Pattern complexity:</strong> Straight-stack and basic running-bond layouts need
            about 10% waste; herringbone, chevron, or mosaic cuts typically require 15% to 20% extra
            tile and higher labor rates.
          </li>
          <li>
            <strong>Wall prep and demolition:</strong> Removing old tile or repairing drywall adds
            $2 to $6 per sq ft before new tile even goes up.
          </li>
          <li>
            <strong>Minimum job charges:</strong> Because backsplashes are small areas, many pros
            quote a flat project minimum ($480 to $1,500) rather than a low per-square-foot rate.
          </li>
        </ul>
      </section>

      <section className="rounded-2xl border border-orange-200 bg-orange-50 p-6">
        <h2 className="mb-3 text-xl font-bold text-slate-900">
          Calculate Your Exact Backsplash Materials (Free)
        </h2>
        <p className="mb-4 text-sm text-slate-700">
          Enter your wall length, height, and box coverage in either Imperial or Metric units:
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/tile/backsplash-tile-calculator"
            className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold !text-white transition hover:bg-slate-800"
          >
            Backsplash Tile Calculator
          </Link>
          <Link
            href="/tile/tile-grout-calculator"
            className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
          >
            Tile Grout Calculator
          </Link>
          <Link
            href="/tile/tile-adhesive-calculator"
            className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
          >
            Tile Adhesive Calculator
          </Link>
        </div>
      </section>
    </main>
  );
}