// app/brick-block/brick-wall-calculator/page.tsx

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
  Layers,
  Ruler,
  ShieldCheck,
} from "lucide-react";

import BrickWallCalculatorClient from "./brick-wall-calculator-client";
import { BrickWallCalculatorVisual } from "./brick-wall-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/brick-block/brick-wall-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Brick Wall Calculator: Estimate Bricks, Mortar & Courses";
const DESCRIPTION =
  "Use this free brick wall calculator to estimate bricks, mortar bags, courses, and wall ties. Choose veneer, solid, or cavity walls, deduct openings, and add a waste allowance.";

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
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

const faqs = [
  {
    question: "How do I calculate how many bricks I need for a wall?",
    answer:
      "Multiply the wall length by its height to get the gross wall area. Subtract the area of doors, windows, and other openings to get the net wall area. Multiply the net wall area by the number of bricks per square foot (or square metre) for your chosen brick size and mortar joint, then multiply by the number of wythes (layers) for your wall type. Add a waste allowance, usually 5% to 10%.",
  },
  {
    question: "What is the difference between a veneer, solid, and cavity wall?",
    answer:
      "A veneer (single wythe) wall is one layer of brick, about 3.5 inches thick. A solid (double wythe) wall is two layers of brick tied together, about 7.5 inches thick. A cavity wall is two separate brick wythes with an air gap or insulation between them, typically around 11 inches total. Solid and cavity walls use roughly twice the bricks of a veneer wall per square foot of wall face.",
  },
  {
    question: "How many bricks are in a square foot of brick wall?",
    answer:
      "For a standard modular brick (7 5/8 × 2 1/4 in face) with a 3/8 in mortar joint, you need about 6.86 bricks per square foot of wall face for a single wythe. A double wythe wall needs about 13.7 bricks per square foot. Always confirm the coverage rate with your actual brick dimensions and joint specification.",
  },
  {
    question: "How many bricks are in a square metre of wall?",
    answer:
      "Using the same modular brick and a 10 mm joint, a single wythe wall uses about 73.8 bricks per square metre of face area. A double wythe wall uses about 147.6 bricks per square metre. Convert from imperial rates using the factor 10.7639 sq ft per sq m, or use this calculator's metric mode.",
  },
  {
    question: "How much mortar do I need for a brick wall?",
    answer:
      "Mortar usage depends on brick size, joint thickness, wall type, and product yield. As a rough guide, one 80-lb bag covers around 30 sq ft of a single wythe brick wall, or about 18 sq ft of a double wythe or cavity wall. This calculator provides an approximate bag count based on wall type and includes your waste allowance.",
  },
  {
    question: "Should I subtract doors and windows from the wall area?",
    answer:
      "Yes. For a more accurate estimate, subtract the area of every door, window, and other opening from the gross wall area before calculating the brick quantity. Enter the combined opening area in the optional field so it can be deducted automatically.",
  },
  {
    question: "What is a brick course and how is it counted?",
    answer:
      "A course is one horizontal row of bricks. The number of courses equals wall height (in inches or millimetres) divided by the brick height plus the mortar joint, rounded up. For example, an 8 ft wall with modular brick and a 3/8 in joint has approximately 37 courses. Courses are useful for ordering and staging brick on site.",
  },
  {
    question: "Can I use metric measurements?",
    answer:
      "Yes. Switch to Metric to enter wall length and height in metres, and the mortar joint in millimetres. The calculator returns brick and mortar estimates in square metres and metric bag counts.",
  },
  {
    question: "Why can the actual number of bricks differ from the estimate?",
    answer:
      "The result is an estimate. Real quantities vary with actual brick dimensions, mortar-joint thickness, bond pattern, wall thickness, cuts, openings, breakage, and installation methods. Verify dimensions and product specifications before purchasing materials.",
  },
];

const relatedCalculators: [string, string][] = [
  ["Brick Calculator", "/brick-block/brick-calculator"],
  ["Brick Paver Calculator", "/brick-block/brick-paver-calculator"],
  ["Concrete Block Calculator", "/brick-block/concrete-block-calculator"],
  ["Cinder Block Calculator", "/brick-block/cinder-block-calculator"],
  ["Block Wall Calculator", "/brick-block/block-wall-calculator"],
  ["Mortar Calculator", "/brick-block/mortar-calculator"],
  ["Mortar Mix Calculator", "/brick-block/mortar-mix-calculator"],
  ["Brick Cost Calculator", "/brick-block/brick-cost-calculator"],
];

