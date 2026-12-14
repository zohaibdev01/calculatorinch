// components/CategoryDirectory.tsx
"use client";

import Link from "next/link";
import { Fragment, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Search,
  X,
} from "lucide-react";
import type { CalculatorCategory } from "@/lib/calculators";
import { CategoryIconSvg } from "@/components/CategoryIcons";

type Props = {
  category: CalculatorCategory;
};

type IntentSegment = string | { label: string; href: string };

type IntentGroup = {
  heading: string;
  segments: IntentSegment[];
};

const HUB_INTENT_GROUPS: Record<string, IntentGroup[]> = {
  "/concrete": [
    {
      heading: "Work out how much you need before you order",
      segments: [
        "Start with our general-purpose ",
        { label: "concrete calculator", href: "/concrete/concrete-calculator" },
        " for any standard pour, or use the ",
        { label: "concrete volume calculator", href: "/concrete/concrete-volume-calculator" },
        " to measure length × width × depth before ordering. Convert totals for ready-mix truck deliveries with the ",
        { label: "concrete yard calculator", href: "/concrete/concrete-yard-calculator" },
        ", size cement bags for site-mixed concrete in the ",
        { label: "cement calculator", href: "/concrete/cement-calculator" },
        ", dial in batch proportions with the ",
        { label: "concrete mix calculator", href: "/concrete/concrete-mix-calculator" },
        ", and check transport or load limits with the ",
        { label: "concrete weight calculator", href: "/concrete/concrete-weight-calculator" },
        ".",
      ],
    },
    {
      heading: "Calculators by pour type",
      segments: [
        "Pick the shape that matches your job: estimate flatwork using the ",
        { label: "concrete slab calculator", href: "/concrete/concrete-slab-calculator" },
        ", structural walls and piers in the ",
        { label: "concrete footing calculator", href: "/concrete/concrete-footing-calculator" },
        ", residential and commercial drives with the ",
        { label: "concrete driveway calculator", href: "/concrete/concrete-driveway-calculator" },
        ", and backyard pads with the ",
        { label: "concrete patio calculator", href: "/concrete/concrete-patio-calculator" },
        ". For vertical and specialty pours, open the ",
        { label: "concrete wall calculator", href: "/concrete/concrete-wall-calculator" },
        ", ",
        { label: "concrete column calculator", href: "/concrete/concrete-column-calculator" },
        ", ",
        { label: "fence post concrete calculator", href: "/concrete/fence-post-concrete-calculator" },
        ", ",
        { label: "concrete stairs calculator", href: "/concrete/concrete-stairs-calculator" },
        ", and ",
        { label: "concrete curb calculator", href: "/concrete/concrete-curb-calculator" },
        ", or estimate core-fill and backfill jobs with the ",
        { label: "concrete block fill calculator", href: "/concrete/concrete-block-fill-calculator" },
        " and ",
        { label: "flow fill calculator", href: "/concrete/flow-fill-calculator" },
        ".",
      ],
    },
    {
      heading: "Bags and aggregates",
      segments: [
        "For small pours and post holes, calculate 40, 50, 60, or 80 lb premixed bags with the ",
        { label: "concrete bag calculator", href: "/concrete/concrete-bag-calculator" },
        ", size crushed stone base layers with the ",
        { label: "gravel calculator", href: "/concrete/gravel-calculator" },
        ", and estimate bedding or mix sand using the ",
        { label: "sand calculator", href: "/concrete/sand-calculator" },
        ".",
      ],
    },
    {
      heading: "What it will cost",
      segments: [
        "Once you have your volume or bag count, price ready-mix delivery, short-load fees, and labor with the ",
        { label: "concrete cost calculator", href: "/concrete/concrete-cost-calculator" },
        ".",
      ],
    },
  ],
  "/brick-block": [
    {
      heading: "Bricks",
      segments: [
        "Begin any masonry estimate with our ",
        { label: "brick calculator", href: "/brick-block/brick-calculator" },
        " for standard brick counts, subtract doors and windows in the ",
        { label: "brick wall calculator", href: "/brick-block/brick-wall-calculator" },
        ", measure patio and walkway pavers using the ",
        { label: "brick paver calculator", href: "/brick-block/brick-paver-calculator" },
        ", and price materials and labor with the ",
        { label: "brick cost calculator", href: "/brick-block/brick-cost-calculator" },
        ".",
      ],
    },
    {
      heading: "Blocks and block walls",
      segments: [
        "Estimate standard CMU quantities with the ",
        { label: "concrete block calculator", href: "/brick-block/concrete-block-calculator" },
        ", check lightweight sizes and counts in the ",
        { label: "cinder block calculator", href: "/brick-block/cinder-block-calculator" },
        ", plan full walls including openings and mortar with the ",
        { label: "block wall calculator", href: "/brick-block/block-wall-calculator" },
        ", and calculate grout for filling block-wall cores with the ",
        { label: "block fill calculator", href: "/brick-block/block-fill-calculator" },
        ".",
      ],
    },
    {
      heading: "Mortar",
      segments: [
        "Determine premixed mortar bags for bricks or blocks using the ",
        { label: "mortar calculator", href: "/brick-block/mortar-calculator" },
        ", or work out site-mixed sand and cement proportions in the ",
        { label: "mortar mix calculator", href: "/brick-block/mortar-mix-calculator" },
        ".",
      ],
    },
  ],
  "/tile": [
    {
      heading: "Tile quantity by surface",
      segments: [
        "Start with our ",
        { label: "tile calculator", href: "/tile/tile-calculator" },
        " for general tile counts, or pick your room surface: estimate floor area, tile size, and waste with the ",
        { label: "floor tile calculator", href: "/tile/floor-tile-calculator" },
        ", measure walls and openings in the ",
        { label: "wall tile calculator", href: "/tile/wall-tile-calculator" },
        ", combine floor and wall runs in the ",
        { label: "bathroom tile calculator", href: "/tile/bathroom-tile-calculator" },
        ", lay out shower walls, pans, and niches with the ",
        { label: "shower tile calculator", href: "/tile/shower-tile-calculator" },
        ", and size kitchen runs with the ",
        { label: "backsplash tile calculator", href: "/tile/backsplash-tile-calculator" },
        ".",
      ],
    },
    {
      heading: "Grout, adhesive and spacing",
      segments: [
        "After calculating tile counts, figure grout bags by joint width and tile size in the ",
        { label: "tile grout calculator", href: "/tile/tile-grout-calculator" },
        ", estimate thinset or mastic coverage with the ",
        { label: "tile adhesive calculator", href: "/tile/tile-adhesive-calculator" },
        ", and plan spacers and layout joints using the ",
        { label: "tile spacing calculator", href: "/tile/tile-spacing-calculator" },
        ".",
      ],
    },
    {
      heading: "Tile cost",
      segments: [
        "Price your tiles, setting materials, and installation labor together in the ",
        { label: "tile cost calculator", href: "/tile/tile-cost-calculator" },
        ".",
      ],
    },
  ],
  "/paint": [
    {
      heading: "Paint quantity",
      segments: [
        "Use our general ",
        { label: "paint calculator", href: "/paint/paint-calculator" },
        " to get started, or select the exact surface: estimate walls with openings in the ",
        { label: "wall paint calculator", href: "/paint/wall-paint-calculator" },
        ", combine walls, ceilings, and trim with the ",
        { label: "room paint calculator", href: "/paint/room-paint-calculator" },
        ", calculate ceilings by area and coats in the ",
        { label: "ceiling paint calculator", href: "/paint/ceiling-paint-calculator" },
        ", size exterior siding and weather coats with the ",
        { label: "exterior paint calculator", href: "/paint/exterior-paint-calculator" },
        ", and check coverage per gallon or litre for any surface with the ",
        { label: "paint coverage calculator", href: "/paint/paint-coverage-calculator" },
        ".",
      ],
    },
    {
      heading: "Prep before paint",
      segments: [
        "Calculate your base-coat primer quantity before ordering topcoat gallons using the ",
        { label: "primer calculator", href: "/paint/primer-calculator" },
        ".",
      ],
    },
    {
      heading: "Painting cost",
      segments: [
        "Compare DIY paint-and-supplies budgets in the ",
        { label: "paint cost calculator", href: "/paint/paint-cost-calculator" },
        ", or estimate hired interior and exterior house-painting costs with the ",
        { label: "house painting cost calculator", href: "/paint/house-painting-cost-calculator" },
        ".",
      ],
    },
  ],
  "/flooring": [
    {
      heading: "Flooring quantity by material",
      segments: [
        "Start with our ",
        { label: "flooring calculator", href: "/flooring/flooring-calculator" },
        " for general material counts, or choose your product: estimate planks and waste with the ",
        { label: "laminate flooring calculator", href: "/flooring/laminate-flooring-calculator" },
        ", calculate LVP/LVT plank or tile boxes in the ",
        { label: "vinyl flooring calculator", href: "/flooring/vinyl-flooring-calculator" },
        ", size hardwood boards and waste using the ",
        { label: "hardwood flooring calculator", href: "/flooring/hardwood-flooring-calculator" },
        ", and figure carpet area and roll widths with the ",
        { label: "carpet calculator", href: "/flooring/carpet-calculator" },
        ".",
      ],
    },
    {
      heading: "Area and prep",
      segments: [
        "Measure your room or subfloor square footage first with the ",
        { label: "floor area calculator", href: "/flooring/floor-area-calculator" },
        ", then calculate roll coverage before ordering flooring in the ",
        { label: "floor underlayment calculator", href: "/flooring/floor-underlayment-calculator" },
        ".",
      ],
    },
    {
      heading: "Flooring cost",
      segments: [
        "Once your box and roll quantities are ready, estimate total material and installation pricing with the ",
        { label: "flooring cost calculator", href: "/flooring/flooring-cost-calculator" },
        ".",
      ],
    },
  ],
};

