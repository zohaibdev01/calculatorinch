// app/guides/concrete-slab-cost-guide/page.tsx
import type { Metadata } from "next";
import Link from "next/link";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/guides/concrete-slab-cost-guide";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const IMAGE_PATH = "/images/concrete-slab-cost-guide.png";
const IMAGE_URL = `${SITE_URL}${IMAGE_PATH}`;

const TITLE = "Concrete Slab Cost Guide (2026): Price Per Sq Ft, Yard & Bags";
const DESCRIPTION =
  "Learn how much a concrete slab costs in 2026 per square foot ($6–$10), per cubic yard ($160–$195), and with 80lb concrete bags, plus common slab size estimates.";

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
        width: 1344,
        height: 756,
        alt: "Freshly poured concrete patio slab with wooden formwork and measuring tape",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Calculator Inch`,
    description: DESCRIPTION,
    images: [IMAGE_URL],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESCRIPTION,
  image: IMAGE_URL,
  datePublished: "2026-12-11",
  dateModified: "2026-12-11",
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
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": PAGE_URL,
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much does a concrete slab cost per square foot in 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A standard 4-inch poured concrete slab typically costs between $6 and $10 per square foot installed, including materials, formwork, and finishing labor. Decorative finishes, 6-inch thickness, or heavy rebar reinforcement can raise costs to $12–$16 per square foot.",
      },
    },
    {
      "@type": "Question",
      name: "How much is a yard of ready-mix concrete?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ready-mix concrete generally costs between $160 and $195 per cubic yard in most US markets (around $180/yd³ on average). Orders under 7 to 10 cubic yards often carry a $50–$250 short-load delivery surcharge.",
      },
    },
    {
      "@type": "Question",
      name: "How much does a 20x20 concrete slab cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A 20x20 ft (400 sq ft) 4-inch slab needs about 5.43 cubic yards of concrete with 10% waste. Ready-mix material runs roughly $950 to $1,250 including typical delivery fees, while full professional installation costs $2,400 to $4,000.",
      },
    },
    {
      "@type": "Question",
      name: "When is bagged concrete cheaper than ready-mix delivery?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "For small pours under 1 cubic yard, 60lb or 80lb concrete bags are usually cheaper because you avoid the ready-mix short-load fee. Above 1.5 to 2 cubic yards, ready-mix delivery is cheaper and saves significant labor.",
      },
    },
  ],
};

export default function ConcreteSlabCostGuidePage() {
  return (
    <div className="content-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="content-page-inner">
        <div className="page-breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/guides">Guides</Link>
          <span>/</span>
          <span>Concrete Slab Cost Guide</span>
        </div>

        <header className="content-page-header">
          <span className="eyebrow">CONCRETE ESTIMATING GUIDE • UPDATED DEC 2026</span>
          <h1>{TITLE}</h1>
          <p>
            A plain 4-inch concrete slab costs{" "}
            <strong>$6 to $10 per square foot</strong> installed on average, while
            delivered ready-mix concrete runs{" "}
            <strong>$160 to $195 per cubic yard</strong>. Here is how to budget your
            slab accurately and avoid surprise delivery or short-load fees.
          </p>
        </header>

        <div style={{ margin: "1.5rem 0" }}>
          <img
            src={IMAGE_PATH}
            alt="Freshly poured concrete patio slab with wooden formwork and measuring tape"
            style={{
              width: "100%",
              height: "auto",
              borderRadius: "12px",
              display: "block",
            }}
          />
        </div>

        <section className="content-section">
          <h2>Quick Concrete Slab Cost Breakdown by Size (4-Inch Thick)</h2>
          <p>
            Whether you are pouring a backyard patio, a shed pad, or a two-car garage
            floor, your final price depends on <strong>slab volume</strong>,{" "}
            <strong>ready-mix &amp; delivery fees</strong>, and{" "}
            <strong>site prep and finishing labor</strong>. Run your exact dimensions
            first in our{" "}
            <Link href="/concrete/concrete-cost-calculator">
              Concrete Cost Calculator
            </Link>{" "}
            or{" "}
            <Link href="/concrete/concrete-slab-calculator">
              Concrete Slab Calculator
            </Link>
            .
          </p>

          <div style={{ overflowX: "auto", marginTop: "1rem" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{ textAlign: "left", padding: "10px", borderBottom: "2px solid #e5e7eb" }}>
                    Slab Size (4&quot; Thick)
                  </th>
                  <th style={{ textAlign: "left", padding: "10px", borderBottom: "2px solid #e5e7eb" }}>
                    Area
                  </th>
                  <th style={{ textAlign: "left", padding: "10px", borderBottom: "2px solid #e5e7eb" }}>
                    Concrete Needed (+10% Waste)
                  </th>
                  <th style={{ textAlign: "left", padding: "10px", borderBottom: "2px solid #e5e7eb" }}>
                    DIY Material Est.
                  </th>
                  <th style={{ textAlign: "left", padding: "10px", borderBottom: "2px solid #e5e7eb" }}>
                    Installed Cost ($6–$10/sq ft)
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ padding: "10px", borderBottom: "1px solid #e5e7eb" }}>
                    10 &times; 10 ft (Shed Pad)
                  </td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #e5e7eb" }}>
                    100 sq ft
                  </td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #e5e7eb" }}>
                    1.36 yd&sup3; (62 &times; 80 lb bags)
                  </td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #e5e7eb" }}>
                    $350 – $450
                  </td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #e5e7eb" }}>
                    $600 – $1,000
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: "10px", borderBottom: "1px solid #e5e7eb" }}>
                    12 &times; 12 ft (Small Patio)
                  </td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #e5e7eb" }}>
                    144 sq ft
                  </td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #e5e7eb" }}>
                    1.96 yd&sup3;
                  </td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #e5e7eb" }}>
                    $450 – $600
                  </td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #e5e7eb" }}>
                    $860 – $1,440
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: "10px", borderBottom: "1px solid #e5e7eb" }}>
                    20 &times; 20 ft (2-Car Slab)
                  </td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #e5e7eb" }}>
                    400 sq ft
                  </td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #e5e7eb" }}>
                    5.43 yd&sup3;
                  </td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #e5e7eb" }}>
                    $950 – $1,250
                  </td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #e5e7eb" }}>
                    $2,400 – $4,000
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: "10px", borderBottom: "1px solid #e5e7eb" }}>
                    24 &times; 24 ft (Large Garage)
                  </td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #e5e7eb" }}>
                    576 sq ft
                  </td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #e5e7eb" }}>
                    7.82 yd&sup3;
                  </td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #e5e7eb" }}>
                    $1,300 – $1,650
                  </td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #e5e7eb" }}>
                    $3,450 – $5,760
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="content-section">
          <h2>How to Calculate Concrete Slab Volume</h2>
          <p>
            Ready-mix suppliers sell concrete by the <strong>cubic yard</strong> (27 cubic
            feet). You can calculate your exact order in three steps:
          </p>
          <ol>
            <li>
              <strong>Find cubic feet:</strong> Multiply{" "}
              <code>Length (ft) &times; Width (ft) &times; Thickness (in &divide; 12)</code>.
              For a 20&times;20 ft slab at 4 inches, that is <code>133.33 cubic feet</code>.
            </li>
            <li>
              <strong>Convert to cubic yards:</strong> Divide by <code>27</code> (
              <code>133.33 &divide; 27 = 4.94 yd&sup3;</code>).
            </li>
            <li>
              <strong>Add 10% waste:</strong> Multiply by <code>1.10</code> (
              <code>4.94 &times; 1.10 = 5.43 yd&sup3;</code>).
            </li>
          </ol>
          <p>
            Skip the manual math with our{" "}
            <Link href="/concrete/concrete-yard-calculator">
              Concrete Yard Calculator
            </Link>{" "}
            for instant cubic yardage with waste included.
          </p>
        </section>

        <section className="content-section">
          <h2>Ready-Mix Truck vs. Bagged Concrete: Which Is Cheaper?</h2>
          <ul>
            <li>
              <strong>Under 1 cubic yard (Bagged Concrete):</strong> An 80 lb bag yields{" "}
              <strong>0.60 cubic feet</strong> (45 bags per cubic yard) and costs roughly{" "}
              <strong>$6–$8 per bag</strong>. For small landings or AC pads, bags beat
              ready-mix because you avoid the $50–$250 short-load truck fee. Check your exact
              40 lb, 60 lb, or 80 lb count with our{" "}
              <Link href="/concrete/concrete-bag-calculator">
                Concrete Bag Calculator
              </Link>
              .
            </li>
            <li>
              <strong>1.5+ cubic yards (Ready-Mix Delivery):</strong> Once a pour reaches
              1.5 to 2 cubic yards, mixing 70–100+ bags by hand takes too long and costs
              more per yard. A ready-mix truck delivers uniform 3,000–4,000 PSI concrete in
              minutes for a stronger finish.
            </li>
          </ul>
        </section>

        <section className="content-section">
          <h2>5 Factors That Raise Concrete Slab Costs</h2>
          <ul>
            <li>
              <strong>Slab Thickness (4&quot; vs. 6&quot;):</strong> Stepping up from 4 inches
              to 6 inches for a workshop or RV pad increases concrete volume by 50%.
            </li>
            <li>
              <strong>Excavation &amp; Gravel Base:</strong> Grading uneven soil and
              compacting a 4-inch crushed stone sub-base adds{" "}
              <strong>$1 to $3 per sq ft</strong>.
            </li>
            <li>
              <strong>Rebar or Wire Mesh:</strong> Adding #4 rebar or welded wire
              reinforcement adds <strong>$0.50 to $2.00 per sq ft</strong>.
            </li>
            <li>
              <strong>Decorative Finishes:</strong> Stamped, exposed aggregate, or
              colored concrete adds <strong>$3 to $8+ per sq ft</strong> over a standard
              broom finish.
            </li>
            <li>
              <strong>Short-Load &amp; Pump Fees:</strong> Ordering under a full 8–10 yard
              load triggers a short-load surcharge ($50–$250), and tight backyard access may
              require a line pump.
            </li>
          </ul>
        </section>

        <section className="content-section">
          <h2>Related Concrete Calculators</h2>
          <ul>
            <li>
              <Link href="/concrete/concrete-cost-calculator">
                Concrete Cost Calculator
              </Link>{" "}
              — Estimate ready-mix, bag, and labor costs together.
            </li>
            <li>
              <Link href="/concrete/concrete-patio-calculator">
                Concrete Patio Calculator
              </Link>{" "}
              — Plan backyard patio slabs and thickness.
            </li>
            <li>
              <Link href="/concrete/concrete-driveway-calculator">
                Concrete Driveway Calculator
              </Link>{" "}
              — Calculate 4&quot; to 6&quot; driveway pours.
            </li>
          </ul>
        </section>

        <section className="content-section">
          <h2>Frequently Asked Questions</h2>

          <h3>How much does a concrete slab cost per square foot in 2026?</h3>
          <p>
            A standard 4-inch poured slab costs <strong>$6 to $10 per square foot</strong>{" "}
            installed, covering concrete, formwork, and finishing labor. Complex site prep,
            6-inch thickness, or stamped finishes can bring total cost to $12–$16 per sq ft.
          </p>

          <h3>How much is a yard of ready-mix concrete?</h3>
          <p>
            Most US ready-mix suppliers charge <strong>$160 to $195 per cubic yard</strong>{" "}
            for standard 3,000–4,000 PSI mixes, plus delivery or short-load fees on orders
            under 7–10 cubic yards.
          </p>

          <h3>How much does a 20&times;20 concrete slab cost?</h3>
          <p>
            A 20&times;20 ft (400 sq ft) slab at 4 inches thick needs{" "}
            <strong>5.43 cubic yards</strong> (with 10% waste). Expect roughly $950–$1,250
            for ready-mix material or <strong>$2,400–$4,000</strong> for full professional
            installation.
          </p>
        </section>
      </div>
    </div>
  );
}
