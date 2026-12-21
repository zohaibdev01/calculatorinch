import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Home, CheckCircle2 } from "lucide-react";

const PAGE_URL = "https://calculatorinch.com/about";

export const metadata: Metadata = {
  title: "About Calculator Inch | Methodology & Standards",
  description:
    "Learn how Calculator Inch builds free construction and material estimating calculators using industry-standard bag yields, coverage rates, and metric conversions.",
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 sm:text-sm">
            <li><Link href="/" className="inline-flex items-center gap-1 hover:text-red-700"><Home className="h-3.5 w-3.5" />Home</Link></li>
            <li><ChevronRight className="h-3.5 w-3.5" /></li>
            <li className="font-semibold text-slate-700">About Us</li>
          </ol>
        </nav>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="mb-1 text-xs font-bold uppercase tracking-wider text-red-700">About Calculator Inch</p>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
            Practical, Transparent Construction &amp; Material Calculators
          </h1>
          <p className="mt-3 leading-7 text-slate-700">
            Calculator Inch is created and maintained by <strong>Muhammad Zohaib</strong> to help homeowners,
            DIYers, and small-project estimators calculate material quantities quickly without spreadsheets,
            sign-ups, or paywalls. Every tool is organized across five trades: Concrete, Brick &amp; Block,
            Tile, Flooring, and Paint.
          </p>

          <h2 className="mt-8 mb-3 text-xl font-bold text-slate-950">How Our Formulas Are Verified</h2>
          <ul className="space-y-2.5 text-sm leading-6 text-slate-700">
            <li className="flex gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
              <span><strong>Concrete &amp; Masonry:</strong> Standard US bag yields (80 lb = 0.60 cu ft, 60 lb = 0.45 cu ft, 40 lb = 0.30 cu ft) and exact 27 cu ft/yd&sup3; conversions.</span>
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
              <span><strong>Tile &amp; Thinset:</strong> Square- and V-notch trowel coverage ranges aligned with common manufacturer spec sheets plus 10&ndash;15% layout waste allowances.</span>
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
              <span><strong>Paint &amp; Primer:</strong> Standard interior/exterior label coverage benchmarks (350 sq ft/gal or 8.6 sq m/L) with separate door and window deductions.</span>
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
              <span><strong>Imperial &amp; Metric Accuracy:</strong> Direct exact unit conversions (1 m&sup2; = 10.764 sq ft, 1 m&sup3; = 1.30795 yd&sup3;).</span>
            </li>
          </ul>

          <h2 className="mt-8 mb-2 text-xl font-bold text-slate-950">Important Note on Estimates</h2>
          <p className="text-sm leading-6 text-slate-700">
            Online calculators provide planning estimates only. Actual quantities and installed costs vary based
            on subfloor flatness, surface porosity, local labor rates, waste, and supplier packaging. Always verify
            critical structural quantities with a licensed contractor or material supplier before ordering.
          </p>

          <h2 className="mt-8 mb-2 text-xl font-bold text-slate-950">Contact &amp; Corrections</h2>
          <p className="text-sm leading-6 text-slate-700">
            Spot a formula edge case or want to request a new calculator? Email{" "}
            <a href="mailto:contact@calculatorinch.com" className="font-semibold text-red-700 underline hover:text-red-800">
              contact@calculatorinch.com
            </a>{" "}
            or visit our <Link href="/contact" className="font-semibold text-red-700 underline hover:text-red-800">Contact page</Link>.
          </p>

          <p className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-500">
            Last reviewed &amp; updated: December 21, 2026
          </p>
        </article>
      </div>
    </div>
  );
}