// components/CategoryDirectory.tsx
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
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

export default function CategoryDirectory({ category }: Props) {
  const [query, setQuery] = useState("");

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

        {/* Calculators List */}
        <section className="pt-7 pb-4 sm:pt-8">
          <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <h2 className="m-0 text-[19px] font-bold tracking-tight text-[#222] sm:text-[22px]">
              {query.trim()
                ? `Matching ${category.name}`
                : `All ${category.name}`}
            </h2>
            <span className="self-start rounded-full border border-[#eaeaea] bg-[#fafafa] px-3 py-1 text-xs font-semibold text-[#666] sm:self-auto">
              {filteredCalculators.length}{" "}
              {filteredCalculators.length === 1 ? "tool" : "tools"}
            </span>
          </div>

          {filteredCalculators.length > 0 ? (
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