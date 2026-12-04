// app/page.tsx
"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  ArrowRight,
  Calculator,
  X,
  CheckCircle2,
  Star,
  Quote,
  Sparkles,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { allCalculators, categories } from "@/lib/calculators";
import { CategoryIconSvg } from "@/components/CategoryIcons";

const popularLinks = [
  { name: "Concrete Slab", href: "/concrete/concrete-slab-calculator" },
  { name: "Concrete Bags", href: "/concrete/concrete-bag-calculator" },
  { name: "Brick Wall", href: "/brick-block/brick-wall-calculator" },
  { name: "Floor Tile", href: "/tile/floor-tile-calculator" },
  { name: "Wall Paint", href: "/paint/wall-paint-calculator" },
];

const testimonials = [
  {
    name: "Marcus Vance",
    role: "Residential Concrete Contractor",
    location: "Austin, TX",
    quote:
      "I use the Concrete Yard and Footing calculators on-site before calling in ready-mix trucks. It saves me from over-ordering by half a yard almost every week.",
    toolUsed: "Concrete Yard Calculator",
    initials: "MV",
  },
  {
    name: "Elena Rostova",
    role: "Interior Remodeler & Tiler",
    location: "Denver, CO",
    quote:
      "The Shower Tile and Grout calculators factor in wastage cleanly without clunky pop-ups. My material estimates for bathroom renovations are way faster now.",
    toolUsed: "Bathroom Tile Calculator",
    initials: "ER",
  },
  {
    name: "David K. Miller",
    role: "DIY Homeowner",
    location: "Columbus, OH",
    quote:
      "Repainted our entire downstairs and laid LVP flooring last month. Having paint coverage, primer, and flooring box counts in one place kept us right on budget.",
    toolUsed: "Vinyl Flooring Calculator",
    initials: "DM",
  },
];

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return [];

    return allCalculators
      .filter(
        (calculator) =>
          calculator.name.toLowerCase().includes(query) ||
          calculator.categoryName.toLowerCase().includes(query),
      )
      .slice(0, 8);
  }, [search]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  return (
    <div className="bg-white text-[#262626]">
      {/* Hero Section with Subtle Architectural Blueprint Grid */}
      <section className="relative overflow-hidden border-b border-[#ececec] bg-gradient-to-b from-[#fffaf9] via-white to-white">
        {/* Subtle Architectural Grid SVG Overlay */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.35]"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="blueprint-grid"
              width="36"
              height="36"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 36 0 L 0 0 0 36"
                fill="none"
                stroke="#e8dcd9"
                strokeWidth="0.75"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#blueprint-grid)" />
        </svg>

        <div className="relative mx-auto w-[min(1120px,calc(100%-32px))] sm:w-[min(1120px,calc(100%-48px))]">
          <div className="mx-auto max-w-[820px] py-14 text-center sm:py-20">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#f0d6d1] bg-[#fff4f2] px-3.5 py-1.5 text-[11px] font-bold tracking-[1.2px] text-[#d65f4d] uppercase">
              <Sparkles size={13} />
              <span>{allCalculators.length} Free Construction Tools</span>
            </div>

            <h1 className="m-0 text-[clamp(34px,5.2vw,52px)] leading-[1.12] font-extrabold tracking-[-1.5px] text-[#222]">
              Measure Smarter.{" "}
              <span className="text-[#d65f4d]">Build With Precision.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-[640px] text-[clamp(16px,2vw,19px)] leading-relaxed text-[#555]">
              Instant, accurate material and cost calculators for{" "}
              <strong className="font-semibold text-[#2b2b2b]">
                concrete, masonry, tiles, flooring, and paint
              </strong>{" "}
              — built for contractors and DIYers.
            </p>

            {/* Search Bar */}
            <div
              ref={searchContainerRef}
              className="relative z-20 mx-auto mt-9 max-w-[640px]"
              id="calculator-search"
            >
              <form
                className="flex min-h-[60px] items-center gap-2 rounded-xl border border-[#d6d6d6] bg-white pr-2.5 pl-4 shadow-[0_6px_24px_rgba(15,23,42,0.06)] transition focus-within:border-[#d65f4d] focus-within:ring-4 focus-within:ring-[#d65f4d]/15"
                onSubmit={(event) => {
                  event.preventDefault();
                  setSearchOpen(true);
                }}
              >
                <Search size={20} className="shrink-0 text-[#888]" />

                <input
                  ref={inputRef}
                  type="search"
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setSearchOpen(true);
                  }}
                  onFocus={() => setSearchOpen(true)}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") setSearchOpen(false);
                  }}
                  placeholder="Try 'Concrete Slab', 'Brick Wall', or 'Wall Paint'..."
                  aria-label="Search all calculators"
                  autoComplete="off"
                  className="h-[56px] w-full min-w-0 border-0 bg-transparent text-[16px] text-[#222] placeholder-[#888] outline-none"
                />

                {search && (
                  <button
                    type="button"
                    className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-lg text-[#777] transition hover:bg-neutral-100 hover:text-[#222]"
                    onClick={() => {
                      setSearch("");
                      setSearchOpen(false);
                      inputRef.current?.focus();
                    }}
                    aria-label="Clear search"
                  >
                    <X size={18} />
                  </button>
                )}

                <button
                  type="submit"
                  className="hidden h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-[#d65f4d] px-4 text-sm font-semibold text-white transition hover:bg-[#bd4e3e] sm:inline-flex"
                >
                  Search
                </button>
              </form>

              {/* Search Dropdown */}
              {searchOpen && search.trim() && (
                <div className="absolute top-[calc(100%+8px)] right-0 left-0 z-30 max-h-[380px] overflow-y-auto rounded-xl border border-[#e5e5e5] bg-white text-left shadow-[0_16px_40px_rgba(0,0,0,0.14)]">
                  {results.length > 0 ? (
                    <>
                      <div className="bg-[#fafafa] px-4 py-2.5 text-[11px] font-bold tracking-[0.8px] text-[#777] uppercase">
                        Matching Calculators ({results.length})
                      </div>

                      {results.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="flex items-center gap-3 border-t border-[#f0f0f0] px-4 py-3 transition hover:bg-[#fff7f5]"
                          onClick={() => setSearchOpen(false)}
                        >
                          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#f8eeec] text-[#d65f4d]">
                            <Calculator size={18} />
                          </span>

                          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                            <strong className="truncate text-sm font-semibold text-[#262626]">
                              {item.name}
                            </strong>
                            <small className="text-xs text-[#777]">
                              {item.categoryName}
                            </small>
                          </span>

                          <ArrowRight
                            size={16}
                            className="shrink-0 text-[#999]"
                          />
                        </Link>
                      ))}
                    </>
                  ) : (
                    <div className="flex flex-col gap-1 px-4 py-6 text-center text-sm text-[#444]">
                      <strong>No calculators matched &ldquo;{search}&rdquo;</strong>
                      <span className="text-[13px] text-[#888]">
                        Try searching by material like concrete, brick, tile, or
                        paint.
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Popular Quick-Jump Pills */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs">
              <span className="font-semibold text-[#777]">Popular:</span>
              {popularLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-full border border-[#e6e6e6] bg-white px-3 py-1 font-medium text-[#444] transition hover:border-[#d65f4d] hover:bg-[#fff6f4] hover:text-[#d65f4d]"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition Strip */}
      <section className="border-b border-[#efefef] bg-[#fafafa] py-6">
        <div className="mx-auto grid w-[min(1120px,calc(100%-32px))] grid-cols-1 gap-4 sm:w-[min(1120px,calc(100%-48px))] md:grid-cols-3">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#f8efed] text-[#d65f4d]">
              <CheckCircle2 size={18} />
            </div>
            <div>
              <p className="m-0 text-sm font-bold text-[#262626]">
                Standard Industry Formulas
              </p>
              <p className="m-0 text-xs text-[#666]">
                Includes waste allowance &amp; imperial/metric units
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#f8efed] text-[#d65f4d]">
              <Layers size={18} />
            </div>
            <div>
              <p className="m-0 text-sm font-bold text-[#262626]">
                {allCalculators.length} Specialized Tools
              </p>
              <p className="m-0 text-xs text-[#666]">
                Organized across 5 core construction trades
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#f8efed] text-[#d65f4d]">
              <ShieldCheck size={18} />
            </div>
            <div>
              <p className="m-0 text-sm font-bold text-[#262626]">
                100% Free &amp; Instant
              </p>
              <p className="m-0 text-xs text-[#666]">
                No sign-ups, paywalls, or spreadsheets needed
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Calculator Categories Section */}
      <section className="bg-white py-12 sm:py-16" id="categories">
        <div className="mx-auto w-[min(1120px,calc(100%-32px))] sm:w-[min(1120px,calc(100%-48px))]">
          <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
            <div>
              <span className="mb-1.5 inline-block text-[11px] font-bold tracking-[1.4px] text-[#d65f4d] uppercase">
                BROWSE BY TRADE
              </span>
              <h2 className="m-0 text-[clamp(22px,3vw,32px)] font-extrabold tracking-[-0.6px] text-[#222]">
                Calculator Categories
              </h2>
            </div>

            <span className="hidden rounded-full border border-[#e5e5e5] bg-[#fafafa] px-3.5 py-1.5 text-xs font-semibold text-[#555] sm:inline-block">
              {categories.length} Categories · {allCalculators.length} Tools
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {categories.map((category) => (
              <Link
                href={category.href}
                key={category.href}
                className="group flex items-center justify-between gap-4 rounded-xl border border-[#e6e6e6] bg-white p-4 shadow-[0_1px_4px_rgba(15,23,42,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d65f4d]/60 hover:bg-[#fffcfb] hover:shadow-[0_10px_24px_rgba(214,95,77,0.08)] sm:p-5"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[#f2dcd7] bg-[#fdf5f3] text-[#d65f4d] transition-colors duration-200 group-hover:bg-[#d65f4d] group-hover:text-white">
                    <CategoryIconSvg
                      type={category.icon}
                      className="h-6 w-6"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3 className="m-0 truncate text-[15.5px] leading-snug font-bold text-[#222] transition-colors group-hover:text-[#d65f4d] sm:text-[16px]">
                      {category.name}
                    </h3>
                    <span className="mt-0.5 block text-xs font-medium text-[#777]">
                      {category.calculators.length} calculators
                    </span>
                  </div>
                </div>

                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#f7f7f7] text-[#888] transition-all duration-150 group-hover:translate-x-0.5 group-hover:bg-[#fff0ed] group-hover:text-[#d65f4d]">
                  <ArrowRight size={15} />
                </span>
              </Link>
            ))}

            {/* 6th Card to balance the 2x3 / 3x2 grid cleanly */}
            <Link
              href="/contact"
              className="group flex items-center justify-between gap-4 rounded-xl border border-dashed border-[#e2d2ce] bg-[#fffaf9] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d65f4d] hover:bg-[#fff4f2] sm:p-5"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[#f2dcd7] bg-white text-[#d65f4d] transition-colors duration-200 group-hover:bg-[#d65f4d] group-hover:text-white">
                  <Calculator size={22} />
                </div>

                <div className="min-w-0">
                  <h3 className="m-0 truncate text-[15.5px] leading-snug font-bold text-[#222] transition-colors group-hover:text-[#d65f4d] sm:text-[16px]">
                    Request a Calculator
                  </h3>
                  <span className="mt-0.5 block text-xs font-medium text-[#777]">
                    Need a custom tool?
                  </span>
                </div>
              </div>

              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-[#d65f4d] shadow-xs transition-transform duration-150 group-hover:translate-x-0.5">
                <ArrowRight size={15} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        className="border-t border-[#ececec] bg-[#faf8f7] py-16 sm:py-20"
        aria-labelledby="testimonials-heading"
      >
        <div className="mx-auto w-[min(1120px,calc(100%-32px))] sm:w-[min(1120px,calc(100%-48px))]">
          <div className="mx-auto mb-12 max-w-[640px] text-center">
            <span className="mb-2.5 inline-block text-[11px] font-bold tracking-[1.4px] text-[#d65f4d] uppercase">
              TRUSTED ON THE JOB SITE
            </span>
            <h2
              id="testimonials-heading"
              className="m-0 text-[clamp(26px,3.2vw,34px)] font-extrabold tracking-[-0.8px] text-[#222]"
            >
              What Builders &amp; Homeowners Say
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#666]">
              From quick weekend renovations to commercial concrete pours, see
              how people use Calculator Inch to plan materials accurately.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <article
                key={item.name}
                className="relative flex flex-col justify-between rounded-2xl border border-[#e8e3e1] bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div
                      className="flex items-center gap-1 text-[#e89b3c]"
                      aria-label="5 out of 5 stars"
                    >
                      {[...Array(5)].map((_, idx) => (
                        <Star
                          key={idx}
                          size={15}
                          fill="currentColor"
                          strokeWidth={0}
                        />
                      ))}
                    </div>

                    <Quote
                      size={22}
                      className="text-[#f0d8d3]"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="m-0 text-[14.5px] leading-[1.7] text-[#444]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-[#f2f0ef] pt-4">
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#f8efed] text-xs font-bold text-[#d65f4d]">
                      {item.initials}
                    </div>
                    <div className="min-w-0">
                      <h3 className="m-0 truncate text-sm font-bold text-[#222]">
                        {item.name}
                      </h3>
                      <p className="m-0 truncate text-xs text-[#777]">
                        {item.role} · {item.location}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 inline-block rounded-md bg-[#fafafa] px-2.5 py-1 text-[11px] font-medium text-[#666]">
                    Used: <span className="text-[#d65f4d]">{item.toolUsed}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="border-t border-[#ececec] bg-white py-14">
        <div className="mx-auto flex w-[min(1120px,calc(100%-32px))] flex-col items-start justify-between gap-6 rounded-2xl border border-[#f0dcd8] bg-[#fff8f6] p-7 sm:w-[min(1120px,calc(100%-48px))] sm:p-10 md:flex-row md:items-center">
          <div className="max-w-[620px]">
            <span className="mb-2 inline-block text-[11px] font-bold tracking-[1.3px] text-[#d65f4d] uppercase">
              READY TO START?
            </span>
            <h2 className="m-0 text-[clamp(22px,3vw,30px)] font-extrabold tracking-[-0.6px] text-[#222]">
              Estimate your project materials in seconds
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[#666]">
              Pick any calculator category above or jump directly to the search
              bar to find the exact tool you need.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href="#categories"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#d65f4d] px-5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#bd4e3e]"
            >
              <span>Explore All Tools</span>
              <ArrowRight size={17} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-[#dfd5d3] bg-white px-5 text-sm font-semibold text-[#333] transition hover:border-[#d65f4d] hover:text-[#d65f4d]"
            >
              Request a Calculator
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}