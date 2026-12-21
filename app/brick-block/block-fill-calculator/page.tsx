// app/brick-block/block-fill-calculator/page.tsx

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

import BlockFillCalculatorClient from "./block-fill-calculator-client";
import { BlockFillCalculatorVisual } from "./block-fill-calculator-visuals";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const PAGE_PATH = "/brick-block/block-fill-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = "Block Fill Calculator: CMU Core-Fill Grout Volume & Bags";
const DESCRIPTION =
  "Estimate ASTM C476 masonry core-fill grout volume and 80-lb grout bags for CMU and cinder block walls by wall dimensions, block width, and fill percentage.";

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
    question: "How much masonry grout do I need to fill CMU block cores?",
    answer:
      "Multiply the number of blocks by the core volume per block, the fill percentage, and a waste allowance. A standard 8×8×16 CMU has two cores holding about 0.26 cu ft of grout when fully filled. A 160 sq ft wall (≈180 blocks) fully filled with 10% waste needs about 51.5 cu ft — roughly 1.9 cu yd or 80 bags of 80-lb core-fill grout.",
  },
  {
    question: "How many blocks will one 80-lb bag of core-fill grout fill?",
    answer:
      "About 2.5–3 standard 8-inch blocks, depending on block type, core geometry, fill pattern, and how much grout runs into joints. The calculator assumes a bag yield of 0.65 cu ft and a nominal 8-inch core volume of 0.26 cu ft per block. Confirm the yield on your product data sheet.",
  },
  {
    question: "What is the core volume of an 8×8×16 CMU or cinder block?",
    answer:
      "A standard 8×8×16 two-core block holds approximately 0.26 cu ft of grout across both cells. Nominal values used here are 4 in ≈ 0.12 cu ft, 6 in ≈ 0.20 cu ft, 8 in ≈ 0.26 cu ft, 10 in ≈ 0.32 cu ft, and 12 in ≈ 0.39 cu ft. Actual core volume varies by manufacturer and block weight class.",
  },
  {
    question: "Should I fill all cores or only the reinforced cells?",
    answer:
      "The structural design determines the fill pattern. Full grout is common for retaining walls, foundation walls, and seismic design categories C–F. Partial fill at rebar cells (often 32 or 48 in on center) or alternate-core fill is used where specified. Always follow the engineered drawings — do not guess the fill pattern on permitted work.",
  },
  {
    question: "What is the difference between fine grout and coarse grout?",
    answer:
      "ASTM C476 defines fine grout with a maximum aggregate size under ¼ inch and coarse grout with aggregate up to ½ inch or larger. Fine grout flows into tight spaces and around closely spaced rebar; coarse grout is more economical and shrinks less where the grout space is large enough. Both must achieve an 8–11 inch slump to be placed without voids.",
  },
  {
    question: "Does block fill include mortar joints?",
    answer:
      "No. This calculator estimates grout for the hollow cores only. Mortar for the bed and head joints is a separate quantity — use the Mortar Calculator or Mortar Mix Calculator for joint mortar. Bond beams, collar joints, and lintels are also measured separately.",
  },
  {
    question: "Can I use regular concrete mix instead of core-fill grout?",
    answer:
      "Core-fill grout (sometimes called flowfill or block fill grout) is specifically proportioned to flow around rebar and fill narrow cores without voids. Ordinary stiff concrete mix can bridge or leave voids inside the wall. Use a pre-blended core-fill grout or a site-mixed ASTM C476 grout with an 8–11 inch slump.",
  },
  {
    question: "How do I convert grout volume to cubic yards?",
    answer:
      "Divide the total grout volume in cubic feet by 27. For example, 51.5 cu ft ÷ 27 = 1.91 cu yd. Most ready-mix suppliers sell grout by the cubic yard, while bagged products are sold by weight — the calculator reports both so you can compare bulk delivery with bagged material.",
  },
];

