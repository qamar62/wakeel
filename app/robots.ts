import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Search engines and AI assistants are welcome; only the form endpoint is off limits.
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/", "/thank-you", "/ar/thank-you"] },
      { userAgent: aiCrawlers, allow: ["/", "/llms.txt", "/llms-full.txt"], disallow: ["/api/", "/thank-you", "/ar/thank-you"] },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
