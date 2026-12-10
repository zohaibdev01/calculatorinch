// components/Footer.tsx
import Link from "next/link";

const calculatorLinks = [
  { label: "Concrete Calculators", href: "/concrete" },
  { label: "Brick & Block Calculators", href: "/brick-block" },
  { label: "Tile Calculators", href: "/tile" },
  { label: "Flooring Calculators", href: "/flooring" },
  { label: "Paint Calculators", href: "/paint" },
];

const companyLinks = [
  { label: "Guides", href: "/guides" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Disclaimer", href: "/disclaimer" },
];

export default function Footer() {
  return (
    <footer className="site-footer border-t border-slate-200 bg-slate-50 text-slate-600">
      <div className="footer-inner mx-auto w-[min(1180px,calc(100%-32px))] pt-12 pb-8 sm:w-[min(1180px,calc(100%-48px))] sm:pt-14">
        <div className="footer-main grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-10">
          <div className="footer-brand space-y-3.5">
            <Link href="/" className="footer-logo inline-flex items-center">
              <img
                src="/logo.png"
                alt="Calculator Inch"
                className="h-11 w-auto object-contain sm:h-12"
              />
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-slate-600">
              Calculator Inch provides practical online calculators for
              construction, flooring, tiles, bricks, concrete, and painting
              measurements.
            </p>
          </div>

          <div className="footer-column flex flex-col gap-2">
            <h3 className="mb-1 text-xs font-bold tracking-wider text-slate-900 uppercase">
              Calculator Categories
            </h3>
            {calculatorLinks.map((link) => (
              <Link
                href={link.href}
                key={link.href}
                className="text-sm text-slate-600 transition-colors hover:text-[#d65f4d]"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="footer-column flex flex-col gap-2">
            <h3 className="mb-1 text-xs font-bold tracking-wider text-slate-900 uppercase">
              Company
            </h3>
            {companyLinks.map((link) => (
              <Link
                href={link.href}
                key={link.href}
                className="text-sm text-slate-600 transition-colors hover:text-[#d65f4d]"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="footer-column flex flex-col gap-2">
            <h3 className="mb-1 text-xs font-bold tracking-wider text-slate-900 uppercase">
              Legal
            </h3>
            {legalLinks.map((link) => (
              <Link
                href={link.href}
                key={link.href}
                className="text-sm text-slate-600 transition-colors hover:text-[#d65f4d]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="footer-bottom mt-10 flex flex-col items-center justify-between gap-2 border-t border-slate-200 pt-6 text-center text-xs text-slate-500 sm:flex-row sm:text-left">
          <p>© 2026 Calculator Inch. All rights reserved.</p>
          <p>Built to make measurements easier.</p>
        </div>
      </div>
    </footer>
  );
}