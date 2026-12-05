import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { parseFrontmatter } from "../src/config/frontmatter.mjs";

const root = process.cwd();
const contentDirectory = path.join(root, "src/content");
const publicDirectory = path.join(root, "public");
const siteUrl = (process.env.VITE_WEBSITE_URL || "https://propelup.co.uk").replace(/\/$/, "");

const escapeXml = (value) => value
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&apos;");

const parseDate = (value) => {
  if (!value) return undefined;
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const [day, month, year] = value.split("-");
  if (!day || !month || !year) return undefined;
  return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
};

const articleFiles = (await readdir(contentDirectory))
  .filter((fileName) => fileName.endsWith(".md"))
  .sort();

const articles = [];
for (const fileName of articleFiles) {
  const source = await readFile(path.join(contentDirectory, fileName), "utf8");
  const { data: metadata } = parseFrontmatter(source, fileName);

  if (metadata.published !== true) continue;

  const required = ["number", "title", "description", "slug", "publishedDate", "category"];
  const missing = required.filter((field) => !metadata[field]);
  if (missing.length > 0) {
    throw new Error(`${fileName} is missing published metadata: ${missing.join(", ")}`);
  }

  articles.push({
    number: String(metadata.number),
    title: metadata.title,
    description: metadata.description,
    slug: metadata.slug,
    category: metadata.category,
    publishedDate: metadata.publishedDate,
    updatedDate: metadata.updatedDate || undefined,
  });
}

articles.sort((first, second) => first.number.localeCompare(second.number));

const routes = [
  "/",
  "/tools",
  "/articles",
  ...articles.map((article) => `/articles/${article.slug}`),
  "/career",
  "/cookie-policy",
  "/privacy-policy",
  "/terms",
];

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map((route) => {
    const article = articles.find((item) => `/articles/${item.slug}` === route);
    const lastmod = parseDate(article?.updatedDate || article?.publishedDate);
    return [
      "  <url>",
      `    <loc>${escapeXml(`${siteUrl}${route}`)}</loc>`,
      ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
      "  </url>",
    ].join("\n");
  }),
  "</urlset>",
  "",
].join("\n");

const llms = [
  "# Propel Up",
  "",
  "> Propel Up provides practical business support for busy small-business owners in the United Kingdom. The service helps owners reduce administrative workload, keep business systems organised, stay on top of bookkeeping, and delegate recurring work.",
  "",
  "## Business",
  "",
  "- Business name: Propel Up",
  "- Founder: Brune Kicheta",
  "- Location served: United Kingdom",
  `- Website: ${siteUrl}/`,
  "- Contact and booking: https://cal.com/propelup/20min",
  "- Email: contact@propelup.co.uk",
  "- Availability: Taking on new clients",
  "",
  "## Services",
  "",
  "- Productivity and delegation: inbox and calendar triage, follow-ups, recurring tasks, research, data entry, and light project support.",
  "- Admin and systems: customer records, CRM updates, document templates, file organisation, and practical workflows.",
  "- Bookkeeping: invoices, bills, expense tracking, bank reconciliations, record keeping, and preparing accounting information.",
  "- Ongoing or one-off support: flexible help with clear communication and agreed priorities.",
  "",
  "## Useful pages",
  "",
  `- [Home](${siteUrl}/): overview of Propel Up and its services.`,
  `- [Tools](${siteUrl}/tools): an admin calculator for estimating time spent on recurring tasks.`,
  `- [Articles](${siteUrl}/articles): practical guidance about business administration, bookkeeping, delegation, and virtual assistance.`,
  `- [Career](${siteUrl}/career): opportunities to work with Propel Up.`,
  "",
  "## Articles",
  "",
  ...articles.map((article) => `- [${article.title}](${siteUrl}/articles/${article.slug}): ${article.description} Category: ${article.category}.`),
  "",
  "## Policies",
  "",
  `- [Privacy policy](${siteUrl}/privacy-policy)`,
  `- [Cookie policy](${siteUrl}/cookie-policy)`,
  `- [Terms and conditions](${siteUrl}/terms)`,
  "",
].join("\n");

await writeFile(path.join(publicDirectory, "sitemap.xml"), sitemap);
await writeFile(path.join(publicDirectory, "llms.txt"), llms);
console.log(`Generated sitemap.xml and llms.txt for ${articles.length} published articles.`);
