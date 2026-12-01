// app/contact/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { Clock, HelpCircle, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | Calculator Inch",
  description:
    "Contact Calculator Inch with questions, feedback, or suggestions about the website and its calculators.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="content-page">
      <div className="content-page-inner">
        <div className="page-breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>Contact Us</span>
        </div>

        <header className="content-page-header">
          <span className="eyebrow">GET IN TOUCH</span>
          <h1>Contact Us</h1>
          <p>
            Have a question, suggestion, or feedback about Calculator Inch?
            Reach out using the contact details below.
          </p>
        </header>

        <div className="contact-grid">
          <section className="contact-card">
            <Mail size={25} />
            <h2>Email Support</h2>
            <p>contact@calculatorinch.com</p>
            <a href="mailto:contact@calculatorinch.com">Send an email</a>
          </section>

          <section className="contact-card">
            <Clock size={25} />
            <h2>Response Time</h2>
            <p>Within 1–2 business days</p>
            <span>Monday – Friday</span>
          </section>

          <section className="contact-card">
            <HelpCircle size={25} />
            <h2>Calculator Feedback</h2>
            <p>Include the calculator URL and inputs</p>
            <Link href="/concrete">Browse Calculators</Link>
          </section>
        </div>

        <section className="content-section">
          <h2>What Can You Contact Us About?</h2>
          <ul>
            <li>Questions about using any calculator on the website.</li>
            <li>Suggestions for improving existing formulas or guides.</li>
            <li>Reporting a technical issue or calculation bug.</li>
            <li>Requests for new construction or home improvement calculators.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}