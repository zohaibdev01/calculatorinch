// app/robots.txt/route.ts
const SITE_URL = "https://calculatorinch.com";

const ALLOW_AI_TRAINING = true;

const SIGNALS = `search=yes, ai-input=yes, ai-train=${ALLOW_AI_TRAINING ? "yes" : "no"}`;
const TRAINING_BOTS = ["GPTBot", "ClaudeBot", "anthropic-ai", "Google-Extended"];

export function GET() {
  const lines: string[] = [
    "User-agent: *",
    `Content-Signal: ${SIGNALS}`,
    "Allow: /",
    "Disallow: /api/",
    "Disallow: /admin/",
    "",
  ];

  if (!ALLOW_AI_TRAINING) {
    lines.push(
      ...TRAINING_BOTS.map((bot) => `User-agent: ${bot}`),
      `Content-Signal: ${SIGNALS}`,
      "Disallow: /",
      ""
    );
  }

  lines.push(`Sitemap: ${SITE_URL}/sitemap.xml`, "");

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}