const relatedCalculators = [
  ["Concrete Block Fill Calculator", "/concrete/concrete-block-fill-calculator"],
  ["Concrete Block Calculator", "/brick-block/concrete-block-calculator"],
  ["Cinder Block Calculator", "/brick-block/cinder-block-calculator"],
  ["Block Wall Calculator", "/brick-block/block-wall-calculator"],
  ["Mortar Calculator", "/brick-block/mortar-calculator"],
  ["Mortar Mix Calculator", "/brick-block/mortar-mix-calculator"],
  ["Brick Calculator", "/brick-block/brick-calculator"],
  ["Brick Wall Calculator", "/brick-block/brick-wall-calculator"],
  ["Brick Cost Calculator", "/brick-block/brick-cost-calculator"],
];

function jsonLd() {
  const websiteId = `${SITE_URL}/#website`;
  const pageId = `${PAGE_URL}#webpage`;
  const calculatorId = `${PAGE_URL}#calculator`;
  const breadcrumbId = `${PAGE_URL}#breadcrumb`;
  const faqId = `${PAGE_URL}#faq`;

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
        dateModified: "2026-12-14",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": calculatorId },
        about: {
          "@type": "Thing",
          name: "Grout volume and bag estimation for concrete block cores",
        },
        breadcrumb: { "@id": breadcrumbId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        "@id": calculatorId,
        name: "Block Fill Calculator",
        url: PAGE_URL,
        description: DESCRIPTION,
        applicationCategory: "UtilityApplication",
        applicationSubCategory: "Construction Calculator",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        browserRequirements: "Requires JavaScript",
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
            name: "Brick & Block",
            item: `${SITE_URL}/brick-block`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Block Fill Calculator",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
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
    <BlockFillCalculatorClient
      initialLength={readParam(params.l)}
      initialHeight={readParam(params.h)}
      initialOpeningArea={readParam(params.oa)}
      initialBlockWidth={readParam(params.bw)}
      initialFill={readParam(params.fill)}
      initialWaste={readParam(params.waste)}
      initialUnit={readParam(params.u)}
    />
  );
}

