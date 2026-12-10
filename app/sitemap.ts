import type { MetadataRoute } from "next";
import { allCalculators, categories } from "@/lib/calculators";

export const dynamic = "force-dynamic";

function resolveSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  if (configured) {
    try {
      const parsed = new URL(configured);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.origin;
      }
    } catch {}
  }
  return "https://calculatorinch.com";
}

function toPathname(hrefOrPath: string): string {
  try {
    if (/^https?:\/\//i.test(hrefOrPath)) {
      return new URL(hrefOrPath).pathname;
    }
  } catch {}
  return hrefOrPath;
}

const SITE_URL = resolveSiteUrl();

const guidePages = [
  { path: "/guides", changeFrequency: "weekly" as const, priority: 0.75 },
  {
    path: "/guides/how-many-80lb-bags-of-concrete-for-a-fence-post",
    changeFrequency: "monthly" as const,
    priority: 0.75,
  },
];

const staticInfoPages = [
  { path: "/about", changeFrequency: "monthly" as const, priority: 0.5 },
  { path: "/contact", changeFrequency: "monthly" as const, priority: 0.5 },
  { path: "/disclaimer", changeFrequency: "yearly" as const, priority: 0.3 },
  { path: "/privacy-policy", changeFrequency: "yearly" as const, priority: 0.3 },
  {
    path: "/terms-and-conditions",
    changeFrequency: "yearly" as const,
    priority: 0.3,
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const seenUrls = new Set<string>();
  const entries: MetadataRoute.Sitemap = [];
  const currentDate = new Date();

  const addEntry = (
    rawPath: string,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
    priority: number,
    lastModified: Date = currentDate,
  ) => {
    const cleanInput = toPathname(rawPath).trim();
    const withLeadingSlash = cleanInput.startsWith("/")
      ? cleanInput
      : `/${cleanInput}`;
    const normalizedPath =
      withLeadingSlash === "/" ? "/" : withLeadingSlash.replace(/\/+$/, "");
    const fullUrl = `${SITE_URL}${normalizedPath}`;

    if (seenUrls.has(fullUrl)) return;
    seenUrls.add(fullUrl);

    entries.push({
      url: fullUrl,
      lastModified,
      changeFrequency,
      priority,
    });
  };

  addEntry("/", "weekly", 1.0);

  for (const category of categories) {
    addEntry(category.href, "weekly", 0.85);
  }

  for (const calculator of allCalculators) {
    addEntry(calculator.href, "monthly", 0.8);
  }

  for (const guide of guidePages) {
    addEntry(guide.path, guide.changeFrequency, guide.priority);
  }

  for (const page of staticInfoPages) {
    addEntry(page.path, page.changeFrequency, page.priority);
  }

  return entries;
}