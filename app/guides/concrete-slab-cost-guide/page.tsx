// app/guides/concrete-slab-cost-guide/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { GuideArticleLayout } from "@/components/guide-article-layout";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/guides/concrete-slab-cost-guide";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const IMAGE_PATH = "/images/concrete-slab-cost-guide.png";
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`;

const TITLE = "Concrete Slab Cost Guide (2026): Price Per Sq Ft, Yard & Bags";
const DESCRIPTION =
  "Complete 2026 concrete slab cost guide: compare installed price per square foot ($6–$16), ready-mix concrete per cubic yard ($160–$195), short-load fees, 4-inch vs. 6-inch thickness, and DIY 80 lb bag math.";

const linkStyle = {
  color: "#dc2626",
  textDecoration: "underline",
  textDecorationColor: "#fca5a5",
  textUnderlineOffset: "3px",
} as const;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    siteName: "Calculator Inch",
    title: `${TITLE} | Calculator Inch`,
    description: DESCRIPTION,
    images: [
      {
        url: IMAGE_URL,
        width: 1200,
        height: 675,
        alt: "Freshly poured residential concrete slab with wood formwork and finishing screed",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Calculator Inch`,
    description: DESCRIPTION,
    images: [IMAGE_URL],
  },
  robots: { index: true, follow: true },
};

