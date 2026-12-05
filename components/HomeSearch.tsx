// components/HomeSearch.tsx
"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Calculator, Search, X } from "lucide-react";
import { allCalculators } from "@/lib/calculators";

export default function HomeSearch() {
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
        <Search aria-hidden="true" size={20} className="shrink-0 text-[#888]" />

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
            <X aria-hidden="true" size={18} />
          </button>
        )}

        <button
          type="submit"
          className="hidden h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-[#d65f4d] px-4 text-sm font-semibold text-white transition hover:bg-[#bd4e3e] sm:inline-flex"
        >
          Search
        </button>
      </form>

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
                    <Calculator aria-hidden="true" size={18} />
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
                    aria-hidden="true"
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
                Try searching by material like concrete, brick, tile, or paint.
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}