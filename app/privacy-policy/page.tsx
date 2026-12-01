// app/privacy-policy/page.tsx
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Calculator Inch",
  description:
    "Read the Calculator Inch Privacy Policy to understand website information, cookies, advertising, and privacy practices.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="content-page">
      <div className="content-page-inner">
        <div className="page-breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>Privacy Policy</span>
        </div>

        <header className="content-page-header">
          <span className="eyebrow">LEGAL INFORMATION</span>
          <h1>Privacy Policy</h1>
          <p>
            Last updated: November 29, 2026. This policy explains how
            Calculator Inch handles information, cookies, and third-party
            services when you visit our website.
          </p>
        </header>

        <section className="content-section">
          <h2>1. Introduction</h2>
          <p>
            This Privacy Policy applies to Calculator Inch
            (https://www.calculatorinch.com) and explains how information is
            collected, used, and protected when you browse or use our online
            calculators.
          </p>
        </section>

        <section className="content-section">
          <h2>2. Information You Provide</h2>
          <p>
            If you contact us by email, we receive the information you choose
            to share, such as your name, email address, and message contents.
            We use this information solely to respond to your inquiry and
            improve our tools. Avoid sending passwords, payment details, or
            sensitive personal data.
          </p>
        </section>

        <section className="content-section">
          <h2>3. Calculator Inputs</h2>
          <p>
            Measurements and values entered into our calculators are processed
            to compute your results and may appear in shareable page URLs when
            you choose to share a calculation. Do not enter confidential or
            personally identifiable information into calculator fields.
          </p>
        </section>

        <section className="content-section">
          <h2>4. Cookies and Analytics</h2>
          <p>
            Calculator Inch uses cookies and similar browser technologies to
            maintain site functionality, analyze traffic patterns, and improve
            user experience. You can control or disable cookies through your
            browser settings at any time.
          </p>
        </section>

        <section className="content-section">
          <h2>5. Third-Party Advertising (Google AdSense)</h2>
          <p>
            We may display advertisements served by third-party advertising
            partners, including Google AdSense. Third-party vendors, including
            Google, use cookies (such as the DoubleClick cookie) to serve ads
            based on a user&apos;s prior visits to this website or other
            websites on the internet.
          </p>
          <p>
            Users may opt out of personalized advertising by visiting{" "}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Ads Settings
            </a>{" "}
            or by visiting{" "}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.aboutads.info
            </a>
            .
          </p>
        </section>

        <section className="content-section">
          <h2>6. Data Security</h2>
          <p>
            We use HTTPS encryption and standard security practices to help
            protect data transmitted through the website. However, no method of
            internet transmission or electronic storage is completely secure.
          </p>
        </section>

        <section className="content-section">
          <h2>7. Your Privacy Rights</h2>
          <p>
            Depending on your jurisdiction (such as GDPR or CCPA), you may have
            rights to access, correct, or request deletion of personal data you
            have shared with us. Requests can be submitted through our{" "}
            <Link href="/contact">Contact Us</Link> page.
          </p>
        </section>

        <section className="content-section">
          <h2>8. Children&apos;s Privacy</h2>
          <p>
            Calculator Inch is not directed to children under the age of 13,
            and we do not knowingly collect personal information from children.
          </p>
        </section>

        <section className="content-section">
          <h2>9. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time to reflect
            changes in our services or legal requirements. Updates will be
            posted on this page with a revised date.
          </p>
        </section>

        <section className="content-section">
          <h2>10. Contact</h2>
          <p>
            For privacy-related questions, please visit our{" "}
            <Link href="/contact">Contact Us</Link> page.
          </p>
        </section>
      </div>
    </div>
  );
}