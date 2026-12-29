import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight, Home, ShieldCheck } from "lucide-react";

const PAGE_URL = "https://calculatorinch.com/guides/how-to-insulate-a-concrete-slab-floor";
const IMAGE_URL = "https://calculatorinch.com/images/guides/how-to-insulate-a-concrete-slab-floor.jpg";

export const metadata: Metadata = {
  title: "How to Insulate a Concrete Slab Floor (Imperial & Metric)",
  description:
    "Step-by-step global guide to insulating a concrete slab floor above or below the slab. XPS vs. EPS vs. PIR thickness chart in inches & mm, R-value, U-value, and load ratings.",
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: "How to Insulate a Concrete Slab Floor (Global Guide)",
    description:
      "Compare XPS, EPS, and PIR foam insulation under or over a concrete slab with Imperial & Metric thickness tables, vapor barrier rules, and 2024 IRC / UK Part L targets.",
    url: PAGE_URL,
    type: "article",
    images: [{ url: IMAGE_URL, width: 1280, height: 720, alt: "Cross-section diagram of concrete slab floor insulation layers" }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How to Insulate a Concrete Slab Floor (Imperial & Metric Guide)",
  description:
    "Complete global guide to insulating a concrete slab floor with XPS, EPS, and PIR rigid foam boards, vapor barriers, edge insulation, and compressive strength ratings.",
  image: IMAGE_URL,
  author: { "@type": "Organization", name: "Calculator Inch", url: "https://calculatorinch.com" },
  publisher: {
    "@type": "Organization",
    name: "Calculator Inch",
    logo: { "@type": "ImageObject", url: "https://calculatorinch.com/favicon.png" },
  },
  datePublished: "2026-12-29",
  dateModified: "2026-12-29",
  mainEntityOfPage: PAGE_URL,
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://calculatorinch.com" },
    { "@type": "ListItem", position: 2, name: "Guides", item: "https://calculatorinch.com/guides" },
    { "@type": "ListItem", position: 3, name: "How to Insulate a Concrete Slab Floor", item: PAGE_URL },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the best insulation to put under a concrete slab?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Extruded polystyrene (XPS) is the most widely used under-slab insulation for wet ground contact because of its very low water absorption, R-5 per inch rating, and 25 to 100 psi (200 to 500 kPa) compressive strength options. High-density EPS is a lower-cost option when kept above free water, and foil-faced PIR is common under screeds in the UK and Europe.",
      },
    },
    {
      "@type": "Question",
      name: "How thick should concrete slab insulation be?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In North America, 2 inches (50 mm) of XPS gives about R-10 and 3 inches (75 mm) gives about R-15. In the UK under Part L new-build standards targeting around 0.18 W/m2K, typical floor specifications use 100 to 150 mm of PIR (or roughly 130 to 160 mm of XPS/EPS) depending on the perimeter-to-area ratio.",
      },
    },
    {
      "@type": "Question",
      name: "Does a vapor barrier go above or below slab insulation?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Best practice depends on climate and local code: in many North American assemblies, a 6-mil poly vapor retarder sits directly beneath the slab (between the foam and concrete) or below the foam over compacted gravel. In the UK, a 1200-gauge (300-micron) damp proof membrane (DPM) goes under the insulation and a thinner 500-gauge vapour control layer (VCL) protects the top of PIR boards before pouring screed.",
      },
    },
    {
      "@type": "Question",
      name: "Why is slab-edge insulation important?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The perimeter edge of a concrete slab sits closest to cold outdoor air and creates the largest thermal bridge. Adding vertical edge insulation (typically 20 mm to 50 mm / 1 to 2 inches around the slab perimeter or extending 2 to 4 ft down in cold climates) stops cold floors along exterior walls.",
      },
    },
  ],
};