export default function BlockFillCalculatorPage({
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
          {/* Breadcrumb */}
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
                <Link href="/brick-block" className="hover:text-red-700">
                  Brick &amp; Block
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="font-semibold text-slate-700">
                Block Fill Calculator
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-4 max-w-3xl">
            <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
              Free masonry grout calculator
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Block Fill Calculator
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Estimate core-fill masonry grout volume and 80-lb grout bag count
              for filling the hollow cores of a CMU or cinder block wall.
              Looking for 60-lb / 80-lb concrete bag mix? See{" "}
              <Link
                href="/concrete/concrete-block-fill-calculator"
                className="font-semibold text-red-700 underline hover:text-red-800"
              >
                how much concrete to fill a concrete block
              </Link>
              .
            </p>
          </header>

          {/* Calculator */}
          <section
            id="calculator"
            aria-label="Block fill quantity calculator"
            className="mb-10 scroll-mt-6"
          >
            <Suspense
              fallback={
                <div
                  className="grid gap-5 lg:grid-cols-12"
                  aria-label="Loading calculator"
                >
                  <div className="h-[540px] animate-pulse rounded-2xl bg-white lg:col-span-5" />
                  <div className="h-[540px] animate-pulse rounded-2xl bg-slate-100 lg:col-span-7" />
                </div>
              }
            >
              <CalculatorSection searchParams={searchParams} />
            </Suspense>
          </section>

          <div className="mb-8">
            <BlockFillCalculatorVisual />
          </div>

          {/* Quick answer */}
          <section
            aria-labelledby="quick-answer-heading"
            className="mb-8 rounded-xl border border-red-200 bg-red-50/70 p-4 sm:p-5"
          >
            <h2
              id="quick-answer-heading"
              className="mb-2 flex items-center gap-2 font-bold text-slate-950"
            >
              <CheckCircle2
                aria-hidden="true"
                className="h-5 w-5 text-red-700"
              />
              How much grout do I need to fill blocks?
            </h2>
            <p className="leading-7 text-slate-800">
              Multiply the number of blocks by the core volume per block, the
              fill percentage, and a waste allowance. A standard 8-inch CMU
              holds about 0.26 cu ft of grout in both cores. For a 160 sq ft
              wall (≈180 blocks) fully filled with 10% waste, budget about
              51.5 cu ft — roughly 1.9 cu yd or 80 bags of 80-lb core-fill
              grout. Need to estimate{" "}
              <Link
                href="/concrete/concrete-block-fill-calculator"
                className="font-semibold text-red-700 underline hover:text-red-800"
              >
                how much concrete to fill a concrete block
              </Link>{" "}
              with 60-lb or 80-lb concrete bags? Use our dedicated Concrete Block
              Fill Calculator.
            </p>
          </section>

          <article className="mb-12 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            {/* How to calculate */}
            <section id="how-to-calculate" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Calculator
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                How to calculate block fill
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                A block fill estimate starts with the number of blocks in the
                wall, not the wall area alone. Multiply blocks by the core
                volume of one block, apply the fill percentage, then add a
                waste allowance. Convert the result to cubic yards for bulk
                grout or divide by bag yield for bagged grout.
              </p>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Basic formula</p>
                <p className="mt-2 font-mono text-sm leading-7 text-slate-800">
                  Net wall area = Wall length × Wall height − Opening area
                  <br />
                  Blocks = Net wall area × 1.125 blocks / sq ft
                  <br />
                  Grout volume = Blocks × Core volume / block × Fill % × (1 +
                  Waste % ÷ 100)
                  <br />
                  Cubic yards = Grout volume ÷ 27
                  <br />
                  Bags = Grout volume ÷ Bag yield
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-700">
                Standard CMU blocks have an 8 in × 16 in face, so a wall uses
                about 1.125 blocks per square foot regardless of block width.
                Block width changes the core volume — a 12-inch block holds
                substantially more grout than a 6-inch block, even though the
                wall face area is the same. If you still need total CMU counts
                and rebar estimates, start with our{" "}
                <Link
                  href="/brick-block/concrete-block-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  concrete block calculator
                </Link>{" "}
                or{" "}
                <Link
                  href="/brick-block/block-wall-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  block wall calculator
                </Link>
                . Because core-fill grout does not cover bed and head joints,
                estimate laying mortar separately with our{" "}
                <Link
                  href="/brick-block/mortar-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  mortar calculator
                </Link>{" "}
                or{" "}
                <Link
                  href="/brick-block/mortar-mix-calculator"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  mortar mix calculator
                </Link>
                .
              </p>
            </section>

            {/* Core volumes table */}
            <section id="core-volumes" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                Nominal core volume by block width
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-left">
                    <tr>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Block width
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Core volume / block
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Blocks per cu yd (full fill)
                      </th>
                      <th scope="col" className="p-3 font-bold text-slate-800">
                        Typical use
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        4 in CMU
                      </th>
                      <td className="p-3 font-mono text-slate-700">
                        ≈ 0.12 cu ft
                      </td>
                      <td className="p-3 text-slate-600">≈ 225</td>
                      <td className="p-3 text-slate-600">Thin partition</td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        6 in CMU
                      </th>
                      <td className="p-3 font-mono text-slate-700">
                        ≈ 0.20 cu ft
                      </td>
                      <td className="p-3 text-slate-600">≈ 135</td>
                      <td className="p-3 text-slate-600">
                        Light-duty partition
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        8 in CMU (standard)
                      </th>
                      <td className="p-3 font-mono text-slate-700">
                        ≈ 0.26 cu ft
                      </td>
                      <td className="p-3 text-slate-600">≈ 104</td>
                      <td className="p-3 text-slate-600">
                        Structural walls, foundations
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        10 in CMU
                      </th>
                      <td className="p-3 font-mono text-slate-700">
                        ≈ 0.32 cu ft
                      </td>
                      <td className="p-3 text-slate-600">≈ 84</td>
                      <td className="p-3 text-slate-600">
                        Thicker structural wall
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="p-3 text-left font-semibold text-slate-700">
                        12 in CMU
                      </th>
                      <td className="p-3 font-mono text-slate-700">
                        ≈ 0.39 cu ft
                      </td>
                      <td className="p-3 text-slate-600">≈ 69</td>
                      <td className="p-3 text-slate-600">
                        Heavy structural wall
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Values are nominal for standard two-core hollow block. Actual
                core volume varies by manufacturer, weight class (normal vs.
                lightweight), and whether the block is a sash or specialty
                unit. Confirm with your block supplier for critical work.
              </p>
            </section>

            {/* Worked example */}
            <section id="worked-example" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <Ruler aria-hidden="true" className="h-5 w-5 text-red-700" />
                Worked example: 20 ft × 8 ft block wall
              </h2>
              <p className="leading-7 text-slate-700">
                A 20 ft × 8 ft wall with no openings has a net area of 160 sq
                ft. At 1.125 blocks per sq ft, it contains 180 standard 8-inch
                blocks. With a nominal core volume of 0.26 cu ft per block and
                full fill (100%), the unfactored grout volume is 180 × 0.26 =
                46.8 cu ft. Adding 10% waste gives 51.48 cu ft.
              </p>
              <p className="mt-3 leading-7 text-slate-700">
                51.48 cu ft ÷ 27 = 1.91 cu yd. At a bag yield of 0.65 cu ft,
                bags = ceil(51.48 ÷ 0.65) = 80 bags of 80-lb core-fill grout.
                If only alternate cores are filled (50%), the grout volume and
                bag count are halved.
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Illustrative only. Replace the block width, fill percentage,
                and waste with your project values. Confirm the core volume and
                fill pattern with the block supplier and structural engineer.
              </p>
            </section>

            {/* Planning tips */}
            <section id="planning-tips" className="mb-10 scroll-mt-6">
              <h2 className="mb-3 text-xl font-bold text-slate-950">
                What affects block fill quantity?
              </h2>
              <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700">
                <li>
                  Block width — wider blocks have larger cores and use more
                  grout.
                </li>
                <li>
                  Wall area — deduct doors, windows, and other openings.
                </li>
                <li>
                  Fill pattern — full fill uses roughly twice the grout of
                  alternate-core fill.
                </li>
                <li>
                  Core geometry — normal-weight, lightweight, and specialty
                  blocks differ.
                </li>
                <li>
                  Waste allowance — pump loss, spillage, and grout that runs
                  into joints.
                </li>
                <li>
                  Grout type — fine vs. coarse does not change volume much, but
                  affects workability and strength.
                </li>
                <li>
                  Bond beams, lintels, and collar joints — measured separately
                  from core fill.
                </li>
              </ul>
            </section>

            {/* FAQ */}
            <section id="faq" className="mb-10 scroll-mt-6">
              <div className="mb-4 flex items-center gap-2">
                <HelpCircle
                  aria-hidden="true"
                  className="h-5 w-5 text-red-700"
                />
                <h2 className="text-xl font-bold text-slate-950">
                  Block Fill Calculator FAQs
                </h2>
              </div>
              <div className="space-y-4">
                {faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-xl border border-slate-200 bg-slate-50/40 p-4 sm:p-5"
                  >
                    <h3 className="text-base font-bold text-slate-900">
                      {faq.question}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-700">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Related calculators */}
            <section id="related-calculators" className="scroll-mt-6">
              <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-slate-950">
                <BookOpen aria-hidden="true" className="h-5 w-5 text-red-700" />
                Related Brick &amp; Block Calculators
              </h2>
              <p className="mb-4 leading-7 text-slate-700">
                Explore these related tools or browse{" "}
                <Link
                  href="/brick-block"
                  className="font-semibold text-red-700 underline decoration-red-300 underline-offset-2 hover:text-red-900"
                >
                  more brick and block calculators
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