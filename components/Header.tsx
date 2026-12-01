// components/Header.tsx
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

const categories = [
  { name: "Concrete Calculators", href: "/concrete" },
  { name: "Brick & Block Calculators", href: "/brick-block" },
  { name: "Tile Calculators", href: "/tile" },
  { name: "Flooring Calculators", href: "/flooring" },
  { name: "Paint Calculators", href: "/paint" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const closeMenus = () => {
    setMobileOpen(false);
    setCategoriesOpen(false);
  };

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setCategoriesOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenus();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header className="relative z-50 w-full border-b border-neutral-200/90 bg-white text-[#1e293b] shadow-xs">
      <div className="mx-auto flex h-[78px] max-w-[1180px] items-center justify-between gap-6 px-4 sm:px-6">
        {/* Brand Logo */}
        <Link
          href="/"
          className="inline-flex shrink-0 items-center transition hover:opacity-90"
          onClick={closeMenus}
        >
          <img
            src="/logo.png"
            alt="Calculator Inch"
            className="h-10 w-auto shrink-0 object-contain sm:h-12"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-1 md:flex lg:gap-2"
          aria-label="Main navigation"
        >
          <Link
            href="/"
            className="rounded-lg px-3.5 py-2 text-[14px] font-medium text-[#334155] transition-colors hover:bg-neutral-100 hover:text-[#d65f4d]"
          >
            Home
          </Link>

          {/* Categories Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-0 bg-transparent px-3.5 py-2 text-[14px] font-medium text-[#334155] transition-colors hover:bg-neutral-100 hover:text-[#d65f4d]"
              aria-expanded={categoriesOpen}
              aria-haspopup="menu"
              onClick={() => setCategoriesOpen((open) => !open)}
            >
              <span>Categories</span>
              <ChevronDown
                size={15}
                className={`text-neutral-500 transition-transform duration-200 ${
                  categoriesOpen ? "rotate-180 text-[#d65f4d]" : ""
                }`}
              />
            </button>

            {categoriesOpen && (
              <div
                role="menu"
                className="absolute top-[calc(100%+8px)] right-0 w-[252px] rounded-xl border border-neutral-200/90 bg-white p-1.5 text-[#1e293b] shadow-[0_14px_34px_rgba(15,23,42,0.12)]"
              >
                {categories.map((category) => (
                  <Link
                    key={category.href}
                    href={category.href}
                    role="menuitem"
                    onClick={closeMenus}
                    className="flex items-center justify-between rounded-lg px-3.5 py-2.5 text-[13.5px] font-medium text-[#334155] transition hover:bg-[#fff2ef] hover:text-[#d65f4d]"
                  >
                    <span>{category.name}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/about"
            className="rounded-lg px-3.5 py-2 text-[14px] font-medium text-[#334155] transition-colors hover:bg-neutral-100 hover:text-[#d65f4d]"
          >
            About
          </Link>

          <Link
            href="/contact"
            className="ml-1 rounded-lg bg-[#d65f4d] px-4 py-2 text-[14px] font-medium text-white shadow-xs transition hover:bg-[#bd4e3e]"
          >
            Contact
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent text-[#334155] transition hover:bg-neutral-100 md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          className="flex flex-col border-t border-neutral-200 bg-white px-4 pt-2 pb-5 sm:px-6 md:hidden"
          aria-label="Mobile navigation"
        >
          <Link
            href="/"
            onClick={closeMenus}
            className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#334155] transition hover:bg-neutral-100 hover:text-[#d65f4d]"
          >
            Home
          </Link>

          <div className="my-1 border-y border-neutral-100 py-2">
            <span className="block px-3 py-1 text-xs font-semibold tracking-wider text-neutral-400 uppercase">
              Categories
            </span>
            <div className="mt-1 flex flex-col gap-0.5">
              {categories.map((category) => (
                <Link
                  key={category.href}
                  href={category.href}
                  onClick={closeMenus}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-[#334155] transition hover:bg-[#fff2ef] hover:text-[#d65f4d]"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/about"
            onClick={closeMenus}
            className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#334155] transition hover:bg-neutral-100 hover:text-[#d65f4d]"
          >
            About
          </Link>

          <Link
            href="/contact"
            onClick={closeMenus}
            className="mt-2 rounded-lg bg-[#d65f4d] px-4 py-2.5 text-center text-sm font-medium text-white transition hover:bg-[#bd4e3e]"
          >
            Contact
          </Link>
        </nav>
      )}
    </header>
  );
}