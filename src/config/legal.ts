import { missingFields, parseFrontmatter } from "./frontmatter.mjs";

export type LegalDocument = {
  title: string;
  lastUpdated: string;
  content: string;
};

const legalFiles = import.meta.glob("../content/legal/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
}) as Record<string, string>;

function parseDocument(source: string): LegalDocument {
  const { data, content } = parseFrontmatter(source);
  const metadata = data as Partial<LegalDocument>;
  const missing = missingFields(metadata, ["title", "lastUpdated"]);

  if (missing.length > 0) {
    throw new Error("Legal Markdown is missing title or lastUpdated frontmatter");
  }

  return {
    title: metadata.title,
    lastUpdated: metadata.lastUpdated,
    content,
  };
}

const documents = Object.fromEntries(
  Object.entries(legalFiles).map(([path, source]) => [
    path.split("/").pop()!.replace(".md", ""),
    parseDocument(source),
  ]),
) as Record<string, LegalDocument>;

export const legalDocuments = {
  cookies: documents.cookies,
  privacy: documents.privacy,
  terms: documents.terms,
} as const;
