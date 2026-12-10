// lib/seo.ts
import type { Metadata } from "next";

export function resolveSiteUrl(): string {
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

export function normalizeCanonicalPath(path: string): string {
  const trimmed = path.trim();
  if (!trimmed || trimmed === "/") return "/";
  const withSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return withSlash.replace(/\/+$/, "");
}

interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  type = "website",
}: PageSeoInput): Metadata {
  const canonicalPath = normalizeCanonicalPath(path);
  const siteUrl = resolveSiteUrl();
  const fullUrl =
    canonicalPath === "/" ? `${siteUrl}/` : `${siteUrl}${canonicalPath}`;

  return {
    title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type,
      url: fullUrl,
      title,
      description,
      siteName: "Calculator Inch",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}