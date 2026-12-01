import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Read the Calculator Inch disclaimer about calculator estimates, measurements, and use of website information.",
  alternates: {
    canonical: "/disclaimer",
  },
};

export default function DisclaimerPage() {
  return (
    <div className="content-page">
      <div className="content-page-inner">
        <div className="page-breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>Disclaimer</span>
        </div>

        <header className="content-page-header">
          <span className="eyebrow">IMPORTANT INFORMATION</span>
          <h1>Disclaimer</h1>
          <p>
            Important information about calculator estimates and the
            use of Calculator Inch.
          </p>
        </header>

        <section className="content-section">
          <h2>General Information</h2>
          <p>
            The information on Calculator Inch is provided for general
            informational and educational purposes. While care is taken
            when preparing website content, no guarantee is made that
            all information is complete, current, or suitable for every
            project.
          </p>
        </section>

        <section className="content-section">
          <h2>Calculator Results Are Estimates</h2>
          <p>
            Calculator results depend on the measurements, units, and
            assumptions entered by the visitor. Actual material
            requirements may differ due to site conditions, product
            dimensions, cutting waste, installation methods, and
            construction specifications.
          </p>
        </section>

        <section className="content-section">
          <h2>Verify Measurements</h2>
          <p>
            Always check measurements and results before purchasing
            materials or beginning work. For complex, structural, or
            safety-critical projects, consult a qualified professional.
          </p>
        </section>

        <section className="content-section">
          <h2>No Professional Relationship</h2>
          <p>
            Using this website does not create an engineer-client,
            contractor-client, architect-client, or other professional
            advisory relationship.
          </p>
        </section>

        <section className="content-section">
          <h2>External Links</h2>
          <p>
            Any links to external websites are provided for convenience.
            Calculator Inch does not control third-party content and
            does not guarantee its accuracy or availability.
          </p>
        </section>

        <section className="content-section">
          <h2>Contact</h2>
          <p>
            If you have questions about this disclaimer, please visit
            our <Link href="/contact">Contact Us</Link> page.
          </p>
        </section>
      </div>
    </div>
  );
}