export default function ConcreteSlabCostGuidePage() {
  return (
    <GuideArticleLayout
      path={PAGE_PATH}
      title={TITLE}
      description={DESCRIPTION}
      category="Concrete"
      categoryHref="/concrete"
      relatedCalculatorName="Concrete Cost Calculator"
      relatedCalculatorHref="/concrete/concrete-cost-calculator"
      datePublished="2026-12-11"
      dateModified="2026-12-12"
      readTime="10 min read"
      quickAnswer={
        <p>
          In 2026, a standard <strong>4-inch poured concrete slab</strong> costs{" "}
          <strong>$6 to $10 per square foot</strong> professionally installed
          (including site prep, forms, and finishing), while 6-inch driveways
          or stamped decorative slabs run{" "}
          <strong>$12 to $16+ per sq ft</strong>. Ready-mix concrete alone
          averages <strong>$160 to $195 per cubic yard</strong> (~$180 national
          average), plus $50–$250 short-load fees on orders under 7–10 cubic
          yards.
        </p>
      }
    >
      <figure className="my-2 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
        <img
          src={IMAGE_PATH}
          alt="Freshly poured residential concrete slab with wood formwork and finishing screed"
          width={1200}
          height={675}
          loading="eager"
          className="h-auto w-full object-cover"
        />
        <figcaption className="border-t border-slate-200 px-4 py-2.5 text-center text-xs text-slate-500">
          A 20×20 ft (400 sq ft) 4-inch concrete slab takes roughly 5.43 cubic
          yards (with 10% waste) and costs $2,400 to $4,000 professionally
          installed.
        </figcaption>
      </figure>

      <p>
        Whether you are pouring a{" "}
        <Link
          href="/concrete/concrete-patio-calculator"
          className="font-semibold"
          style={linkStyle}
        >
          backyard patio
        </Link>
        , a shed pad, or a{" "}
        <Link
          href="/concrete/concrete-driveway-calculator"
          className="font-semibold"
          style={linkStyle}
        >
          two-car driveway
        </Link>
        , concrete slab pricing has two very different sides: the cost of the
        wet concrete material itself versus the full turnkey installed price.
        Understanding how slab thickness, cubic yardage, short-load truck fees,
        reinforcement, and site preparation add up helps you spot padded bids
        and budget accurately.
      </p>

      <p>
        Before calling a ready-mix plant or contractor, plug your exact length,
        width, and depth into our{" "}
        <Link
          href="/concrete/concrete-slab-calculator"
          className="font-semibold"
          style={linkStyle}
        >
          Concrete Slab Calculator
        </Link>{" "}
        and{" "}
        <Link
          href="/concrete/concrete-cost-calculator"
          className="font-semibold"
          style={linkStyle}
        >
          Concrete Cost Calculator
        </Link>{" "}
        to get instant cubic yards, bag counts, and installed budget ranges.
      </p>

      <h2>2026 Concrete Slab Cost Breakdown by Size &amp; Thickness</h2>
      <p>
        Residential slabs are typically poured either{" "}
        <strong>4 inches thick</strong> (patios, walkways, light sheds) or{" "}
        <strong>6 inches thick</strong> (driveways, workshops, RV pads, heavy
        garages). Stepping up from 4 inches to 6 inches increases concrete volume
        by 50%. The table below includes a <strong>10% waste allowance</strong>{" "}
        and reflects 2026 US pricing:
      </p>

      <div className="my-4 overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left">
            <tr>
              <th className="p-3 font-bold text-slate-800">Project Size</th>
              <th className="p-3 font-bold text-slate-800">Thickness</th>
              <th className="p-3 font-bold text-slate-800">
                Concrete (+10% Waste)
              </th>
              <th className="p-3 font-bold text-slate-800">
                80 lb Bags (DIY)
              </th>
              <th className="p-3 font-bold text-slate-800">
                Ready-Mix Material*
              </th>
              <th className="p-3 font-bold text-slate-800">
                Pro Installed Total
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            <tr>
              <td className="p-3 font-medium text-slate-800">
                10×10 Shed Pad (100 sq ft)
              </td>
              <td className="p-3">4 in</td>
              <td className="p-3 font-mono">1.36 yd³</td>
              <td className="p-3 font-mono">62 bags</td>
              <td className="p-3">$300 – $480*</td>
              <td className="p-3 font-semibold">$600 – $1,000</td>
            </tr>
            <tr>
              <td className="p-3 font-medium text-slate-800">
                12×12 Patio (144 sq ft)
              </td>
              <td className="p-3">4 in</td>
              <td className="p-3 font-mono">1.96 yd³</td>
              <td className="p-3 font-mono">89 bags</td>
              <td className="p-3">$400 – $620*</td>
              <td className="p-3 font-semibold">$860 – $1,440</td>
            </tr>
            <tr>
              <td className="p-3 font-medium text-slate-800">
                16×20 Workshop (320 sq ft)
              </td>
              <td className="p-3">4 in</td>
              <td className="p-3 font-mono">4.35 yd³</td>
              <td className="p-3 font-mono">196 bags</td>
              <td className="p-3">$800 – $1,050*</td>
              <td className="p-3 font-semibold">$1,920 – $3,200</td>
            </tr>
            <tr>
              <td className="p-3 font-medium text-slate-800">
                20×20 Two-Car Slab (400 sq ft)
              </td>
              <td className="p-3">4 in</td>
              <td className="p-3 font-mono">5.43 yd³</td>
              <td className="p-3 font-mono">245 bags</td>
              <td className="p-3">$950 – $1,250*</td>
              <td className="p-3 font-semibold">$2,400 – $4,000</td>
            </tr>
            <tr>
              <td className="p-3 font-medium text-slate-800">
                20×20 Heavy Driveway (400 sq ft)
              </td>
              <td className="p-3">6 in</td>
              <td className="p-3 font-mono">8.15 yd³</td>
              <td className="p-3 font-mono">367 bags</td>
              <td className="p-3">$1,350 – $1,650</td>
              <td className="p-3 font-semibold">$3,600 – $5,600</td>
            </tr>
            <tr>
              <td className="p-3 font-medium text-slate-800">
                24×24 Garage Pad (576 sq ft)
              </td>
              <td className="p-3">6 in</td>
              <td className="p-3 font-mono">11.73 yd³</td>
              <td className="p-3 font-mono">528 bags</td>
              <td className="p-3">$1,900 – $2,350</td>
              <td className="p-3 font-semibold">$5,200 – $7,800</td>
            </tr>
            <tr>
              <td className="p-3 font-medium text-slate-800">
                30×40 Shop / Barn (1,200 sq ft)
              </td>
              <td className="p-3">6 in</td>
              <td className="p-3 font-mono">24.44 yd³</td>
              <td className="p-3 font-mono">— (Truck)</td>
              <td className="p-3">$3,900 – $4,750</td>
              <td className="p-3 font-semibold">$10,800 – $16,800</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm text-slate-600">
        *Ready-mix material estimates under 7–10 cubic yards include a typical
        $50–$250 short-load delivery surcharge. Need exact yardage for custom
        dimensions? Use our{" "}
        <Link
          href="/concrete/concrete-yard-calculator"
          className="font-semibold"
          style={linkStyle}
        >
          Concrete Yard Calculator
        </Link>
        .
      </p>

      <h2>Ready-Mix Truck vs. 80 lb &amp; 60 lb Bags: Which Is Cheaper?</h2>
      <p>
        Ready-mix concrete is sold by the cubic yard ($160–$195/yd³), whereas
        bagged concrete is sold per bag ($6–$8 per 80 lb bag; $5–$6.50 per 60 lb
        bag). One cubic yard equals <strong>45 bags of 80 lb mix</strong>{" "}
        (0.60 cu ft each) or <strong>60 bags of 60 lb mix</strong> (0.45 cu ft
        each). At $7 per 80 lb bag, bagged concrete costs roughly{" "}
        <strong>$315 per cubic yard</strong>—nearly double the per-yard price of
        a full ready-mix truck.
      </p>
      <ul>
        <li>
          <strong>Under 1 cubic yard (under ~80 sq ft at 4&quot;):</strong>{" "}
          Bagged concrete is almost always cheaper because you avoid the
          $50–$250 short-load truck fee. Estimate exact 40 lb, 60 lb, and 80 lb
          bag totals with our{" "}
          <Link
            href="/concrete/concrete-bag-calculator"
            className="font-semibold"
            style={linkStyle}
          >
            Concrete Bag Calculator
          </Link>{" "}
          (or see our{" "}
          <Link
            href="/guides/how-many-80lb-bags-of-concrete-for-a-fence-post"
            className="font-semibold"
            style={linkStyle}
          >
            80 lb Fence Post Bag Guide
          </Link>
          ).
        </li>
        <li>
          <strong>1 to 1.5 cubic yards (80–120 sq ft at 4&quot;):</strong> This
          is the break-even zone. Compare your local plant&apos;s short-load
          fee against renting a towable mixer and hauling 45–68 bags (3,600–5,440
          lb).
        </li>
        <li>
          <strong>Over 1.5–2 cubic yards (120+ sq ft at 4&quot;):</strong>{" "}
          Ready-mix delivery wins on both cost and quality. You get consistent
          4,000 PSI concrete poured monolithically in 20 minutes without cold
          joints or back-breaking mixing.
        </li>
      </ul>

      <h2>How to Calculate Your Concrete Slab Volume (Step-by-Step)</h2>
      <p>
        Ready-mix dispatchers round orders up to the nearest quarter-yard or
        half-yard. You can compute this automatically with our{" "}
        <Link
          href="/concrete/concrete-volume-calculator"
          className="font-semibold"
          style={linkStyle}
        >
          Concrete Volume Calculator
        </Link>{" "}
        or follow this four-step formula:
      </p>
      <ol className="space-y-1.5 pl-5">
        <li className="list-decimal">
          <strong>Convert thickness to feet:</strong> 4 in ÷ 12 = 0.333 ft (6 in
          = 0.50 ft).
        </li>
        <li className="list-decimal">
          <strong>Calculate cubic feet:</strong> Length (ft) × Width (ft) ×
          Thickness (ft).
        </li>
        <li className="list-decimal">
          <strong>Convert to cubic yards:</strong> Cubic feet ÷ 27.
        </li>
        <li className="list-decimal">
          <strong>Add 10% waste:</strong> Multiply cubic yards by 1.10 to cover
          uneven sub-grade dips, form bowing, and wheelbarrow spillage.
        </li>
      </ol>

      <h3>Worked Example: 20×20 ft Patio Slab (4 Inches Thick)</h3>
      <ul>
        <li>
          <strong>Area:</strong> 20 ft × 20 ft = <strong>400 sq ft</strong>
        </li>
        <li>
          <strong>Cubic feet:</strong> 400 × 0.3333 ={" "}
          <strong>133.33 cu ft</strong>
        </li>
        <li>
          <strong>Base cubic yards:</strong> 133.33 ÷ 27 ={" "}
          <strong>4.94 yd³</strong>
        </li>
        <li>
          <strong>With 10% waste:</strong> 4.94 × 1.10 ={" "}
          <strong>5.43 yd³</strong> (order <strong>5.5 cubic yards</strong>)
        </li>
        <li>
          <strong>Estimated material cost (at $180/yd³ + $150 short-load):</strong>{" "}
          5.5 × $180 + $150 = <strong>$1,140</strong>
        </li>
      </ul>

      <h2>7 Hidden Costs That Affect Your Final Contractor Quote</h2>
      <p>
        Raw concrete usually makes up only 30% to 40% of a turnkey contractor
        invoice. Expect these line items on a professional slab estimate:
      </p>
      <ul>
        <li>
          <strong>Excavation &amp; haul-away ($1.00–$3.00 / sq ft):</strong>{" "}
          Removing sod, tree roots, clay, or breaking out an old cracked slab.
        </li>
        <li>
          <strong>Compacted gravel sub-base ($0.50–$1.50 / sq ft):</strong> A
          4-inch crushed stone base stabilizes soil and prevents frost heave.
          Calculate stone tonnage with our{" "}
          <Link
            href="/concrete/gravel-calculator"
            className="font-semibold"
            style={linkStyle}
          >
            Gravel Calculator
          </Link>
          .
        </li>
        <li>
          <strong>Vapor barrier ($0.15–$0.35 / sq ft):</strong> Heavy 10-mil or
          15-mil polyethylene sheeting required under garage and living-space
          slabs.
        </li>
        <li>
          <strong>Rebar or wire mesh ($0.75–$2.00 / sq ft):</strong> #4 steel
          rebar on 18&quot; or 24&quot; centers controls cracking and supports
          vehicle loads.
        </li>
        <li>
          <strong>Thickened perimeter footings (+$3–$8 / linear ft):</strong>{" "}
          Monolithic slabs supporting a shed, garage wall, or pergola require
          12&quot;×12&quot; thickened edges calculated via our{" "}
          <Link
            href="/concrete/concrete-footing-calculator"
            className="font-semibold"
            style={linkStyle}
          >
            Concrete Footing Calculator
          </Link>
          .
        </li>
        <li>
          <strong>Decorative finishes (+$3.00–$10.00 / sq ft):</strong> Stamped
          stone patterns, integral pigment, broom-and-picture-frame borders, or
          exposed aggregate.
        </li>
        <li>
          <strong>Line pump or boom pump ($500–$1,200+ flat):</strong> Needed
          when a heavy ready-mix truck cannot drive directly up to backyard
          forms.
        </li>
      </ul>

      <h2>4-Inch vs. 6-Inch Slabs: Which Thickness Do You Need?</h2>
      <p>
        Choosing the right thickness avoids expensive cracking later without
        overpaying for unnecessary concrete:
      </p>
      <ul>
        <li>
          <strong>4 inches (standard):</strong> Ideal for backyard{" "}
          <Link
            href="/concrete/concrete-patio-calculator"
            className="font-semibold"
            style={linkStyle}
          >
            patios
          </Link>
          , sidewalks, hot tub pads, and small garden sheds on compacted gravel.
        </li>
        <li>
          <strong>5 to 6 inches (heavy-duty):</strong> Recommended for{" "}
          <Link
            href="/concrete/concrete-driveway-calculator"
            className="font-semibold"
            style={linkStyle}
          >
            driveways
          </Link>
          , pickup trucks, RV parking pads, boat storage, and two-post car lift
          garages.
        </li>
      </ul>

      <h2>Ways to Save 15%–30% on a Concrete Slab</h2>
      <ul>
        <li>
          <strong>Do your own site prep &amp; forming:</strong> Clearing grass,
          laying compacted gravel, and setting straight 2×4 or 2×6 forms before
          pour day cuts contractor labor significantly.
        </li>
        <li>
          <strong>Choose a broom finish:</strong> A clean, slip-resistant broom
          finish gives maximum durability at the lowest installed rate.
        </li>
        <li>
          <strong>Combine nearby pours:</strong> Pouring a patio and connecting
          sidewalk on the same truck delivery eliminates a second $150–$250
          short-load fee.
        </li>
        <li>
          <strong>Ask for 4,000 PSI air-entrained mix in cold climates:</strong>{" "}
          Spending $10 more per cubic yard upfront prevents freeze-thaw surface
          spalling later.
        </li>
      </ul>

      <h2>Related Concrete Calculators</h2>
      <ul>
        <li>
          <Link
            href="/concrete/concrete-cost-calculator"
            className="font-semibold"
            style={linkStyle}
          >
            Concrete Cost Calculator
          </Link>{" "}
          — Estimate ready-mix, bag, and labor costs together.
        </li>
        <li>
          <Link
            href="/concrete/concrete-slab-calculator"
            className="font-semibold"
            style={linkStyle}
          >
            Concrete Slab Calculator
          </Link>{" "}
          — Calculate cubic yards and bags for any slab length and thickness.
        </li>
        <li>
          <Link
            href="/concrete/concrete-bag-calculator"
            className="font-semibold"
            style={linkStyle}
          >
            Concrete Bag Calculator
          </Link>{" "}
          — Convert slab volume into exact 40 lb, 60 lb, and 80 lb bags.
        </li>
        <li>
          <Link
            href="/concrete/concrete-yard-calculator"
            className="font-semibold"
            style={linkStyle}
          >
            Concrete Yard Calculator
          </Link>{" "}
          — Size ready-mix truck orders with waste included.
        </li>
        <li>
          <Link
            href="/concrete/concrete-patio-calculator"
            className="font-semibold"
            style={linkStyle}
          >
            Concrete Patio Calculator
          </Link>{" "}
          — Plan backyard patio slabs and finishes.
        </li>
        <li>
          <Link
            href="/concrete/concrete-driveway-calculator"
            className="font-semibold"
            style={linkStyle}
          >
            Concrete Driveway Calculator
          </Link>{" "}
          — Calculate 4&quot; to 6&quot; driveway pours and rebar needs.
        </li>
        <li>
          <Link
            href="/concrete/concrete-volume-calculator"
            className="font-semibold"
            style={linkStyle}
          >
            Concrete Volume Calculator
          </Link>{" "}
          — Convert cubic feet, cubic yards, and cubic meters.
        </li>
        <li>
          <Link
            href="/concrete/gravel-calculator"
            className="font-semibold"
            style={linkStyle}
          >
            Gravel Calculator
          </Link>{" "}
          — Size crushed stone sub-base tonnage under your slab.
        </li>
        <li>
          <Link
            href="/concrete/concrete-footing-calculator"
            className="font-semibold"
            style={linkStyle}
          >
            Concrete Footing Calculator
          </Link>{" "}
          — Estimate perimeter thickened-edge footings and piers.
        </li>
      </ul>

      <h2>Frequently Asked Questions</h2>

      <h3>How much does a concrete slab cost per square foot in 2026?</h3>
      <p>
        A standard 4-inch poured concrete slab costs{" "}
        <strong>$6 to $10 per square foot</strong> professionally installed,
        covering formwork, concrete, and broom finishing. Complex grading,
        6-inch thickness, rebar reinforcement, or stamped finishes bring the
        total to <strong>$12 to $16+ per sq ft</strong>.
      </p>

      <h3>How much is a yard of ready-mix concrete in 2026?</h3>
      <p>
        Most US ready-mix suppliers charge{" "}
        <strong>$160 to $195 per cubic yard</strong> (~$180 national average)
        for standard 3,000–4,000 PSI mixes, plus $50–$250 short-load fees if
        ordering fewer than 7 to 10 cubic yards.
      </p>

      <h3>How much does a 20×20 concrete slab cost?</h3>
      <p>
        A 20×20 ft (400 sq ft) slab at 4 inches thick requires{" "}
        <strong>5.43 cubic yards</strong> (with 10% waste). Expect roughly{" "}
        <strong>$950–$1,250</strong> for ready-mix material alone, or{" "}
        <strong>$2,400–$4,000</strong> for full professional installation.
      </p>

      <h3>How much does a 10×10 concrete shed pad cost?</h3>
      <p>
        A 10×10 ft (100 sq ft) 4-inch slab needs <strong>1.36 cubic yards</strong>{" "}
        or <strong>62 bags of 80 lb concrete</strong>. DIY material costs run{" "}
        <strong>$350–$480</strong>, while pro installation typically runs{" "}
        <strong>$600–$1,000</strong>.
      </p>

      <h3>How much extra does a 6-inch slab cost compared to a 4-inch slab?</h3>
      <p>
        Increasing thickness from 4 inches to 6 inches adds 50% more concrete
        material, usually raising total installed cost by{" "}
        <strong>$2 to $4 per square foot</strong> depending on local ready-mix
        rates and reinforcement.
      </p>

      <h3>How can I avoid concrete short-load delivery fees?</h3>
      <p>
        Order at least your local plant&apos;s minimum (typically 7–10 cubic
        yards) by combining a patio, walkway, and shed pad into one pour—or use
        bagged concrete for small projects under 1 cubic yard.
      </p>
    </GuideArticleLayout>
  );
}