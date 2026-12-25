// components/guide-article-layout.tsx
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, ChevronRight, Home } from "lucide-react";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

type GuideLayoutProps = {
  path: string;
  title: string;
  description: string;
  category: string;
  categoryHref: string;
  relatedCalculatorName: string;
  relatedCalculatorHref: string;
  datePublished: string;
  dateModified: string;
  readTime: string;
  quickAnswer: ReactNode;
  faqItems?: Array<{ question: string; answer: string }>;
  children: ReactNode;
};

export function GuideArticleLayout({
  path,
  title,
  description,
  category,
  categoryHref,
  relatedCalculatorName,
  relatedCalculatorHref,
  datePublished,
  dateModified,
  readTime,
  quickAnswer,
  faqItems,
  children,
}: GuideLayoutProps) {
  const pageUrl = `${SITE_URL}${path}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: title,
        description,
        datePublished,
        dateModified,
        mainEntityOfPage: pageUrl,
        author: {
          "@type": "Organization",
          name: "Calculator Inch",
          url: SITE_URL,
        },
        publisher: {
          "@type": "Organization",
          name: "Calculator Inch",
          url: SITE_URL,
        },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Guides",
            item: `${SITE_URL}/guides`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: title,
            item: pageUrl,
          },
        ],
      },
      ...(faqItems?.length
        ? [{
            "@type": "FAQPage",
            "@id": `${pageUrl}#faq`,
            mainEntity: faqItems.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="min-h-screen bg-slate-50 text-slate-900">
        <div className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 sm:text-sm">
              <li>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1 hover:text-red-700"
                >
                  <Home aria-hidden="true" className="h-3.5 w-3.5" />
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li>
                <Link href="/guides" className="hover:text-red-700">
                  Guides
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="font-semibold text-slate-700">
                {title}
              </li>
            </ol>
          </nav>

          <header className="mb-6">
            <div className="mb-2 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-700">
              <Link href={categoryHref} className="hover:underline">
                {category} Guide
              </Link>
              <span className="text-slate-300">•</span>
              <span className="text-slate-500">{readTime}</span>
              <span className="text-slate-300">•</span>
              <time dateTime={dateModified} className="text-slate-500">
                Updated {dateModified}
              </time>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              {title}
            </h1>
            <p className="mt-2 text-base leading-7 text-slate-600">
              {description}
            </p>
          </header>

          {/* Calculator CTA Box */}
          <div className="mb-6 flex flex-col justify-between gap-4 rounded-2xl border border-red-200 bg-red-50/80 p-4 sm:flex-row sm:items-center sm:p-5">
            <div className="flex items-start gap-3">
              <Calculator
                aria-hidden="true"
                className="mt-0.5 h-6 w-6 shrink-0 text-red-700"
              />
              <div>
                <p className="font-bold text-slate-950">
                  Calculate your exact bags in seconds
                </p>
                <p className="text-sm text-slate-700">
                  Use our free <strong>{relatedCalculatorName}</strong> with
                  imperial &amp; metric units.
                </p>
              </div>
            </div>
            <Link
              href={relatedCalculatorHref}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-red-800"
            >
              Open Calculator
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          {/* Quick Answer Box */}
          <section className="mb-8 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <h2 className="mb-1.5 text-sm font-bold uppercase tracking-wider text-red-700">
              Quick Answer
            </h2>
            <div className="leading-7 text-slate-800">{quickAnswer}</div>
          </section>

          {/* Main Article */}
          <article className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 leading-7 text-slate-700 shadow-sm sm:p-8 [&_a]:font-semibold [&_a]:text-red-700 [&_a]:underline [&_h2]:pt-4 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-slate-950 [&_h3]:pt-2 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-slate-900 [&_li]:ml-5 [&_li]:list-disc">
            {children}
          </article>
        </div>
      </div>
    </>
  );
}