export default function InsulateConcreteSlabGuide() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-slate-600">
          <Link href="/" className="flex items-center gap-1 hover:text-orange-700">
            <Home className="h-4 w-4" /> Home
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/guides" className="hover:text-orange-700">Guides</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="font-medium text-slate-900">Insulate a Concrete Slab Floor</span>
        </nav>

        <header className="mb-8">
          <span className="inline-flex items-center rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-orange-800">
            Concrete &amp; Thermal Prep
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            How to Insulate a Concrete Slab Floor (Imperial &amp; Metric)
          </h1>
          <p className="mt-3 text-lg text-slate-600">
            Uninsulated concrete slabs lose steady heat into the ground and feel cold underfoot year-round.
            Use this global guide to pick the right rigid foam board (XPS, EPS, or PIR), calculate thickness
            in <strong>inches or millimeters</strong>, and detail the vapor barrier and slab edge correctly.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-500">
            <span>Updated: December 29, 2026</span>
            <span>Standards: 2024 IRC / IECC &amp; UK Part L</span>
            <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
              <ShieldCheck className="h-4 w-4" /> Imperial &amp; Metric Verified
            </span>
          </div>
        </header>

        <figure className="mb-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <img
            src="/images/guides/how-to-insulate-a-concrete-slab-floor.jpg"
            alt="Cross-section cutaway diagram of concrete slab floor insulation layers from compacted gravel up to concrete slab"
            className="h-auto w-full object-cover"
            width={1280}
            height={720}
          />
          <figcaption className="border-t border-slate-100 bg-slate-50 px-4 py-3 text-center text-xs text-slate-600">
            Typical under-slab assembly: compacted granular base, vapor barrier / DPM, rigid foam insulation
            with staggered joints, vertical perimeter edge strip, rebar on chairs, and poured concrete slab.
          </figcaption>
        </figure>

        <section className="mb-10 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">1. Under-Slab vs. Over-Slab Insulation</h2>
          <p className="mt-2 text-slate-700">
            The best method depends on whether you are pouring a <strong>new slab</strong> or upgrading an
            <strong> existing concrete floor</strong>:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
            <li>
              <strong>Under-slab (new build):</strong> Rigid foam goes beneath the structural slab on compacted
              gravel. It protects full ceiling height and turns the concrete into a thermal mass (ideal for
              radiant / underfloor heating).
            </li>
            <li>
              <strong>Over-slab (retrofit):</strong> Insulation sits on top of the existing slab below a
              floating floor or a minimum <strong>65 mm (2.5 in)</strong> domestic sand-cement screed
              (<strong>75 mm / 3 in</strong> for heavier commercial areas). Expect total finished floor height
              to rise by roughly <strong>90 to 170 mm (3.5 to 6.7 in)</strong>, so check door thresholds and
              stairs before ordering.
            </li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-900">2. XPS vs. EPS vs. PIR Board Comparison</h2>
          <p className="mt-2 text-slate-700">
            Always compare foam boards by <strong>rated thermal resistance</strong> and
            <strong> compressive strength</strong>, not just board thickness.
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Insulation Type</th>
                  <th className="px-4 py-3 font-semibold">Imperial R / inch</th>
                  <th className="px-4 py-3 font-semibold">Metric Lambda (&lambda;)</th>
                  <th className="px-4 py-3 font-semibold">Compressive Load</th>
                  <th className="px-4 py-3 font-semibold">Moisture Resistance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">XPS (Extruded)</td>
                  <td className="px-4 py-3">~R-5.0 / in</td>
                  <td className="px-4 py-3">0.032 - 0.036 W/m&middot;K</td>
                  <td className="px-4 py-3">25 - 100 psi (200 - 500 kPa)</td>
                  <td className="px-4 py-3">Very low water absorption (best in ground contact)</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="px-4 py-3 font-semibold text-slate-900">EPS (High-Density)</td>
                  <td className="px-4 py-3">~R-3.6 - 4.2 / in</td>
                  <td className="px-4 py-3">0.031 - 0.038 W/m&middot;K</td>
                  <td className="px-4 py-3">15 - 30+ psi (100 - 200 kPa)</td>
                  <td className="px-4 py-3">Lower cost; keep clear of standing ground water</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">Faced PIR / PUR</td>
                  <td className="px-4 py-3">~R-6.0 - 6.5 / in</td>
                  <td className="px-4 py-3">0.022 - 0.028 W/m&middot;K</td>
                  <td className="px-4 py-3">~17 - 25 psi (120 - 175 kPa)</td>
                  <td className="px-4 py-3">Keep foil facing intact; tape joints</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            Note: Load ratings depend on exact ASTM C578 or EN 13165 product grade. Standard residential slabs
            typically use <strong>25 psi (~170-200 kPa)</strong>; garages and heavy equipment floors step up
            to <strong>40-60 psi (250-400 kPa)</strong>.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-900">3. Thickness Quick Chart (Inches &amp; Millimeters)</h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Target Performance</th>
                  <th className="px-4 py-3 font-semibold">XPS Thickness</th>
                  <th className="px-4 py-3 font-semibold">EPS Thickness</th>
                  <th className="px-4 py-3 font-semibold">PIR Thickness</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">US R-5 (minimum heated)</td>
                  <td className="px-4 py-3">1 in (25 mm)</td>
                  <td className="px-4 py-3">1.25 - 1.5 in (35 mm)</td>
                  <td className="px-4 py-3">0.8 - 1 in (25 mm)</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="px-4 py-3 font-semibold text-slate-900">US R-10 / Metric ~R-1.8</td>
                  <td className="px-4 py-3">2 in (50 mm)</td>
                  <td className="px-4 py-3">2.5 in (65 mm)</td>
                  <td className="px-4 py-3">1.5 - 1.75 in (40 - 45 mm)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">US R-15 / Metric ~R-2.6</td>
                  <td className="px-4 py-3">3 in (75 mm)</td>
                  <td className="px-4 py-3">3.75 in (95 mm)</td>
                  <td className="px-4 py-3">2.4 - 2.5 in (60 - 65 mm)</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="px-4 py-3 font-semibold text-slate-900">UK Part L (~0.18 W/m&sup2;K)*</td>
                  <td className="px-4 py-3">130 - 150 mm (~5.5 in)</td>
                  <td className="px-4 py-3">140 - 160 mm (~6 in)</td>
                  <td className="px-4 py-3">100 mm (~4 in)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">Scotland / Low-Energy (~0.15 W/m&sup2;K)*</td>
                  <td className="px-4 py-3">150 - 180 mm (~6.5 in)</td>
                  <td className="px-4 py-3">165 - 200 mm (~7 in)</td>
                  <td className="px-4 py-3">120 - 150 mm (~5 - 6 in)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            *UK floor U-values depend on the floor perimeter-to-area ratio (P/A). Always verify final board
            thickness with your local building code or U-value calculation before ordering.
          </p>
        </section>

        <section className="mb-10 rounded-xl border border-orange-200 bg-orange-50 p-6">
          <h2 className="text-xl font-bold text-slate-900">4. How Many Insulation Sheets Do You Need?</h2>
          <p className="mt-2 text-slate-700">
            Standard board sizes are easy to estimate in both systems. Always add <strong>5% to 10% waste</strong>
            for perimeter cuts and staggered joints:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
            <li>
              <strong>North America (4 &times; 8 ft sheet = 32 sq ft):</strong> A <strong>30 &times; 30 ft</strong>
              (900 sq ft) slab needs <span className="font-mono">900 &divide; 32 = 28.1</span> &rarr;
              <strong>31 sheets</strong> per layer with 10% waste.
            </li>
            <li>
              <strong>UK / Europe / AU / Metric (2400 &times; 1200 mm sheet = 2.88 m&sup2;):</strong> A
              <strong> 9 &times; 9 m</strong> (81 m&sup2;) slab needs
              <span className="font-mono"> 81 &divide; 2.88 = 28.1</span> &rarr; <strong>31 boards</strong>
              per layer with 10% waste.
            </li>
          </ul>
          <p className="mt-3 text-sm text-slate-700">
            When installing two layers to hit a higher R-value, <strong>stagger the seams</strong> between the
            bottom and top layers so heat cannot escape straight through aligned joints.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-900">5. Step-by-Step Installation Order</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-slate-700">
            <li>
              <strong>Compact the sub-base:</strong> Level and compact granular hardcore / gravel
              (typically <strong>100 to 150 mm / 4 to 6 in</strong> minimum, blinded smooth with sand where
              specified so boards sit flat without rocking).
            </li>
            <li>
              <strong>Place the vapor barrier / DPM:</strong> In UK/EU assemblies, lay a
              <strong> 1200-gauge (300-micron)</strong> DPM with <strong>150 mm (6 in)</strong> lapped and
              taped joints connected to the wall DPC. In US assemblies, confirm whether your engineer calls for
              a <strong>6-mil</strong> vapor retarder beneath the slab or below the foam.
            </li>
            <li>
              <strong>Install vertical perimeter edge insulation:</strong> Fit upright foam strips
              (<strong>20 to 50 mm / 1 to 2 in</strong> thick) tightly along the inside face of the foundation
              wall or slab formwork to break the edge thermal bridge. Under 2024 IRC cold zones (Zones 6-8),
              unheated slab edges require <strong>R-10ci down 4 ft (1.2 m)</strong>.
            </li>
            <li>
              <strong>Lay rigid foam boards tightly:</strong> Butt boards edge-to-edge with clean utility-knife
              cuts. Seal seams with compatible tape if specified for heated slabs or vapor control.
            </li>
            <li>
              <strong>Protect the top &amp; place reinforcement:</strong> Add a 500-gauge VCL over PIR before
              wet screed, or set rebar/mesh on proper chairs directly above the vapor barrier so steel never
              punctures the membrane. Then pour your concrete slab.
            </li>
          </ol>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-900">6. Frequently Asked Questions</h2>
          <div className="mt-4 space-y-4">
            {faqSchema.mainEntity.map((item) => (
              <div key={item.name} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="text-base font-bold text-slate-900">{item.name}</h3>
                <p className="mt-2 text-sm text-slate-700">{item.acceptedAnswer.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl bg-slate-900 p-6 text-white sm:p-8">
          <h2 className="text-xl font-bold">Plan the Rest of Your Concrete Slab</h2>
          <p className="mt-2 text-sm text-slate-300">
            Once your insulation layers and thickness are set, calculate exact concrete volume, bag counts,
            and rebar steel in Imperial or Metric units:
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/concrete/rebar-calculator"
              className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-500"
            >
              Rebar Calculator <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/guides/30x30-concrete-slab-cost"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              30&times;30 Slab Cost Guide
            </Link>
            <Link
              href="/guides/rebar-spacing-for-concrete-slab"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Rebar Spacing Chart
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}