function jsonLd() {
  const websiteId = `${SITE_URL}/#website`;
  const pageId = `${PAGE_URL}#webpage`;
  const breadcrumbId = `${PAGE_URL}#breadcrumb`;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to calculate bricks for a brick wall",
    description:
      "Estimate brick quantity, mortar, courses, and wall ties for a brick wall using wall dimensions, wall type, brick size, and waste allowance.",
    totalTime: "PT5M",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Measure the wall",
        text: "Measure wall length and height in feet or metres.",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Choose wall type",
        text: "Select veneer (1 wythe), solid (2 wythes), or cavity (2 wythes with air gap).",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Deduct openings",
        text: "Subtract the combined area of doors, windows, and other openings.",
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: "Apply coverage rate",
        text: "Multiply net wall area by bricks per unit area for the chosen brick size and joint, then by wall layers.",
      },
      {
        "@type": "HowToStep",
        position: 5,
        name: "Add waste",
        text: "Add a waste allowance (5%–10%) for cuts and breakage.",
      },
    ],
  };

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
        dateModified: "2026-12-15",
        isPartOf: { "@id": websiteId },
        about: { "@type": "Thing", name: "Brick wall quantity estimation" },
        breadcrumb: { "@id": breadcrumbId },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Brick & Block", item: `${SITE_URL}/brick-block` },
          { "@type": "ListItem", position: 3, name: "Brick Wall Calculator", item: PAGE_URL },
        ],
      },
      faqSchema,
      howToSchema,
    ],
  };
}

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function readParam(value: string | string[] | undefined, maxLength = 24) {
  return typeof value === "string" ? value.slice(0, maxLength) : "";
}

