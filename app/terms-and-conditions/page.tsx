import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Read the terms and conditions for accessing and using Calculator Inch.",
  alternates: {
    canonical: "/terms-and-conditions",
  },
};

export default function TermsPage() {
  return (
    <div className="content-page">
      <div className="content-page-inner">
        <div className="page-breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>Terms and Conditions</span>
        </div>

        <header className="content-page-header">
          <span className="eyebrow">LEGAL INFORMATION</span>
          <h1>Terms and Conditions</h1>
          <p>
            Please read these terms before using the Calculator Inch website.
          </p>
        </header>

        <section className="content-section">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing or using Calculator Inch, you agree to these Terms
            and Conditions. If you do not agree with them, please do not
            use the website.
          </p>
        </section>

        <section className="content-section">
          <h2>2. Website Purpose</h2>
          <p>
            Calculator Inch provides online calculators and informational
            content relating to measurements and material estimates for
            construction and home improvement projects.
          </p>
        </section>

        <section className="content-section">
          <h2>3. Use of Calculators</h2>
          <p>
            You are responsible for entering accurate measurements and
            selecting appropriate units. Results are estimates based on
            the values and calculation methods used by each tool.
          </p>
          <p>
            You should independently verify important results before
            ordering materials, estimating project costs, or carrying
            out construction work.
          </p>
        </section>

        <section className="content-section">
          <h2>4. No Professional Advice</h2>
          <p>
            Information and calculations on this website are provided
            for general informational purposes. They do not replace
            professional engineering, architectural, building, or
            contractor advice.
          </p>
        </section>

        <section className="content-section">
          <h2>5. Accuracy and Availability</h2>
          <p>
            We aim to keep website information useful and accurate, but
            we do not guarantee that every calculation, description,
            or page will always be complete, error-free, or available.
            Tools and content may be changed or updated.
          </p>
        </section>

        <section className="content-section">
          <h2>6. Intellectual Property</h2>
          <p>
            Unless otherwise stated, the website's original text,
            design, and other original content are protected by
            applicable intellectual property laws. You may use the
            website for personal and lawful purposes, but you must not
            reproduce or redistribute substantial website content
            without permission.
          </p>
        </section>

        <section className="content-section">
          <h2>7. Prohibited Use</h2>
          <p>You agree not to:</p>
          <ul>
            <li>Use the website for unlawful purposes.</li>
            <li>Attempt to disrupt or damage the website or its services.</li>
            <li>Attempt unauthorized access to website systems.</li>
            <li>Copy or misuse website content in violation of applicable law.</li>
          </ul>
        </section>

        <section className="content-section">
          <h2>8. Limitation of Liability</h2>
          <p>
            To the extent permitted by applicable law, Calculator Inch
            is not responsible for losses or damages arising from reliance
            on calculator results, website information, interruptions,
            or the inability to use the website.
          </p>
        </section>

        <section className="content-section">
          <h2>9. External Websites</h2>
          <p>
            The website may link to third-party websites for additional
            information. We do not control and are not responsible for
            the content, availability, or practices of those websites.
          </p>
        </section>

        <section className="content-section">
          <h2>10. Changes to These Terms</h2>
          <p>
            These Terms and Conditions may be updated as the website
            changes. Continued use of the website after updated terms
            are published means you accept the revised terms, to the
            extent permitted by applicable law.
          </p>
        </section>

        <section className="content-section">
          <h2>11. Contact</h2>
          <p>
            If you have questions about these terms, please visit our
            {" "}<Link href="/contact">Contact Us</Link> page.
          </p>
        </section>
      </div>
    </div>
  );
}