// app/concrete/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories } from "@/lib/calculators";
import CategoryDirectory from "@/components/CategoryDirectory";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://calculatorinch.com"
).replace(/\/+$/, "");

const TITLE = "Concrete Calculators";
const DESCRIPTION =
  "Explore concrete calculators for slabs, fence posts, volume, footings, driveways, patios, walls, columns, stairs, and concrete costs.";
const PAGE_URL = `${SITE_URL}/concrete`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/concrete" },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    siteName: "Calculator Inch",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

export default function ConcretePage() {
  const category = categories.find((item) => item.href === "/concrete");
  if (!category) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: TITLE,
        description: DESCRIPTION,
        dateModified: "2026-12-14",
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: TITLE, item: PAGE_URL },
        ],
      },
      {
        "@type": "ItemList",
        name: TITLE,
        itemListElement: category.calculators.map((calc, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: calc.name,
          url: `${SITE_URL}${calc.href}`,
        })),
      },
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
      <CategoryDirectory category={category} />
    </>
  );
}