export default function CategoryDirectory({ category }: Props) {
  const [query, setQuery] = useState("");
  const intentGroups = HUB_INTENT_GROUPS[category.href];

  const filteredCalculators = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return category.calculators;

    return category.calculators.filter((calc) =>
      calc.name.toLowerCase().includes(trimmed),
    );
  }, [category.calculators, query]);

  return (
    <div className="min-w-0 bg-white text-[#262626]">
      <div className="mx-auto w-[min(1120px,calc(100%-32px))] sm:w-[min(1120px,calc(100%-48px))]">
        {/* Breadcrumbs */}
        <nav
          className="flex flex-wrap items-center gap-1.5 pt-4 text-xs text-[#888] sm:gap-2 sm:pt-6 sm:text-[13px]"
          aria-label="Breadcrumb"
        >
          <Link
            href="/"
            className="transition-colors duration-150 hover:text-[#d65f4d]"
          >
            Home
          </Link>
          <ChevronRight size={14} className="shrink-0 text-[#aaa]" />
          <Link
            href="/#categories"
            className="transition-colors duration-150 hover:text-[#d65f4d]"
          >
            Categories
          </Link>
          <ChevronRight size={14} className="shrink-0 text-[#aaa]" />
          <span className="truncate font-semibold text-[#333]">
            {category.name}
          </span>
        </nav>

        {/* Compact Category Header + Search Bar */}
        <section className="mt-4 rounded-2xl border border-[#ece6e4] bg-gradient-to-b from-[#fffaf9] to-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)] sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#666] transition-colors duration-150 hover:text-[#d65f4d] sm:text-[13px]"
            >
              <ArrowLeft size={15} />
              <span>All categories</span>
            </Link>

            <span className="rounded-full border border-[#f0d6d1] bg-[#fff2ef] px-3 py-0.5 text-[11px] font-bold tracking-[0.8px] text-[#d65f4d] uppercase">
              {category.calculators.length} Calculators
            </span>
          </div>

          <div className="mx-auto mt-3 flex max-w-[680px] flex-col items-center text-center">
            <div className="flex items-center justify-center gap-3">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[#f2dcd7] bg-[#fdf4f2] text-[#d65f4d]">
                <CategoryIconSvg type={category.icon} className="h-7 w-7" />
              </div>

              <h1 className="m-0 text-left text-[clamp(24px,4.5vw,36px)] leading-[1.15] font-extrabold tracking-[-0.8px] text-[#222]">
                {category.name}
              </h1>
            </div>

            <p className="mx-auto mt-2.5 max-w-[580px] text-sm leading-[1.55] text-[#666]">
              {category.description}
            </p>

            {/* Compact Filter Search Bar */}
            <div className="mt-4 w-full max-w-[500px]">
              <div className="flex h-11 items-center gap-2 rounded-xl border border-[#dcdcdc] bg-white pr-2 pl-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition focus-within:border-[#d65f4d] focus-within:ring-4 focus-within:ring-[#d65f4d]/15">
                <Search size={17} className="shrink-0 text-[#888]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={`Filter ${category.name.toLowerCase()}...`}
                  aria-label={`Filter ${category.name}`}
                  className="h-full w-full min-w-0 border-0 bg-transparent text-sm text-[#222] placeholder-[#888] outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear filter"
                    className="grid h-7 w-7 shrink-0 cursor-pointer place-items-center rounded-lg text-[#777] transition hover:bg-neutral-100 hover:text-[#222]"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Calculators List: Intent-grouped prose by default, filtered cards when searching */}
        <section className="pt-7 pb-4 sm:pt-8">
          <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <h2 className="m-0 text-[19px] font-bold tracking-tight text-[#222] sm:text-[22px]">
              {query.trim()
                ? `Matching ${category.name}`
                : `${category.name} by Task`}
            </h2>
            <span className="self-start rounded-full border border-[#eaeaea] bg-[#fafafa] px-3 py-1 text-xs font-semibold text-[#666] sm:self-auto">
              {filteredCalculators.length}{" "}
              {filteredCalculators.length === 1 ? "tool" : "tools"}
            </span>
          </div>

          {!query.trim() && intentGroups ? (
            <div className="space-y-4">
              {intentGroups.map((group) => (
                <div
                  key={group.heading}
                  className="rounded-xl border border-[#e7e7e7] bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]"
                >
                  <h3 className="m-0 text-base font-bold text-[#222] sm:text-lg">
                    {group.heading}
                  </h3>
                  <p className="mt-2 mb-0 text-sm leading-7 text-[#444] sm:text-[15px]">
                    {group.segments.map((segment, index) =>
                      typeof segment === "string" ? (
                        <Fragment key={index}>{segment}</Fragment>
                      ) : (
                        <Link
                          key={segment.href}
                          href={segment.href}
                          className="font-semibold text-[#d65f4d] underline decoration-[#f0b9af] underline-offset-3 transition-colors hover:text-[#b44534]"
                        >
                          {segment.label}
                        </Link>
                      ),
                    )}
                  </p>
                </div>
              ))}
            </div>
          ) : filteredCalculators.length > 0 ? (
            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {filteredCalculators.map((calculator) => (
                <Link
                  href={calculator.href}
                  key={calculator.href}
                  className="group flex min-w-0 items-center justify-between gap-3.5 rounded-xl border border-[#e7e7e7] bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.03)] transition-all duration-150 ease-out hover:-translate-y-0.5 hover:border-[#d65f4d]/60 hover:bg-[#fffdfb] hover:shadow-[0_10px_24px_rgba(214,95,77,0.08)]"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[#f2dcd7] bg-[#f8efed] text-[#d65f4d] transition-colors duration-150 group-hover:bg-[#d65f4d] group-hover:text-white">
                      <CategoryIconSvg
                        type={category.icon}
                        className="h-5 w-5"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="m-0 truncate text-[15px] leading-snug font-bold text-[#222] transition-colors duration-150 group-hover:text-[#d65f4d]">
                        {calculator.name}
                      </h3>
                      <span className="mt-1 inline-block rounded bg-[#f6f6f6] px-2 py-0.5 text-[11px] font-medium text-[#737373]">
                        {category.name}
                      </span>
                    </div>
                  </div>

                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#fafafa] text-[#999] transition-all duration-150 group-hover:translate-x-0.5 group-hover:bg-[#fff2ef] group-hover:text-[#d65f4d]">
                    <ArrowRight size={16} />
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#e2e2e2] bg-[#fafafa] px-6 py-10 text-center">
              <p className="m-0 text-sm font-bold text-[#333]">
                No calculators found for &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 mb-4 text-xs text-[#777]">
                Try clearing your search or typing another keyword.
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="cursor-pointer rounded-lg bg-[#d65f4d] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#bd4e3e]"
              >
                Reset Search
              </button>
            </div>
          )}
        </section>

        {/* Bottom Back Link */}
        <div className="mt-7 mb-12 border-t border-[#eee] pt-5 text-left sm:mt-8 sm:mb-14">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#d65f4d] transition-colors duration-150 hover:text-[#bd4e3e]"
          >
            <ArrowLeft size={16} />
            <span>Back to all categories</span>
          </Link>
        </div>
      </div>
    </div>
  );
}