// app/robots.ts
import type { MetadataRoute } from "next";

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

const SITE_URL = resolveSiteUrl();
const DISALLOW_PATHS = ["/api/", "/admin/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: DISALLOW_PATHS,
      },
      { userAgent: "GPTBot", allow: "/", disallow: DISALLOW_PATHS },
      { userAgent: "OAI-SearchBot", allow: "/", disallow: DISALLOW_PATHS },
      { userAgent: "ChatGPT-User", allow: "/", disallow: DISALLOW_PATHS },
      { userAgent: "ClaudeBot", allow: "/", disallow: DISALLOW_PATHS },
      { userAgent: "anthropic-ai", allow: "/", disallow: DISALLOW_PATHS },
      { userAgent: "PerplexityBot", allow: "/", disallow: DISALLOW_PATHS },
      { userAgent: "Google-Extended", allow: "/", disallow: DISALLOW_PATHS },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}