async function CalculatorSection({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;

  return (
    <BrickWallCalculatorClient
      initialLength={readParam(params.l)}
      initialHeight={readParam(params.h)}
      initialBrickType={readParam(params.type)}
      initialWallType={readParam(params.wall)}
      initialJoint={readParam(params.joint)}
      initialWaste={readParam(params.waste)}
      initialUnit={readParam(params.u)}
      initialOpeningArea={readParam(params.openingArea ?? params.opening ?? params.oa)}
    />
  );
}

export default function BrickWallCalculatorPage({ searchParams }: { searchParams: SearchParams }) {
  const structuredData = JSON.stringify(jsonLd()).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />

      <main className="min-h-screen bg-slate-50 text-slate-900">
        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
              <li>
                <Link href="/" className="inline-flex items-center gap-1 hover:text-red-700">
                  <Home aria-hidden="true" className="h-4 w-4" />
                  Home
                </Link>
              </li>
              <li aria-hidden="true"><ChevronRight className="h-4 w-4" /></li>
              <li><Link href="/brick-block" className="hover:text-red-700">Brick &amp; Block</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-4 w-4" /></li>
              <li aria-current="page" className="font-semibold text-slate-900">Brick Wall Calculator</li>
            </ol>
          </nav>

          <header className="mb-7 max-w-3xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-red-700">
              Free construction calculator
            </p>
            <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Brick Wall Calculator
            </h1>
            <p className="text-base leading-7 text-slate-700">
              Estimate how many bricks you need for a brick wall, plus mortar bags, courses, and wall ties.
              Choose veneer, solid, or cavity wall types, deduct door and window openings, and include a
              waste allowance.
            </p>
          </header>

          <section id="calculator" aria-label="Brick wall quantity calculator" className="mb-12 scroll-mt-6">
            <Suspense
              fallback={
                <div className="grid gap-5 lg:grid-cols-12" aria-label="Loading calculator">
                  <div className="h-[480px] animate-pulse rounded-2xl bg-white lg:col-span-5" />
                  <div className="h-[480px] animate-pulse rounded-2xl bg-slate-100 lg:col-span-7" />
                </div>
              }
            >
              <CalculatorSection searchParams={searchParams} />
            </Suspense>
          </section>

          <div className="mb-8">
            <BrickWallCalculatorVisual />
          </div>

          <section
            aria-labelledby="quick-answer-heading"
            className="mb-8 rounded-xl border border-red-200 bg-red-50/70 p-4 sm:p-5"
          >
            <h2 id="quick-answer-heading" className="mb-2 flex items-center gap-2 font-bold text-slate-950">
              <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-red-700" />
              How many bricks do I need for a brick wall?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply wall length by wall height to get the gross wall area. Subtract the area of openings
              (doors/windows) to get the net wall area. Multiply net wall area by the bricks-per-unit-area
              coverage rate for your brick size and mortar joint, then multiply by the number of wythes
              (1 for veneer, 2 for solid or cavity). Add a 5%–10% waste allowance for cuts and breakage.
            </p>
          </section>

          <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <section id="how-to-calculate" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Calculator aria-hidden="true" className="h-5 w-5 text-red-700" />
                How to calculate bricks for a brick wall
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                A brick wall estimate starts with the wall face area, the coverage of one brick (face + joint),
                and the number of wythes (layers). Use consistent units (imperial with imperial, metric with
                metric), deduct openings, and add a waste allowance.
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Basic formula</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Gross wall area = Wall length × Wall height
                  <br />
                  Net wall area = Gross wall area − Opening area
                  <br />
                  Bricks per unit area (per wythe) = 144 ÷ ((brick length + joint) × (brick height + joint))
                  <br />
                  Base bricks = Net wall area × Bricks per unit area × Wythes
                  <br />
                  Bricks including waste = Base bricks × (1 + Waste % ÷ 100)
                  <br />
                  Mortar bags ≈ Net wall area ÷ Mortar coverage (scaled by waste)
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                Courses = wall height ÷ (brick height + joint). Bricks per course = wall length ÷ (brick length + joint) × Wythes. For cavity walls, wall ties are added at approximately one tie per 2.67 sq ft (16 in × 24 in spacing). For quick single-wythe square-foot counts, use our{" "}
                <Link
                  href="/brick-block/brick-calculator"
                  className="font-semibold text-red-700 underline underline-offset-2 hover:text-red-800"
                >
                  brick calculator
                </Link>
                , refine bag yields with the{" "}
                <Link
                  href="/brick-block/mortar-calculator"
                  className="font-semibold text-red-700 underline underline-offset-2 hover:text-red-800"
                >
                  mortar calculator
                </Link>{" "}
                and{" "}
                <Link
                  href="/brick-block/mortar-mix-calculator"
                  className="font-semibold text-red-700 underline underline-offset-2 hover:text-red-800"
                >
                  mortar mix calculator
                </Link>
                , and price materials plus labor using the{" "}
                <Link
                  href="/brick-block/brick-cost-calculator"
                  className="font-semibold text-red-700 underline underline-offset-2 hover:text-red-800"
                >
                  brick cost calculator
                </Link>
                .
              </p>
            </section>

            <section id="wall-types" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Layers aria-hidden="true" className="h-5 w-5 text-red-700" />
                Brick wall types: veneer, solid, and cavity
              </h2>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-sm font-bold text-slate-900">Veneer / Single Wythe</p>
                  <p className="mt-1 text-xs font-semibold text-slate-500">~3.5 in thick · 1 wythe</p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    One layer of brick tied to a backing wall. Uses the fewest bricks. Common for exterior
                    cladding over wood-frame or masonry backup.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-sm font-bold text-slate-900">Solid / Double Wythe</p>
                  <p className="mt-1 text-xs font-semibold text-slate-500">~7.5 in thick · 2 wythes</p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Two layers of brick tied together with headers or wall ties. Doubles the brick count
                    compared to a veneer wall of the same face area.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-sm font-bold text-slate-900">Cavity Wall</p>
                  <p className="mt-1 text-xs font-semibold text-slate-500">~11 in thick · 2 wythes + gap</p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Two separate brick wythes with an air gap or insulation. Improves moisture control and
                    insulation. Uses wall ties at ~2.67 sq ft spacing.
                  </p>
                </div>
              </div>
            </section>

            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: estimating a brick wall
              </h2>
              <p className="leading-7 text-slate-700">
                Suppose a veneer wall is 20 feet long and 8 feet high, built with modular brick and a
                3/8 inch mortar joint. The face area is 160 square feet. Using a coverage rate of 6.86
                bricks per square foot (single wythe), the base estimate is about 1,098 bricks. With a
                10% waste allowance, you should order about 1,208 bricks. If the same wall were a solid
                double wythe wall, the estimate would be roughly double (about 2,415 bricks with waste).
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                This is an illustrative example. Confirm the coverage rate using the actual brick
                dimensions and joint specification for your project.
              </p>
            </section>

            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">What affects the number of bricks?</h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>Brick length and height, including the mortar joint.</li>
                <li>Wall type (veneer, solid, or cavity) determines the number of wythes.</li>
                <li>Wall dimensions and the area of doors or windows.</li>
                <li>Bond pattern, corner details, and the number of cuts.</li>
                <li>Breakage during transport and installation.</li>
                <li>The product yield and instructions provided by the supplier.</li>
                <li>The assumed mortar joint and approximate mortar-bag coverage.</li>
              </ul>
            </section>

            <section id="faq" className="mb-10 scroll-mt-6">
              <div className="mb-4 flex items-center gap-2">
                <HelpCircle aria-hidden="true" className="h-5 w-5 text-red-700" />
                <h2 className="text-xl font-bold text-slate-950">Brick Wall Calculator FAQs</h2>
              </div>
              <div className="space-y-3">
                {faqs.map((faq) => (
                  <details key={faq.question} className="group rounded-xl border border-slate-200 p-4">
                    <summary className="cursor-pointer font-semibold text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600">
                      {faq.question}
                    </summary>
                    <p className="mt-3 text-sm leading-7 text-slate-700">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            <section id="related-calculators" className="scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <BookOpen aria-hidden="true" className="h-5 w-5 text-red-700" />
                Related Brick &amp; Block Calculators
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Explore these related tools or browse the{" "}
                <Link
                  href="/brick-block"
                  className="font-semibold text-red-700 underline underline-offset-2 hover:text-red-800"
                >
                  full brick and block calculator directory
                </Link>{" "}
                for other masonry and construction estimates.
              </p>
              <ul className="grid gap-2.5 text-sm sm:grid-cols-2 lg:grid-cols-3">
                {relatedCalculators.map(([name, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="group flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-3 font-semibold text-slate-700 transition hover:border-red-300 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                    >
                      <span>{name}</span>
                      <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </article>
        </div>
      </main>
    </>
  );
}