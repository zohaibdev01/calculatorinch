// app/about/page.tsx
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | Calculator Inch",
  description:
    "Learn about Calculator Inch and its online calculators for construction and home improvement measurements.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="content-page">
      <div className="content-page-inner">
        <div className="page-breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>About Us</span>
        </div>

        <header className="content-page-header">
          <span className="eyebrow">ABOUT CALCULATOR INCH</span>
          <h1>About Us</h1>
          <p>
            Making construction and measurement calculations easier to
            understand and use.
          </p>
        </header>

        <section className="content-section">
          <h2>What Is Calculator Inch?</h2>
          <p>
            Calculator Inch is an online calculator resource focused on
            measurements used in construction and home improvement projects. The
            website is organized to help visitors find calculators for common
            material and area calculations.
          </p>
          <p>
            Our calculator categories cover concrete, brick and block, tile,
            flooring, and paint. The goal is to make measurement tasks easier by
            presenting relevant inputs, calculation formulas, worked examples,
            and results in a clear format.
          </p>
        </section>

        <section className="content-section">
          <h2>Our Calculator Categories</h2>
          <ul className="content-link-list">
            <li>
              <Link href="/concrete">Concrete Calculators</Link>
            </li>
            <li>
              <Link href="/brick-block">Brick &amp; Block Calculators</Link>
            </li>
            <li>
              <Link href="/tile">Tile Calculators</Link>
            </li>
            <li>
              <Link href="/flooring">Flooring Calculators</Link>
            </li>
            <li>
              <Link href="/paint">Paint Calculators</Link>
            </li>
          </ul>
        </section>

        <section className="content-section">
          <h2>How to Use This Website</h2>
          <p>
            Choose a calculator category, select the tool you need, and enter
            your project measurements in imperial or metric units. Review the
            calculated volume, material quantities, and step-by-step breakdown
            before ordering supplies.
          </p>
        </section>

        <section className="content-section">
          <h2>Accuracy and Practical Use</h2>
          <p>
            Calculator results depend on the measurements and assumptions
            entered by the visitor. Actual material requirements can vary
            because of site conditions, product specifications, installation
            methods, and project design. Always verify important measurements
            before purchasing materials or starting construction work.
          </p>
        </section>

        <section className="content-section">
          <h2>Contact</h2>
          <p>
            If you have a question about the website or its calculators, visit
            our <Link href="/contact">Contact Us</Link> page.
          </p>
        </section>
      </div>
    </div>
  );
}